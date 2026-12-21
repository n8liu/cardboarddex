import logging
import re
import unicodedata
from dataclasses import dataclass, field
from decimal import Decimal
from enum import Enum
from functools import lru_cache
from typing import Any, Literal

logger = logging.getLogger(__name__)

MatchStatus = Literal["matched", "rejected", "uncertain"]


class RejectionReason(str, Enum):
    PROXY_OR_FAKE = "proxy_or_fake"
    MERCHANDISE_OR_SEALED = "merchandise_or_sealed"
    LOT_OR_BUNDLE = "lot_or_bundle"
    DIGITAL_OR_CODE = "digital_or_code"
    FOREIGN_LANGUAGE = "foreign_language"
    ALTERED_OR_AUTOGRAPH = "altered_or_autograph"
    GRADE_HYPE_OR_UNCERTAIN = "grade_hype_or_uncertain"
    CARD_NAME_MISMATCH = "card_name_mismatch"
    CARD_NUMBER_MISMATCH = "card_number_mismatch"
    SET_NAME_MISMATCH = "set_name_mismatch"
    INSUFFICIENT_EVIDENCE = "insufficient_evidence"
    PRODUCT_TYPE_MISMATCH = "product_type_mismatch"
    CASE_MISMATCH = "case_mismatch"
    EMPTY_OR_OPENED = "empty_or_opened"


# Negative keyword pattern definitions
# "number/total" pairs. The total may be a hyphenated promo code ("227/S-P", "SM-P"),
# which must stay whole or every listing reads as "227/S" and fails the total check.
RE_NUMBER_FRACTION = re.compile(r"([A-Za-z0-9]+)\s*/\s*([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)")

RE_ALTERED_AUTO = re.compile(
    r"\b(autographed?|auto\b|signed|signature|hand\s*signed|altered|"
    r"extended\s*art|custom\s*painted|custom\s*art|painted)\b",
    re.IGNORECASE,
)

RE_PROXY_FAKE = re.compile(
    r"\b(proxy|proxies|custom|replica|replicas|reproduction|reproductions|"
    r"fan\s*art|orica|bootleg|fake|fakes|reprint|reprints|metal\s*card|"
    r"gold\s*metal|handmade|hand\s*made|facsimile|counterfeit|fan\s*made|unofficial)\b",
    re.IGNORECASE,
)

RE_MERCHANDISE = re.compile(
    r"\b(booster\s*pack|booster\s*box|booster\s*packs|booster\s*boxes|"
    r"etb|elite\s*trainer\s*box|tin\b|tins\b|blister|blisters|binder|binders|"
    r"deck\s*box|sleeves|coin|pins\b|pin\b|empty\s*box|empty\s*tin|"
    r"empty\s*pack|empty\s*slab|display\s*only|stand\s*only|box\s*only|"
    r"pack\s*art|booster\s*art|upc\b|ultra\s*premium\s*collection|sealed\s*case|"
    r"slab\s*only|case\s*only|no\s*card)\b",
    re.IGNORECASE,
)

# Sealed product noise patterns (empty boxes, opened items, packs removed)
RE_SEALED_EMPTY_OPENED = re.compile(
    r"\b(empty\s*box|empty\s*tin|empty\s*pack|empty\s*case|display\s*only|stand\s*only|"
    r"box\s*only|open\s*box|opened|unsealed|no\s*packs|packs\s*removed|without\s*packs|"
    r"cards\s*only|binder\s*only|no\s*cards|empty)\b",
    re.IGNORECASE,
)

# Single promo card indicators when matching a sealed product
RE_SINGLE_CARD_PROMO = re.compile(
    r"\b(promo\s*card|single\s*card|card\s*only|promo\s*only|single\s*promo)\b",
    re.IGNORECASE,
)

RE_LOT_BUNDLE = re.compile(
    r"\b(lot\b|lots\b|bundle\b|bundles\b|bulk\b|mystery\s*box|"
    r"mystery\s*pack|set\s*of\s*\d+|\d+\s*card\s*lot|\d+\s*cards\b|playset\b|"
    r"(?:[2-9]|[1-9]\d)x\b|x(?:[2-9]|[1-9]\d)\b)",
    re.IGNORECASE,
)

RE_DIGITAL_CODE = re.compile(
    r"\b(digital|tcgo|ptcgo|ptcgl|live\s*code|online\s*code|code\s*card|"
    r"online\s*qr|tcg\s*live\s*code)\b",
    re.IGNORECASE,
)

RE_FOREIGN = re.compile(
    r"\b(japanese|japan\b|jp\b|jpn\b|korean|kor\b|spanish|spa\b|german|ger\b|"
    r"deutsch|french|fra\b|italian|ita\b|chinese|china\b|chn\b|traditional\s*chinese|"
    r"simplified\s*chinese|portuguese|russian|polish|dutch|thai|indonesian)\b",
    re.IGNORECASE,
)

RE_NON_JAPANESE_FOREIGN = re.compile(
    r"\b(korean|kor\b|spanish|spa\b|german|ger\b|"
    r"deutsch|french|fra\b|italian|ita\b|chinese|china\b|chn\b|traditional\s*chinese|"
    r"simplified\s*chinese|portuguese|russian|polish|dutch|thai|indonesian)\b",
    re.IGNORECASE,
)

