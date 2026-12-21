import type { PokedexEntry } from "@/types/pokemon";

const POKEDEX_RAW: Omit<PokedexEntry, "artwork" | "sprite">[] = [
  {
    "id": 1,
    "name": "Bulbasaur",
    "slug": "bulbasaur",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 2,
    "name": "Ivysaur",
    "slug": "ivysaur",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 3,
    "name": "Venusaur",
    "slug": "venusaur",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 4,
    "name": "Charmander",
    "slug": "charmander",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 5,
    "name": "Charmeleon",
    "slug": "charmeleon",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 6,
    "name": "Charizard",
    "slug": "charizard",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 7,
    "name": "Squirtle",
    "slug": "squirtle",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 8,
    "name": "Wartortle",
    "slug": "wartortle",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 9,
    "name": "Blastoise",
    "slug": "blastoise",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 10,
    "name": "Caterpie",
    "slug": "caterpie",
    "types": [
      "bug"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 11,
    "name": "Metapod",
    "slug": "metapod",
    "types": [
      "bug"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 12,
    "name": "Butterfree",
    "slug": "butterfree",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 13,
    "name": "Weedle",
    "slug": "weedle",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 14,
    "name": "Kakuna",
    "slug": "kakuna",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 15,
    "name": "Beedrill",
    "slug": "beedrill",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 16,
    "name": "Pidgey",
    "slug": "pidgey",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 17,
    "name": "Pidgeotto",
    "slug": "pidgeotto",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 18,
    "name": "Pidgeot",
    "slug": "pidgeot",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 19,
    "name": "Rattata",
    "slug": "rattata",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 20,
    "name": "Raticate",
    "slug": "raticate",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 21,
    "name": "Spearow",
    "slug": "spearow",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 22,
    "name": "Fearow",
    "slug": "fearow",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 23,
    "name": "Ekans",
    "slug": "ekans",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 24,
    "name": "Arbok",
    "slug": "arbok",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 25,
    "name": "Pikachu",
    "slug": "pikachu",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 26,
    "name": "Raichu",
    "slug": "raichu",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 27,
    "name": "Sandshrew",
    "slug": "sandshrew",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 28,
    "name": "Sandslash",
    "slug": "sandslash",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 29,
    "name": "Nidoran \u2640",
    "slug": "nidoran-f",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 30,
    "name": "Nidorina",
    "slug": "nidorina",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 31,
    "name": "Nidoqueen",
    "slug": "nidoqueen",
    "types": [
      "poison",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 32,
    "name": "Nidoran \u2642",
    "slug": "nidoran-m",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 33,
    "name": "Nidorino",
    "slug": "nidorino",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 34,
    "name": "Nidoking",
    "slug": "nidoking",
    "types": [
      "poison",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 35,
    "name": "Clefairy",
    "slug": "clefairy",
    "types": [
      "fairy"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 36,
    "name": "Clefable",
    "slug": "clefable",
    "types": [
      "fairy"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 37,
    "name": "Vulpix",
    "slug": "vulpix",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 38,
    "name": "Ninetales",
    "slug": "ninetales",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 39,
    "name": "Jigglypuff",
    "slug": "jigglypuff",
    "types": [
      "normal",
      "fairy"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 40,
    "name": "Wigglytuff",
    "slug": "wigglytuff",
    "types": [
      "normal",
      "fairy"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 41,
    "name": "Zubat",
    "slug": "zubat",
    "types": [
      "poison",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 42,
    "name": "Golbat",
    "slug": "golbat",
    "types": [
      "poison",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 43,
    "name": "Oddish",
    "slug": "oddish",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 44,
    "name": "Gloom",
    "slug": "gloom",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 45,
    "name": "Vileplume",
    "slug": "vileplume",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 46,
    "name": "Paras",
    "slug": "paras",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 47,
    "name": "Parasect",
    "slug": "parasect",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 48,
    "name": "Venonat",
    "slug": "venonat",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 49,
    "name": "Venomoth",
    "slug": "venomoth",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 50,
    "name": "Diglett",
    "slug": "diglett",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 51,
    "name": "Dugtrio",
    "slug": "dugtrio",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 52,
    "name": "Meowth",
    "slug": "meowth",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 53,
    "name": "Persian",
    "slug": "persian",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 54,
    "name": "Psyduck",
    "slug": "psyduck",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 55,
    "name": "Golduck",
    "slug": "golduck",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 56,
    "name": "Mankey",
    "slug": "mankey",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 57,
    "name": "Primeape",
    "slug": "primeape",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 58,
    "name": "Growlithe",
    "slug": "growlithe",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 59,
    "name": "Arcanine",
    "slug": "arcanine",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 60,
    "name": "Poliwag",
    "slug": "poliwag",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 61,
    "name": "Poliwhirl",
    "slug": "poliwhirl",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 62,
    "name": "Poliwrath",
    "slug": "poliwrath",
    "types": [
      "water",
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 63,
    "name": "Abra",
    "slug": "abra",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 64,
    "name": "Kadabra",
    "slug": "kadabra",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 65,
    "name": "Alakazam",
    "slug": "alakazam",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 66,
    "name": "Machop",
    "slug": "machop",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 67,
    "name": "Machoke",
    "slug": "machoke",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 68,
    "name": "Machamp",
    "slug": "machamp",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 69,
    "name": "Bellsprout",
    "slug": "bellsprout",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 70,
    "name": "Weepinbell",
    "slug": "weepinbell",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 71,
    "name": "Victreebel",
    "slug": "victreebel",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 72,
    "name": "Tentacool",
    "slug": "tentacool",
    "types": [
      "water",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 73,
    "name": "Tentacruel",
    "slug": "tentacruel",
    "types": [
      "water",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 74,
    "name": "Geodude",
    "slug": "geodude",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 75,
    "name": "Graveler",
    "slug": "graveler",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 76,
    "name": "Golem",
    "slug": "golem",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 77,
    "name": "Ponyta",
    "slug": "ponyta",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 78,
    "name": "Rapidash",
    "slug": "rapidash",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 79,
    "name": "Slowpoke",
    "slug": "slowpoke",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 80,
    "name": "Slowbro",
    "slug": "slowbro",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 81,
    "name": "Magnemite",
    "slug": "magnemite",
    "types": [
      "electric",
      "steel"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 82,
    "name": "Magneton",
    "slug": "magneton",
    "types": [
      "electric",
      "steel"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 83,
    "name": "Farfetch'd",
    "slug": "farfetchd",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 84,
    "name": "Doduo",
    "slug": "doduo",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 85,
    "name": "Dodrio",
    "slug": "dodrio",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 86,
    "name": "Seel",
    "slug": "seel",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 87,
    "name": "Dewgong",
    "slug": "dewgong",
    "types": [
      "water",
      "ice"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 88,
    "name": "Grimer",
    "slug": "grimer",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 89,
    "name": "Muk",
    "slug": "muk",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 90,
    "name": "Shellder",
    "slug": "shellder",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 91,
    "name": "Cloyster",
    "slug": "cloyster",
    "types": [
      "water",
      "ice"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 92,
    "name": "Gastly",
    "slug": "gastly",
    "types": [
      "ghost",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 93,
    "name": "Haunter",
    "slug": "haunter",
    "types": [
      "ghost",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 94,
    "name": "Gengar",
    "slug": "gengar",
    "types": [
      "ghost",
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 95,
    "name": "Onix",
    "slug": "onix",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 96,
    "name": "Drowzee",
    "slug": "drowzee",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 97,
    "name": "Hypno",
    "slug": "hypno",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 98,
    "name": "Krabby",
    "slug": "krabby",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 99,
    "name": "Kingler",
    "slug": "kingler",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 100,
    "name": "Voltorb",
    "slug": "voltorb",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 101,
    "name": "Electrode",
    "slug": "electrode",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 102,
    "name": "Exeggcute",
    "slug": "exeggcute",
    "types": [
      "grass",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 103,
    "name": "Exeggutor",
    "slug": "exeggutor",
    "types": [
      "grass",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 104,
    "name": "Cubone",
    "slug": "cubone",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 105,
    "name": "Marowak",
    "slug": "marowak",
    "types": [
      "ground"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 106,
    "name": "Hitmonlee",
    "slug": "hitmonlee",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 107,
    "name": "Hitmonchan",
    "slug": "hitmonchan",
    "types": [
      "fighting"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 108,
    "name": "Lickitung",
    "slug": "lickitung",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 109,
    "name": "Koffing",
    "slug": "koffing",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 110,
    "name": "Weezing",
    "slug": "weezing",
    "types": [
      "poison"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 111,
    "name": "Rhyhorn",
    "slug": "rhyhorn",
    "types": [
      "ground",
      "rock"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 112,
    "name": "Rhydon",
    "slug": "rhydon",
    "types": [
      "ground",
      "rock"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 113,
    "name": "Chansey",
    "slug": "chansey",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 114,
    "name": "Tangela",
    "slug": "tangela",
    "types": [
      "grass"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 115,
    "name": "Kangaskhan",
    "slug": "kangaskhan",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 116,
    "name": "Horsea",
    "slug": "horsea",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 117,
    "name": "Seadra",
    "slug": "seadra",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 118,
    "name": "Goldeen",
    "slug": "goldeen",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 119,
    "name": "Seaking",
    "slug": "seaking",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 120,
    "name": "Staryu",
    "slug": "staryu",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 121,
    "name": "Starmie",
    "slug": "starmie",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 122,
    "name": "Mr. Mime",
    "slug": "mr-mime",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 123,
    "name": "Scyther",
    "slug": "scyther",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 124,
    "name": "Jynx",
    "slug": "jynx",
    "types": [
      "ice",
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 125,
    "name": "Electabuzz",
    "slug": "electabuzz",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 126,
    "name": "Magmar",
    "slug": "magmar",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 127,
    "name": "Pinsir",
    "slug": "pinsir",
    "types": [
      "bug"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 128,
    "name": "Tauros",
    "slug": "tauros",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 129,
    "name": "Magikarp",
    "slug": "magikarp",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 130,
    "name": "Gyarados",
    "slug": "gyarados",
    "types": [
      "water",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 131,
    "name": "Lapras",
    "slug": "lapras",
    "types": [
      "water",
      "ice"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 132,
    "name": "Ditto",
    "slug": "ditto",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 133,
    "name": "Eevee",
    "slug": "eevee",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 134,
    "name": "Vaporeon",
    "slug": "vaporeon",
    "types": [
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 135,
    "name": "Jolteon",
    "slug": "jolteon",
    "types": [
      "electric"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 136,
    "name": "Flareon",
    "slug": "flareon",
    "types": [
      "fire"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 137,
    "name": "Porygon",
    "slug": "porygon",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 138,
    "name": "Omanyte",
    "slug": "omanyte",
    "types": [
      "rock",
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 139,
    "name": "Omastar",
    "slug": "omastar",
    "types": [
      "rock",
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 140,
    "name": "Kabuto",
    "slug": "kabuto",
    "types": [
      "rock",
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 141,
    "name": "Kabutops",
    "slug": "kabutops",
    "types": [
      "rock",
      "water"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 142,
    "name": "Aerodactyl",
    "slug": "aerodactyl",
    "types": [
      "rock",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 143,
    "name": "Snorlax",
    "slug": "snorlax",
    "types": [
      "normal"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 144,
    "name": "Articuno",
    "slug": "articuno",
    "types": [
      "ice",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 145,
    "name": "Zapdos",
    "slug": "zapdos",
    "types": [
      "electric",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 146,
    "name": "Moltres",
    "slug": "moltres",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 147,
    "name": "Dratini",
    "slug": "dratini",
    "types": [
      "dragon"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 148,
    "name": "Dragonair",
    "slug": "dragonair",
    "types": [
      "dragon"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 149,
    "name": "Dragonite",
    "slug": "dragonite",
    "types": [
      "dragon",
      "flying"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 150,
    "name": "Mewtwo",
    "slug": "mewtwo",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 151,
    "name": "Mew",
    "slug": "mew",
    "types": [
      "psychic"
    ],
    "generation": 1,
    "region": "Kanto"
  },
  {
    "id": 152,
    "name": "Chikorita",
    "slug": "chikorita",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 153,
    "name": "Bayleef",
    "slug": "bayleef",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 154,
    "name": "Meganium",
    "slug": "meganium",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 155,
    "name": "Cyndaquil",
    "slug": "cyndaquil",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 156,
    "name": "Quilava",
    "slug": "quilava",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 157,
    "name": "Typhlosion",
    "slug": "typhlosion",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 158,
    "name": "Totodile",
    "slug": "totodile",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 159,
    "name": "Croconaw",
    "slug": "croconaw",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 160,
    "name": "Feraligatr",
    "slug": "feraligatr",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 161,
    "name": "Sentret",
    "slug": "sentret",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 162,
    "name": "Furret",
    "slug": "furret",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 163,
    "name": "Hoothoot",
    "slug": "hoothoot",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 164,
    "name": "Noctowl",
    "slug": "noctowl",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 165,
    "name": "Ledyba",
    "slug": "ledyba",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 166,
    "name": "Ledian",
    "slug": "ledian",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 167,
    "name": "Spinarak",
    "slug": "spinarak",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 168,
    "name": "Ariados",
    "slug": "ariados",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 169,
    "name": "Crobat",
    "slug": "crobat",
    "types": [
      "poison",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 170,
    "name": "Chinchou",
    "slug": "chinchou",
    "types": [
      "water",
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 171,
    "name": "Lanturn",
    "slug": "lanturn",
    "types": [
      "water",
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 172,
    "name": "Pichu",
    "slug": "pichu",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 173,
    "name": "Cleffa",
    "slug": "cleffa",
    "types": [
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 174,
    "name": "Igglybuff",
    "slug": "igglybuff",
    "types": [
      "normal",
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 175,
    "name": "Togepi",
    "slug": "togepi",
    "types": [
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 176,
    "name": "Togetic",
    "slug": "togetic",
    "types": [
      "fairy",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 177,
    "name": "Natu",
    "slug": "natu",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 178,
    "name": "Xatu",
    "slug": "xatu",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 179,
    "name": "Mareep",
    "slug": "mareep",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 180,
    "name": "Flaaffy",
    "slug": "flaaffy",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 181,
    "name": "Ampharos",
    "slug": "ampharos",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 182,
    "name": "Bellossom",
    "slug": "bellossom",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 183,
    "name": "Marill",
    "slug": "marill",
    "types": [
      "water",
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 184,
    "name": "Azumarill",
    "slug": "azumarill",
    "types": [
      "water",
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 185,
    "name": "Sudowoodo",
    "slug": "sudowoodo",
    "types": [
      "rock"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 186,
    "name": "Politoed",
    "slug": "politoed",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 187,
    "name": "Hoppip",
    "slug": "hoppip",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 188,
    "name": "Skiploom",
    "slug": "skiploom",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 189,
    "name": "Jumpluff",
    "slug": "jumpluff",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 190,
    "name": "Aipom",
    "slug": "aipom",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 191,
    "name": "Sunkern",
    "slug": "sunkern",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 192,
    "name": "Sunflora",
    "slug": "sunflora",
    "types": [
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 193,
    "name": "Yanma",
    "slug": "yanma",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 194,
    "name": "Wooper",
    "slug": "wooper",
    "types": [
      "water",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 195,
    "name": "Quagsire",
    "slug": "quagsire",
    "types": [
      "water",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 196,
    "name": "Espeon",
    "slug": "espeon",
    "types": [
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 197,
    "name": "Umbreon",
    "slug": "umbreon",
    "types": [
      "dark"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 198,
    "name": "Murkrow",
    "slug": "murkrow",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 199,
    "name": "Slowking",
    "slug": "slowking",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 200,
    "name": "Misdreavus",
    "slug": "misdreavus",
    "types": [
      "ghost"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 201,
    "name": "Unown",
    "slug": "unown",
    "types": [
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 202,
    "name": "Wobbuffet",
    "slug": "wobbuffet",
    "types": [
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 203,
    "name": "Girafarig",
    "slug": "girafarig",
    "types": [
      "normal",
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 204,
    "name": "Pineco",
    "slug": "pineco",
    "types": [
      "bug"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 205,
    "name": "Forretress",
    "slug": "forretress",
    "types": [
      "bug",
      "steel"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 206,
    "name": "Dunsparce",
    "slug": "dunsparce",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 207,
    "name": "Gligar",
    "slug": "gligar",
    "types": [
      "ground",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 208,
    "name": "Steelix",
    "slug": "steelix",
    "types": [
      "steel",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 209,
    "name": "Snubbull",
    "slug": "snubbull",
    "types": [
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 210,
    "name": "Granbull",
    "slug": "granbull",
    "types": [
      "fairy"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 211,
    "name": "Qwilfish",
    "slug": "qwilfish",
    "types": [
      "water",
      "poison"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 212,
    "name": "Scizor",
    "slug": "scizor",
    "types": [
      "bug",
      "steel"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 213,
    "name": "Shuckle",
    "slug": "shuckle",
    "types": [
      "bug",
      "rock"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 214,
    "name": "Heracross",
    "slug": "heracross",
    "types": [
      "bug",
      "fighting"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 215,
    "name": "Sneasel",
    "slug": "sneasel",
    "types": [
      "dark",
      "ice"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 216,
    "name": "Teddiursa",
    "slug": "teddiursa",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 217,
    "name": "Ursaring",
    "slug": "ursaring",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 218,
    "name": "Slugma",
    "slug": "slugma",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 219,
    "name": "Magcargo",
    "slug": "magcargo",
    "types": [
      "fire",
      "rock"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 220,
    "name": "Swinub",
    "slug": "swinub",
    "types": [
      "ice",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 221,
    "name": "Piloswine",
    "slug": "piloswine",
    "types": [
      "ice",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 222,
    "name": "Corsola",
    "slug": "corsola",
    "types": [
      "water",
      "rock"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 223,
    "name": "Remoraid",
    "slug": "remoraid",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 224,
    "name": "Octillery",
    "slug": "octillery",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 225,
    "name": "Delibird",
    "slug": "delibird",
    "types": [
      "ice",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 226,
    "name": "Mantine",
    "slug": "mantine",
    "types": [
      "water",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 227,
    "name": "Skarmory",
    "slug": "skarmory",
    "types": [
      "steel",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 228,
    "name": "Houndour",
    "slug": "houndour",
    "types": [
      "dark",
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 229,
    "name": "Houndoom",
    "slug": "houndoom",
    "types": [
      "dark",
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 230,
    "name": "Kingdra",
    "slug": "kingdra",
    "types": [
      "water",
      "dragon"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 231,
    "name": "Phanpy",
    "slug": "phanpy",
    "types": [
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 232,
    "name": "Donphan",
    "slug": "donphan",
    "types": [
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 233,
    "name": "Porygon2",
    "slug": "porygon2",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 234,
    "name": "Stantler",
    "slug": "stantler",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 235,
    "name": "Smeargle",
    "slug": "smeargle",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 236,
    "name": "Tyrogue",
    "slug": "tyrogue",
    "types": [
      "fighting"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 237,
    "name": "Hitmontop",
    "slug": "hitmontop",
    "types": [
      "fighting"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 238,
    "name": "Smoochum",
    "slug": "smoochum",
    "types": [
      "ice",
      "psychic"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 239,
    "name": "Elekid",
    "slug": "elekid",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 240,
    "name": "Magby",
    "slug": "magby",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 241,
    "name": "Miltank",
    "slug": "miltank",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 242,
    "name": "Blissey",
    "slug": "blissey",
    "types": [
      "normal"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 243,
    "name": "Raikou",
    "slug": "raikou",
    "types": [
      "electric"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 244,
    "name": "Entei",
    "slug": "entei",
    "types": [
      "fire"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 245,
    "name": "Suicune",
    "slug": "suicune",
    "types": [
      "water"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 246,
    "name": "Larvitar",
    "slug": "larvitar",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 247,
    "name": "Pupitar",
    "slug": "pupitar",
    "types": [
      "rock",
      "ground"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 248,
    "name": "Tyranitar",
    "slug": "tyranitar",
    "types": [
      "rock",
      "dark"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 249,
    "name": "Lugia",
    "slug": "lugia",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 250,
    "name": "Ho-Oh",
    "slug": "ho-oh",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 251,
    "name": "Celebi",
    "slug": "celebi",
    "types": [
      "psychic",
      "grass"
    ],
    "generation": 2,
    "region": "Johto"
  },
  {
    "id": 252,
    "name": "Treecko",
    "slug": "treecko",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 253,
    "name": "Grovyle",
    "slug": "grovyle",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 254,
    "name": "Sceptile",
    "slug": "sceptile",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 255,
    "name": "Torchic",
    "slug": "torchic",
    "types": [
      "fire"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 256,
    "name": "Combusken",
    "slug": "combusken",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 257,
    "name": "Blaziken",
    "slug": "blaziken",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 258,
    "name": "Mudkip",
    "slug": "mudkip",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 259,
    "name": "Marshtomp",
    "slug": "marshtomp",
    "types": [
      "water",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 260,
    "name": "Swampert",
    "slug": "swampert",
    "types": [
      "water",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 261,
    "name": "Poochyena",
    "slug": "poochyena",
    "types": [
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 262,
    "name": "Mightyena",
    "slug": "mightyena",
    "types": [
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 263,
    "name": "Zigzagoon",
    "slug": "zigzagoon",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 264,
    "name": "Linoone",
    "slug": "linoone",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 265,
    "name": "Wurmple",
    "slug": "wurmple",
    "types": [
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 266,
    "name": "Silcoon",
    "slug": "silcoon",
    "types": [
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 267,
    "name": "Beautifly",
    "slug": "beautifly",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 268,
    "name": "Cascoon",
    "slug": "cascoon",
    "types": [
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 269,
    "name": "Dustox",
    "slug": "dustox",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 270,
    "name": "Lotad",
    "slug": "lotad",
    "types": [
      "water",
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 271,
    "name": "Lombre",
    "slug": "lombre",
    "types": [
      "water",
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 272,
    "name": "Ludicolo",
    "slug": "ludicolo",
    "types": [
      "water",
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 273,
    "name": "Seedot",
    "slug": "seedot",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 274,
    "name": "Nuzleaf",
    "slug": "nuzleaf",
    "types": [
      "grass",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 275,
    "name": "Shiftry",
    "slug": "shiftry",
    "types": [
      "grass",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 276,
    "name": "Taillow",
    "slug": "taillow",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 277,
    "name": "Swellow",
    "slug": "swellow",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 278,
    "name": "Wingull",
    "slug": "wingull",
    "types": [
      "water",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 279,
    "name": "Pelipper",
    "slug": "pelipper",
    "types": [
      "water",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 280,
    "name": "Ralts",
    "slug": "ralts",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 281,
    "name": "Kirlia",
    "slug": "kirlia",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 282,
    "name": "Gardevoir",
    "slug": "gardevoir",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 283,
    "name": "Surskit",
    "slug": "surskit",
    "types": [
      "bug",
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 284,
    "name": "Masquerain",
    "slug": "masquerain",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 285,
    "name": "Shroomish",
    "slug": "shroomish",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 286,
    "name": "Breloom",
    "slug": "breloom",
    "types": [
      "grass",
      "fighting"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 287,
    "name": "Slakoth",
    "slug": "slakoth",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 288,
    "name": "Vigoroth",
    "slug": "vigoroth",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 289,
    "name": "Slaking",
    "slug": "slaking",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 290,
    "name": "Nincada",
    "slug": "nincada",
    "types": [
      "bug",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 291,
    "name": "Ninjask",
    "slug": "ninjask",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 292,
    "name": "Shedinja",
    "slug": "shedinja",
    "types": [
      "bug",
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 293,
    "name": "Whismur",
    "slug": "whismur",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 294,
    "name": "Loudred",
    "slug": "loudred",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 295,
    "name": "Exploud",
    "slug": "exploud",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 296,
    "name": "Makuhita",
    "slug": "makuhita",
    "types": [
      "fighting"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 297,
    "name": "Hariyama",
    "slug": "hariyama",
    "types": [
      "fighting"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 298,
    "name": "Azurill",
    "slug": "azurill",
    "types": [
      "normal",
      "fairy"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 299,
    "name": "Nosepass",
    "slug": "nosepass",
    "types": [
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 300,
    "name": "Skitty",
    "slug": "skitty",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 301,
    "name": "Delcatty",
    "slug": "delcatty",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 302,
    "name": "Sableye",
    "slug": "sableye",
    "types": [
      "dark",
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 303,
    "name": "Mawile",
    "slug": "mawile",
    "types": [
      "steel",
      "fairy"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 304,
    "name": "Aron",
    "slug": "aron",
    "types": [
      "steel",
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 305,
    "name": "Lairon",
    "slug": "lairon",
    "types": [
      "steel",
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 306,
    "name": "Aggron",
    "slug": "aggron",
    "types": [
      "steel",
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 307,
    "name": "Meditite",
    "slug": "meditite",
    "types": [
      "fighting",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 308,
    "name": "Medicham",
    "slug": "medicham",
    "types": [
      "fighting",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 309,
    "name": "Electrike",
    "slug": "electrike",
    "types": [
      "electric"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 310,
    "name": "Manectric",
    "slug": "manectric",
    "types": [
      "electric"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 311,
    "name": "Plusle",
    "slug": "plusle",
    "types": [
      "electric"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 312,
    "name": "Minun",
    "slug": "minun",
    "types": [
      "electric"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 313,
    "name": "Volbeat",
    "slug": "volbeat",
    "types": [
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 314,
    "name": "Illumise",
    "slug": "illumise",
    "types": [
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 315,
    "name": "Roselia",
    "slug": "roselia",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 316,
    "name": "Gulpin",
    "slug": "gulpin",
    "types": [
      "poison"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 317,
    "name": "Swalot",
    "slug": "swalot",
    "types": [
      "poison"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 318,
    "name": "Carvanha",
    "slug": "carvanha",
    "types": [
      "water",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 319,
    "name": "Sharpedo",
    "slug": "sharpedo",
    "types": [
      "water",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 320,
    "name": "Wailmer",
    "slug": "wailmer",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 321,
    "name": "Wailord",
    "slug": "wailord",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 322,
    "name": "Numel",
    "slug": "numel",
    "types": [
      "fire",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 323,
    "name": "Camerupt",
    "slug": "camerupt",
    "types": [
      "fire",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 324,
    "name": "Torkoal",
    "slug": "torkoal",
    "types": [
      "fire"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 325,
    "name": "Spoink",
    "slug": "spoink",
    "types": [
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 326,
    "name": "Grumpig",
    "slug": "grumpig",
    "types": [
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 327,
    "name": "Spinda",
    "slug": "spinda",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 328,
    "name": "Trapinch",
    "slug": "trapinch",
    "types": [
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 329,
    "name": "Vibrava",
    "slug": "vibrava",
    "types": [
      "ground",
      "dragon"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 330,
    "name": "Flygon",
    "slug": "flygon",
    "types": [
      "ground",
      "dragon"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 331,
    "name": "Cacnea",
    "slug": "cacnea",
    "types": [
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 332,
    "name": "Cacturne",
    "slug": "cacturne",
    "types": [
      "grass",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 333,
    "name": "Swablu",
    "slug": "swablu",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 334,
    "name": "Altaria",
    "slug": "altaria",
    "types": [
      "dragon",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 335,
    "name": "Zangoose",
    "slug": "zangoose",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 336,
    "name": "Seviper",
    "slug": "seviper",
    "types": [
      "poison"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 337,
    "name": "Lunatone",
    "slug": "lunatone",
    "types": [
      "rock",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 338,
    "name": "Solrock",
    "slug": "solrock",
    "types": [
      "rock",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 339,
    "name": "Barboach",
    "slug": "barboach",
    "types": [
      "water",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 340,
    "name": "Whiscash",
    "slug": "whiscash",
    "types": [
      "water",
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 341,
    "name": "Corphish",
    "slug": "corphish",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 342,
    "name": "Crawdaunt",
    "slug": "crawdaunt",
    "types": [
      "water",
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 343,
    "name": "Baltoy",
    "slug": "baltoy",
    "types": [
      "ground",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 344,
    "name": "Claydol",
    "slug": "claydol",
    "types": [
      "ground",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 345,
    "name": "Lileep",
    "slug": "lileep",
    "types": [
      "rock",
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 346,
    "name": "Cradily",
    "slug": "cradily",
    "types": [
      "rock",
      "grass"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 347,
    "name": "Anorith",
    "slug": "anorith",
    "types": [
      "rock",
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 348,
    "name": "Armaldo",
    "slug": "armaldo",
    "types": [
      "rock",
      "bug"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 349,
    "name": "Feebas",
    "slug": "feebas",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 350,
    "name": "Milotic",
    "slug": "milotic",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 351,
    "name": "Castform",
    "slug": "castform",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 352,
    "name": "Kecleon",
    "slug": "kecleon",
    "types": [
      "normal"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 353,
    "name": "Shuppet",
    "slug": "shuppet",
    "types": [
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 354,
    "name": "Banette",
    "slug": "banette",
    "types": [
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 355,
    "name": "Duskull",
    "slug": "duskull",
    "types": [
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 356,
    "name": "Dusclops",
    "slug": "dusclops",
    "types": [
      "ghost"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 357,
    "name": "Tropius",
    "slug": "tropius",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 358,
    "name": "Chimecho",
    "slug": "chimecho",
    "types": [
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 359,
    "name": "Absol",
    "slug": "absol",
    "types": [
      "dark"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 360,
    "name": "Wynaut",
    "slug": "wynaut",
    "types": [
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 361,
    "name": "Snorunt",
    "slug": "snorunt",
    "types": [
      "ice"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 362,
    "name": "Glalie",
    "slug": "glalie",
    "types": [
      "ice"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 363,
    "name": "Spheal",
    "slug": "spheal",
    "types": [
      "ice",
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 364,
    "name": "Sealeo",
    "slug": "sealeo",
    "types": [
      "ice",
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 365,
    "name": "Walrein",
    "slug": "walrein",
    "types": [
      "ice",
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 366,
    "name": "Clamperl",
    "slug": "clamperl",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 367,
    "name": "Huntail",
    "slug": "huntail",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 368,
    "name": "Gorebyss",
    "slug": "gorebyss",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 369,
    "name": "Relicanth",
    "slug": "relicanth",
    "types": [
      "water",
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 370,
    "name": "Luvdisc",
    "slug": "luvdisc",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 371,
    "name": "Bagon",
    "slug": "bagon",
    "types": [
      "dragon"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 372,
    "name": "Shelgon",
    "slug": "shelgon",
    "types": [
      "dragon"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 373,
    "name": "Salamence",
    "slug": "salamence",
    "types": [
      "dragon",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 374,
    "name": "Beldum",
    "slug": "beldum",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 375,
    "name": "Metang",
    "slug": "metang",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 376,
    "name": "Metagross",
    "slug": "metagross",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 377,
    "name": "Regirock",
    "slug": "regirock",
    "types": [
      "rock"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 378,
    "name": "Regice",
    "slug": "regice",
    "types": [
      "ice"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 379,
    "name": "Registeel",
    "slug": "registeel",
    "types": [
      "steel"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 380,
    "name": "Latias",
    "slug": "latias",
    "types": [
      "dragon",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 381,
    "name": "Latios",
    "slug": "latios",
    "types": [
      "dragon",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 382,
    "name": "Kyogre",
    "slug": "kyogre",
    "types": [
      "water"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 383,
    "name": "Groudon",
    "slug": "groudon",
    "types": [
      "ground"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 384,
    "name": "Rayquaza",
    "slug": "rayquaza",
    "types": [
      "dragon",
      "flying"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 385,
    "name": "Jirachi",
    "slug": "jirachi",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 386,
    "name": "Deoxys",
    "slug": "deoxys",
    "types": [
      "psychic"
    ],
    "generation": 3,
    "region": "Hoenn"
  },
  {
    "id": 387,
    "name": "Turtwig",
    "slug": "turtwig",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 388,
    "name": "Grotle",
    "slug": "grotle",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 389,
    "name": "Torterra",
    "slug": "torterra",
    "types": [
      "grass",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 390,
    "name": "Chimchar",
    "slug": "chimchar",
    "types": [
      "fire"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 391,
    "name": "Monferno",
    "slug": "monferno",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 392,
    "name": "Infernape",
    "slug": "infernape",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 393,
    "name": "Piplup",
    "slug": "piplup",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 394,
    "name": "Prinplup",
    "slug": "prinplup",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 395,
    "name": "Empoleon",
    "slug": "empoleon",
    "types": [
      "water",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 396,
    "name": "Starly",
    "slug": "starly",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 397,
    "name": "Staravia",
    "slug": "staravia",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 398,
    "name": "Staraptor",
    "slug": "staraptor",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 399,
    "name": "Bidoof",
    "slug": "bidoof",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 400,
    "name": "Bibarel",
    "slug": "bibarel",
    "types": [
      "normal",
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 401,
    "name": "Kricketot",
    "slug": "kricketot",
    "types": [
      "bug"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 402,
    "name": "Kricketune",
    "slug": "kricketune",
    "types": [
      "bug"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 403,
    "name": "Shinx",
    "slug": "shinx",
    "types": [
      "electric"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 404,
    "name": "Luxio",
    "slug": "luxio",
    "types": [
      "electric"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 405,
    "name": "Luxray",
    "slug": "luxray",
    "types": [
      "electric"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 406,
    "name": "Budew",
    "slug": "budew",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 407,
    "name": "Roserade",
    "slug": "roserade",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 408,
    "name": "Cranidos",
    "slug": "cranidos",
    "types": [
      "rock"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 409,
    "name": "Rampardos",
    "slug": "rampardos",
    "types": [
      "rock"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 410,
    "name": "Shieldon",
    "slug": "shieldon",
    "types": [
      "rock",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 411,
    "name": "Bastiodon",
    "slug": "bastiodon",
    "types": [
      "rock",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 412,
    "name": "Burmy",
    "slug": "burmy",
    "types": [
      "bug"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 413,
    "name": "Wormadam",
    "slug": "wormadam",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 414,
    "name": "Mothim",
    "slug": "mothim",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 415,
    "name": "Combee",
    "slug": "combee",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 416,
    "name": "Vespiquen",
    "slug": "vespiquen",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 417,
    "name": "Pachirisu",
    "slug": "pachirisu",
    "types": [
      "electric"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 418,
    "name": "Buizel",
    "slug": "buizel",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 419,
    "name": "Floatzel",
    "slug": "floatzel",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 420,
    "name": "Cherubi",
    "slug": "cherubi",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 421,
    "name": "Cherrim",
    "slug": "cherrim",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 422,
    "name": "Shellos",
    "slug": "shellos",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 423,
    "name": "Gastrodon",
    "slug": "gastrodon",
    "types": [
      "water",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 424,
    "name": "Ambipom",
    "slug": "ambipom",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 425,
    "name": "Drifloon",
    "slug": "drifloon",
    "types": [
      "ghost",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 426,
    "name": "Drifblim",
    "slug": "drifblim",
    "types": [
      "ghost",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 427,
    "name": "Buneary",
    "slug": "buneary",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 428,
    "name": "Lopunny",
    "slug": "lopunny",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 429,
    "name": "Mismagius",
    "slug": "mismagius",
    "types": [
      "ghost"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 430,
    "name": "Honchkrow",
    "slug": "honchkrow",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 431,
    "name": "Glameow",
    "slug": "glameow",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 432,
    "name": "Purugly",
    "slug": "purugly",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 433,
    "name": "Chingling",
    "slug": "chingling",
    "types": [
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 434,
    "name": "Stunky",
    "slug": "stunky",
    "types": [
      "poison",
      "dark"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 435,
    "name": "Skuntank",
    "slug": "skuntank",
    "types": [
      "poison",
      "dark"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 436,
    "name": "Bronzor",
    "slug": "bronzor",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 437,
    "name": "Bronzong",
    "slug": "bronzong",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 438,
    "name": "Bonsly",
    "slug": "bonsly",
    "types": [
      "rock"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 439,
    "name": "Mime Jr.",
    "slug": "mime-jr",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 440,
    "name": "Happiny",
    "slug": "happiny",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 441,
    "name": "Chatot",
    "slug": "chatot",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 442,
    "name": "Spiritomb",
    "slug": "spiritomb",
    "types": [
      "ghost",
      "dark"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 443,
    "name": "Gible",
    "slug": "gible",
    "types": [
      "dragon",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 444,
    "name": "Gabite",
    "slug": "gabite",
    "types": [
      "dragon",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 445,
    "name": "Garchomp",
    "slug": "garchomp",
    "types": [
      "dragon",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 446,
    "name": "Munchlax",
    "slug": "munchlax",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 447,
    "name": "Riolu",
    "slug": "riolu",
    "types": [
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 448,
    "name": "Lucario",
    "slug": "lucario",
    "types": [
      "fighting",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 449,
    "name": "Hippopotas",
    "slug": "hippopotas",
    "types": [
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 450,
    "name": "Hippowdon",
    "slug": "hippowdon",
    "types": [
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 451,
    "name": "Skorupi",
    "slug": "skorupi",
    "types": [
      "poison",
      "bug"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 452,
    "name": "Drapion",
    "slug": "drapion",
    "types": [
      "poison",
      "dark"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 453,
    "name": "Croagunk",
    "slug": "croagunk",
    "types": [
      "poison",
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 454,
    "name": "Toxicroak",
    "slug": "toxicroak",
    "types": [
      "poison",
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 455,
    "name": "Carnivine",
    "slug": "carnivine",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 456,
    "name": "Finneon",
    "slug": "finneon",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 457,
    "name": "Lumineon",
    "slug": "lumineon",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 458,
    "name": "Mantyke",
    "slug": "mantyke",
    "types": [
      "water",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 459,
    "name": "Snover",
    "slug": "snover",
    "types": [
      "grass",
      "ice"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 460,
    "name": "Abomasnow",
    "slug": "abomasnow",
    "types": [
      "grass",
      "ice"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 461,
    "name": "Weavile",
    "slug": "weavile",
    "types": [
      "dark",
      "ice"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 462,
    "name": "Magnezone",
    "slug": "magnezone",
    "types": [
      "electric",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 463,
    "name": "Lickilicky",
    "slug": "lickilicky",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 464,
    "name": "Rhyperior",
    "slug": "rhyperior",
    "types": [
      "ground",
      "rock"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 465,
    "name": "Tangrowth",
    "slug": "tangrowth",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 466,
    "name": "Electivire",
    "slug": "electivire",
    "types": [
      "electric"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 467,
    "name": "Magmortar",
    "slug": "magmortar",
    "types": [
      "fire"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 468,
    "name": "Togekiss",
    "slug": "togekiss",
    "types": [
      "fairy",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 469,
    "name": "Yanmega",
    "slug": "yanmega",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 470,
    "name": "Leafeon",
    "slug": "leafeon",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 471,
    "name": "Glaceon",
    "slug": "glaceon",
    "types": [
      "ice"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 472,
    "name": "Gliscor",
    "slug": "gliscor",
    "types": [
      "ground",
      "flying"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 473,
    "name": "Mamoswine",
    "slug": "mamoswine",
    "types": [
      "ice",
      "ground"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 474,
    "name": "Porygon-Z",
    "slug": "porygon-z",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 475,
    "name": "Gallade",
    "slug": "gallade",
    "types": [
      "psychic",
      "fighting"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 476,
    "name": "Probopass",
    "slug": "probopass",
    "types": [
      "rock",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 477,
    "name": "Dusknoir",
    "slug": "dusknoir",
    "types": [
      "ghost"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 478,
    "name": "Froslass",
    "slug": "froslass",
    "types": [
      "ice",
      "ghost"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 479,
    "name": "Rotom",
    "slug": "rotom",
    "types": [
      "electric",
      "ghost"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 480,
    "name": "Uxie",
    "slug": "uxie",
    "types": [
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 481,
    "name": "Mesprit",
    "slug": "mesprit",
    "types": [
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 482,
    "name": "Azelf",
    "slug": "azelf",
    "types": [
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 483,
    "name": "Dialga",
    "slug": "dialga",
    "types": [
      "steel",
      "dragon"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 484,
    "name": "Palkia",
    "slug": "palkia",
    "types": [
      "water",
      "dragon"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 485,
    "name": "Heatran",
    "slug": "heatran",
    "types": [
      "fire",
      "steel"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 486,
    "name": "Regigigas",
    "slug": "regigigas",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 487,
    "name": "Giratina",
    "slug": "giratina",
    "types": [
      "ghost",
      "dragon"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 488,
    "name": "Cresselia",
    "slug": "cresselia",
    "types": [
      "psychic"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 489,
    "name": "Phione",
    "slug": "phione",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 490,
    "name": "Manaphy",
    "slug": "manaphy",
    "types": [
      "water"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 491,
    "name": "Darkrai",
    "slug": "darkrai",
    "types": [
      "dark"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 492,
    "name": "Shaymin",
    "slug": "shaymin",
    "types": [
      "grass"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 493,
    "name": "Arceus",
    "slug": "arceus",
    "types": [
      "normal"
    ],
    "generation": 4,
    "region": "Sinnoh"
  },
  {
    "id": 494,
    "name": "Victini",
    "slug": "victini",
    "types": [
      "psychic",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 495,
    "name": "Snivy",
    "slug": "snivy",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 496,
    "name": "Servine",
    "slug": "servine",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 497,
    "name": "Serperior",
    "slug": "serperior",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 498,
    "name": "Tepig",
    "slug": "tepig",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 499,
    "name": "Pignite",
    "slug": "pignite",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 500,
    "name": "Emboar",
    "slug": "emboar",
    "types": [
      "fire",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 501,
    "name": "Oshawott",
    "slug": "oshawott",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 502,
    "name": "Dewott",
    "slug": "dewott",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 503,
    "name": "Samurott",
    "slug": "samurott",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 504,
    "name": "Patrat",
    "slug": "patrat",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 505,
    "name": "Watchog",
    "slug": "watchog",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 506,
    "name": "Lillipup",
    "slug": "lillipup",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 507,
    "name": "Herdier",
    "slug": "herdier",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 508,
    "name": "Stoutland",
    "slug": "stoutland",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 509,
    "name": "Purrloin",
    "slug": "purrloin",
    "types": [
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 510,
    "name": "Liepard",
    "slug": "liepard",
    "types": [
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 511,
    "name": "Pansage",
    "slug": "pansage",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 512,
    "name": "Simisage",
    "slug": "simisage",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 513,
    "name": "Pansear",
    "slug": "pansear",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 514,
    "name": "Simisear",
    "slug": "simisear",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 515,
    "name": "Panpour",
    "slug": "panpour",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 516,
    "name": "Simipour",
    "slug": "simipour",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 517,
    "name": "Munna",
    "slug": "munna",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 518,
    "name": "Musharna",
    "slug": "musharna",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 519,
    "name": "Pidove",
    "slug": "pidove",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 520,
    "name": "Tranquill",
    "slug": "tranquill",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 521,
    "name": "Unfezant",
    "slug": "unfezant",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 522,
    "name": "Blitzle",
    "slug": "blitzle",
    "types": [
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 523,
    "name": "Zebstrika",
    "slug": "zebstrika",
    "types": [
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 524,
    "name": "Roggenrola",
    "slug": "roggenrola",
    "types": [
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 525,
    "name": "Boldore",
    "slug": "boldore",
    "types": [
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 526,
    "name": "Gigalith",
    "slug": "gigalith",
    "types": [
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 527,
    "name": "Woobat",
    "slug": "woobat",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 528,
    "name": "Swoobat",
    "slug": "swoobat",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 529,
    "name": "Drilbur",
    "slug": "drilbur",
    "types": [
      "ground"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 530,
    "name": "Excadrill",
    "slug": "excadrill",
    "types": [
      "ground",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 531,
    "name": "Audino",
    "slug": "audino",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 532,
    "name": "Timburr",
    "slug": "timburr",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 533,
    "name": "Gurdurr",
    "slug": "gurdurr",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 534,
    "name": "Conkeldurr",
    "slug": "conkeldurr",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 535,
    "name": "Tympole",
    "slug": "tympole",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 536,
    "name": "Palpitoad",
    "slug": "palpitoad",
    "types": [
      "water",
      "ground"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 537,
    "name": "Seismitoad",
    "slug": "seismitoad",
    "types": [
      "water",
      "ground"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 538,
    "name": "Throh",
    "slug": "throh",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 539,
    "name": "Sawk",
    "slug": "sawk",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 540,
    "name": "Sewaddle",
    "slug": "sewaddle",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 541,
    "name": "Swadloon",
    "slug": "swadloon",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 542,
    "name": "Leavanny",
    "slug": "leavanny",
    "types": [
      "bug",
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 543,
    "name": "Venipede",
    "slug": "venipede",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 544,
    "name": "Whirlipede",
    "slug": "whirlipede",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 545,
    "name": "Scolipede",
    "slug": "scolipede",
    "types": [
      "bug",
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 546,
    "name": "Cottonee",
    "slug": "cottonee",
    "types": [
      "grass",
      "fairy"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 547,
    "name": "Whimsicott",
    "slug": "whimsicott",
    "types": [
      "grass",
      "fairy"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 548,
    "name": "Petilil",
    "slug": "petilil",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 549,
    "name": "Lilligant",
    "slug": "lilligant",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 550,
    "name": "Basculin",
    "slug": "basculin",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 551,
    "name": "Sandile",
    "slug": "sandile",
    "types": [
      "ground",
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 552,
    "name": "Krokorok",
    "slug": "krokorok",
    "types": [
      "ground",
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 553,
    "name": "Krookodile",
    "slug": "krookodile",
    "types": [
      "ground",
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 554,
    "name": "Darumaka",
    "slug": "darumaka",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 555,
    "name": "Darmanitan",
    "slug": "darmanitan",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 556,
    "name": "Maractus",
    "slug": "maractus",
    "types": [
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 557,
    "name": "Dwebble",
    "slug": "dwebble",
    "types": [
      "bug",
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 558,
    "name": "Crustle",
    "slug": "crustle",
    "types": [
      "bug",
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 559,
    "name": "Scraggy",
    "slug": "scraggy",
    "types": [
      "dark",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 560,
    "name": "Scrafty",
    "slug": "scrafty",
    "types": [
      "dark",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 561,
    "name": "Sigilyph",
    "slug": "sigilyph",
    "types": [
      "psychic",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 562,
    "name": "Yamask",
    "slug": "yamask",
    "types": [
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 563,
    "name": "Cofagrigus",
    "slug": "cofagrigus",
    "types": [
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 564,
    "name": "Tirtouga",
    "slug": "tirtouga",
    "types": [
      "water",
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 565,
    "name": "Carracosta",
    "slug": "carracosta",
    "types": [
      "water",
      "rock"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 566,
    "name": "Archen",
    "slug": "archen",
    "types": [
      "rock",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 567,
    "name": "Archeops",
    "slug": "archeops",
    "types": [
      "rock",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 568,
    "name": "Trubbish",
    "slug": "trubbish",
    "types": [
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 569,
    "name": "Garbodor",
    "slug": "garbodor",
    "types": [
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 570,
    "name": "Zorua",
    "slug": "zorua",
    "types": [
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 571,
    "name": "Zoroark",
    "slug": "zoroark",
    "types": [
      "dark"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 572,
    "name": "Minccino",
    "slug": "minccino",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 573,
    "name": "Cinccino",
    "slug": "cinccino",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 574,
    "name": "Gothita",
    "slug": "gothita",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 575,
    "name": "Gothorita",
    "slug": "gothorita",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 576,
    "name": "Gothitelle",
    "slug": "gothitelle",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 577,
    "name": "Solosis",
    "slug": "solosis",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 578,
    "name": "Duosion",
    "slug": "duosion",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 579,
    "name": "Reuniclus",
    "slug": "reuniclus",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 580,
    "name": "Ducklett",
    "slug": "ducklett",
    "types": [
      "water",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 581,
    "name": "Swanna",
    "slug": "swanna",
    "types": [
      "water",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 582,
    "name": "Vanillite",
    "slug": "vanillite",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 583,
    "name": "Vanillish",
    "slug": "vanillish",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 584,
    "name": "Vanilluxe",
    "slug": "vanilluxe",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 585,
    "name": "Deerling",
    "slug": "deerling",
    "types": [
      "normal",
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 586,
    "name": "Sawsbuck",
    "slug": "sawsbuck",
    "types": [
      "normal",
      "grass"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 587,
    "name": "Emolga",
    "slug": "emolga",
    "types": [
      "electric",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 588,
    "name": "Karrablast",
    "slug": "karrablast",
    "types": [
      "bug"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 589,
    "name": "Escavalier",
    "slug": "escavalier",
    "types": [
      "bug",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 590,
    "name": "Foongus",
    "slug": "foongus",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 591,
    "name": "Amoonguss",
    "slug": "amoonguss",
    "types": [
      "grass",
      "poison"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 592,
    "name": "Frillish",
    "slug": "frillish",
    "types": [
      "water",
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 593,
    "name": "Jellicent",
    "slug": "jellicent",
    "types": [
      "water",
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 594,
    "name": "Alomomola",
    "slug": "alomomola",
    "types": [
      "water"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 595,
    "name": "Joltik",
    "slug": "joltik",
    "types": [
      "bug",
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 596,
    "name": "Galvantula",
    "slug": "galvantula",
    "types": [
      "bug",
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 597,
    "name": "Ferroseed",
    "slug": "ferroseed",
    "types": [
      "grass",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 598,
    "name": "Ferrothorn",
    "slug": "ferrothorn",
    "types": [
      "grass",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 599,
    "name": "Klink",
    "slug": "klink",
    "types": [
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 600,
    "name": "Klang",
    "slug": "klang",
    "types": [
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 601,
    "name": "Klinklang",
    "slug": "klinklang",
    "types": [
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 602,
    "name": "Tynamo",
    "slug": "tynamo",
    "types": [
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 603,
    "name": "Eelektrik",
    "slug": "eelektrik",
    "types": [
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 604,
    "name": "Eelektross",
    "slug": "eelektross",
    "types": [
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 605,
    "name": "Elgyem",
    "slug": "elgyem",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 606,
    "name": "Beheeyem",
    "slug": "beheeyem",
    "types": [
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 607,
    "name": "Litwick",
    "slug": "litwick",
    "types": [
      "ghost",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 608,
    "name": "Lampent",
    "slug": "lampent",
    "types": [
      "ghost",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 609,
    "name": "Chandelure",
    "slug": "chandelure",
    "types": [
      "ghost",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 610,
    "name": "Axew",
    "slug": "axew",
    "types": [
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 611,
    "name": "Fraxure",
    "slug": "fraxure",
    "types": [
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 612,
    "name": "Haxorus",
    "slug": "haxorus",
    "types": [
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 613,
    "name": "Cubchoo",
    "slug": "cubchoo",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 614,
    "name": "Beartic",
    "slug": "beartic",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 615,
    "name": "Cryogonal",
    "slug": "cryogonal",
    "types": [
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 616,
    "name": "Shelmet",
    "slug": "shelmet",
    "types": [
      "bug"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 617,
    "name": "Accelgor",
    "slug": "accelgor",
    "types": [
      "bug"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 618,
    "name": "Stunfisk",
    "slug": "stunfisk",
    "types": [
      "ground",
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 619,
    "name": "Mienfoo",
    "slug": "mienfoo",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 620,
    "name": "Mienshao",
    "slug": "mienshao",
    "types": [
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 621,
    "name": "Druddigon",
    "slug": "druddigon",
    "types": [
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 622,
    "name": "Golett",
    "slug": "golett",
    "types": [
      "ground",
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 623,
    "name": "Golurk",
    "slug": "golurk",
    "types": [
      "ground",
      "ghost"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 624,
    "name": "Pawniard",
    "slug": "pawniard",
    "types": [
      "dark",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 625,
    "name": "Bisharp",
    "slug": "bisharp",
    "types": [
      "dark",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 626,
    "name": "Bouffalant",
    "slug": "bouffalant",
    "types": [
      "normal"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 627,
    "name": "Rufflet",
    "slug": "rufflet",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 628,
    "name": "Braviary",
    "slug": "braviary",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 629,
    "name": "Vullaby",
    "slug": "vullaby",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 630,
    "name": "Mandibuzz",
    "slug": "mandibuzz",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 631,
    "name": "Heatmor",
    "slug": "heatmor",
    "types": [
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 632,
    "name": "Durant",
    "slug": "durant",
    "types": [
      "bug",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 633,
    "name": "Deino",
    "slug": "deino",
    "types": [
      "dark",
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 634,
    "name": "Zweilous",
    "slug": "zweilous",
    "types": [
      "dark",
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 635,
    "name": "Hydreigon",
    "slug": "hydreigon",
    "types": [
      "dark",
      "dragon"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 636,
    "name": "Larvesta",
    "slug": "larvesta",
    "types": [
      "bug",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 637,
    "name": "Volcarona",
    "slug": "volcarona",
    "types": [
      "bug",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 638,
    "name": "Cobalion",
    "slug": "cobalion",
    "types": [
      "steel",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 639,
    "name": "Terrakion",
    "slug": "terrakion",
    "types": [
      "rock",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 640,
    "name": "Virizion",
    "slug": "virizion",
    "types": [
      "grass",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 641,
    "name": "Tornadus",
    "slug": "tornadus",
    "types": [
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 642,
    "name": "Thundurus",
    "slug": "thundurus",
    "types": [
      "electric",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 643,
    "name": "Reshiram",
    "slug": "reshiram",
    "types": [
      "dragon",
      "fire"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 644,
    "name": "Zekrom",
    "slug": "zekrom",
    "types": [
      "dragon",
      "electric"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 645,
    "name": "Landorus",
    "slug": "landorus",
    "types": [
      "ground",
      "flying"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 646,
    "name": "Kyurem",
    "slug": "kyurem",
    "types": [
      "dragon",
      "ice"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 647,
    "name": "Keldeo",
    "slug": "keldeo",
    "types": [
      "water",
      "fighting"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 648,
    "name": "Meloetta",
    "slug": "meloetta",
    "types": [
      "normal",
      "psychic"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 649,
    "name": "Genesect",
    "slug": "genesect",
    "types": [
      "bug",
      "steel"
    ],
    "generation": 5,
    "region": "Unova"
  },
  {
    "id": 650,
    "name": "Chespin",
    "slug": "chespin",
    "types": [
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 651,
    "name": "Quilladin",
    "slug": "quilladin",
    "types": [
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 652,
    "name": "Chesnaught",
    "slug": "chesnaught",
    "types": [
      "grass",
      "fighting"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 653,
    "name": "Fennekin",
    "slug": "fennekin",
    "types": [
      "fire"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 654,
    "name": "Braixen",
    "slug": "braixen",
    "types": [
      "fire"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 655,
    "name": "Delphox",
    "slug": "delphox",
    "types": [
      "fire",
      "psychic"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 656,
    "name": "Froakie",
    "slug": "froakie",
    "types": [
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 657,
    "name": "Frogadier",
    "slug": "frogadier",
    "types": [
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 658,
    "name": "Greninja",
    "slug": "greninja",
    "types": [
      "water",
      "dark"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 659,
    "name": "Bunnelby",
    "slug": "bunnelby",
    "types": [
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 660,
    "name": "Diggersby",
    "slug": "diggersby",
    "types": [
      "normal",
      "ground"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 661,
    "name": "Fletchling",
    "slug": "fletchling",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 662,
    "name": "Fletchinder",
    "slug": "fletchinder",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 663,
    "name": "Talonflame",
    "slug": "talonflame",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 664,
    "name": "Scatterbug",
    "slug": "scatterbug",
    "types": [
      "bug"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 665,
    "name": "Spewpa",
    "slug": "spewpa",
    "types": [
      "bug"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 666,
    "name": "Vivillon",
    "slug": "vivillon",
    "types": [
      "bug",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 667,
    "name": "Litleo",
    "slug": "litleo",
    "types": [
      "fire",
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 668,
    "name": "Pyroar",
    "slug": "pyroar",
    "types": [
      "fire",
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 669,
    "name": "Flab\u00e9b\u00e9",
    "slug": "flabebe",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 670,
    "name": "Floette",
    "slug": "floette",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 671,
    "name": "Florges",
    "slug": "florges",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 672,
    "name": "Skiddo",
    "slug": "skiddo",
    "types": [
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 673,
    "name": "Gogoat",
    "slug": "gogoat",
    "types": [
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 674,
    "name": "Pancham",
    "slug": "pancham",
    "types": [
      "fighting"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 675,
    "name": "Pangoro",
    "slug": "pangoro",
    "types": [
      "fighting",
      "dark"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 676,
    "name": "Furfrou",
    "slug": "furfrou",
    "types": [
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 677,
    "name": "Espurr",
    "slug": "espurr",
    "types": [
      "psychic"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 678,
    "name": "Meowstic",
    "slug": "meowstic",
    "types": [
      "psychic"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 679,
    "name": "Honedge",
    "slug": "honedge",
    "types": [
      "steel",
      "ghost"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 680,
    "name": "Doublade",
    "slug": "doublade",
    "types": [
      "steel",
      "ghost"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 681,
    "name": "Aegislash",
    "slug": "aegislash",
    "types": [
      "steel",
      "ghost"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 682,
    "name": "Spritzee",
    "slug": "spritzee",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 683,
    "name": "Aromatisse",
    "slug": "aromatisse",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 684,
    "name": "Swirlix",
    "slug": "swirlix",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 685,
    "name": "Slurpuff",
    "slug": "slurpuff",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 686,
    "name": "Inkay",
    "slug": "inkay",
    "types": [
      "dark",
      "psychic"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 687,
    "name": "Malamar",
    "slug": "malamar",
    "types": [
      "dark",
      "psychic"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 688,
    "name": "Binacle",
    "slug": "binacle",
    "types": [
      "rock",
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 689,
    "name": "Barbaracle",
    "slug": "barbaracle",
    "types": [
      "rock",
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 690,
    "name": "Skrelp",
    "slug": "skrelp",
    "types": [
      "poison",
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 691,
    "name": "Dragalge",
    "slug": "dragalge",
    "types": [
      "poison",
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 692,
    "name": "Clauncher",
    "slug": "clauncher",
    "types": [
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 693,
    "name": "Clawitzer",
    "slug": "clawitzer",
    "types": [
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 694,
    "name": "Helioptile",
    "slug": "helioptile",
    "types": [
      "electric",
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 695,
    "name": "Heliolisk",
    "slug": "heliolisk",
    "types": [
      "electric",
      "normal"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 696,
    "name": "Tyrunt",
    "slug": "tyrunt",
    "types": [
      "rock",
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 697,
    "name": "Tyrantrum",
    "slug": "tyrantrum",
    "types": [
      "rock",
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 698,
    "name": "Amaura",
    "slug": "amaura",
    "types": [
      "rock",
      "ice"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 699,
    "name": "Aurorus",
    "slug": "aurorus",
    "types": [
      "rock",
      "ice"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 700,
    "name": "Sylveon",
    "slug": "sylveon",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 701,
    "name": "Hawlucha",
    "slug": "hawlucha",
    "types": [
      "fighting",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 702,
    "name": "Dedenne",
    "slug": "dedenne",
    "types": [
      "electric",
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 703,
    "name": "Carbink",
    "slug": "carbink",
    "types": [
      "rock",
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 704,
    "name": "Goomy",
    "slug": "goomy",
    "types": [
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 705,
    "name": "Sliggoo",
    "slug": "sliggoo",
    "types": [
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 706,
    "name": "Goodra",
    "slug": "goodra",
    "types": [
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 707,
    "name": "Klefki",
    "slug": "klefki",
    "types": [
      "steel",
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 708,
    "name": "Phantump",
    "slug": "phantump",
    "types": [
      "ghost",
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 709,
    "name": "Trevenant",
    "slug": "trevenant",
    "types": [
      "ghost",
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 710,
    "name": "Pumpkaboo",
    "slug": "pumpkaboo",
    "types": [
      "ghost",
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 711,
    "name": "Gourgeist",
    "slug": "gourgeist",
    "types": [
      "ghost",
      "grass"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 712,
    "name": "Bergmite",
    "slug": "bergmite",
    "types": [
      "ice"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 713,
    "name": "Avalugg",
    "slug": "avalugg",
    "types": [
      "ice"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 714,
    "name": "Noibat",
    "slug": "noibat",
    "types": [
      "flying",
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 715,
    "name": "Noivern",
    "slug": "noivern",
    "types": [
      "flying",
      "dragon"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 716,
    "name": "Xerneas",
    "slug": "xerneas",
    "types": [
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 717,
    "name": "Yveltal",
    "slug": "yveltal",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 718,
    "name": "Zygarde",
    "slug": "zygarde",
    "types": [
      "dragon",
      "ground"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 719,
    "name": "Diancie",
    "slug": "diancie",
    "types": [
      "rock",
      "fairy"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 720,
    "name": "Hoopa",
    "slug": "hoopa",
    "types": [
      "psychic",
      "ghost"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 721,
    "name": "Volcanion",
    "slug": "volcanion",
    "types": [
      "fire",
      "water"
    ],
    "generation": 6,
    "region": "Kalos"
  },
  {
    "id": 722,
    "name": "Rowlet",
    "slug": "rowlet",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 723,
    "name": "Dartrix",
    "slug": "dartrix",
    "types": [
      "grass",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 724,
    "name": "Decidueye",
    "slug": "decidueye",
    "types": [
      "grass",
      "ghost"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 725,
    "name": "Litten",
    "slug": "litten",
    "types": [
      "fire"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 726,
    "name": "Torracat",
    "slug": "torracat",
    "types": [
      "fire"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 727,
    "name": "Incineroar",
    "slug": "incineroar",
    "types": [
      "fire",
      "dark"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 728,
    "name": "Popplio",
    "slug": "popplio",
    "types": [
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 729,
    "name": "Brionne",
    "slug": "brionne",
    "types": [
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 730,
    "name": "Primarina",
    "slug": "primarina",
    "types": [
      "water",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 731,
    "name": "Pikipek",
    "slug": "pikipek",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 732,
    "name": "Trumbeak",
    "slug": "trumbeak",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 733,
    "name": "Toucannon",
    "slug": "toucannon",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 734,
    "name": "Yungoos",
    "slug": "yungoos",
    "types": [
      "normal"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 735,
    "name": "Gumshoos",
    "slug": "gumshoos",
    "types": [
      "normal"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 736,
    "name": "Grubbin",
    "slug": "grubbin",
    "types": [
      "bug"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 737,
    "name": "Charjabug",
    "slug": "charjabug",
    "types": [
      "bug",
      "electric"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 738,
    "name": "Vikavolt",
    "slug": "vikavolt",
    "types": [
      "bug",
      "electric"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 739,
    "name": "Crabrawler",
    "slug": "crabrawler",
    "types": [
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 740,
    "name": "Crabominable",
    "slug": "crabominable",
    "types": [
      "fighting",
      "ice"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 741,
    "name": "Oricorio",
    "slug": "oricorio",
    "types": [
      "fire",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 742,
    "name": "Cutiefly",
    "slug": "cutiefly",
    "types": [
      "bug",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 743,
    "name": "Ribombee",
    "slug": "ribombee",
    "types": [
      "bug",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 744,
    "name": "Rockruff",
    "slug": "rockruff",
    "types": [
      "rock"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 745,
    "name": "Lycanroc",
    "slug": "lycanroc",
    "types": [
      "rock"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 746,
    "name": "Wishiwashi",
    "slug": "wishiwashi",
    "types": [
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 747,
    "name": "Mareanie",
    "slug": "mareanie",
    "types": [
      "poison",
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 748,
    "name": "Toxapex",
    "slug": "toxapex",
    "types": [
      "poison",
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 749,
    "name": "Mudbray",
    "slug": "mudbray",
    "types": [
      "ground"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 750,
    "name": "Mudsdale",
    "slug": "mudsdale",
    "types": [
      "ground"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 751,
    "name": "Dewpider",
    "slug": "dewpider",
    "types": [
      "water",
      "bug"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 752,
    "name": "Araquanid",
    "slug": "araquanid",
    "types": [
      "water",
      "bug"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 753,
    "name": "Fomantis",
    "slug": "fomantis",
    "types": [
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 754,
    "name": "Lurantis",
    "slug": "lurantis",
    "types": [
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 755,
    "name": "Morelull",
    "slug": "morelull",
    "types": [
      "grass",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 756,
    "name": "Shiinotic",
    "slug": "shiinotic",
    "types": [
      "grass",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 757,
    "name": "Salandit",
    "slug": "salandit",
    "types": [
      "poison",
      "fire"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 758,
    "name": "Salazzle",
    "slug": "salazzle",
    "types": [
      "poison",
      "fire"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 759,
    "name": "Stufful",
    "slug": "stufful",
    "types": [
      "normal",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 760,
    "name": "Bewear",
    "slug": "bewear",
    "types": [
      "normal",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 761,
    "name": "Bounsweet",
    "slug": "bounsweet",
    "types": [
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 762,
    "name": "Steenee",
    "slug": "steenee",
    "types": [
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 763,
    "name": "Tsareena",
    "slug": "tsareena",
    "types": [
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 764,
    "name": "Comfey",
    "slug": "comfey",
    "types": [
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 765,
    "name": "Oranguru",
    "slug": "oranguru",
    "types": [
      "normal",
      "psychic"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 766,
    "name": "Passimian",
    "slug": "passimian",
    "types": [
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 767,
    "name": "Wimpod",
    "slug": "wimpod",
    "types": [
      "bug",
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 768,
    "name": "Golisopod",
    "slug": "golisopod",
    "types": [
      "bug",
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 769,
    "name": "Sandygast",
    "slug": "sandygast",
    "types": [
      "ghost",
      "ground"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 770,
    "name": "Palossand",
    "slug": "palossand",
    "types": [
      "ghost",
      "ground"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 771,
    "name": "Pyukumuku",
    "slug": "pyukumuku",
    "types": [
      "water"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 772,
    "name": "Type: Null",
    "slug": "type-null",
    "types": [
      "normal"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 773,
    "name": "Silvally",
    "slug": "silvally",
    "types": [
      "normal"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 774,
    "name": "Minior",
    "slug": "minior",
    "types": [
      "rock",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 775,
    "name": "Komala",
    "slug": "komala",
    "types": [
      "normal"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 776,
    "name": "Turtonator",
    "slug": "turtonator",
    "types": [
      "fire",
      "dragon"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 777,
    "name": "Togedemaru",
    "slug": "togedemaru",
    "types": [
      "electric",
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 778,
    "name": "Mimikyu",
    "slug": "mimikyu",
    "types": [
      "ghost",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 779,
    "name": "Bruxish",
    "slug": "bruxish",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 780,
    "name": "Drampa",
    "slug": "drampa",
    "types": [
      "normal",
      "dragon"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 781,
    "name": "Dhelmise",
    "slug": "dhelmise",
    "types": [
      "ghost",
      "grass"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 782,
    "name": "Jangmo-o",
    "slug": "jangmo-o",
    "types": [
      "dragon"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 783,
    "name": "Hakamo-o",
    "slug": "hakamo-o",
    "types": [
      "dragon",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 784,
    "name": "Kommo-o",
    "slug": "kommo-o",
    "types": [
      "dragon",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 785,
    "name": "Tapu Koko",
    "slug": "tapu-koko",
    "types": [
      "electric",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 786,
    "name": "Tapu Lele",
    "slug": "tapu-lele",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 787,
    "name": "Tapu Bulu",
    "slug": "tapu-bulu",
    "types": [
      "grass",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 788,
    "name": "Tapu Fini",
    "slug": "tapu-fini",
    "types": [
      "water",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 789,
    "name": "Cosmog",
    "slug": "cosmog",
    "types": [
      "psychic"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 790,
    "name": "Cosmoem",
    "slug": "cosmoem",
    "types": [
      "psychic"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 791,
    "name": "Solgaleo",
    "slug": "solgaleo",
    "types": [
      "psychic",
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 792,
    "name": "Lunala",
    "slug": "lunala",
    "types": [
      "psychic",
      "ghost"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 793,
    "name": "Nihilego",
    "slug": "nihilego",
    "types": [
      "rock",
      "poison"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 794,
    "name": "Buzzwole",
    "slug": "buzzwole",
    "types": [
      "bug",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 795,
    "name": "Pheromosa",
    "slug": "pheromosa",
    "types": [
      "bug",
      "fighting"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 796,
    "name": "Xurkitree",
    "slug": "xurkitree",
    "types": [
      "electric"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 797,
    "name": "Celesteela",
    "slug": "celesteela",
    "types": [
      "steel",
      "flying"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 798,
    "name": "Kartana",
    "slug": "kartana",
    "types": [
      "grass",
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 799,
    "name": "Guzzlord",
    "slug": "guzzlord",
    "types": [
      "dark",
      "dragon"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 800,
    "name": "Necrozma",
    "slug": "necrozma",
    "types": [
      "psychic"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 801,
    "name": "Magearna",
    "slug": "magearna",
    "types": [
      "steel",
      "fairy"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 802,
    "name": "Marshadow",
    "slug": "marshadow",
    "types": [
      "fighting",
      "ghost"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 803,
    "name": "Poipole",
    "slug": "poipole",
    "types": [
      "poison"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 804,
    "name": "Naganadel",
    "slug": "naganadel",
    "types": [
      "poison",
      "dragon"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 805,
    "name": "Stakataka",
    "slug": "stakataka",
    "types": [
      "rock",
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 806,
    "name": "Blacephalon",
    "slug": "blacephalon",
    "types": [
      "fire",
      "ghost"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 807,
    "name": "Zeraora",
    "slug": "zeraora",
    "types": [
      "electric"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 808,
    "name": "Meltan",
    "slug": "meltan",
    "types": [
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 809,
    "name": "Melmetal",
    "slug": "melmetal",
    "types": [
      "steel"
    ],
    "generation": 7,
    "region": "Alola"
  },
  {
    "id": 810,
    "name": "Grookey",
    "slug": "grookey",
    "types": [
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 811,
    "name": "Thwackey",
    "slug": "thwackey",
    "types": [
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 812,
    "name": "Rillaboom",
    "slug": "rillaboom",
    "types": [
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 813,
    "name": "Scorbunny",
    "slug": "scorbunny",
    "types": [
      "fire"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 814,
    "name": "Raboot",
    "slug": "raboot",
    "types": [
      "fire"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 815,
    "name": "Cinderace",
    "slug": "cinderace",
    "types": [
      "fire"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 816,
    "name": "Sobble",
    "slug": "sobble",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 817,
    "name": "Drizzile",
    "slug": "drizzile",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 818,
    "name": "Inteleon",
    "slug": "inteleon",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 819,
    "name": "Skwovet",
    "slug": "skwovet",
    "types": [
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 820,
    "name": "Greedent",
    "slug": "greedent",
    "types": [
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 821,
    "name": "Rookidee",
    "slug": "rookidee",
    "types": [
      "flying"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 822,
    "name": "Corvisquire",
    "slug": "corvisquire",
    "types": [
      "flying"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 823,
    "name": "Corviknight",
    "slug": "corviknight",
    "types": [
      "flying",
      "steel"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 824,
    "name": "Blipbug",
    "slug": "blipbug",
    "types": [
      "bug"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 825,
    "name": "Dottler",
    "slug": "dottler",
    "types": [
      "bug",
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 826,
    "name": "Orbeetle",
    "slug": "orbeetle",
    "types": [
      "bug",
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 827,
    "name": "Nickit",
    "slug": "nickit",
    "types": [
      "dark"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 828,
    "name": "Thievul",
    "slug": "thievul",
    "types": [
      "dark"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 829,
    "name": "Gossifleur",
    "slug": "gossifleur",
    "types": [
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 830,
    "name": "Eldegoss",
    "slug": "eldegoss",
    "types": [
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 831,
    "name": "Wooloo",
    "slug": "wooloo",
    "types": [
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 832,
    "name": "Dubwool",
    "slug": "dubwool",
    "types": [
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 833,
    "name": "Chewtle",
    "slug": "chewtle",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 834,
    "name": "Drednaw",
    "slug": "drednaw",
    "types": [
      "water",
      "rock"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 835,
    "name": "Yamper",
    "slug": "yamper",
    "types": [
      "electric"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 836,
    "name": "Boltund",
    "slug": "boltund",
    "types": [
      "electric"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 837,
    "name": "Rolycoly",
    "slug": "rolycoly",
    "types": [
      "rock"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 838,
    "name": "Carkol",
    "slug": "carkol",
    "types": [
      "rock",
      "fire"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 839,
    "name": "Coalossal",
    "slug": "coalossal",
    "types": [
      "rock",
      "fire"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 840,
    "name": "Applin",
    "slug": "applin",
    "types": [
      "grass",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 841,
    "name": "Flapple",
    "slug": "flapple",
    "types": [
      "grass",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 842,
    "name": "Appletun",
    "slug": "appletun",
    "types": [
      "grass",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 843,
    "name": "Silicobra",
    "slug": "silicobra",
    "types": [
      "ground"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 844,
    "name": "Sandaconda",
    "slug": "sandaconda",
    "types": [
      "ground"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 845,
    "name": "Cramorant",
    "slug": "cramorant",
    "types": [
      "flying",
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 846,
    "name": "Arrokuda",
    "slug": "arrokuda",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 847,
    "name": "Barraskewda",
    "slug": "barraskewda",
    "types": [
      "water"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 848,
    "name": "Toxel",
    "slug": "toxel",
    "types": [
      "electric",
      "poison"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 849,
    "name": "Toxtricity",
    "slug": "toxtricity",
    "types": [
      "electric",
      "poison"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 850,
    "name": "Sizzlipede",
    "slug": "sizzlipede",
    "types": [
      "fire",
      "bug"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 851,
    "name": "Centiskorch",
    "slug": "centiskorch",
    "types": [
      "fire",
      "bug"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 852,
    "name": "Clobbopus",
    "slug": "clobbopus",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 853,
    "name": "Grapploct",
    "slug": "grapploct",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 854,
    "name": "Sinistea",
    "slug": "sinistea",
    "types": [
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 855,
    "name": "Polteageist",
    "slug": "polteageist",
    "types": [
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 856,
    "name": "Hatenna",
    "slug": "hatenna",
    "types": [
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 857,
    "name": "Hattrem",
    "slug": "hattrem",
    "types": [
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 858,
    "name": "Hatterene",
    "slug": "hatterene",
    "types": [
      "psychic",
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 859,
    "name": "Impidimp",
    "slug": "impidimp",
    "types": [
      "dark",
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 860,
    "name": "Morgrem",
    "slug": "morgrem",
    "types": [
      "dark",
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 861,
    "name": "Grimmsnarl",
    "slug": "grimmsnarl",
    "types": [
      "dark",
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 862,
    "name": "Obstagoon",
    "slug": "obstagoon",
    "types": [
      "dark",
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 863,
    "name": "Perrserker",
    "slug": "perrserker",
    "types": [
      "steel"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 864,
    "name": "Cursola",
    "slug": "cursola",
    "types": [
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 865,
    "name": "Sirfetch'd",
    "slug": "sirfetchd",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 866,
    "name": "Mr. Rime",
    "slug": "mr-rime",
    "types": [
      "ice",
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 867,
    "name": "Runerigus",
    "slug": "runerigus",
    "types": [
      "ground",
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 868,
    "name": "Milcery",
    "slug": "milcery",
    "types": [
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 869,
    "name": "Alcremie",
    "slug": "alcremie",
    "types": [
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 870,
    "name": "Falinks",
    "slug": "falinks",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 871,
    "name": "Pincurchin",
    "slug": "pincurchin",
    "types": [
      "electric"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 872,
    "name": "Snom",
    "slug": "snom",
    "types": [
      "ice",
      "bug"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 873,
    "name": "Frosmoth",
    "slug": "frosmoth",
    "types": [
      "ice",
      "bug"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 874,
    "name": "Stonjourner",
    "slug": "stonjourner",
    "types": [
      "rock"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 875,
    "name": "Eiscue",
    "slug": "eiscue",
    "types": [
      "ice"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 876,
    "name": "Indeedee",
    "slug": "indeedee",
    "types": [
      "psychic",
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 877,
    "name": "Morpeko",
    "slug": "morpeko",
    "types": [
      "electric",
      "dark"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 878,
    "name": "Cufant",
    "slug": "cufant",
    "types": [
      "steel"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 879,
    "name": "Copperajah",
    "slug": "copperajah",
    "types": [
      "steel"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 880,
    "name": "Dracozolt",
    "slug": "dracozolt",
    "types": [
      "electric",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 881,
    "name": "Arctozolt",
    "slug": "arctozolt",
    "types": [
      "electric",
      "ice"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 882,
    "name": "Dracovish",
    "slug": "dracovish",
    "types": [
      "water",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 883,
    "name": "Arctovish",
    "slug": "arctovish",
    "types": [
      "water",
      "ice"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 884,
    "name": "Duraludon",
    "slug": "duraludon",
    "types": [
      "steel",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 885,
    "name": "Dreepy",
    "slug": "dreepy",
    "types": [
      "dragon",
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 886,
    "name": "Drakloak",
    "slug": "drakloak",
    "types": [
      "dragon",
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 887,
    "name": "Dragapult",
    "slug": "dragapult",
    "types": [
      "dragon",
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 888,
    "name": "Zacian",
    "slug": "zacian",
    "types": [
      "fairy"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 889,
    "name": "Zamazenta",
    "slug": "zamazenta",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 890,
    "name": "Eternatus",
    "slug": "eternatus",
    "types": [
      "poison",
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 891,
    "name": "Kubfu",
    "slug": "kubfu",
    "types": [
      "fighting"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 892,
    "name": "Urshifu",
    "slug": "urshifu",
    "types": [
      "fighting",
      "dark"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 893,
    "name": "Zarude",
    "slug": "zarude",
    "types": [
      "dark",
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 894,
    "name": "Regieleki",
    "slug": "regieleki",
    "types": [
      "electric"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 895,
    "name": "Regidrago",
    "slug": "regidrago",
    "types": [
      "dragon"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 896,
    "name": "Glastrier",
    "slug": "glastrier",
    "types": [
      "ice"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 897,
    "name": "Spectrier",
    "slug": "spectrier",
    "types": [
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 898,
    "name": "Calyrex",
    "slug": "calyrex",
    "types": [
      "psychic",
      "grass"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 899,
    "name": "Wyrdeer",
    "slug": "wyrdeer",
    "types": [
      "normal",
      "psychic"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 900,
    "name": "Kleavor",
    "slug": "kleavor",
    "types": [
      "bug",
      "rock"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 901,
    "name": "Ursaluna",
    "slug": "ursaluna",
    "types": [
      "ground",
      "normal"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 902,
    "name": "Basculegion",
    "slug": "basculegion",
    "types": [
      "water",
      "ghost"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 903,
    "name": "Sneasler",
    "slug": "sneasler",
    "types": [
      "fighting",
      "poison"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 904,
    "name": "Overqwil",
    "slug": "overqwil",
    "types": [
      "dark",
      "poison"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 905,
    "name": "Enamorus",
    "slug": "enamorus",
    "types": [
      "fairy",
      "flying"
    ],
    "generation": 8,
    "region": "Galar"
  },
  {
    "id": 906,
    "name": "Sprigatito",
    "slug": "sprigatito",
    "types": [
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 907,
    "name": "Floragato",
    "slug": "floragato",
    "types": [
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 908,
    "name": "Meowscarada",
    "slug": "meowscarada",
    "types": [
      "grass",
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 909,
    "name": "Fuecoco",
    "slug": "fuecoco",
    "types": [
      "fire"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 910,
    "name": "Crocalor",
    "slug": "crocalor",
    "types": [
      "fire"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 911,
    "name": "Skeledirge",
    "slug": "skeledirge",
    "types": [
      "fire",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 912,
    "name": "Quaxly",
    "slug": "quaxly",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 913,
    "name": "Quaxwell",
    "slug": "quaxwell",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 914,
    "name": "Quaquaval",
    "slug": "quaquaval",
    "types": [
      "water",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 915,
    "name": "Lechonk",
    "slug": "lechonk",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 916,
    "name": "Oinkologne",
    "slug": "oinkologne",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 917,
    "name": "Tarountula",
    "slug": "tarountula",
    "types": [
      "bug"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 918,
    "name": "Spidops",
    "slug": "spidops",
    "types": [
      "bug"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 919,
    "name": "Nymble",
    "slug": "nymble",
    "types": [
      "bug"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 920,
    "name": "Lokix",
    "slug": "lokix",
    "types": [
      "bug",
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 921,
    "name": "Pawmi",
    "slug": "pawmi",
    "types": [
      "electric"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 922,
    "name": "Pawmo",
    "slug": "pawmo",
    "types": [
      "electric",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 923,
    "name": "Pawmot",
    "slug": "pawmot",
    "types": [
      "electric",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 924,
    "name": "Tandemaus",
    "slug": "tandemaus",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 925,
    "name": "Maushold",
    "slug": "maushold",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 926,
    "name": "Fidough",
    "slug": "fidough",
    "types": [
      "fairy"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 927,
    "name": "Dachsbun",
    "slug": "dachsbun",
    "types": [
      "fairy"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 928,
    "name": "Smoliv",
    "slug": "smoliv",
    "types": [
      "grass",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 929,
    "name": "Dolliv",
    "slug": "dolliv",
    "types": [
      "grass",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 930,
    "name": "Arboliva",
    "slug": "arboliva",
    "types": [
      "grass",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 931,
    "name": "Squawkabilly",
    "slug": "squawkabilly",
    "types": [
      "normal",
      "flying"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 932,
    "name": "Nacli",
    "slug": "nacli",
    "types": [
      "rock"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 933,
    "name": "Naclstack",
    "slug": "naclstack",
    "types": [
      "rock"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 934,
    "name": "Garganacl",
    "slug": "garganacl",
    "types": [
      "rock"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 935,
    "name": "Charcadet",
    "slug": "charcadet",
    "types": [
      "fire"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 936,
    "name": "Armarouge",
    "slug": "armarouge",
    "types": [
      "fire",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 937,
    "name": "Ceruledge",
    "slug": "ceruledge",
    "types": [
      "fire",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 938,
    "name": "Tadbulb",
    "slug": "tadbulb",
    "types": [
      "electric"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 939,
    "name": "Bellibolt",
    "slug": "bellibolt",
    "types": [
      "electric"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 940,
    "name": "Wattrel",
    "slug": "wattrel",
    "types": [
      "electric",
      "flying"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 941,
    "name": "Kilowattrel",
    "slug": "kilowattrel",
    "types": [
      "electric",
      "flying"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 942,
    "name": "Maschiff",
    "slug": "maschiff",
    "types": [
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 943,
    "name": "Mabosstiff",
    "slug": "mabosstiff",
    "types": [
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 944,
    "name": "Shroodle",
    "slug": "shroodle",
    "types": [
      "poison",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 945,
    "name": "Grafaiai",
    "slug": "grafaiai",
    "types": [
      "poison",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 946,
    "name": "Bramblin",
    "slug": "bramblin",
    "types": [
      "grass",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 947,
    "name": "Brambleghast",
    "slug": "brambleghast",
    "types": [
      "grass",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 948,
    "name": "Toedscool",
    "slug": "toedscool",
    "types": [
      "ground",
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 949,
    "name": "Toedscruel",
    "slug": "toedscruel",
    "types": [
      "ground",
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 950,
    "name": "Klawf",
    "slug": "klawf",
    "types": [
      "rock"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 951,
    "name": "Capsakid",
    "slug": "capsakid",
    "types": [
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 952,
    "name": "Scovillain",
    "slug": "scovillain",
    "types": [
      "grass",
      "fire"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 953,
    "name": "Rellor",
    "slug": "rellor",
    "types": [
      "bug"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 954,
    "name": "Rabsca",
    "slug": "rabsca",
    "types": [
      "bug",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 955,
    "name": "Flittle",
    "slug": "flittle",
    "types": [
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 956,
    "name": "Espathra",
    "slug": "espathra",
    "types": [
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 957,
    "name": "Tinkatink",
    "slug": "tinkatink",
    "types": [
      "fairy",
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 958,
    "name": "Tinkatuff",
    "slug": "tinkatuff",
    "types": [
      "fairy",
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 959,
    "name": "Tinkaton",
    "slug": "tinkaton",
    "types": [
      "fairy",
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 960,
    "name": "Wiglett",
    "slug": "wiglett",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 961,
    "name": "Wugtrio",
    "slug": "wugtrio",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 962,
    "name": "Bombirdier",
    "slug": "bombirdier",
    "types": [
      "flying",
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 963,
    "name": "Finizen",
    "slug": "finizen",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 964,
    "name": "Palafin",
    "slug": "palafin",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 965,
    "name": "Varoom",
    "slug": "varoom",
    "types": [
      "steel",
      "poison"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 966,
    "name": "Revavroom",
    "slug": "revavroom",
    "types": [
      "steel",
      "poison"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 967,
    "name": "Cyclizar",
    "slug": "cyclizar",
    "types": [
      "dragon",
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 968,
    "name": "Orthworm",
    "slug": "orthworm",
    "types": [
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 969,
    "name": "Glimmet",
    "slug": "glimmet",
    "types": [
      "rock",
      "poison"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 970,
    "name": "Glimmora",
    "slug": "glimmora",
    "types": [
      "rock",
      "poison"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 971,
    "name": "Greavard",
    "slug": "greavard",
    "types": [
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 972,
    "name": "Houndstone",
    "slug": "houndstone",
    "types": [
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 973,
    "name": "Flamigo",
    "slug": "flamigo",
    "types": [
      "flying",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 974,
    "name": "Cetoddle",
    "slug": "cetoddle",
    "types": [
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 975,
    "name": "Cetitan",
    "slug": "cetitan",
    "types": [
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 976,
    "name": "Veluza",
    "slug": "veluza",
    "types": [
      "water",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 977,
    "name": "Dondozo",
    "slug": "dondozo",
    "types": [
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 978,
    "name": "Tatsugiri",
    "slug": "tatsugiri",
    "types": [
      "dragon",
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 979,
    "name": "Annihilape",
    "slug": "annihilape",
    "types": [
      "fighting",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 980,
    "name": "Clodsire",
    "slug": "clodsire",
    "types": [
      "poison",
      "ground"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 981,
    "name": "Farigiraf",
    "slug": "farigiraf",
    "types": [
      "normal",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 982,
    "name": "Dudunsparce",
    "slug": "dudunsparce",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 983,
    "name": "Kingambit",
    "slug": "kingambit",
    "types": [
      "dark",
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 984,
    "name": "Great Tusk",
    "slug": "great-tusk",
    "types": [
      "ground",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 985,
    "name": "Scream Tail",
    "slug": "scream-tail",
    "types": [
      "fairy",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 986,
    "name": "Brute Bonnet",
    "slug": "brute-bonnet",
    "types": [
      "grass",
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 987,
    "name": "Flutter Mane",
    "slug": "flutter-mane",
    "types": [
      "ghost",
      "fairy"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 988,
    "name": "Slither Wing",
    "slug": "slither-wing",
    "types": [
      "bug",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 989,
    "name": "Sandy Shocks",
    "slug": "sandy-shocks",
    "types": [
      "electric",
      "ground"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 990,
    "name": "Iron Treads",
    "slug": "iron-treads",
    "types": [
      "ground",
      "steel"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 991,
    "name": "Iron Bundle",
    "slug": "iron-bundle",
    "types": [
      "ice",
      "water"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 992,
    "name": "Iron Hands",
    "slug": "iron-hands",
    "types": [
      "fighting",
      "electric"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 993,
    "name": "Iron Jugulis",
    "slug": "iron-jugulis",
    "types": [
      "dark",
      "flying"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 994,
    "name": "Iron Moth",
    "slug": "iron-moth",
    "types": [
      "fire",
      "poison"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 995,
    "name": "Iron Thorns",
    "slug": "iron-thorns",
    "types": [
      "rock",
      "electric"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 996,
    "name": "Frigibax",
    "slug": "frigibax",
    "types": [
      "dragon",
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 997,
    "name": "Arctibax",
    "slug": "arctibax",
    "types": [
      "dragon",
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 998,
    "name": "Baxcalibur",
    "slug": "baxcalibur",
    "types": [
      "dragon",
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 999,
    "name": "Gimmighoul",
    "slug": "gimmighoul",
    "types": [
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1000,
    "name": "Gholdengo",
    "slug": "gholdengo",
    "types": [
      "steel",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1001,
    "name": "Wo-Chien",
    "slug": "wo-chien",
    "types": [
      "dark",
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1002,
    "name": "Chien-Pao",
    "slug": "chien-pao",
    "types": [
      "dark",
      "ice"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1003,
    "name": "Ting-Lu",
    "slug": "ting-lu",
    "types": [
      "dark",
      "ground"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1004,
    "name": "Chi-Yu",
    "slug": "chi-yu",
    "types": [
      "dark",
      "fire"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1005,
    "name": "Roaring Moon",
    "slug": "roaring-moon",
    "types": [
      "dragon",
      "dark"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1006,
    "name": "Iron Valiant",
    "slug": "iron-valiant",
    "types": [
      "fairy",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1007,
    "name": "Koraidon",
    "slug": "koraidon",
    "types": [
      "fighting",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1008,
    "name": "Miraidon",
    "slug": "miraidon",
    "types": [
      "electric",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1009,
    "name": "Walking Wake",
    "slug": "walking-wake",
    "types": [
      "water",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1010,
    "name": "Iron Leaves",
    "slug": "iron-leaves",
    "types": [
      "grass",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1011,
    "name": "Dipplin",
    "slug": "dipplin",
    "types": [
      "grass",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1012,
    "name": "Poltchageist",
    "slug": "poltchageist",
    "types": [
      "grass",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1013,
    "name": "Sinistcha",
    "slug": "sinistcha",
    "types": [
      "grass",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1014,
    "name": "Okidogi",
    "slug": "okidogi",
    "types": [
      "poison",
      "fighting"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1015,
    "name": "Munkidori",
    "slug": "munkidori",
    "types": [
      "poison",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1016,
    "name": "Fezandipiti",
    "slug": "fezandipiti",
    "types": [
      "poison",
      "fairy"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1017,
    "name": "Ogerpon",
    "slug": "ogerpon",
    "types": [
      "grass"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1018,
    "name": "Archaludon",
    "slug": "archaludon",
    "types": [
      "steel",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1019,
    "name": "Hydrapple",
    "slug": "hydrapple",
    "types": [
      "grass",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1020,
    "name": "Gouging Fire",
    "slug": "gouging-fire",
    "types": [
      "fire",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1021,
    "name": "Raging Bolt",
    "slug": "raging-bolt",
    "types": [
      "electric",
      "dragon"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1022,
    "name": "Iron Boulder",
    "slug": "iron-boulder",
    "types": [
      "rock",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1023,
    "name": "Iron Crown",
    "slug": "iron-crown",
    "types": [
      "steel",
      "psychic"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1024,
    "name": "Terapagos",
    "slug": "terapagos",
    "types": [
      "normal"
    ],
    "generation": 9,
    "region": "Paldea"
  },
  {
    "id": 1025,
    "name": "Pecharunt",
    "slug": "pecharunt",
    "types": [
      "poison",
      "ghost"
    ],
    "generation": 9,
    "region": "Paldea"
  }
];

const ARTWORK_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";
export const POKEDEX_DATA: PokedexEntry[] = POKEDEX_RAW.map((entry) => ({
  ...entry,
  artwork: `${ARTWORK_BASE}/other/official-artwork/${entry.id}.png`,
  sprite: `${ARTWORK_BASE}/${entry.id}.png`,
}));

export const GENERATION_REGIONS = [
  { gen: 1, region: "Kanto", range: "1–151", count: 151 },
  { gen: 2, region: "Johto", range: "152–251", count: 100 },
  { gen: 3, region: "Hoenn", range: "252–386", count: 135 },
  { gen: 4, region: "Sinnoh", range: "387–493", count: 107 },
  { gen: 5, region: "Unova", range: "494–649", count: 156 },
  { gen: 6, region: "Kalos", range: "650–721", count: 72 },
  { gen: 7, region: "Alola", range: "722–809", count: 88 },
  { gen: 8, region: "Galar", range: "810–905", count: 96 },
  { gen: 9, region: "Paldea", range: "906–1025", count: 120 },
];

export function getPokemonByIdOrSlug(idOrSlug: string | number): PokedexEntry | undefined {
  if (typeof idOrSlug === "number" ? Number.isInteger(idOrSlug) : /^\d+$/.test(idOrSlug.trim())) {
    const num = Number(idOrSlug);
    return POKEDEX_DATA[num - 1];
  }
  const lower = String(idOrSlug).toLowerCase().trim();
  const directMatch = POKEDEX_DATA.find(
    (p) => p.slug === lower || p.name.toLowerCase() === lower
  );
  if (directMatch) return directMatch;

  // Fallback: match if slug or name is the prefix of a form query (e.g. "aegislash-shield" -> "aegislash")
  return POKEDEX_DATA.find(
    (p) => lower.startsWith(p.slug + "-") || lower.startsWith(p.name.toLowerCase() + " ")
  );
}

export function findPokemonForCardName(cardName: string): PokedexEntry | undefined {
  if (!cardName) return undefined;
  const raw = cardName.trim();
  if (/code card/i.test(raw)) return undefined;

  // 1. Strip card number suffixes and variant parentheticals
  let clean = raw.replace(/\s*-\s*\d+\/\d+.*$/, "");
  clean = clean.replace(/\s*\([^)]*\)/g, "").trim();

  // 2. Strip trainer/variant prefixes
  const prefixRegex = /^(dark|light|shining|radiant|rocket'?s|blaine'?s|erika'?s|brock'?s|misty'?s|giovanni'?s|sabrina'?s|koga'?s|lt\.?\s*surge'?s)\s+/i;
  const strippedPrefix = clean.replace(prefixRegex, "").trim();

  // 3. Strip mechanics suffixes
  const suffixRegex = /\s+(ex|gx|vmax|vstar|v-union|v|tag\s+team|prime|lv\.?\s*x|break|star|δ)$/i;
  const strippedSuffix = strippedPrefix.replace(suffixRegex, "").trim();

  // a) Exact match on cleaned name
  const match1 = POKEDEX_DATA.find(
    (p) => p.name.toLowerCase() === strippedSuffix.toLowerCase() || p.slug === strippedSuffix.toLowerCase()
  );
  if (match1) return match1;

  // b) Word-boundary match across all species (longest names checked first so Mewtwo precedes Mew)
  const sortedByLength = [...POKEDEX_DATA].sort((a, b) => b.name.length - a.name.length);
  return sortedByLength.find((p) => {
    const escaped = p.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`\\b${escaped}\\b`, "i");
    return pattern.test(clean);
  });
}