# Reject hype phrases that attempt to sell raw cards with hypothetical PSA 10 claims
# Note: we do not end with \b on question marks since ? is not a word char.
RE_GRADE_HYPE = re.compile(
    r"(\bpsa\s*10\?|\bbgs\s*10\?|\bcgc\s*10\?|\bsgc\s*10\?|\bpsa\s*9\?|"
    r"\bpsa\s*10\s*candidate\b|\bbgs\s*10\s*candidate\b|\bcgc\s*10\s*candidate\b|"
    r"\bpsa\s*10\s*potential\b|\bpsa\s*10\s*ready\b|\bpsa\s*10\s*gradeable\b|"
    r"\bpsa\s*ready\b|\bbgs\s*ready\b|\bcgc\s*ready\b|\bgrade\s*candidate\b|\bgrading\s*candidate\b|"
    r"\bgem\s*mint\?|\bmint\?|\bpotential\s*10\b|\bpotential\s*psa\b|\bpsa\s*gradeable\b|"
    r"\blooks\s*like\s*psa\s*10\b|\bpossible\s*psa\s*10\b|\bpossible\s*10\b|"
    r"\bnot\s+(?:a\s+)?(?:psa|bgs|cgc|sgc)\b|\bready\s+(?:to|for)\s+(?:grade|grading|psa|bgs|cgc|sgc)\b|"
    r"\b(?:psa|bgs|cgc|sgc)\s*10\s*(?:quality|worthy)\b)",
    re.IGNORECASE,
)

# Grade extraction patterns
# "PSA 4/102" is a card number after a grader's name, not a grade ("PSA 10/10" is a grade).
NOT_FRACTION = r"(?!\s*/\s*(?!10\b)\d{2,3})"
RE_PSA_GRADE = re.compile(
    r"\bPSA\s*(?:GEM[- ]?MINT|GEM[- ]?MT|GEM|MINT|NM[- ]?MT|EX[- ]?MT|EX|VG|GOOD|PR)?\s*"
    r"([1-9]|10)(?:\.([05]))?\b" + NOT_FRACTION,
    re.IGNORECASE,
)
RE_PSA_AUTHENTIC = re.compile(r"\bPSA\s*(?:Authentic|Auth)\b", re.IGNORECASE)

RE_BGS_GRADE = re.compile(
    r"\b(?:BGS|Beckett)\s*(?:BLACK\s*LABEL|PRISTINE|GEM[- ]?MINT|MINT|NM[- ]?MT)?\s*"
    r"([1-9]|10)(?:\.([05]))?\b" + NOT_FRACTION,
    re.IGNORECASE,
)
RE_BGS_AUTHENTIC = re.compile(r"\b(?:BGS|Beckett)\s*(?:Authentic|Auth)\b", re.IGNORECASE)

RE_CGC_GRADE = re.compile(
    r"\bCGC\s*(?:PRISTINE|GEM[- ]?MINT|GEM|MINT|NM[- ]?MT)?\s*"
    r"([1-9]|10)(?:\.([05]))?\b" + NOT_FRACTION,
    re.IGNORECASE,
)
RE_CGC_AUTHENTIC = re.compile(r"\bCGC\s*(?:Authentic|Auth)\b", re.IGNORECASE)

RE_SGC_GRADE = re.compile(
    r"\bSGC\s*(?:PRISTINE|GEM[- ]?MINT|MINT)?\s*"
    r"([1-9]|10)(?:\.([05]))?\b" + NOT_FRACTION,
    re.IGNORECASE,
)
RE_SGC_OLD_SCALE = re.compile(r"\bSGC\s*(100|98|96|92|88|86|84|80|70)\b", re.IGNORECASE)
RE_SGC_AUTHENTIC = re.compile(r"\bSGC\s*(?:Authentic|Auth)\b", re.IGNORECASE)
RE_TAG_GRADE = re.compile(r"\bTAG\s*(?:PRISTINE|GEM[- ]?MINT|MINT)?\s*([1-9]|10)(?:\.([05]))?\b" + NOT_FRACTION, re.IGNORECASE)
RE_ACE_GRADE = re.compile(r"\bACE\s*(?:GRADING\s*)?([1-9]|10)\b" + NOT_FRACTION, re.IGNORECASE)
RE_GRADE_EXPRESSION = re.compile(
    r"\b(?:PSA|BGS|CGC|SGC|TAG|ACE|Beckett)\s*(?:BLACK\s*LABEL|PRISTINE|GEM[- ]?MINT|GEM[- ]?MT|GEM|MINT|"
    r"NM[- ]?MT|EX[- ]?MT|EX|VG|GOOD|PR)?\s*\d+(?:\.\d+)?\b" + NOT_FRACTION
    + r"|\b(?:PRISTINE|GEM[- ]?MINT|GEM[- ]?MT|MINT)\s*(?:10|[1-9])(?:\.\d)?\b" + NOT_FRACTION, re.IGNORECASE)
RE_GRADING_MARKER = re.compile(r"\b(?:psa|bgs|beckett|cgc|sgc|graded|slab|slabbed)\b", re.IGNORECASE)
RE_UNGRADED = re.compile(r"\b(?:ungraded|not\s+graded|raw)\b", re.IGNORECASE)
RE_SEALED_QUANTITY = re.compile(r"\b(?:lot|lots|bulk|mystery|repack|repacked|re\s*sealed|set\s*of\s*\d+|qty\s*\d+|quantity\s*\d+)\b|\b(?:[2-9]|[1-9]\d)\s*x\b|\bx\s*(?:[2-9]|[1-9]\d)\b|\b\d+\s*(?:booster\s*boxes|boxes|etbs|tins|bundles|cases)\b", re.IGNORECASE)
RE_NON_STANDARD_SIZE = re.compile(r"\b(?:jumbo|oversized?|sticker|stickers)\b", re.IGNORECASE)

# Old SGC point scale mapping
SGC_SCALE_MAP: dict[str, Decimal] = {
    "100": Decimal("10.0"),
    "98": Decimal("10.0"),
    "96": Decimal("9.0"),
    "92": Decimal("8.5"),
    "88": Decimal("8.0"),
    "86": Decimal("7.5"),
    "84": Decimal("7.0"),
    "80": Decimal("6.0"),
    "70": Decimal("5.0"),
}

# Raw condition indicators
RE_RAW_CONDITION = re.compile(
    r"\b(near\s*mint|nm[- ]?mint|nm\b|lightly\s*played|lp\b|moderately\s*played|"
    r"mp\b|heavily\s*played|hp\b|damaged|dmg\b|mint\b|gem\s*mint)\b",
    re.IGNORECASE,
)

# Printing variants
RE_FIRST_EDITION = re.compile(r"\b(1st\s*edition|1st\s*ed\b|first\s*edition)\b", re.IGNORECASE)
RE_SHADOWLESS = re.compile(r"\b(shadowless)\b", re.IGNORECASE)
RE_REVERSE_HOLO = re.compile(r"\b(reverse\s*holo|reverse\s*foil|reverse\s*holofoil|rev\s*holo)\b", re.IGNORECASE)
RE_UNLIMITED = re.compile(r"\b(unlimited)\b", re.IGNORECASE)
RE_HOLO = re.compile(r"\b(holofoil|holo\b|foil\b)\b", re.IGNORECASE)


# Catalog codes that sellers rarely type: "SV08: Surging Sparks", "SM - Unified Minds".
RE_SET_CODE = re.compile(r"^(?:SVP?|SWSH|SM|XY|BW|MEP?|S|M)\d*[a-z]{0,2}\s*(?::|\s-)\s*", re.IGNORECASE)
GENERIC_SET_TOKENS = {"base", "set", "promo", "promos", "card", "cards", "energy", "energies", "black", "star",
                      "trainer", "kit"}
ERA_TOKENS = {"sv", "swsh", "sm", "xy", "scarlet", "violet", "sword", "shield", "sun", "moon", "and", "pokemon", "tcg"}
# Same name, number and set, different product and price.
VARIANT_TOKENS = {"prerelease", "staff", "stamped", "championship", "championships", "misprint", "miscut", "error"}
# Slash-separated conditions and finishes are not card numbers ("NM/LP", "Holo/Rare").
NOT_A_NUMBER = {"nm", "m", "lp", "mp", "hp", "dmg", "ex", "vg", "mint", "holo", "non", "rare", "foil", "w"}
RE_BALL_PATTERN = re.compile(
    r"\b(?:poke|friend|love|quick|dusk)\s*ball\s*(?:pattern|reverse|rev|holo|foil|mirror|parallel)\b", re.IGNORECASE)
RE_PROMO_PREFIX = re.compile(r"^(?:svp|swsh|sm|xy|bw|mep)0*(?=\d)")
RE_KANA_HANGUL = re.compile(r"[\u3040-\u30ff\uac00-\ud7af]")


def fold_accents(text: str) -> str:
    """'Pokémon' and 'Pokemon' are the same word; other scripts are left alone."""
    return "".join(c for c in unicodedata.normalize("NFKD", text) if not "\u0300" <= c <= "\u036f")


def space_hyphens(text: str) -> str:
    """'Reverse-Holo' reads as 'Reverse Holo'; numbers such as '227/S-P' stay whole."""
    return re.sub(r"(\S*/\S*)|[-_\u2010-\u2015]+", lambda m: m.group(1) or " ", text)


@lru_cache(maxsize=4096)
def set_core_tokens(set_name: str) -> tuple[str, ...]:
    """Words a listing must contain to confirm the set, without the catalog code.

    Cached: every listing is compared with every catalog set name.
    """
    core = RE_SET_CODE.sub("", set_name, count=1)
    tokens = tuple(t for t in normalize_tokens(core).split() if t != "and")
    if not tokens or set(tokens) <= GENERIC_SET_TOKENS:
        # "SM - Base Set" without its code would read as the 1999 Base Set.
        return tuple(normalize_tokens(set_name).split())
    return tokens


def without_phrase(text: str, phrase: str) -> str:
    """Drop one mention, so a card named 'Custom Catcher' is not itself a warning word."""
    words = normalize_tokens(phrase).split()
    if not words:
        return text
    return re.sub(r"\b" + r"[\W_]+".join(map(re.escape, words)) + r"\b", " ; ", text, count=1, flags=re.IGNORECASE)


@dataclass(frozen=True)
class ParsedGrade:
    grading_company: str  # "PSA", "BGS", "CGC", "SGC"
    grade: Decimal | None
    is_authentic: bool = False
    qualifier: str | None = None


@dataclass
class TitleMatchResult:
    status: MatchStatus
    rejection_reason: str | None = None
    is_graded: bool = False
    grading_company: str | None = None
    grade: Decimal | None = None
    condition: str | None = None
    printing: str | None = None
    extracted_number: str | None = None
    confidence: float = 0.0
    details: dict[str, Any] = field(default_factory=dict)


def normalize_tokens(text: str) -> str:
    """Normalize text into lower-case alphanumeric tokens with single whitespace."""
    return re.sub(r"[^a-z0-9]+", " ", fold_accents(text).lower()).strip()


def extract_core_card_name(name: str) -> str:
    """Strip card number suffixes and variant parentheticals to extract core name.
    e.g. 'Ivysaur - 002/165 (Master Ball Pattern)' -> 'Ivysaur'
         'Ivysaur - 002/165' -> 'Ivysaur'
         'Ivysaur (Mirror Holofoil)' -> 'Ivysaur'
         'Charizard ex' -> 'Charizard ex'
         'Dark Charizard' -> 'Dark Charizard'
         'Rocket\'s Moltres' -> 'Rocket\'s Moltres'
    """
    cleaned = re.sub(r"\s*-\s*\d+/\d+.*$", "", name)
    cleaned = re.sub(r"\s*\([^)]*\)", "", cleaned)
    return cleaned.strip() or name.strip()


def normalize_card_number(number_str: str) -> str:
    """Normalize card numbers like '004/102', '#4', '4', 'GG36/GG70' into base number."""
    first = str(number_str or "").split("/", 1)[0].strip()
    first_clean = re.sub(r"^#\s*", "", first).strip().lower()
    # Strip leading zeroes if pure integer: "004" -> "4"
    if first_clean.isdigit():
        return first_clean.lstrip("0") or "0"
    return first_clean


def extract_numbers_from_title(title: str) -> list[str]:
    """Extract candidate card numbers from a listing title."""
    found: list[str] = []
    # 1. Look for explicit fractional patterns like 4/102, 004/102, GG36/GG70, TG01/TG30
    for match in re.finditer(r"(?:#|\b)([A-Za-z0-9-]+)\s*/\s*([0-9A-Za-z]+)\b", title):
        numerator = match.group(1).strip().lstrip("#").lower()
        if numerator in NOT_A_NUMBER:
            continue
        if numerator.isdigit():
            numerator = numerator.lstrip("0") or "0"
        found.append(numerator)

    # 2. Look for prefixed hash patterns like #4, #004, #SWSH050
    for match in re.finditer(r"#\s*([A-Za-z0-9-]+)\b", title):
        num = match.group(1).strip().lower()
        if num.isdigit():
            num = num.lstrip("0") or "0"
        if num not in found:
            found.append(num)

    # 3. Look for standalone promo numbers like SWSH050, SVP001, SM201, XY123
    for match in re.finditer(r"\b(SWSH\d{3}|SVP\d{3}|SM\d{3}|XY\d{3}|BW\d{2}|DP\d{2}|HGSS\d{2})\b", title, re.IGNORECASE):
        num = match.group(1).strip().lower()
        if num not in found:
            found.append(num)

    # 4. Look for Galarian / Trainer Gallery patterns: GG01, TG01
    without_fractions = re.sub(r"[A-Za-z0-9-]+\s*/\s*[0-9A-Za-z]+", " ", title)
    for match in re.finditer(r"\b((?:TG|GG)\d{2})\b", without_fractions, re.IGNORECASE):
        num = match.group(1).strip().lower()
        if num not in found:
            found.append(num)

    return found


def extract_grade_from_title(title: str) -> ParsedGrade | None:
    """Extract authentic graded slab details (PSA, BGS, CGC, SGC)."""
    title = space_hyphens(title)
    # 1. PSA
    psa_match = RE_PSA_GRADE.search(title)
    if psa_match:
        whole, dec = psa_match.group(1), psa_match.group(2)
        return ParsedGrade(
            grading_company="PSA",
            grade=Decimal(f"{whole}.{dec or 0}"),
            qualifier="Gem Mint" if whole == "10" else None,
        )
    elif RE_PSA_AUTHENTIC.search(title):
        return ParsedGrade(grading_company="PSA", grade=None, is_authentic=True)

    # 2. BGS (Beckett)
    bgs_match = RE_BGS_GRADE.search(title)
    if bgs_match:
        whole, dec = bgs_match.group(1), bgs_match.group(2)
        return ParsedGrade(
            grading_company="BGS",
            grade=Decimal(f"{whole}.{dec or 0}"),
            qualifier="Pristine" if whole == "10" and (not dec or dec == "0") else None,
        )
    elif RE_BGS_AUTHENTIC.search(title):
        return ParsedGrade(grading_company="BGS", grade=None, is_authentic=True)

    # 3. CGC
    cgc_match = RE_CGC_GRADE.search(title)
    if cgc_match:
        return ParsedGrade(grading_company="CGC", grade=Decimal(f"{cgc_match.group(1)}.{cgc_match.group(2) or 0}"))
    elif RE_CGC_AUTHENTIC.search(title):
        return ParsedGrade(grading_company="CGC", grade=None, is_authentic=True)

    # 4. SGC
    sgc_match = RE_SGC_GRADE.search(title)
    if sgc_match:
        return ParsedGrade(grading_company="SGC", grade=Decimal(f"{sgc_match.group(1)}.{sgc_match.group(2) or 0}"))
    sgc_old = RE_SGC_OLD_SCALE.search(title)
    if sgc_old:
        val_str = sgc_old.group(1)
        if val_str in SGC_SCALE_MAP:
            return ParsedGrade(
                grading_company="SGC",
                grade=SGC_SCALE_MAP[val_str],
            )
    elif RE_SGC_AUTHENTIC.search(title):
        return ParsedGrade(grading_company="SGC", grade=None, is_authentic=True)

    tag_match = RE_TAG_GRADE.search(title)
    if tag_match:
        return ParsedGrade(grading_company="TAG", grade=Decimal(f"{tag_match.group(1)}.{tag_match.group(2) or 0}"))
    ace_match = RE_ACE_GRADE.search(title)
    if ace_match:
        return ParsedGrade(grading_company="ACE", grade=Decimal(f"{ace_match.group(1)}.0"))
    return None


def has_conflicting_grades(title: str) -> bool:
    """'CGC 9.5 = PSA 10' names two grades; neither can be trusted as the slab."""
    title = space_hyphens(title)
    grades = {(company, m.group(1), (m.group(2) if m.re.groups > 1 else None) or "0")
              for company, pattern in (("PSA", RE_PSA_GRADE), ("BGS", RE_BGS_GRADE), ("CGC", RE_CGC_GRADE),
                                       ("SGC", RE_SGC_GRADE), ("TAG", RE_TAG_GRADE), ("ACE", RE_ACE_GRADE))
              for m in pattern.finditer(title)}
    return len(grades) > 1


def extract_printing_from_title(title: str) -> str:
    """Extract printing variant from title."""
    title = space_hyphens(title)
    if RE_FIRST_EDITION.search(title):
        return "1st Edition"
    if RE_SHADOWLESS.search(title):
        return "Shadowless"
    if RE_REVERSE_HOLO.search(title):
        return "Reverse Holofoil"
    if RE_UNLIMITED.search(title):
        return "Unlimited"
    if re.search(r"\b(?:non[-\s]*(?:holo|foil)|normal)\b", title, re.IGNORECASE):
        return "Normal"
    if RE_HOLO.search(title):
        return "Holofoil"
    return "Standard"


def extract_raw_condition_from_title(title: str) -> str:
    """Extract raw card condition if present."""
    match = RE_RAW_CONDITION.search(title)
    if not match:
        return "Raw"
    token = match.group(1).lower()
    if "near" in token or token in ("nm", "nm-mint", "mint", "gem mint"):
        return "Near Mint"
    if "lightly" in token or token == "lp":
        return "Lightly Played"
    if "moderately" in token or token == "mp":
        return "Moderately Played"
    if "heavily" in token or token == "hp":
        return "Heavily Played"
    if "damaged" in token or token == "dmg":
        return "Damaged"
    return "Raw"


def parse_sealed_ebay_title(
    clean_title: str,
    target_card_name: str,
    target_set_name: str,
    *,
    is_target_japanese: bool = False,
) -> TitleMatchResult:
    """
    Parse an eBay listing title specifically for a sealed Pokémon merchandise item
    (Booster Box, ETB, Booster Bundle, Binder Collection, Case, Tin, Blister).
    """
    if not clean_title:
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.INSUFFICIENT_EVIDENCE.value,
        )

    # 1. Universal Hard Rejections
    if RE_ALTERED_AUTO.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.ALTERED_OR_AUTOGRAPH.value,
            details={"title": clean_title},
        )

    if RE_PROXY_FAKE.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.PROXY_OR_FAKE.value,
            details={"title": clean_title},
        )

    if RE_DIGITAL_CODE.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.DIGITAL_OR_CODE.value,
            details={"title": clean_title},
        )

    if RE_SEALED_QUANTITY.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.LOT_OR_BUNDLE.value,
            details={"title": clean_title},
        )

    if is_target_japanese:
        if RE_NON_JAPANESE_FOREIGN.search(clean_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.FOREIGN_LANGUAGE.value,
                details={"title": clean_title, "reason": "non_japanese_foreign_language"},
            )
    else:
        if RE_FOREIGN.search(clean_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.FOREIGN_LANGUAGE.value,
                details={"title": clean_title},
            )

    # 2. Sealed Noise / Empty / Opened / Removed Packs Rejections
    if RE_SEALED_EMPTY_OPENED.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.EMPTY_OR_OPENED.value,
            details={"title": clean_title},
        )

    # 3. Single Promo Card / Slab Extraction Rejection
    if RE_SINGLE_CARD_PROMO.search(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
            details={"reason": "single_card_promo_extraction", "title": clean_title},
        )
    if re.search(r"\b\d{1,3}/\d{2,3}\b", clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
            details={"reason": "fractional_card_number_in_sealed_title", "title": clean_title},
        )
    if extract_grade_from_title(clean_title) and "pack" not in target_card_name.lower():
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
            details={"reason": "graded_slab_matched_to_sealed_box", "title": clean_title},
        )

    # 4. Case vs Single Unit Differentiation
    target_is_case = bool(re.search(r"\bcases?\b", target_card_name, re.IGNORECASE))
    title_has_case = bool(re.search(r"\bcases?\b", clean_title, re.IGNORECASE))
    if target_is_case and not title_has_case:
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CASE_MISMATCH.value,
            details={"reason": "target_is_case_but_title_is_single", "target": target_card_name, "title": clean_title},
        )
    if not target_is_case and title_has_case:
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CASE_MISMATCH.value,
            details={"reason": "target_is_single_but_title_is_case", "target": target_card_name, "title": clean_title},
        )

    # 5. Product Form-Factor Matching
    lower_target = target_card_name.lower()
    lower_title = clean_title.lower()

    if "booster box" in lower_target:
        if not re.search(r"\b(booster\s*box|bb)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_box", "title": clean_title},
            )
        if re.search(r"\b(sleeved\s*(?:booster\s*)?packs?|pack\s*art|booster\s*art)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_box", "title": clean_title},
            )
        if re.search(r"\b(single\s*pack|1\s*pack|booster\s*bundle|blister|tin|etb|elite\s*trainer\s*box)\b", lower_title) and not re.search(r"\bbooster\s*box\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_box", "title": clean_title},
            )

    elif "elite trainer box" in lower_target or "etb" in lower_target:
        if not re.search(r"\b(elite\s*trainer\s*box|etb)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "etb", "title": clean_title},
            )
        target_is_pc = "pokemon center" in lower_target
        title_is_pc = bool(re.search(r"\b(pokemon\s*center|pc\s*etb)\b", lower_title))
        if target_is_pc and not title_is_pc:
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "pokemon_center_etb", "title": clean_title},
            )
        if not target_is_pc and title_is_pc:
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "standard_etb_not_pc", "title": clean_title},
            )

    elif "booster bundle" in lower_target or "bundle" in lower_target:
        if not re.search(r"\b(booster\s*bundle|bundle)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_bundle", "title": clean_title},
            )
        if re.search(r"\bbooster\s*box\b", lower_title) and "bundle" not in lower_title:
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_bundle", "title": clean_title},
            )

    elif "binder collection" in lower_target or "binder" in lower_target:
        if not re.search(r"\bbinder\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "binder", "title": clean_title},
            )

    elif "ultra premium" in lower_target or "upc" in lower_target:
        if not re.search(r"\b(ultra\s*premium|upc)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "upc", "title": clean_title},
            )

    elif "tin" in lower_target:
        if not re.search(r"\btin\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "tin", "title": clean_title},
            )

    elif "blister" in lower_target:
        if not re.search(r"\bblister\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "blister", "title": clean_title},
            )

    elif "booster pack" in lower_target:
        # A pack listing shares every set word with the box; only the form factor differs.
        if (not re.search(r"\bpack\b", lower_title)
                or re.search(r"\b(box|bundle|etb|blister|tin|collection)\b", lower_title)
                or re.search(r"\b(?:[2-9]|[1-9]\d)\s*(?:booster\s*)?packs?\b", lower_title)):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                details={"expected": "booster_pack", "title": clean_title},
            )

    else:
        target_words, title_words = normalize_tokens(target_card_name).split(), normalize_tokens(clean_title).split()
        for form in (("theme", "deck"), ("battle", "deck"), ("build", "battle"), ("premium", "collection")):
            if set(form) <= set(target_words) and not set(form) <= set(title_words):
                return TitleMatchResult(
                    status="rejected",
                    rejection_reason=RejectionReason.PRODUCT_TYPE_MISMATCH.value,
                    details={"expected": "_".join(form), "title": clean_title},
                )

    # 6. Set Identifier & Core Token Verification
    norm_title = normalize_tokens(clean_title)
    norm_set = normalize_tokens(target_set_name)
    generic_set_tokens = {"sv", "swsh", "sm", "xy", "bw", "dp", "series", "pokemon", "tcg", "set"}
    significant_set_tokens = [t for t in norm_set.split() if t not in generic_set_tokens and len(t) > 1]

    norm_target = normalize_tokens(target_card_name)
    generic_name_tokens = {"case", "collection", "box", "sealed", "pack", "packs", "pokemon", "tcg", "new", "edition"}
    significant_name_tokens = [t for t in norm_target.split() if t not in generic_name_tokens and len(t) > 1]

    # Required numeric identifiers (e.g. '151') must be in title
    all_significant = significant_name_tokens + significant_set_tokens
    for token in all_significant:
        if token.isdigit() and token not in norm_title.split():
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.SET_NAME_MISMATCH.value,
                details={"missing_numeric_identifier": token, "title": clean_title},
            )

    has_name_overlap = any(t in norm_title.split() for t in significant_name_tokens) if significant_name_tokens else True
    has_set_overlap = any(t in norm_title.split() for t in significant_set_tokens) if significant_set_tokens else True
    if not (has_name_overlap or has_set_overlap):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.SET_NAME_MISMATCH.value,
            details={"target_name": target_card_name, "set_name": target_set_name, "title": clean_title},
        )

    return TitleMatchResult(
        status="matched",
        is_graded=False,
        condition="Sealed",
        printing="Sealed",
        confidence=0.90,
        details={
            "product_type": "sealed",
            "target_name": target_card_name,
            "title": clean_title,
        },
    )


def parse_ebay_title(
    title: str,
    target_card_name: str,
    target_card_number: str,
    target_set_name: str,
    *,
    is_target_japanese: bool = False,
    is_target_sealed: bool = False,
    strict: bool = False,
    target_printed_total: int | None = None,
    conflicting_set_names: tuple[str, ...] = (),
) -> TitleMatchResult:
    """
    Parse an eBay listing title against a target canonical card or sealed product.
    
    Returns a TitleMatchResult with status 'matched', 'rejected', or 'uncertain'
    and full diagnostic audit details.
    """
    raw_title = (title or "").strip()
    clean_title = fold_accents(raw_title)
    if not clean_title:
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.INSUFFICIENT_EVIDENCE.value,
        )

    if strict:
        issue = strict_identity_issue(clean_title, target_card_number, target_set_name, target_printed_total,
                                      is_target_sealed, target_card_name, conflicting_set_names)
        if issue:
            return TitleMatchResult(status=issue[0], rejection_reason=issue[1])

    if is_target_sealed:
        return parse_sealed_ebay_title(
            space_hyphens(clean_title),
            target_card_name=fold_accents(target_card_name),
            target_set_name=target_set_name,
            is_target_japanese=is_target_japanese,
        )

    # 1. Hard Rejections on Negative Keywords, ignoring the target's own name and set
    keywords = space_hyphens(clean_title)
    for phrase in (extract_core_card_name(target_card_name), target_set_name):
        keywords = without_phrase(keywords, phrase)
    # A. Altered / Autographed
    if RE_ALTERED_AUTO.search(keywords):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.ALTERED_OR_AUTOGRAPH.value,
            details={"title": clean_title},
        )

    # B. Proxy / Fake
    if RE_PROXY_FAKE.search(keywords):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.PROXY_OR_FAKE.value,
            details={"title": clean_title},
        )

    # C. Merchandise / Sealed
    if RE_MERCHANDISE.search(keywords):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.MERCHANDISE_OR_SEALED.value,
            details={"title": clean_title},
        )

    if RE_NON_STANDARD_SIZE.search(keywords) and not RE_NON_STANDARD_SIZE.search(target_card_name):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.MERCHANDISE_OR_SEALED.value,
            details={"title": clean_title, "reason": "non_standard_size"},
        )

    # D. Lot / Bundle (exclude 'collection' if part of target set name)
    if RE_LOT_BUNDLE.search(keywords):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.LOT_OR_BUNDLE.value,
            details={"title": clean_title},
        )
    if re.search(r"\bcollection\b", clean_title, re.IGNORECASE):
        if "collection" not in target_set_name.lower():
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.LOT_OR_BUNDLE.value,
                details={"title": clean_title},
            )

    # E. Digital / Code Cards
    if RE_DIGITAL_CODE.search(keywords):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.DIGITAL_OR_CODE.value,
            details={"title": clean_title},
        )

    # F. Foreign language check
    if is_target_japanese:
        if RE_NON_JAPANESE_FOREIGN.search(clean_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.FOREIGN_LANGUAGE.value,
                details={"title": clean_title, "reason": "non_japanese_foreign_language"},
            )
        if re.search(r"\benglish\b", clean_title, re.IGNORECASE) and not RE_FOREIGN.search(clean_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.FOREIGN_LANGUAGE.value,
                details={"title": clean_title, "reason": "english_listing_for_japanese_card"},
            )
    else:
        if RE_FOREIGN.search(clean_title) or (RE_KANA_HANGUL.search(raw_title) and target_card_name.isascii()):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.FOREIGN_LANGUAGE.value,
                details={"title": clean_title},
            )

    # 2. Reject aspirational / hype grade titles on raw cards
    if RE_GRADE_HYPE.search(space_hyphens(clean_title)):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.GRADE_HYPE_OR_UNCERTAIN.value,
            details={"title": clean_title},
        )

    if RE_UNGRADED.search(clean_title) and extract_grade_from_title(clean_title):
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.GRADE_HYPE_OR_UNCERTAIN.value,
            details={"title": clean_title, "reason": "ungraded_title_mentions_grade"},
        )

    if has_conflicting_grades(clean_title):
        return TitleMatchResult(
            status="uncertain",
            rejection_reason=RejectionReason.GRADE_HYPE_OR_UNCERTAIN.value,
            details={"title": clean_title, "reason": "conflicting_grades"},
        )

    # 3. Card Name Matching
    norm_title = normalize_tokens(clean_title)
    core_target_name = extract_core_card_name(target_card_name)
    norm_core_name = normalize_tokens(core_target_name)

    # Core name tokens must all be present in title
    target_tokens = norm_core_name.split()
    if not target_tokens:
        return TitleMatchResult(
            status="uncertain",
            rejection_reason=RejectionReason.INSUFFICIENT_EVIDENCE.value,
            details={"reason": "target_name_has_no_ascii_tokens", "target_name": target_card_name},
        )
    for token in target_tokens:
        if token not in norm_title.split():
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
                details={"target_name": target_card_name, "core_name": core_target_name, "title": clean_title},
            )

    # Check for character prefixes that create distinct card entities:
    # e.g., "Dark Charizard", "Shining Charizard", "Light Charizard", "Radiant Charizard", "Blaine's Charizard"
    entity_prefixes = ["dark", "light", "shining", "radiant", "blaine s", "erika s", "brock s", "misty s", "giovanni s", "sabrina s", "koga s", "lt surge s",
                       "rocket s", "alolan", "galarian", "hisuian", "paldean", "mega", "m", "primal"]
    for prefix in entity_prefixes:
        # Check if the prefix appears immediately before or associated with the card name (not e.g. "lightly played")
        pattern = rf"\b{re.escape(prefix)}\s+{re.escape(target_tokens[0])}\b"
        if re.search(pattern, norm_title) and not re.search(pattern, norm_core_name):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
                details={"disallowed_prefix": prefix, "target_name": target_card_name, "title": clean_title},
            )

    # Variants the catalog lists separately under the same name, number and set
    qualifiers = normalize_tokens(" ".join(re.findall(r"[(\[]([^)\]]*)[)\]]", target_card_name))).split()
    title_variants = VARIANT_TOKENS & set(norm_title.split())
    target_variants = VARIANT_TOKENS & set(qualifiers)
    if target_variants - title_variants:
        return TitleMatchResult(
            status="uncertain",
            rejection_reason=RejectionReason.INSUFFICIENT_EVIDENCE.value,
            details={"reason": "variant_unconfirmed", "missing": sorted(target_variants - title_variants)},
        )
    unexpected = title_variants - target_variants - set(normalize_tokens(f"{target_card_name} {target_set_name}").split())
    if unexpected:
        return TitleMatchResult(
            status="rejected",
            rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
            details={"rejected_variant": sorted(unexpected), "title": clean_title},
        )

    # Variant specific constraints (Master Ball, Poke Ball, Mirror Holofoil)
    lower_target = fold_accents(target_card_name).lower()
    lower_title = space_hyphens(clean_title).lower()
    if "master ball" in lower_target:
        if not re.search(r"\bmaster\s*ball\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
                details={"expected_variant": "master_ball", "title": clean_title},
            )
    elif "poke ball" in lower_target:
        if not re.search(r"\b(poke\s*ball|pokeball)\b", lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
                details={"expected_variant": "poke_ball", "title": clean_title},
            )
    else:
        # Standard card: reject if the listing explicitly claims to be a ball-pattern variant
        if re.search(r"\bmaster\s*ball\b", lower_title) or RE_BALL_PATTERN.search(lower_title):
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NAME_MISMATCH.value,
                details={"rejected_variant": "title_is_ball_pattern_but_target_is_standard", "title": clean_title},
            )

    # 4. Card Number Verification
    expected_number = normalize_card_number(target_card_number)
    extracted_numbers = title_numbers(clean_title, target_set_name)

    if extracted_numbers:
        if expected_number not in extracted_numbers:
            return TitleMatchResult(
                status="rejected",
                rejection_reason=RejectionReason.CARD_NUMBER_MISMATCH.value,
                details={"expected_number": expected_number, "found_numbers": extracted_numbers},
            )
        matched_number = expected_number
    else:
        # If no explicit number pattern found, check if number appears as lone word
        if expected_number.isdigit() and expected_number in norm_title.split():
            matched_number = expected_number
        elif expected_number.lower() in norm_title.split():
            matched_number = expected_number
        else:
            matched_number = None

    # 5. Extract Grade or Raw Condition
    parsed_grade = extract_grade_from_title(clean_title)
    printing = extract_printing_from_title(clean_title)

    if parsed_grade:
        return TitleMatchResult(
            status="matched",
            is_graded=True,
            grading_company=parsed_grade.grading_company,
            grade=parsed_grade.grade,
            printing=printing,
            extracted_number=matched_number,
            confidence=0.95 if matched_number else 0.85,
            details={
                "slab": parsed_grade.grading_company,
                "grade": str(parsed_grade.grade) if parsed_grade.grade is not None else "Authentic",
                "qualifier": parsed_grade.qualifier,
            },
        )

    if RE_GRADING_MARKER.search(clean_title) and not RE_UNGRADED.search(clean_title):
        return TitleMatchResult(
            status="uncertain",
            rejection_reason=RejectionReason.GRADE_HYPE_OR_UNCERTAIN.value,
            details={"title": clean_title, "reason": "grading_marker_without_parsed_grade"},
        )

    # Raw card match
    raw_condition = extract_raw_condition_from_title(clean_title)
    return TitleMatchResult(
        status="matched",
        is_graded=False,
        condition=raw_condition,
        printing=printing,
        extracted_number=matched_number,
        confidence=0.90 if matched_number else 0.80,
        details={"condition": raw_condition, "printing": printing},
    )


def title_numbers(title: str, set_name: str) -> list[str]:
    """Numbers in a title; promo sets are catalogued as '050' but sold as 'SVP050'."""
    found = extract_numbers_from_title(title)
    if "promo" in set_name.lower():
        found += [RE_PROMO_PREFIX.sub("", n) for n in found if RE_PROMO_PREFIX.match(n)]
    return found


def strict_identity_issue(title: str, number: str, set_name: str,
                          printed_total: int | None, sealed: bool = False, card_name: str = "",
                          conflicting_set_names: tuple[str, ...] = ()):
    """Require positive identity evidence; never use a slab grade as a card number."""
    if re.search(r"\b(choose|pick|select)\s+(your|a|the)|\byou\s+choose\b", title, re.I):
        return "rejected", "multi_product_offer"
    title = fold_accents(title)
    normalized = normalize_tokens(title)
    set_tokens = set_core_tokens(set_name)
    if not set_tokens or not all(token in normalized.split() for token in set_tokens):
        return "uncertain", "set_identity_unconfirmed"
    for other in conflicting_set_names:
        other_tokens = set_core_tokens(other)
        if other_tokens and re.search(r"\b" + r"[\W_]+".join(map(re.escape, other_tokens)) + r"\b(?!\s*/)", title, re.I):
            return "rejected", "set_name_mismatch"
    if sealed:
        return None
    target_name = normalize_tokens(extract_core_card_name(card_name))
    for suffix in ("ex", "gx", "v", "vmax", "vstar", "lv x", "break", "prime"):
        if target_name and re.search(rf"\b{re.escape(target_name)}\s+{suffix}\b", normalized) and not target_name.endswith(" " + suffix):
            return "rejected", "card_name_mismatch"
    # Remove grading expressions before searching numeric identity.
    identity = RE_GRADE_EXPRESSION.sub(" ", re.sub(r"\b(PSA|BGS|CGC|SGC|TAG|ACE|Beckett)-(?=\d)", r"\1 ", title, flags=re.I))
    expected = normalize_card_number(number)
    found = title_numbers(identity, set_name)
    # A bare number counts only if the set name does not already account for it:
    # "Blastoise Base Set 2" says nothing about card #2.
    loose = [normalize_card_number(t) for t in normalize_tokens(identity).split()]
    for token in set_tokens:
        if token.isdigit() and normalize_card_number(token) in loose:
            loose.remove(normalize_card_number(token))
    if not expected or (expected not in found and expected not in loose):
        return ("rejected", "card_number_mismatch") if found else ("uncertain", "card_number_unconfirmed")
    fractions = [(normalize_card_number(n), normalize_card_number(d)) for n, d in RE_NUMBER_FRACTION.findall(identity)
                 if n.lower() not in NOT_A_NUMBER]
    expected_total = str(number).split("/", 1)[1] if "/" in str(number) else str(printed_total or "")
    if expected_total and any(d != normalize_card_number(expected_total) for _, d in fractions):
        return "rejected", "card_number_denominator_mismatch"
    if len({n for n, _ in fractions}) > 1:
        return "rejected", "multi_product_offer"
    return None


def is_sealed_product(name: str) -> bool:
    """Identify packaging explicitly; missing rarity alone does not imply sealed."""
    return bool(re.search(r"\b(booster (?:box|pack|bundle)|elite trainer box|etb|tin|blister|collection box|premium collection|sealed case|build.*battle|theme deck|battle deck)\b", name, re.I))


def conflicting_set_names(set_name: str, all_set_names) -> tuple[str, ...]:
    """Set names that contain every target-set token plus more (e.g. 'Base Set 2' for 'Base Set')."""
    target = set(set_core_tokens(set_name))
    return tuple(n for n in all_set_names if target and target < set(set_core_tokens(n)))


def same_set(value: str, set_name: str) -> bool:
    """Compare a seller's set field with the catalog, ignoring codes and era labels."""
    left, right = set_core_tokens(value), set_core_tokens(set_name)
    if left == right:
        return True
    left, right = ({t for t in tokens if t not in ERA_TOKENS and not re.fullmatch(r"(?:sv|swsh|sm|xy|me)\d+[a-z]?", t)}
                   for tokens in (left, right))
    # Generic leftovers cannot tell "Sword & Shield Base Set" from "Base Set".
    return bool(left) and left == right and not left <= GENERIC_SET_TOKENS


def image_number_matches(text: str, number: str, printed_total: int | None):
    """OCR identity evidence shares the title parser's number normalization."""
    numbers = extract_numbers_from_title(text)
    expected = normalize_card_number(number)
    expected_total = str(number).split("/", 1)[1] if "/" in str(number) else str(printed_total or "")
    fractions = RE_NUMBER_FRACTION.findall(text)
    if expected_total and fractions and not any(normalize_card_number(n) == expected and normalize_card_number(d) == normalize_card_number(expected_total) for n, d in fractions):
        return "rejected", "image_card_number_mismatch", numbers
    if numbers and expected not in numbers:
        return "rejected", "image_card_number_mismatch", numbers
    if expected not in numbers:
        return "uncertain", "image_identifier_unreadable", numbers
    return "matched", "artwork_and_number_match", numbers


def listing_specifics_issue(item: dict, number: str, set_name: str, result: TitleMatchResult, japanese=False):
    """Check structured evidence when present; missing fields confer no assurance."""
    if item.get("itemGroupType") or item.get("itemGroupHref"):
        return "multi_product_offer"
    options = item.get("buyingOptions") or []
    if "AUCTION" in options:
        return "auction_not_comparable_asking_price"
    aspects = {normalize_tokens(str(x.get("name", ""))): str(x.get("value", ""))
               for x in (item.get("localizedAspects") or []) if isinstance(x, dict)}
    if aspects.get("card number") and normalize_card_number(aspects["card number"]) != normalize_card_number(number):
        return "item_specifics_number_conflict"
    if aspects.get("set") and not same_set(aspects["set"], set_name):
        return "item_specifics_set_conflict"
    language = aspects.get("language", "").lower()
    if language and language != ("japanese" if japanese else "english"):
        return "item_specifics_language_conflict"
    graded = aspects.get("graded", "").lower()
    if (graded == "yes" and not result.is_graded) or (graded == "no" and result.is_graded):
        return "item_specifics_grade_conflict"
    condition = str(item.get("condition", "")).lower()
    if (condition == "graded" and not result.is_graded) or (condition == "ungraded" and result.is_graded):
        return "item_specifics_grade_conflict"
    return None
