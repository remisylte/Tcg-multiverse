// Crossverse.lab // POOL REAL: 466 cartas únicas · 23 universos (Códice v2; ver tools/merge_v2.py e infer_tags.py)
const ROSTER_DATA = [
 {
  "id": 1,
  "name": "Izuku Midoriya (Deku)",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "WIL"
  ],
  "good": "Fuerza, Velocidad ( SPEED_TIER_3 — OFA 100% / Gearshift), Habilidades (Blackwhip, Float, Smokescreen), Voluntad ( IRON_WILL )",
  "req": "Req. Cuerpo Preparado ( SELF_DESTRUCT ): Sin alta Durabilidad o Rebobinado Temporal te rompes los huesos al atacar. Carga culpa interna ( GUILT_BURDEN ) y posee vuelo ( FLIGHT ).",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [
    "GUILT_BURDEN",
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Izuku Midoriya",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 2,
  "name": "Katsuki Bakugo",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "Velocidad ( SPEED_TIER_2 — Propulsión explosiva), Habilidades (Explosión / Stun Grenade), Voluntad ( IRON_WILL ), IQ instintivo",
  "req": "Req. Resistencia al retroceso ( SELF_DESTRUCT ) y Frío ( COLD_VULNERABLE ): Cuerpos frágiles se dislocan los brazos; suda menos en frío/nieve; ruidoso ( LOUD_MOUTH , sabotea sigilo).",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [
    "COLD_VULNERABLE",
    "SELF_DESTRUCT"
   ],
   "psyche": [
    "EGO_SOLO",
    "IRON_WILL",
    "LOUD_MOUTH"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Katsuki Bakugo",
   "url": null
  },
  "speedTier": 2
 },
 {
  "id": 3,
  "name": "Shoto Todoroki",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Medio Frío Medio Caliente), Durabilidad térmica ( SNOW_SPECIALIST )",
  "req": "Regulación Térmica: Usar solo un lado congela o sobrecalienta el cuerpo sin equilibrio elemental; destaca en ARENA_SNOW .",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "ICE"
   ],
   "body": [],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "ELEMENTAL"
  ],
  "portrait": {
   "wikiTitle": "Shoto Todoroki",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 4,
  "name": "Ochaco Uraraka",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Zero Gravity), Voluntad",
  "req": "Límite de peso: Náuseas si excede carga; potencia cualquier Velocidad al eliminar fricción y anula control terrestre rival.",
  "dims": {
   "energy": [],
   "concepts": [
    "GRAVITY"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "NAUSEA_LIMIT",
   "EMPATHIC"
  ],
  "portrait": {
   "wikiTitle": "Ochaco Uraraka",
   "url": null
  }
 },
 {
  "id": 5,
  "name": "Tenya Iida",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "SPD"
  ],
  "good": "Velocidad ( SPEED_TIER_2 — Engine / Recipro Burst), Fuerza (patadas)",
  "req": "Sobrecalentamiento: Motores se apagan tras Recipro; mentalidad muy rígida.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "ENGINE_SPEED",
   "OVERHEAT",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Tenya Iida",
   "url": null
  },
  "speedTier": 2
 },
 {
  "id": 6,
  "name": "Eijiro Kirishima",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "DUR",
   "WIL"
  ],
  "good": "Durabilidad, Fuerza (Hardening / Unbreakable), Voluntad",
  "req": "Desgaste y alcance: El endurecimiento cede tras golpes continuos; cero ataques a distancia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TANK_BODY",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Eijiro Kirishima",
   "url": null
  }
 },
 {
  "id": 7,
  "name": "Momo Yaoyorozu",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio enciclopédico), Habilidades (Creation), Arma",
  "req": "Req. Alto IQ + Lípidos: Creation queda inútil si el IQ de la ficha es bajo; consume grasa corporal.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "CREATION_ITEM",
   "GENIUS_IQ",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Momo Yaoyorozu",
   "url": null
  }
 },
 {
  "id": 8,
  "name": "Denki Kaminari",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Electrificación), Arma (Sharpshooting Gear)",
  "req": "Cortocircuito: Descargar al máximo fríe el cerebro (IQ nulo); peligroso con agua o metal propio; inútil contra goma (Luffy).",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SHORT_CIRCUIT_DUMB"
  ],
  "portrait": {
   "wikiTitle": "Denki Kaminari",
   "url": null
  }
 },
 {
  "id": 9,
  "name": "Fumikage Tokoyami",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Habilidades, Fuerza, Durabilidad (Dark Shadow)",
  "req": "Luz vs Oscuridad: Fuego o luz brillante propia debilitan a Dark Shadow; sin Voluntad te posee.",
  "dims": {
   "energy": [],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "LIGHT_WEAK",
   "DARK_BERSERK"
  ],
  "portrait": {
   "wikiTitle": "Fumikage Tokoyami",
   "url": null
  }
 },
 {
  "id": 10,
  "name": "Tsuyu Asui (Froppy)",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad ( SPEED_TIER_2 ), Habilidades (agilidad anfibia, camuflaje), IQ",
  "req": "Hibernación ( COLD_VULNERABLE ): El frío, hielo propio o ARENA_SNOW la adormecen al instante; el agua conduce electricidad propia.",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [
    "COLD_VULNERABLE"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "COLD_SLEEP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Tsuyu Asui",
   "url": null
  },
  "speedTier": 2,
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 11,
  "name": "Kyoka Jiro",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Earphone Jack), Arma (Amplificadores)",
  "req": "Oídos sensibles: Su Arma duplica poderes sónicos (Present Mic/Lúcio/Maria Anna Mozart), pero su físico sufre ruidos sin control.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SONIC_WAVE",
   "SENSITIVE_EARS"
  ],
  "portrait": {
   "wikiTitle": "Kyoka Jiro",
   "url": null
  }
 },
 {
  "id": 12,
  "name": "Mina Ashido",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad, Habilidades (Ácido / patinaje ácido)",
  "req": "Corrosión propia: Abusar de la acidez quema su propia piel y equipo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "POISON",
   "ACID",
   "ENERGETIC"
  ],
  "portrait": {
   "wikiTitle": "Mina Ashido",
   "url": null
  }
 },
 {
  "id": 13,
  "name": "Hanta Sero",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad (balanceo aéreo), Habilidades / Arma (Cinta)",
  "req": "Fuego y resequedad: El fuego propio quema su cinta; se deshidrata si abusa.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "BIND_CONTROL",
   "COLD_BRITTLE"
  ],
  "portrait": {
   "wikiTitle": "Hanta Sero",
   "url": null
  }
 },
 {
  "id": 14,
  "name": "Minoru Mineta",
  "universe": "My Hero Academia",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Pop Off esferas súper adhesivas)",
  "req": "Cuerpo frágil y cobardía: Sangra si arranca muchas esferas; pánico fácil y cae ante cualquier encanto.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC",
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "BIND_CONTROL"
  ],
  "portrait": {
   "wikiTitle": "Minoru Mineta",
   "url": null
  }
 },
 {
  "id": 15,
  "name": "Toru Hagakure",
  "universe": "My Hero Academia",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Invisibilidad + Refracción de Luz), Sigilo",
  "req": "Sin ropa común ( COLD_VULNERABLE ): Pelea sin ropa convencional para ser invisible (anula hilos de Jeanist), pero sufre hipotermia severa en ARENA_SNOW .",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHT"
   ],
   "body": [],
   "costs": [
    "COLD_VULNERABLE"
   ],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "FLASH_EXPOSED"
  ],
  "portrait": {
   "wikiTitle": "Toru Hagakure",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 16,
  "name": "All Might",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Voluntad (Símbolo de la Paz)",
  "req": "Límite de tiempo: Herida mortal limita su forma musculosa antes de quedar debilitado.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "HERO_WILL",
   "TIME_LIMIT_FORM"
  ],
  "portrait": {
   "wikiTitle": "All Might",
   "url": null
  }
 },
 {
  "id": 17,
  "name": "Endeavor",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Habilidades (Hellflame), Durabilidad",
  "req": "Sobrecalentamiento extremo: Se quema por dentro si no regula el calor (sinergia con hielo de Shoto).",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "LOUD_MOUTH"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "OVERHEAT"
  ],
  "portrait": {
   "wikiTitle": "Endeavor",
   "url": null
  }
 },
 {
  "id": 18,
  "name": "Hawks",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad ( SPEED_TIER_2 — vuelo supersónico), Habilidades (Fierce Wings), IQ, FLIGHT",
  "req": "Debilidad al fuego: Cualquier habilidad de fuego propio (Endeavor, Dabi, Burnice) quema sus plumas.",
  "dims": {
   "energy": [],
   "concepts": [
    "WIND"
   ],
   "body": [
    "FLIGHT",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "WINGED_FLIGHT",
   "GENIUS_IQ",
   "FLAMMABLE_WINGS"
  ],
  "portrait": {
   "wikiTitle": "Hawks",
   "url": null
  },
  "speedTier": 2
 },
 {
  "id": 19,
  "name": "Mirko",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Voluntad (Instinto salvaje)",
  "req": "Temeraria / Cero táctica: Se lanza sin planificar; baja IQ estratégico para habilidades complejas.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "RECKLESS",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Mirko",
   "url": null
  }
 },
 {
  "id": 20,
  "name": "Eraser Head (Aizawa)",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ, Habilidades (Erasure borra poderes), Arma (Vendas)",
  "req": "Ojo seco / Mutantes: Si parpadea vuelve el poder rival; no afecta mutaciones físicas puras.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "POWER_NULLIFY",
   "DRY_EYES",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Eraser Head",
   "url": null
  }
 },
 {
  "id": 21,
  "name": "Best Jeanist",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Fiber Master - control de hilos/ropa), IQ",
  "req": "Req. Fibras cercanas: Inútil si vas sin ropa (Hagakure/Mirio) o en entornos sin tela/cables.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "BIND_CONTROL",
   "NO_CLOTHES_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Best Jeanist",
   "url": null
  }
 },
 {
  "id": 22,
  "name": "Edgeshot",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, Habilidades (Foldabody cuerpo plano), IQ",
  "req": "Cuerpo delgado: Poca fuerza física de choque; vulnerable a ataques de área.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "PAPER_THIN"
  ],
  "portrait": {
   "wikiTitle": "Edgeshot",
   "url": null
  }
 },
 {
  "id": 23,
  "name": "Fat Gum",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Durabilidad (absorbe impactos), Fuerza (modo delgado)",
  "req": "Quema de grasa: Su golpe máximo consume su escudo defensivo; gran reserva para Tamaki.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TANK_BODY",
   "ABSORB_IMPACT",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Fat Gum",
   "url": null
  }
 },
 {
  "id": 24,
  "name": "Mt. Lady",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Gigantification)",
  "req": "Objetivo colosal: Blanco gigante imposible de fallar frente a francotiradores y ataques pesados.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GIANT_BODY",
   "TIGHT_SPACE_FAIL"
  ],
  "portrait": {
   "wikiTitle": "Mt. Lady",
   "url": null
  }
 },
 {
  "id": 25,
  "name": "Kamui Woods",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Arbor - captura con madera), Velocidad",
  "req": "Debilidad elemental: El fuego o hielo propio destruyen su madera al instante.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "PLANT_NATURE",
   "FLAMMABLE",
   "HERO_WILL"
  ],
  "portrait": {
   "wikiTitle": "Kamui Woods",
   "url": null
  }
 },
 {
  "id": 26,
  "name": "Present Mic",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Voice ondas sónicas), Arma (Bocina)",
  "req": "Fuego amigo auditivo: Con el Arma de Jiro duplica potencia; ruidoso (sabotea sigilo).",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "LOUD_MOUTH"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Present Mic",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 27,
  "name": "Midnight",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Somnambulist gas somnífero + Encanto), Arma (Látigo)",
  "req": "Depende del viento y distancia: Requiere rasgar su traje y tiene corto alcance.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Midnight",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 28,
  "name": "Gang Orca",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad, Habilidades (ondas ultrasónicas)",
  "req": "Resequedad: El calor extremo o fuego propio lo debilita rápido por falta de hidratación.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND",
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DRY_HEAT_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Gang Orca",
   "url": null
  }
 },
 {
  "id": 29,
  "name": "Ryukyu",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad, Habilidades (transformación en dragón), FLIGHT",
  "req": "Tamaño colosal: Blanco enorme en aire despejado; ventaja aérea sobre agua ( ARENA_SEA ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "DRAGON_FORM",
   "TANK_BODY",
   "HERO_WILL"
  ],
  "portrait": {
   "wikiTitle": "Ryukyu",
   "url": null
  },
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 30,
  "name": "Sir Nighteye",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Premonición), Habilidades (Foresight), Arma (Sellos)",
  "req": "Condición estricta: Requiere contacto físico y visual; físico humano frágil.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Sir Nighteye",
   "url": null
  }
 },
 {
  "id": 31,
  "name": "Lady Nagant",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Arma / Habilidades (Rifle en brazo + Air Walk), IQ (balística)",
  "req": "Cuerpo a cuerpo: Pierde ventaja a corta distancia; counter de puntos débiles (Mydei).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SNIPER",
   "SELF_DESTRUCT_CONTRACT"
  ],
  "portrait": {
   "wikiTitle": "Lady Nagant",
   "url": null
  }
 },
 {
  "id": 32,
  "name": "Star and Stripe",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (New Order altera reglas físicas), Fuerza, Durabilidad",
  "req": "Req. Alto IQ + Nombre real: Solo 2 reglas activas; exige tocar al rival y saber su nombre real.",
  "dims": {
   "energy": [],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "RULE_LIMIT"
  ],
  "portrait": {
   "wikiTitle": "Star and Stripe",
   "url": null
  }
 },
 {
  "id": 33,
  "name": "Mirio Togata (Lemillion)",
  "universe": "My Hero Academia",
  "stats": [
   "SPD",
   "ABL",
   "WIL"
  ],
  "good": "Velocidad, Habilidades (Permeation), Voluntad",
  "req": "Req. IQ extremo: Al ser intangible pierde los 5 sentidos; con IQ bajo queda ciego y atascado.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "INTANGIBLE",
   "BLIND_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Mirio Togata",
   "url": null
  }
 },
 {
  "id": 34,
  "name": "Tamaki Amajiki",
  "universe": "My Hero Academia",
  "stats": [
   "STR",
   "ABL"
  ],
  "good": "Habilidades (Manifest - transforma cuerpo en lo que come), Fuerza",
  "req": "Dieta + Ansiedad: Depende de lo ingerido (combo con Momo/Fat Gum/Charmy); baja Voluntad.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SHAPESHIFT",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Tamaki Amajiki",
   "url": null
  }
 },
 {
  "id": 35,
  "name": "Nejire Hado",
  "universe": "My Hero Academia",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Wave Motion ondas espirales y vuelo), Durabilidad, FLIGHT",
  "req": "Consume vitalidad: Agota su propia estamina rápidamente si abusa.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "ENERGY_WAVE",
   "STAMINA_DRAIN",
   "CURIOUS"
  ],
  "portrait": {
   "wikiTitle": "Nejire Hado",
   "url": null
  }
 },
 {
  "id": 36,
  "name": "Hasuichi Nishizono",
  "universe": "Rekkyou Sensen",
  "stats": [
   "ABL",
   "DUR",
   "WIL"
  ],
  "good": "Habilidades (Control botánico, raíces, flora agresiva y esporas), Voluntad, Durabilidad",
  "req": "Debilidad Elemental: El fuego o hielo extremo propio/rival ( FIRE / ICE ) quema o congela su vegetación al instante; destaca en ARENA_FOREST .",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "VEGETATION",
   "POISON",
   "FIRE_WEAK",
   "ICE_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Hasuichi Nishizono",
   "url": null
  },
  "generation": "Generation of Vegetation",
  "country": "Japón",
  "arenaTags": [
   "ARENA_FOREST"
  ]
 },
 {
  "id": 37,
  "name": "Albie Hiddleston",
  "universe": "Rekkyou Sensen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Niebla densa, ocultamiento e ilusión visual), IQ táctico",
  "req": "Dependencia Ambiental: Vientos fuertes, fuego intenso o sensores cognitivos/térmicos dispersan su niebla; destaca en ARENA_FOG_COAST .",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "FOG_MIST",
   "STEALTH_ASSASSIN",
   "ILLUSION",
   "WIND_WEAK",
   "FIRE_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Albie Hiddleston",
   "url": null
  },
  "generation": "Generation of Fog",
  "country": "Reino Unido",
  "arenaTags": [
   "ARENA_FOG_COAST"
  ]
 },
 {
  "id": 38,
  "name": "Aiden D. Adams",
  "universe": "Rekkyou Sensen",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad (Vuelo y dominio aéreo), Habilidades (Descargas atmosféricas y ataque a distancia), FLIGHT",
  "req": "Autodaño / Desgaste ( OVERCLOCK ): Liberar su potencia aérea y energética al máximo desgasta su cuerpo sin curación o rebobinado.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [
    "OVERCLOCK",
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "WINGED_FLIGHT",
   "SKY_BLAST"
  ],
  "portrait": {
   "wikiTitle": "Aiden D. Adams",
   "url": null
  },
  "generation": "Generation of Sky",
  "country": "USA"
 },
 {
  "id": 39,
  "name": "Hui Xiyi",
  "universe": "Rekkyou Sensen",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Voluntad (Fauces, mordida y agresividad depredadora cuerpo a cuerpo)",
  "req": "Alcance Corto / Instinto Salvaje: Necesita acortar distancia para morder o desgarrar; sufre contra ataques a distancia o trampas tácticas.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "FANG_BITE",
   "BERSERKER",
   "MELEE_ONLY"
  ],
  "portrait": {
   "wikiTitle": "Hui Xiyi",
   "url": null
  },
  "generation": "Generation of Fangs",
  "country": "China"
 },
 {
  "id": 40,
  "name": "Luca Akehurst",
  "universe": "Rekkyou Sensen",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad (Agilidad, movilidad errática y reflejos de insecto), Habilidades (Enjambres y mutación insectoide)",
  "req": "Fragilidad / Fuego: Sufre contra ataques de área incendiarios ( FIRE ) o control ambiental que limite su movilidad.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "INSECT_SWARM",
   "AGILITY_DODGE",
   "FIRE_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Luca Akehurst",
   "url": null
  },
  "generation": "Generation of Insects",
  "country": "Australia"
 },
 {
  "id": 41,
  "name": "Namir Shaaban",
  "universe": "Rekkyou Sensen",
  "stats": [
   "STR",
   "ABL",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Durabilidad, Arma / Habilidades (Estructuras, armas y blindaje óseo)",
  "req": "Desgaste Biológico: Crear y regenerar hueso exige alta resistencia física; impactos sónicos o vibratorios fracturan su defensa.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "BONE_ARMOR",
   "SONIC_WEAK",
   "TANK_BODY"
  ],
  "portrait": {
   "wikiTitle": "Namir Shaaban",
   "url": null
  },
  "generation": "Generation of Bones",
  "country": "Egipto"
 },
 {
  "id": 42,
  "name": "Diana Kissinger",
  "universe": "Rekkyou Sensen",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad, Fuerza, Habilidades (Manipulación telúrica, muros y control de terreno)",
  "req": "Dependencia de Contacto Terrestre: Pierde control si la elevan del suelo (Zero Gravity / vuelo) o pelean en arenas acuáticas ( ARENA_SEA ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "EARTH_GROUND_REQ",
   "TANK_BODY",
   "SHIELD_WALL"
  ],
  "portrait": {
   "wikiTitle": "Diana Kissinger",
   "url": null
  },
  "generation": "Generation of Land",
  "country": "Canadá",
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 43,
  "name": "Luong Tho",
  "universe": "Rekkyou Sensen",
  "stats": [
   "ABL",
   "DUR",
   "EST"
  ],
  "good": "Durabilidad (Cristalización, minerales y refracción), Habilidades (Proyección mineral y haces), Estética",
  "req": "Fragilidad ante Impacto Sónico / Fuerza Pura: Sus estructuras minerales refractan energía y luz, pero golpes contundentes masivos o vibraciones las quiebran.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MINERAL_CRYSTAL",
   "LIGHT_REFLECT",
   "SONIC_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Luong Tho",
   "url": null
  },
  "generation": "Generation of Minerals",
  "country": "Vietnam"
 },
 {
  "id": 44,
  "name": "Mikhail Asimov",
  "universe": "Rekkyou Sensen",
  "stats": [
   "STR",
   "SPD",
   "ABL"
  ],
  "good": "Fuerza, Velocidad, Habilidades (Instinto bestial, rastreo y ferocidad física), RUSSIAN_FLUENT",
  "req": "Instinto Depredador ( PREDATOR_HUNT ): Presiona con brutalidad física y entiende ruso (detona TSUNDERE_LEAK de Alya), pero puede caer en trampas psicológicas si no cierra distancia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "PREDATOR_HUNT",
    "RUSSIAN_FLUENT",
    "STOIC_IMMUNE",
    "TSUNDERE_LEAK"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "RUSSIAN_SPEAKER",
   "BEAST_INSTINCT",
   "HUNTER_TRACK"
  ],
  "portrait": {
   "wikiTitle": "Mikhail Asimov",
   "url": null
  },
  "generation": "Generation of Beasts",
  "country": "Rusia"
 },
 {
  "id": 45,
  "name": "Narshidurghu",
  "universe": "Rekkyou Sensen",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "IQ (Ojos de predicción y lectura de movimientos rivales), Habilidades (Economía de energía / ENERGY_EFFICIENT ), Velocidad de reacción",
  "req": "Predicción Visual Condicionada: No posee alas físicas vulnerables al fuego, pero depende de lectura visual y patrones; sufre si el rival satura su vista o rompe todo patrón lógico.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "ENERGY_EFFICIENT"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "PREDICTIVE_EYES",
   "SCAN_PREDICT"
  ],
  "portrait": {
   "wikiTitle": "Narshidurghu",
   "url": null
  },
  "generation": "Generation of Wings",
  "country": "Mongolia"
 },
 {
  "id": 46,
  "name": "Satoru Gojo",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Ilimitado + Seis Ojos + Vacío Inconmensurable), Velocidad, IQ",
  "req": "Req. IQ de Genio: Sin los Seis Ojos / IQ absoluto, el Ilimitado fríe el cerebro. Arrogancia.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "INFINITY_BARRIER",
   "SPACE_CUT",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Satoru Gojo",
   "url": null
  }
 },
 {
  "id": 47,
  "name": "Yuji Itadori",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Voluntad (Black Flash + golpe al alma)",
  "req": "Culpa interna ( GUILT_BURDEN ): Activa sinergia de culpa con Asa/Yoru; vulnerable a ataques mentales basados en trauma.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "SOUL"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "GUILT_BURDEN",
    "IRON_WILL"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Yuji Itadori",
   "url": null
  }
 },
 {
  "id": 48,
  "name": "Megumi Fushiguro",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Diez Sombras — Mahoraga, Nue), IQ",
  "req": "Invocación suicida: Con Voluntad débil o pánico invoca a Mahoraga sin domarlo y muere primero.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "SUMMON_MAHORAGA",
   "SUICIDAL_TRUMP"
  ],
  "portrait": {
   "wikiTitle": "Megumi Fushiguro",
   "url": null
  }
 },
 {
  "id": 49,
  "name": "Nobara Kugisaki",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades (Resonancia — daño directo al alma), Arma (Martillo/clavos), Voluntad",
  "req": "Req. Vínculo físico: Necesita un trozo o sangre del rival; counter letal contra almas/inmortales.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "SOUL"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Nobara Kugisaki",
   "url": null
  }
 },
 {
  "id": 50,
  "name": "Yuta Okkotsu",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Copia + Rika + Energía Maldita inmensa), Arma (Katana), IQ",
  "req": "Límite de 5 minutos: Conexión total con Rika dura solo 5 minutos al ponerse el anillo.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "POWER_COPY",
   "LOVE_BUFF",
   "FIVE_MIN_LIMIT"
  ],
  "portrait": {
   "wikiTitle": "Yuta Okkotsu",
   "url": null
  }
 },
 {
  "id": 51,
  "name": "Maki Zenin",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Restricción Celestial), Arma (Split Soul Katana)",
  "req": "CERO Energía Maldita: Anula por completo cualquier Técnica Maldita de JJK en tu ficha.",
  "dims": {
   "energy": [
    "ANTI_MAGIC",
    "ZERO_ENERGY"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Maki Zenin",
   "url": null
  }
 },
 {
  "id": 52,
  "name": "Toge Inumaki",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Discurso Maldito — órdenes absolutas)",
  "req": "Req. Cuerpo Preparado: Sin alta Durabilidad, curación o Rebobinado Temporal le revienta la garganta.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "SOUND"
   ],
   "body": [],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "THROAT_BLEED"
  ],
  "portrait": {
   "wikiTitle": "Toge Inumaki",
   "url": null
  }
 },
 {
  "id": 53,
  "name": "Panda",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (3 núcleos: Panda, Gorila, Triceratops)",
  "req": "Núcleos destructibles: No usa técnicas malditas convencionales; cae si destruyen sus 3 núcleos.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TANK_BODY",
   "MULTI_CORE"
  ],
  "portrait": {
   "wikiTitle": "Panda",
   "url": null
  }
 },
 {
  "id": 54,
  "name": "Aoi Todo",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "ABL",
   "IQ"
  ],
  "good": "Fuerza, IQ (530,000 IQ táctico), Habilidades (Boogie Woogie)",
  "req": "Req. Ambas manos / Vibraslap: Si pierde una mano sin instrumento, Boogie Woogie queda inutilizado.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TELEPORT_SWAP",
   "GENIUS_IQ",
   "IDOL_FANATIC"
  ],
  "portrait": {
   "wikiTitle": "Aoi Todo",
   "url": null
  }
 },
 {
  "id": 55,
  "name": "Kinji Hakari",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Idle Death Gamble — Jackpot inmortal 4m11s), Voluntad",
  "req": "Depende del azar (RNG): Sin Jackpot es peleador normal; sinergia rota con Aventurine/Kazuma/Silver Wolf.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "LUCK_GAMBLER",
   "INFINITE_ENERGY"
  ],
  "portrait": {
   "wikiTitle": "Kinji Hakari",
   "url": null
  }
 },
 {
  "id": 56,
  "name": "Kento Nanami",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "IQ",
   "WPN"
  ],
  "good": "Fuerza, IQ, Arma (Cuchillo - Proporción 7:3)",
  "req": "Seriedad / Tiempo Extra: Anula poderes de humor (Takaba); inmune a encantos por mentalidad estoica.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "CRIT_RATIO",
   "OVERTIME_BUFF"
  ],
  "portrait": {
   "wikiTitle": "Kento Nanami",
   "url": null
  }
 },
 {
  "id": 57,
  "name": "Mei Mei",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (codiciosa y fría), Arma (Hacha), Habilidades (Bird Strike)",
  "req": "Motivación económica: Solo arriesga su vida por dinero; cuervos frágiles salvo en ataque suicida.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "BIRD_STRIKE",
   "GREED_MONEY"
  ],
  "portrait": {
   "wikiTitle": "Mei Mei",
   "url": null
  }
 },
 {
  "id": 58,
  "name": "Ui Ui",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Teletransporte e intercambio de almas)",
  "req": "Cuerpo infantil débil: Baja Fuerza y Durabilidad; depende de recibir órdenes.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUL",
    "SPACE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Ui Ui",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 59,
  "name": "Kokichi Muta (Mechamaru)",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Marionetas y cañones de energía a gran escala)",
  "req": "Cuerpo frágil + Tecnología: Físico original enfermo; vulnerable a PEM de Sombra/Silver Wolf.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [
    "CYBORG",
    "GLASS_CANNON",
    "MECHA"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Kokichi Muta",
   "url": null
  }
 },
 {
  "id": 60,
  "name": "Noritoshi Kamo",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Manipulación de Sangre - Piercing Blood), Arma (Arco)",
  "req": "Anemia y Agua: Pierde sangre si abusa; el agua dispersa su sangre externa.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "BLOOD"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Noritoshi Kamo",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 61,
  "name": "Mai Zenin",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Arma (Revólver), Habilidades (Construcción)",
  "req": "Consumo extremo: Solo crea una bala al día antes de colapsar; baja Durabilidad.",
  "dims": {
   "energy": [
    "ANTI_MAGIC",
    "ZERO_ENERGY"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mai Zenin",
   "url": null
  }
 },
 {
  "id": 62,
  "name": "Kasumi Miwa",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "WPN"
  ],
  "good": "Arma (Katana - Simple Domain)",
  "req": "Voto Vinculante: Si la equipas con cualquier espada/katana en Arma, rompe su voto y queda bloqueada.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Kasumi Miwa",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 63,
  "name": "Master Tengen",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "IQ"
  ],
  "good": "IQ (Inmortalidad y conocimiento de barreras de 1,000 años)",
  "req": "Cero combate físico: Inútil en Fuerza/Velocidad; vulnerable a manipulación de maldiciones.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Master Tengen",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 64,
  "name": "Ryomen Sukuna",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "Fuerza, Velocidad, Habilidades (Santuario — Corte que parte el mundo + Fuga), IQ, Durabilidad",
  "req": "Arrogancia / Sin culpa: Atraviesa el Infinito de Gojo; arruina armas de Asa/Yoru por no sentir culpa.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SPACE_CUT",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Ryomen Sukuna",
   "url": null
  }
 },
 {
  "id": 65,
  "name": "Kenjaku",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (1,000 años), Habilidades (Manipulación de Maldiciones + Antigravedad)",
  "req": "Depende de reservas: Vulnerable a situaciones absurdas o humorísticas (Takaba).",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "GRAVITY"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "CURSE_ARMY",
   "GENIUS_IQ",
   "BODY_HOP"
  ],
  "portrait": {
   "wikiTitle": "Kenjaku",
   "url": null
  }
 },
 {
  "id": 66,
  "name": "Suguru Geto",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Espíritus Malditos — Uzumaki), Fuerza, Arma (Nube Playful)",
  "req": "División de fuerzas: Debe tragar maldiciones; pierde potencia máxima si divide su ejército.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "CURSE_ARMY",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Suguru Geto",
   "url": null
  }
 },
 {
  "id": 67,
  "name": "Toji Fushiguro",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Restricción Celestial), Arma (Lanza Invertida del Cielo)",
  "req": "CERO Energía Maldita: Anula Técnicas Malditas propias, pero su Lanza Invertida atraviesa barreras absolutas.",
  "dims": {
   "energy": [
    "ANTI_MAGIC",
    "ZERO_ENERGY"
   ],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Toji Fushiguro",
   "url": null
  }
 },
 {
  "id": 68,
  "name": "Mahito",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Mutación Pasiva - toca el alma, inmune a daño físico normal), IQ",
  "req": "Ataques al alma: Vulnerable contra Yuji, Sukuna, Nobara, Aqua o ataques espirituales.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "SOUL"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SHAPESHIFT"
  ],
  "portrait": {
   "wikiTitle": "Mahito",
   "url": null
  }
 },
 {
  "id": 69,
  "name": "Jogo",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Llamas Volcánicas + Meteorito Máximo), Velocidad",
  "req": "Cañón de cristal: Poder destructivo masivo pero baja Durabilidad frente a golpes directos.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Jogo",
   "url": null
  }
 },
 {
  "id": 70,
  "name": "Hanami",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad (tanque absurdo), Habilidades (plantas que drenan energía)",
  "req": "Fuego y velocidad: Vulnerable a fuego propio (Endeavor, Burnice) y enemigos ultra rápidos.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "PLANT_NATURE",
   "TANK_BODY"
  ],
  "portrait": {
   "wikiTitle": "Hanami",
   "url": null
  }
 },
 {
  "id": 71,
  "name": "Dagon",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad, Habilidades (Horizonte del Skandha — agua y shikigamis)",
  "req": "Agua saboteadora: Su agua apaga rayos/sangre/pólvora si los llevas en tu propia ficha; debilita Frutas del Diablo.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DOMAIN_SWARM"
  ],
  "portrait": {
   "wikiTitle": "Dagon",
   "url": null
  }
 },
 {
  "id": 72,
  "name": "Choso",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "DUR",
   "WIL"
  ],
  "good": "Habilidades (Manipulación de Sangre - Supernova), Durabilidad, Voluntad",
  "req": "Agua vs Híbridos: El agua dispersa su sangre; combo infinito con híbridos de Chainsaw Man.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "BLOOD"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "POISON",
   "BROTHER_BOND"
  ],
  "portrait": {
   "wikiTitle": "Choso",
   "url": null
  }
 },
 {
  "id": 73,
  "name": "Hiromi Higuruma",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio legal), Habilidades (Sentencia Mortal — Confiscación + Espada del Verdugo)",
  "req": "Juicio imparcial: La Espada de muerte instantánea solo se activa si el rival es culpable de crímenes graves.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "POWER_NULLIFY",
   "GENIUS_IQ",
   "INSTAKILL_SWORD"
  ],
  "portrait": {
   "wikiTitle": "Hiromi Higuruma",
   "url": null
  }
 },
 {
  "id": 74,
  "name": "Hajime Kashimo",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "STR",
   "SPD",
   "ABL"
  ],
  "good": "Velocidad, Fuerza, Habilidades (Energía eléctrica + Bestia Mítica Ámbar)",
  "req": "Técnica suicida + Agua: Bestia Mítica Ámbar destruye el cuerpo sin regeneración o Rebobinado Temporal.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Hajime Kashimo",
   "url": null
  }
 },
 {
  "id": 75,
  "name": "Fumihiko Takaba",
  "universe": "Jujutsu Kaisen",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Comediante — vuelve realidad lo que le da risa)",
  "req": "Req. Humor y Confianza: Si la Mentalidad de tu ficha es seria (Nanami, Megumi, Aizawa), el poder nunca se activa.",
  "dims": {
   "energy": [
    "CURSED"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "NO_KILL_RULE"
  ],
  "portrait": {
   "wikiTitle": "Fumihiko Takaba",
   "url": null
  }
 },
 {
  "id": 76,
  "name": "Denji (Chainsaw Man)",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Regenera con sangre), Voluntad caótica",
  "req": "Req. Sangre + Simp extremo: Combo roto con Choso/Power; cae al instante ante cualquier Encanto.",
  "dims": {
   "energy": [],
   "concepts": [
    "BLOOD"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Denji",
   "url": null
  }
 },
 {
  "id": 77,
  "name": "Power",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Manipulación de Sangre), Arma (Martillos/lanzas de sangre)",
  "req": "Anemia y cobardía: Baja Voluntad (huye ante rivales fuertes); pierde fuerza si abusa de su sangre.",
  "dims": {
   "energy": [],
   "concepts": [
    "BLOOD"
   ],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "NARCISSIST"
  ],
  "portrait": {
   "wikiTitle": "Power",
   "url": null
  }
 },
 {
  "id": 78,
  "name": "Aki Hayakawa",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Táctico), Arma (Katana / Clavo), Habilidades (Demonio del Futuro/Zorro)",
  "req": "Contratos mortales: Usar sus habilidades consume años de vida o cuerpo sin regeneración/Rebobinado.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "FUTURE_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Aki Hayakawa",
   "url": null
  }
 },
 {
  "id": 79,
  "name": "Makima",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Control Mental + Cadenas + Vidas de Japón), IQ",
  "req": "Req. Superioridad: Si tu Mentalidad/Voluntad es insegura (Kobeni, Mineta) te sientes inferior y se anula.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MIND_CONTROL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Makima",
   "url": null
  }
 },
 {
  "id": 80,
  "name": "Kishibe",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Fuerza, Velocidad ( SPEED_TIER_1 ), IQ (Cazador maestro), Arma (Cuchillo)",
  "req": "Sin poderes mágicos + Estoico: Inmune a encantos; puro combate físico letal.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Kishibe",
   "url": null
  },
  "speedTier": 1
 },
 {
  "id": 81,
  "name": "Himeno",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Demonio Fantasma — manos invisibles), Voluntad",
  "req": "Tributo físico: Sacrifica partes de su cuerpo; físico humano normal.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GHOST_HAND",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Himeno",
   "url": null
  }
 },
 {
  "id": 82,
  "name": "Kobeni Higashiyama",
  "universe": "Chainsaw Man",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad (Agilidad absurda bajo pánico), Arma (Cuchillo)",
  "req": "Voluntad nula: Ansiedad extrema; sabotea poderes que exigen confianza (Makima, Takaba, Subaru).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "LUCK_SURVIVOR"
  ],
  "portrait": {
   "wikiTitle": "Kobeni Higashiyama",
   "url": null
  }
 },
 {
  "id": 83,
  "name": "Angel Devil",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades / Arma (Espadas hechas robando años de vida)",
  "req": "Toque mortal involuntario: Roba vida al contacto físico; perezoso.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "LIFE_DRAIN_WEAPON",
   "LAZY_STALL",
   "TOUCH_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Angel Devil",
   "url": null
  }
 },
 {
  "id": 84,
  "name": "Beam (Demonio Tiburón)",
  "universe": "Chainsaw Man",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad, Habilidades (Nada a través de paredes y suelo)",
  "req": "Cero IQ: Fanático sin cerebro propio; arruina habilidades que exigen cálculo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SWIM_GROUND"
  ],
  "portrait": {
   "wikiTitle": "Beam",
   "url": null
  }
 },
 {
  "id": 85,
  "name": "Galgali (Violencia)",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Combate físico brutal)",
  "req": "Máscara venenosa: Sin máscara desata fuerza monstruosa pero pierde control mental.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "POISON",
   "MARTIAL_ARTS",
   "MASK_LIMITER"
  ],
  "portrait": {
   "wikiTitle": "Galgali",
   "url": null
  }
 },
 {
  "id": 86,
  "name": "Quanxi",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_3 — Hipersónica), Fuerza, Arma (Ballestas híbridas), IQ",
  "req": "Req. Sangre: Necesita beber sangre para regenerarse tras daño grave.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "REGEN_IMMORTAL",
    "SWORDSMAN",
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Quanxi",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 87,
  "name": "Yoshida Hirofumi",
  "universe": "Chainsaw Man",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, IQ (Guardaespaldas prodigio), Habilidades (Demonio Pulpo)",
  "req": "Humano sin curación: No tiene regeneración híbrida ni resistencia sobrehumana.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yoshida Hirofumi",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 88,
  "name": "Reze (Bomb Girl)",
  "universe": "Chainsaw Man",
  "stats": [
   "SPD",
   "ABL",
   "DUR"
  ],
  "good": "Velocidad, Habilidades (Explosiones corporales), Durabilidad, RUSSIAN_FLUENT",
  "req": "Agua y Aguanieve: Si se moja por completo (Dagon, Froppy, Noelle) o derrite nieve en ARENA_SNOW no puede encender chispas; entiende ruso (counter de Alya).",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "MIND_CHARM"
   ],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "RUSSIAN_FLUENT"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "EXPLOSION",
   "WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Reze",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 89,
  "name": "Katana Man",
  "universe": "Chainsaw Man",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad (Desenvaine relámpago), Arma (Katanas en brazos/cabeza)",
  "req": "Ataque lineal: Embiste en línea recta y queda expuesto por la espalda.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN",
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DASH_SLASH"
  ],
  "portrait": {
   "wikiTitle": "Katana Man",
   "url": null
  }
 },
 {
  "id": 90,
  "name": "Santa Claus",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Marionetas al tacto + forma de Oscuridad), IQ",
  "req": "Luz / Fuego: La luz brillante o fuego propio debilita su forma de Oscuridad.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "PUPPET_ARMY",
   "DARKNESS_BUFF",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Santa Claus",
   "url": null
  }
 },
 {
  "id": 91,
  "name": "Asa Mitaka / Yoru",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Arma / Habilidades (Convierte en armas todo lo que sienta suyo — Carta Única)",
  "req": "Req. Culpa real: Con Mentalidad/Voluntad culposa ( GUILT_BURDEN : Yuji, Deku, Aki) crea armas rotas; con psicópatas son papel.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC",
    "GUILT_BURDEN"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "WEAPON_FORGE",
   "GUILT_POWER"
  ],
  "portrait": {
   "wikiTitle": "Asa Mitaka / Yoru",
   "url": null
  }
 },
 {
  "id": 92,
  "name": "Fami (Hambre)",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Controla a seres hambrientos/vacíos), IQ",
  "req": "Cero combate directo: No pelea cuerpo a cuerpo; manipula peones.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "STARVE_CONTROL",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Fami",
   "url": null
  }
 },
 {
  "id": 93,
  "name": "Pochita (Hero of Hell)",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Habilidades (Borrado conceptual)",
  "req": "Destrucción ciega: No habla y destruye todo sin distinguir aliados de enemigos.",
  "dims": {
   "energy": [],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "CONCEPT_ERASE"
  ],
  "portrait": {
   "wikiTitle": "Pochita",
   "url": null
  }
 },
 {
  "id": 94,
  "name": "Demonio de la Oscuridad",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Desmembramiento telequinético + barrera), Durabilidad",
  "req": "Luz / Fuego intenso: Destellos o llamas propias reducen su ventaja primigenia.",
  "dims": {
   "energy": [],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio de la Oscuridad",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 95,
  "name": "Demonio de la Caída",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Gravedad inversa + trauma mental), Durabilidad",
  "req": "Trauma propio: Si tienes Voluntad llena de culpa ( GUILT_BURDEN ), sus recuerdos te afectan a ti también.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "GUILT_BURDEN"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio de la Caída",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 96,
  "name": "Demonio Pistola",
  "universe": "Chainsaw Man",
  "stats": [
   "STR",
   "SPD",
   "WPN"
  ],
  "good": "Velocidad, Fuerza, Arma (Lluvia de balas supersónicas a km)",
  "req": "Blanco gigante: Pierde masa corporal con cada disparo masivo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio Pistola",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 97,
  "name": "Demonio Eternidad",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Bucle espacial infinito y regeneración interna)",
  "req": "Dolor continuo: Si encuentran su núcleo y le causan dolor extremo, se rinde.",
  "dims": {
   "energy": [],
   "concepts": [
    "SPACE"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio Eternidad",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 98,
  "name": "Demonio Zorro (Kon)",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Fauces gigantes que devoran al instante)",
  "req": "Tributos y rechazo: Pide partes del cuerpo y rechaza tragarse híbridos/demonios.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio Zorro",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 99,
  "name": "Demonio del Futuro",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ / Habilidades (Visión exacta del futuro inmediato)",
  "req": "Solo observa: No tiene ataques propios; requiere buena Velocidad o Arma para aprovecharlo.",
  "dims": {
   "energy": [],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Demonio del Futuro",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 100,
  "name": "Barem Bridge",
  "universe": "Chainsaw Man",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Lanzallamas híbrido), IQ manipulador",
  "req": "Fuego propio: Quema alas, plantas y sombras si los llevas en la ficha.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Barem Bridge",
   "url": null
  }
 },
 {
  "id": 101,
  "name": "Trazacaminos (Caelus/Stelle)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Arma (Bate / Lanza / Sombrero), Durabilidad (Estelaron), Voluntad",
  "req": "Inestabilidad del Estelaron: Se distrae con basureros; requiere Voluntad estable.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Trazacaminos",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 102,
  "name": "Acheron",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Corte de la Nihilidad), Velocidad, Arma (Naught)",
  "req": "Amnesia absoluta: Si la pones en IQ, olvidas qué hacías y te pierdes camino al duelo. Atraviesa el Infinito.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "LIGHTNING",
    "REALITY_WARP"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "ZERO_NAVIGATION"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SPACE_CUT"
  ],
  "portrait": {
   "wikiTitle": "Acheron",
   "url": null
  }
 },
 {
  "id": 103,
  "name": "Firefly / SAM",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Armadura SAM), Voluntad, FLIGHT",
  "req": "Síndrome de Entropía + Tech: Vulnerable a PEM/hackeos (Sombra/Silver Wolf) y desarmado por Grace.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "FLIGHT",
    "MECHA"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "ENTROPY_LOSS"
  ],
  "portrait": {
   "wikiTitle": "Firefly / SAM",
   "url": null
  }
 },
 {
  "id": 104,
  "name": "Kafka",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Susurro Espiritual - control mental y Encanto), IQ, Arma",
  "req": "Sin miedo: Nunca mide el peligro real; depende del guion estratégico.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "LIGHTNING",
    "MIND_CHARM"
   ],
   "body": [
    "GUNSLINGER",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MIND_CONTROL"
  ],
  "portrait": {
   "wikiTitle": "Kafka",
   "url": null
  }
 },
 {
  "id": 105,
  "name": "Silver Wolf",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Edición de Éter - hackea la realidad), IQ (Hacker genio)",
  "req": "Físico frágil: Baja Fuerza/Durabilidad; combo roto con Sombra, Futaba, Belle & Wise o Aventurine.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "EMP_HACK",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Silver Wolf",
   "url": null
  }
 },
 {
  "id": 106,
  "name": "Blade",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Inmortalidad absoluta), Fuerza, Arma (Espada)",
  "req": "Deseo de morir + Mara: Recipiente perfecto para poderes suicidas; counter: Ana/daño al alma.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARA_BERSERK"
  ],
  "portrait": {
   "wikiTitle": "Blade",
   "url": null
  }
 },
 {
  "id": 107,
  "name": "The Herta (Herta Real)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio Emanadora), Habilidades (Magia/Ciencia), Arma (Cetro)",
  "req": "Aburrimiento instantáneo: Si la combinas con personajes tontos en la ficha, abandona el combate.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "PUPPET_ARMY"
  ],
  "portrait": {
   "wikiTitle": "The Herta",
   "url": null
  }
 },
 {
  "id": 108,
  "name": "Sparkle (Hanabi)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Ilusiones y cambio de identidad), IQ caótico",
  "req": "Puro caos: Sabotea planes rígidos; sinergia absoluta con Takaba, Yuzuha, Natsumi y Aha.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "ILLUSION",
   "SHAPESHIFT"
  ],
  "portrait": {
   "wikiTitle": "Sparkle",
   "url": null
  }
 },
 {
  "id": 109,
  "name": "Dan Heng (Imbibitor Lunae)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Dragón de la Permanencia — agua/rayos), Velocidad, IQ",
  "req": "Trauma de Dan Feng: Tiende a contenerse; agua sabotea rayos/pólvora si no hay control.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "WATER",
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "DRAGON_FORM"
  ],
  "portrait": {
   "wikiTitle": "Dan Heng",
   "url": null
  }
 },
 {
  "id": 110,
  "name": "Welt Yang",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Estrella del Edén — agujeros negros), IQ, Arma (Bastón)",
  "req": "Cuerpo humano envejecido: Usar gravedad máxima agota su físico sin buena Durabilidad.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "GRAVITY"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "BLACK_HOLE",
   "GENIUS_IQ",
   "OLD_STAMINA_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Welt Yang",
   "url": null
  }
 },
 {
  "id": 111,
  "name": "Himeko",
  "universe": "Honkai: Star Rail",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ (Ingeniera), Arma (Maletín sierra + Láser orbital)",
  "req": "Dependiente de tecnología: Combate cuerpo a cuerpo limitado sin soporte orbital.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "ORBITAL_LASER",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Himeko",
   "url": null
  }
 },
 {
  "id": 112,
  "name": "Siete de Marzo",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Hielo de Seis Fases / Espadas), Arma (Arco/Espadas)",
  "req": "Impulsividad y amnesia: IQ táctico bajo; su hielo adormece a Froppy.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Siete de Marzo",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 113,
  "name": "Jing Yuan",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Lightning-Lord), IQ (General estratega), Arma (Alabarda)",
  "req": "Cero prisa: Tarda en desplegar al Lightning- Lord si no se lo toma en serio al inicio.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "LIGHTNING_LORD",
   "GENIUS_IQ",
   "LAZY_STALL"
  ],
  "portrait": {
   "wikiTitle": "Jing Yuan",
   "url": null
  }
 },
 {
  "id": 114,
  "name": "Feixiao",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_3 — Hipersónica), Fuerza, Habilidades (Aureus — viento supersónico), Arma",
  "req": "Fiebre Lunar: Maldición sanguínea que puede llevarla al frenesí sin control mental.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [
    "GUNSLINGER",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Feixiao",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 115,
  "name": "Jingliu",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_3 ), Arma (Espada de hielo lunar), Habilidades (Cero absoluto), SNOW_SPECIALIST",
  "req": "Ataques de Mara: Sin su venda o Voluntad firme pierde la cordura y ataca a todos; potencia máxima en ARENA_SNOW .",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARA_BERSERK"
  ],
  "portrait": {
   "wikiTitle": "Jingliu",
   "url": null
  },
  "speedTier": 3,
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 116,
  "name": "Aventurine",
  "universe": "Honkai: Star Rail",
  "stats": [
   "IQ",
   "DUR",
   "WIL"
  ],
  "good": "Durabilidad (Escudos Conservación), IQ (Apostador), Voluntad (Suerte)",
  "req": "Todo o nada: Arriesga su vida como carnada; multiplica habilidades de azar (Hakari/Kazuma).",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "LUCK_GAMBLER",
   "SHIELD_WALL"
  ],
  "portrait": {
   "wikiTitle": "Aventurine",
   "url": null
  }
 },
 {
  "id": 117,
  "name": "Sunday",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Orden/Armonía — control de sueños), IQ",
  "req": "Rigidez absoluta: Entra en crisis si el caos (Sparkle/Aha) rompe su plan perfecto.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "MIND_CONTROL",
   "DREAM_WORLD",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Sunday",
   "url": null
  }
 },
 {
  "id": 118,
  "name": "Robin",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "WIL",
   "EST"
  ],
  "good": "Habilidades (Canto de la Armonía — buffs sónicos), Voluntad, Estética Idol",
  "req": "Soporte puro: Poca ofensiva directa; delata sigilo si llevas sombras.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "MIND_CHARM",
    "SOUND"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "TEAM_BUFF"
  ],
  "portrait": {
   "wikiTitle": "Robin",
   "url": null
  }
 },
 {
  "id": 119,
  "name": "Boothill",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Velocidad, Arma (Revólveres cyborg), Voluntad implacable",
  "req": "Cyborg temerario: Se lanza 1v1 sin cobertura; vulnerable a PEM/hackeos.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [
    "CYBORG",
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Boothill",
   "url": null
  }
 },
 {
  "id": 120,
  "name": "Dr. Ratio",
  "universe": "Honkai: Star Rail",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio académico), Arma (Tiza y pilares de yeso)",
  "req": "Alergia a tontos: Pierde eficiencia si lo combinas con personajes de IQ bajo (Aqua, Nomu, Beam).",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "IMAGINARY"
  ],
  "portrait": {
   "wikiTitle": "Dr. Ratio",
   "url": null
  }
 },
 {
  "id": 121,
  "name": "Ruan Mei",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio bióloga), Habilidades (Manipulación genética y ruptura)",
  "req": "Cero empatía: Ve todo como experimento sin importar daño colateral.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "LIFE_CREATION"
  ],
  "portrait": {
   "wikiTitle": "Ruan Mei",
   "url": null
  }
 },
 {
  "id": 122,
  "name": "Black Swan",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Guardiana de la Memoria — memocuerpo intangible), IQ",
  "req": "Mentes caóticas: Leer recuerdos de Acheron, Aha o Subaru (Tabú) le provoca colapso mental.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "MEMORY_MIND",
   "INTANGIBLE"
  ],
  "portrait": {
   "wikiTitle": "Black Swan",
   "url": null
  }
 },
 {
  "id": 123,
  "name": "Argenti",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Lanza de la Belleza), Voluntad caballeresca",
  "req": "Obsesión con la Belleza: Pierde tiempo elogiando al rival antes de atacar.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HONOR_CODE",
   "BEAUTY_KNIGHT"
  ],
  "portrait": {
   "wikiTitle": "Argenti",
   "url": null
  }
 },
 {
  "id": 124,
  "name": "Fu Xuan",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "IQ / Habilidades (Matriz de Presciencia — predice y revierte daño), Durabilidad",
  "req": "Dolor del Omniscia: El tercer ojo le causa dolor crónico y tiene límites de cálculo.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "GENIUS_IQ",
   "DAMAGE_REVERSE"
  ],
  "portrait": {
   "wikiTitle": "Fu Xuan",
   "url": null
  }
 },
 {
  "id": 125,
  "name": "Bronya Rand",
  "universe": "Honkai: Star Rail",
  "stats": [
   "IQ",
   "WPN",
   "WIL"
  ],
  "good": "IQ (Líder táctica), Arma (Rifle con bayoneta), Voluntad",
  "req": "Humana normal: Sin poderes sobrenaturales; depende de estrategia y liderazgo.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Bronya Rand",
   "url": null
  }
 },
 {
  "id": 126,
  "name": "Seele",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad (Teletransporte corto y corte rápido), Arma (Guadaña)",
  "req": "Impaciencia: Se lanza de cabeza sin revisar trampas.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "QUANTUM",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Seele",
   "url": null
  }
 },
 {
  "id": 127,
  "name": "Gepard Landau",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Muro de hielo blindado), Fuerza, Arma (Estuche)",
  "req": "Lento: Tanque frontal predecible ante enemigos muy rápidos.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "SHIELD_WALL"
  ],
  "portrait": {
   "wikiTitle": "Gepard Landau",
   "url": null
  }
 },
 {
  "id": 128,
  "name": "Huohuo",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Curación y exorcismo con Sr. Cola), Velocidad (huyendo)",
  "req": "Cobardía extrema: Voluntad mínima; entra en pánico y sabotea poderes de confianza.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "HEAL_CLEANSE"
  ],
  "portrait": {
   "wikiTitle": "Huohuo",
   "url": null
  }
 },
 {
  "id": 129,
  "name": "Gallagher",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "Durabilidad, Habilidades (Curación / Garras de fuego), IQ detective",
  "req": "Existencia ficticia: Se desvanece tras cumplir su propósito.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Gallagher",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 130,
  "name": "Aha (Exultación)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Caos cósmico impredecible), Voluntad",
  "req": "Cero seriedad: Puede sabotear su propia victoria solo porque le parece gracioso.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Aha",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 131,
  "name": "Phainon (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Arma (Espada solar), Voluntad heroica",
  "req": "Peso del destino: Absorber la carga de los Titanes consume su cuerpo sin buen soporte.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HERO_WILL"
  ],
  "portrait": {
   "wikiTitle": "Phainon",
   "url": null
  }
 },
 {
  "id": 132,
  "name": "Cyrene (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Manipulación de tiempo y recuerdos), IQ",
  "req": "Atada al ciclo: Activa Rebobinado Temporal para curar retroceso físico propio.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "MIND_CHARM",
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MEMORY_MIND"
  ],
  "portrait": {
   "wikiTitle": "Cyrene",
   "url": null
  }
 },
 {
  "id": 133,
  "name": "Castorice (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Toque de la Muerte + Dragón Esquelético), Durabilidad",
  "req": "Maldición mortal involuntaria: Mata con el roce de su piel incluso sin querer.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "SOUL"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DEATH_TOUCH",
   "DRAGON_FORM"
  ],
  "portrait": {
   "wikiTitle": "Castorice",
   "url": null
  }
 },
 {
  "id": 134,
  "name": "Mydei (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "STR",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Inmortalidad en batalla), Voluntad",
  "req": "Talón de Aquiles: Invulnerable salvo si golpean su espalda (vulnerable a francotiradores/sigilo).",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Mydei",
   "url": null
  }
 },
 {
  "id": 135,
  "name": "Aglaea (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Hilos dorados de control), IQ estratégica",
  "req": "Pérdida de sentidos humanos: Usar sus hilos divinos va borrando sus emociones.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "BIND_CONTROL",
   "BLIND_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Aglaea",
   "url": null
  }
 },
 {
  "id": 136,
  "name": "Tribbie (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Portales dimensionales), IQ",
  "req": "Alma fragmentada: Cuerpos pequeños con baja fuerza física bruta.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "TELEPORT_PORTAL",
   "TRIPLE_MIND"
  ],
  "portrait": {
   "wikiTitle": "Tribbie",
   "url": null
  }
 },
 {
  "id": 137,
  "name": "Anaxa (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Erudito hereje), Habilidades (Alquimia del alma), Arma (Rifle)",
  "req": "Autosacrificio experimental: Arriesga su propia vida para activar su alquimia.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "ALCHEMY_WEAKNESS"
  ],
  "portrait": {
   "wikiTitle": "Anaxa",
   "url": null
  }
 },
 {
  "id": 138,
  "name": "Hyacine (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Curación celestial + Pegaso Ica), Voluntad",
  "req": "Soporte médico: Baja ofensiva directa sin Arma o Fuerza en otra casilla.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Hyacine",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 139,
  "name": "Cipher (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "SPD",
   "IQ"
  ],
  "good": "Velocidad (Robo conceptual), IQ (Astucia de ladrona)",
  "req": "Req. Engaño creíble: Pierde ventaja si el rival descubre su mentira.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "ILLUSION",
   "GREED_MONEY"
  ],
  "portrait": {
   "wikiTitle": "Cipher",
   "url": null
  }
 },
 {
  "id": 140,
  "name": "Lygus (Amphoreus)",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Manipulador detrás de Amphoreus), Habilidades (Control de sistemas)",
  "req": "Opera en las sombras: No es peleador frontal cuerpo a cuerpo.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [
    "MECHA"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Lygus",
   "url": null
  }
 },
 {
  "id": 141,
  "name": "Luocha",
  "universe": "Honkai: Star Rail",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Curación de Abundancia), IQ, Arma (Estoque)",
  "req": "Carga del ataúd: Lleva un ataúd sellado que limita movilidad y oculta secretos.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Luocha",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 142,
  "name": "Topaz & Numby",
  "universe": "Honkai: Star Rail",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ (Estratega financiera IPC), Arma (Pistola + Numby — Carta Única)",
  "req": "Humana normal: Depende de tecnología de la IPC y de Numby.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "BEAST_SUMMON"
  ],
  "portrait": {
   "wikiTitle": "Topaz & Numby",
   "url": null
  }
 },
 {
  "id": 143,
  "name": "Hoshimi Miyabi (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_3 ), Arma (Tailless — katana maldita), Habilidades (Cortes dimensionales)",
  "req": "Req. Voluntad firme: Con Voluntad débil, Tailless te posee. Atraviesa el Infinito; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SPACE_CUT"
  ],
  "portrait": {
   "wikiTitle": "Hoshimi Miyabi",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 144,
  "name": "Ye Shunguang (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Dominio supremo de Éter), Velocidad, Arma",
  "req": "Req. Control técnico / IQ: Pierde precisión en manos impulsivas; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "AMNESIA_LOST"
  ],
  "portrait": {
   "wikiTitle": "Ye Shunguang",
   "url": null
  }
 },
 {
  "id": 145,
  "name": "Lady Sunbringer (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio inventora), Habilidades (Armamento etéreo masivo)",
  "req": "Dependiente de arsenal: Poca fuerza muscular pura; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Lady Sunbringer",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 146,
  "name": "Joyous (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ"
  ],
  "good": "IQ (Primer Proxy legendario), Velocidad",
  "req": "Explorador táctico: No es tanque frontal; sinergia perfecta con Belle & Wise.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Joyous",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 147,
  "name": "Profesor Arche (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Conocimiento absoluto de Cavidades), Habilidades (Éter misterioso)",
  "req": "Obsesión mortal: Cruza límites de la Cavidad Cero sin medir riesgos; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Profesor Arche",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 148,
  "name": "Coronela Vike (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Alabarda colosal), Voluntad",
  "req": "Ataque frontal puro: Expuesta por la espalda; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Coronela Vike",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 149,
  "name": "Tte. Coronel Dan (Void Hunter)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Durabilidad, Fuerza (Armadura pesada impenetrable), Voluntad",
  "req": "Movilidad baja: Bastión lento frente a enemigos súper rápidos; sinergia Void Hunter.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Tte. Coronel Dan",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 150,
  "name": "Belle & Wise (Phaethon)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Navegación de Cavidades + Fairy), Habilidades (Soporte Proxy — Carta Única)",
  "req": "Cero aptitud etérea física: Si caen en Fuerza o Durabilidad colapsan al instante.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "EMP_HACK",
   "ETHER_LINK"
  ],
  "portrait": {
   "wikiTitle": "Belle & Wise",
   "url": null
  }
 },
 {
  "id": 151,
  "name": "Billy Kid",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad, Arma (Revólveres gemelos + cuerpo androide), Habilidades",
  "req": "Payaso / Androide: Baja IQ táctica por hacer poses; vulnerable a PEM y Grace.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG",
    "GUNSLINGER"
   ],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Billy Kid",
   "url": null
  }
 },
 {
  "id": 152,
  "name": "Anby Demara",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Espada eléctrica), IQ táctico",
  "req": "Literal y distraída: Le cuesta improvisar fuera de manual; inmune a encantos.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Anby Demara",
   "url": null
  }
 },
 {
  "id": 153,
  "name": "Nicole Demara",
  "universe": "Zenless Zone Zero",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Maletín de agujeros negros de Éter), IQ (Astucia callejera)",
  "req": "Endeudada y humana normal: Baja Durabilidad; toma riesgos por dinero.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "ETHER_CORRUPTION",
   "GREED_MONEY"
  ],
  "portrait": {
   "wikiTitle": "Nicole Demara",
   "url": null
  }
 },
 {
  "id": 154,
  "name": "Nekomiya Mana (Nekomata)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad (Agilidad felina), Arma (Cuchillas gemelas)",
  "req": "Baja durabilidad: Cae rápido ante golpes directos de tanques.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "CAT_INSTINCT"
  ],
  "portrait": {
   "wikiTitle": "Nekomiya Mana",
   "url": null
  }
 },
 {
  "id": 155,
  "name": "Von Lycaon",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Patadas de hielo mecánicas), Voluntad",
  "req": "Código estricto y prótesis: Se niega a trucos sucios; piernas mecánicas vulnerables a PEM.",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Von Lycaon",
   "url": null
  }
 },
 {
  "id": 156,
  "name": "Ellen Joe",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "SPD",
   "WPN"
  ],
  "good": "Velocidad, Arma (Tijeras gigantes de hielo), Fuerza",
  "req": "Somnolencia constante: Pierde ritmo en combates largos si no hay dulces o motivación.",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "LAZY_STALL",
   "SUGAR_RUSH"
  ],
  "portrait": {
   "wikiTitle": "Ellen Joe",
   "url": null
  }
 },
 {
  "id": 157,
  "name": "Corin Wickes",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "WPN"
  ],
  "good": "Arma (Motosierra gigante), Fuerza",
  "req": "Ansiedad extrema: Voluntad muy baja; entra en pánico si lidera sola.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SAW_WEAPON"
  ],
  "portrait": {
   "wikiTitle": "Corin Wickes",
   "url": null
  }
 },
 {
  "id": 158,
  "name": "Alexandrina Sebastiane (Rina)",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Electromagnetismo + marionetas), IQ",
  "req": "Pésima cocinera: Noquea al instante a glotones (Tohka, Kishirika, Luffy) si prueban su comida.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "PUPPET_ARMY",
   "BAD_COOK",
   "INTANGIBLE"
  ],
  "portrait": {
   "wikiTitle": "Alexandrina Sebastiane",
   "url": null
  }
 },
 {
  "id": 159,
  "name": "Koleda Belobog",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Martillo explosivo), Voluntad",
  "req": "Alcance corto e impulsiva: Se lanza de cabeza sin medir distancias.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Koleda Belobog",
   "url": null
  }
 },
 {
  "id": 160,
  "name": "Ben Bigger",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "IQ",
   "DUR"
  ],
  "good": "Durabilidad (Muro impenetrable), Fuerza, IQ (Contador)",
  "req": "Lento: Le cuesta perseguir enemigos muy ágiles.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "SHIELD_WALL"
  ],
  "portrait": {
   "wikiTitle": "Ben Bigger",
   "url": null
  }
 },
 {
  "id": 161,
  "name": "Grace Howard",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio mecánica), Habilidades / Arma (Granadas eléctricas)",
  "req": "Fetiche con máquinas: Si llevas robots/armaduras/Mon3tr abandona el duelo para desarmarte.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "MACHINE_FETISH"
  ],
  "portrait": {
   "wikiTitle": "Grace Howard",
   "url": null
  }
 },
 {
  "id": 162,
  "name": "Soldado 11",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Arma (Espada térmica de fuego), Velocidad, Voluntad",
  "req": "Rigidez y amnesia: Sigue órdenes sin cuestionar aunque sean trampa.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Soldado 11",
   "url": null
  }
 },
 {
  "id": 163,
  "name": "Tsukishiro Yanagi",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Subcomandante táctica), Velocidad (flujo temporal), Arma (Naginata eléctrica)",
  "req": "Agotamiento laboral: Depende de gotas para estabilizar su vista y sangre Oni.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING",
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Tsukishiro Yanagi",
   "url": null
  }
 },
 {
  "id": 164,
  "name": "Asaba Harumasa",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Arco / Espadas dobles eléctricas), Velocidad, IQ",
  "req": "Enfermedad crónica: Baja Durabilidad física; se agota rápido.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SNIPER",
   "CHRONIC_ILLNESS"
  ],
  "portrait": {
   "wikiTitle": "Asaba Harumasa",
   "url": null
  }
 },
 {
  "id": 165,
  "name": "Zhu Yuan",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Pistola modular de Éter), IQ, Velocidad",
  "req": "Protocolo estricto: Le cuesta improvisar en caos absoluto.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "ETHER_CORRUPTION",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Zhu Yuan",
   "url": null
  }
 },
 {
  "id": 166,
  "name": "Qingyi",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Bastón eléctrico), IQ (Autómata sabia)",
  "req": "Cuerpo sintético: Vulnerable a PEM/hackeos y necesita té caliente para regularse.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "CYBORG"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Qingyi",
   "url": null
  }
 },
 {
  "id": 167,
  "name": "Jane Doe",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, Habilidades (Sigilo, manipulación y Encanto), IQ",
  "req": "Ágil pero no tanque: Sufre en choques de fuerza bruta frontal.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Jane Doe",
   "url": null
  }
 },
 {
  "id": 168,
  "name": "Caesar King",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "DUR",
   "WIL"
  ],
  "good": "Durabilidad (Escudo de la Paridad), Fuerza, Voluntad",
  "req": "IQ académico bajo: Actúa por corazón e instinto más que por planes complejos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "TANK_BODY"
  ],
  "portrait": {
   "wikiTitle": "Caesar King",
   "url": null
  }
 },
 {
  "id": 169,
  "name": "Burnice White",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Habilidades / Arma (Lanzallamas dobles + Nitro-Fuel), Velocidad",
  "req": "Piromanía sin freno: Quema tus propias alas, plantas o sombras; inutilizada por agua.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "RECKLESS"
  ],
  "portrait": {
   "wikiTitle": "Burnice White",
   "url": null
  }
 },
 {
  "id": 170,
  "name": "Lighter",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Guantelete incendiario), Voluntad",
  "req": "Cuerpo a cuerpo puro: Sin ataques a distancia; absorbe daño por proteger aliados.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Lighter",
   "url": null
  }
 },
 {
  "id": 171,
  "name": "Ukinami Yuzuha",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Ilusiones y engaños etéreos), IQ pícara",
  "req": "Físico frágil: Depende de engañar y sabotear; combo caótico con Sparkle/Takaba/Natsumi.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "ILLUSION",
   "SHAPESHIFT"
  ],
  "portrait": {
   "wikiTitle": "Ukinami Yuzuha",
   "url": null
  }
 },
 {
  "id": 172,
  "name": "Astra Yao",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "WIL",
   "EST"
  ],
  "good": "Habilidades (Canto etéreo que amplifica frecuencias), Voluntad, Estética Idol",
  "req": "Físico de cantante: Baja Durabilidad; duplica poderes sónicos (Present Mic/Lúcio/Miku/Maria Anna Mozart).",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM",
    "SOUND"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "TEAM_BUFF"
  ],
  "portrait": {
   "wikiTitle": "Astra Yao",
   "url": null
  }
 },
 {
  "id": 173,
  "name": "Evelyn Chevalier",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Hilos incendiarios), IQ",
  "req": "Sobreprotectora: Se interpone ante ataques sin medir su propia seguridad.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "BIND_CONTROL"
  ],
  "portrait": {
   "wikiTitle": "Evelyn Chevalier",
   "url": null
  }
 },
 {
  "id": 174,
  "name": "Trigger",
  "universe": "Zenless Zone Zero",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Rifle francotirador etéreo), IQ sensorial",
  "req": "Ceguera parcial / Corta distancia: Sufre si el rival acorta distancia; counter de puntos débiles (Mydei).",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SNIPER",
   "BLIND_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Trigger",
   "url": null
  }
 },
 {
  "id": 175,
  "name": "Hugo Vlad",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Guadaña mecánica), Velocidad, IQ",
  "req": "Rencor personal: Sus deseos de venganza pueden nublar su juicio táctico.",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE",
    "MIND_CHARM"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Hugo Vlad",
   "url": null
  }
 },
 {
  "id": 176,
  "name": "Vivian Banshee",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Presagios de desgracia + vuelo), IQ, FLIGHT",
  "req": "Obsesión fanática: Pierde compostura ante encantos/Phaethon; físico delicado.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "ETHER_CORRUPTION",
   "FUTURE_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Vivian Banshee",
   "url": null
  }
 },
 {
  "id": 177,
  "name": "Yixuan",
  "universe": "Zenless Zone Zero",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Artes místicas etérereas y talismanes), IQ, Velocidad",
  "req": "Estilo relajado: Puede parecer pasiva hasta que contraataca.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "INK_MAGIC",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Yixuan",
   "url": null
  }
 },
 {
  "id": 178,
  "name": "Ju Fufu",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Artes marciales de tigre), Voluntad",
  "req": "Impulsiva y pequeña: Se lanza contra rivales gigantes sin medir tamaño.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "ENERGETIC"
  ],
  "portrait": {
   "wikiTitle": "Ju Fufu",
   "url": null
  }
 },
 {
  "id": 179,
  "name": "Nineveh",
  "universe": "Zenless Zone Zero",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Enjambres y láseres de Cavidad), Durabilidad",
  "req": "Bestia sin razón: Baja IQ; objetivo gigante imposible de ocultar.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Nineveh",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 180,
  "name": "Bringer / Sacrificio",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad, Habilidades (Mutación etérea)",
  "req": "Inestabilidad mutante: Pierde la razón humana y se vuelve predecible.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Bringer / Sacrificio",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 181,
  "name": "Genji",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad, Arma (Hoja del Dragón), Habilidades (Deflect + doble salto)",
  "req": "Cuerpo cibernético: Vulnerable a PEM/hackeos (Sombra); desvía proyectiles en 1v1.",
  "dims": {
   "energy": [],
   "concepts": [
    "WIND"
   ],
   "body": [
    "CYBORG",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "COUNTER_PARRY",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Genji",
   "url": null
  }
 },
 {
  "id": 182,
  "name": "Tracer",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_5 — Traslación / Regresión temporal), Arma (Pistolas de pulsos)",
  "req": "Rebobinado Temporal + Baja Durabilidad: Cura retroceso físico propio (Deku/Megumin); vulnerable a PEM.",
  "dims": {
   "energy": [],
   "concepts": [
    "TIME"
   ],
   "body": [
    "GLASS_CANNON",
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "TIME_REWIND",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Tracer",
   "url": null
  },
  "speedTier": 5
 },
 {
  "id": 183,
  "name": "Sojourn",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Cañón de riel), IQ táctica",
  "req": "Implantes mecánicos: Vulnerable a pulsos electromagnéticos extremos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG",
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Sojourn",
   "url": null
  }
 },
 {
  "id": 184,
  "name": "Cassidy",
  "universe": "Overwatch",
  "stats": [
   "WPN",
   "WIL"
  ],
  "good": "Arma (Revólver Pacificador - Sin Perdón), Voluntad",
  "req": "Alcance medio: Humano con brazo biónico; sin movilidad vertical rápida.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "FLASHBANG",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Cassidy",
   "url": null
  }
 },
 {
  "id": 185,
  "name": "Sombra",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Invisibilidad, Translocalizador y PEM/Hackeo), IQ",
  "req": "Físico frágil + Self-EMP: Apaga mechas/cyborgs rivales, pero si llevas implantes en tu ficha te apagas solo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "EMP_HACK",
   "STEALTH_ASSASSIN",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Sombra",
   "url": null
  }
 },
 {
  "id": 186,
  "name": "Reaper",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Forma Espectral intocable + robo de vida), Arma (Escopetas)",
  "req": "Inestabilidad celular: Vulnerable a ataques espirituales o de purificación (Kiriko/Aqua).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "INTANGIBLE"
  ],
  "portrait": {
   "wikiTitle": "Reaper",
   "url": null
  }
 },
 {
  "id": 187,
  "name": "Widowmaker",
  "universe": "Overwatch",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Francotirador letal), IQ (Sangre fría)",
  "req": "Cuerpo a cuerpo: Físico humano normal; perdida si acortan distancia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "SNIPER",
   "POISON"
  ],
  "portrait": {
   "wikiTitle": "Widowmaker",
   "url": null
  }
 },
 {
  "id": 188,
  "name": "Hanzo",
  "universe": "Overwatch",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Arco de Tormenta + Golpe del Dragón), IQ",
  "req": "Sin escape rápido: Baja movilidad vertical frente a flanqueadores.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SNIPER",
   "DRAGON_FORM"
  ],
  "portrait": {
   "wikiTitle": "Hanzo",
   "url": null
  }
 },
 {
  "id": 189,
  "name": "Pharah",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad (Vuelo continuo), Arma (Lanzacohetes), FLIGHT",
  "req": "Blanco aéreo expuesto: Presa fácil para francotiradores sin cobertura.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "WINGED_FLIGHT",
   "EXPLOSION",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Pharah",
   "url": null
  }
 },
 {
  "id": 190,
  "name": "Echo",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Duplicación total del rival), Velocidad (Vuelo), FLIGHT",
  "req": "Cuerpo robótico: Copia dura pocos segundos; vulnerable a PEM y Grace.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG",
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "POWER_COPY",
   "WINGED_FLIGHT",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Echo",
   "url": null
  }
 },
 {
  "id": 191,
  "name": "Ashe",
  "universe": "Overwatch",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Víbora + Dinamita + B.O.B.), IQ líder",
  "req": "Humana normal: Depende de puntería y de llamar a B.O.B.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "MECHA"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Ashe",
   "url": null
  }
 },
 {
  "id": 192,
  "name": "Junkrat",
  "universe": "Overwatch",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Lanzagranadas y Rueda Explosiva), IQ caótico",
  "req": "Cero autopreservación: Se vuela a sí mismo; quema alas/sombras propias.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EXPLOSION",
   "RECKLESS"
  ],
  "portrait": {
   "wikiTitle": "Junkrat",
   "url": null
  }
 },
 {
  "id": 193,
  "name": "Mei",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades / Arma (Hielo + Criogenización invulnerable + Muro), IQ, SNOW_SPECIALIST",
  "req": "Baja movilidad: Científica sin atletismo; congela a Froppy y domina ARENA_SNOW .",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Mei",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 194,
  "name": "Symmetra",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades / Arma (Luz Sólida — torretas, portal y muro gigante), IQ",
  "req": "Físico frágil: Vulnerable cuerpo a cuerpo si rompen sus estructuras.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HARD_LIGHT",
   "TELEPORT_PORTAL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Symmetra",
   "url": null
  }
 },
 {
  "id": 195,
  "name": "Soldier: 76",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Fuerza, Velocidad (Supersoldado), Arma (Visor Táctico), IQ",
  "req": "Cuerpo desgastado: Predecible frente a poderes mágicos o dimensionales.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "OLD_STAMINA_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Soldier: 76",
   "url": null
  }
 },
 {
  "id": 196,
  "name": "Venture",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Excavación subterránea invulnerable), Arma (Taladro)",
  "req": "Alcance corto: Debe salir a superficie para atacar; limitado en ARENA_SEA .",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EARTH_BURROW",
   "ENERGETIC"
  ],
  "portrait": {
   "wikiTitle": "Venture",
   "url": null
  },
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 197,
  "name": "Wrecking Ball",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "IQ",
   "DUR"
  ],
  "good": "Velocidad, Durabilidad (Mecha blindado + minas), IQ (Hámster genio)",
  "req": "Sin mecha es un hámster: Vulnerable a PEM/hackeos que lo saquen de modo bola.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "MECHA"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Wrecking Ball",
   "url": null
  }
 },
 {
  "id": 198,
  "name": "D.Va",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "IQ",
   "DUR"
  ],
  "good": "Durabilidad (Mecha + Matriz de Defensa borra proyectiles), Velocidad, IQ",
  "req": "Modo Piloto frágil: Si pierde el mecha queda con poca vida; borra balas/cohetes rivales.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "MECHA"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "EXPLOSION",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "D.Va",
   "url": null
  }
 },
 {
  "id": 199,
  "name": "Doomfist",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "SPD",
   "IQ"
  ],
  "good": "Fuerza (Guantelete destructor), Velocidad (Golpe cohete), IQ",
  "req": "Depende del guantelete: Pierde potencia y movilidad si hackean su brazo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG"
   ],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Doomfist",
   "url": null
  }
 },
 {
  "id": 200,
  "name": "Reinhardt",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Armadura + Escudo gigante), Arma (Martillo), Voluntad",
  "req": "Imprudente: Carga sin mirar dejando atrás planes tácticos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "SHIELD_WALL",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Reinhardt",
   "url": null
  }
 },
 {
  "id": 201,
  "name": "Winston",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "IQ",
   "DUR"
  ],
  "good": "IQ (Científico), Durabilidad, Fuerza (Rabia Primigenia + Barrera)",
  "req": "Furia berserker: Pierde compostura científica en Rabia Primigenia.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "TANK_BODY",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Winston",
   "url": null
  }
 },
 {
  "id": 202,
  "name": "Sigma",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Gravedad y agujeros negros), IQ astrofísico, FLIGHT",
  "req": "Mente fracturada: Con Mentalidad caótica pierde la cordura; con genios domina agujeros negros.",
  "dims": {
   "energy": [],
   "concepts": [
    "GRAVITY"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "BLACK_HOLE",
   "GENIUS_IQ",
   "IDENTITY_SPLIT"
  ],
  "portrait": {
   "wikiTitle": "Sigma",
   "url": null
  }
 },
 {
  "id": 203,
  "name": "Ramattra",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "IQ",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Forma Némesis), IQ revolucionario",
  "req": "Cuerpo ómnico: Vulnerable a PEM/hackeos; desprecio ciego por humanos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "GENIUS_IQ",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Ramattra",
   "url": null
  }
 },
 {
  "id": 204,
  "name": "Zarya",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Durabilidad (Burbujas absorben daño), Arma (Cañón)",
  "req": "Baja movilidad: Depende de que ataquen sus barreras para cargar energía.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "ENERGY_ABSORB"
  ],
  "portrait": {
   "wikiTitle": "Zarya",
   "url": null
  }
 },
 {
  "id": 205,
  "name": "Orisa",
  "universe": "Overwatch",
  "stats": [
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Fortificación imparable), Arma (Jabalina y cañón)",
  "req": "Chasis pesado: Lenta ante enemigos voladores; ómnica vulnerable a PEM.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Orisa",
   "url": null
  }
 },
 {
  "id": 206,
  "name": "Junker Queen",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Hacha Carnage + Cuchillo magnético), Voluntad",
  "req": "Sin escudos tecnológicos: Tanquea a base de sangrado; sufre a larga distancia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "MAGNET_PULL",
   "BLEED_HEAL",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Junker Queen",
   "url": null
  }
 },
 {
  "id": 207,
  "name": "Hazard",
  "universe": "Overwatch",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Mutaciones de vanadio), Velocidad",
  "req": "Implantes inestables: Vulnerable a sobrecargas tecnológicas.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "CRYSTAL_SPIKE",
   "TANK_BODY"
  ],
  "portrait": {
   "wikiTitle": "Hazard",
   "url": null
  }
 },
 {
  "id": 208,
  "name": "Ana",
  "universe": "Overwatch",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ, Arma (Rifle biótico + Dardo + Granada anticuración)",
  "req": "Cero movilidad: Counter letal contra inmortales (Blade, Denji, Hakari) al anular curación.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SNIPER",
   "SLEEP_DART",
   "HEAL_CLEANSE",
   "GENIUS_IQ",
   "OLD_STAMINA_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Ana",
   "url": null
  }
 },
 {
  "id": 209,
  "name": "Kiriko",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Suzu de invulnerabilidad y purificación + Paso veloz), Velocidad",
  "req": "Kunais de precisión: Purifica venenos, quemaduras y efectos negativos propios.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "TELEPORT_PORTAL",
   "FOX_SPIRIT"
  ],
  "portrait": {
   "wikiTitle": "Kiriko",
   "url": null
  }
 },
 {
  "id": 210,
  "name": "Illari",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades / Arma (Sol Cautivo + Rifle solar + Pilón), Voluntad",
  "req": "Luz solar + Culpa ( GUILT_BURDEN ): Su luz debilita sombras propias; sinergia de culpa con Asa/Yoru.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "GUILT_BURDEN"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "SUN_BEAM",
   "GUILT_POWER"
  ],
  "portrait": {
   "wikiTitle": "Illari",
   "url": null
  }
 },
 {
  "id": 211,
  "name": "Mercy",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Resurrección + Valkiria), IQ médica, FLIGHT",
  "req": "Pacifista: Cero ofensiva directa sin Arma o Fuerza en otra casilla.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT",
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "REVIVE_ALLY",
   "WINGED_FLIGHT"
  ],
  "portrait": {
   "wikiTitle": "Mercy",
   "url": null
  }
 },
 {
  "id": 212,
  "name": "Moira",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genetista), Habilidades (Evaporación intocable + Coalescencia)",
  "req": "Cero moral: Brazo corroído por experimentos; pura supervivencia egoísta.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "LIFE_DRAIN",
   "INTANGIBLE",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Moira",
   "url": null
  }
 },
 {
  "id": 213,
  "name": "Zenyatta",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Trascendencia invulnerable + Orbe de Discordia), Voluntad",
  "req": "Cuerpo ómnico frágil: Muy baja Durabilidad fuera de Trascendencia; vulnerable a PEM.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG",
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "INVULNERABLE_ULT"
  ],
  "portrait": {
   "wikiTitle": "Zenyatta",
   "url": null
  }
 },
 {
  "id": 214,
  "name": "Lúcio",
  "universe": "Overwatch",
  "stats": [
   "SPD",
   "WIL"
  ],
  "good": "Velocidad (Patinaje en muros + aura), Voluntad",
  "req": "Poco daño bruto: Amplifica poderes sónicos (Present Mic/Jiro/Miku/Maria Anna Mozart); puro soporte de movilidad.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "ENERGETIC"
  ],
  "portrait": {
   "wikiTitle": "Lúcio",
   "url": null
  }
 },
 {
  "id": 215,
  "name": "Baptiste",
  "universe": "Overwatch",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Campo de Inmortalidad + Matriz), Arma (Rifle biótico)",
  "req": "Dron destructible: Si rompen el disco pierde su inmortalidad.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "IMMORTALITY_FIELD",
   "HEAL_CLEANSE"
  ],
  "portrait": {
   "wikiTitle": "Baptiste",
   "url": null
  }
 },
 {
  "id": 216,
  "name": "Brigitte",
  "universe": "Overwatch",
  "stats": [
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Durabilidad (Escudo + armadura), Arma (Mayal), Voluntad",
  "req": "Cuerpo a cuerpo: Necesita golpear de cerca para curar; sufre contra francotiradores.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "HEAL_CLEANSE",
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Brigitte",
   "url": null
  }
 },
 {
  "id": 217,
  "name": "Makoto Yuki (Protagonista P3)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades (Comodín + El Universo / Armageddon), Voluntad absoluta",
  "req": "Sacrificio vital: Su poder máximo consume su alma para sellar al rival; requiere alta Voluntad.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "WILDCARD_MULTI",
   "ALMIGHTY"
  ],
  "portrait": {
   "wikiTitle": "Makoto Yuki",
   "url": null
  }
 },
 {
  "id": 218,
  "name": "Aigis",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "DUR",
   "WPN"
  ],
  "good": "Arma (Armamento pesado + Modo Orgía), Durabilidad, Habilidades (Comodín)",
  "req": "Sobrecarga y PEM: Queda inmóvil tras Modo Orgía; vulnerable a hackeos/PEM (Sombra/Silver Wolf).",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [
    "CYBORG",
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Aigis",
   "url": null
  }
 },
 {
  "id": 219,
  "name": "Mitsuru Kirijo",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Estratega), Habilidades (Artemisia — Hielo y Marin Karin), Arma (Estoque)",
  "req": "Débil al Fuego: Sufre \"¡1 MORE!\" ante fuego; con bajo IQ spamea estados alterados inútiles.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "ICE",
    "MIND_CHARM"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Mitsuru Kirijo",
   "url": null
  }
 },
 {
  "id": 220,
  "name": "Akihiko Sanada",
  "universe": "Persona 3 & 5",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Boxeo + Caesar — Rayo), Voluntad",
  "req": "Imprudente y débil al Hielo: Se lanza sin cubrirse; sufre crítico elemental ante hielo.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Akihiko Sanada",
   "url": null
  }
 },
 {
  "id": 221,
  "name": "Yukari Takeba",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Isis — Viento y curación), Arma (Arco largo)",
  "req": "Baja Durabilidad y débil al Rayo: Arquera ágil frágil de cerca; sufre crítico ante electricidad.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "SNIPER"
  ],
  "portrait": {
   "wikiTitle": "Yukari Takeba",
   "url": null
  }
 },
 {
  "id": 222,
  "name": "Junpei Iori",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Arma (Espada a dos manos), Voluntad noble, Habilidades (Trismegistus — Fuego)",
  "req": "IQ táctico bajo y débil al Viento: Impulsivo y cae fácil en encantos.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Junpei Iori",
   "url": null
  }
 },
 {
  "id": 223,
  "name": "Koromaru",
  "universe": "Persona 3 & 5",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad extrema, Arma (Kunai), Habilidades (Cerberus — Fuego/Oscuridad)",
  "req": "Cuerpo canino normal: Baja Durabilidad física ante golpes masivos.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "FIRE",
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "BEAST_ALLY"
  ],
  "portrait": {
   "wikiTitle": "Koromaru",
   "url": null
  }
 },
 {
  "id": 224,
  "name": "Ken Amada",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Arma (Lanza larga), Habilidades (Kala-Nemi - Luz/Hama y Rayo)",
  "req": "Cuerpo infantil: Baja Fuerza y Durabilidad física; depende de su Persona y alcance.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "CHILD_BODY"
  ],
  "portrait": {
   "wikiTitle": "Ken Amada",
   "url": null
  }
 },
 {
  "id": 225,
  "name": "Shinjiro Aragaki",
  "universe": "Persona 3 & 5",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Fuerza bruta (Hacha/martillo), Durabilidad",
  "req": "Supresores mortales: Sus pastillas destruyen su cuerpo sin curación/regeneración en la ficha.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TANK_BODY",
   "SUPPRESSOR_TOXIN"
  ],
  "portrait": {
   "wikiTitle": "Shinjiro Aragaki",
   "url": null
  }
 },
 {
  "id": 226,
  "name": "Takaya Sakaki (Strega)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Arma (Revólver letal), Habilidades (Hypnos - Magia Todopoderosa)",
  "req": "Persona artificial inestable: Requiere supresores constantes; baja Durabilidad física.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "ALMIGHTY",
   "SUPPRESSOR_TOXIN"
  ],
  "portrait": {
   "wikiTitle": "Takaya Sakaki",
   "url": null
  }
 },
 {
  "id": 227,
  "name": "Chidori Yoshino (Strega)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Medea - Curación y transferencia vital)",
  "req": "Sobrecarga emocional: Su Persona la ataca si pierde control; nula ofensiva física.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Chidori Yoshino",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 228,
  "name": "Ren Amamiya / Joker (P5)",
  "universe": "Persona 3 & 5",
  "stats": [
   "SPD",
   "ABL",
   "WPN",
   "EST"
  ],
  "good": "Habilidades (Comodín + Satanael Sinful Shell), Velocidad, Arma, Estética",
  "req": "Req. Voluntad y Cognición: Sin lazos/Voluntad el Comodín queda vacío; potencia estilo Ladrones Fantasma.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GUNSLINGER",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "WILDCARD_MULTI",
   "ALMIGHTY"
  ],
  "portrait": {
   "wikiTitle": "Ren Amamiya / Joker",
   "url": null
  }
 },
 {
  "id": 229,
  "name": "Ryuji Sakamoto (Skull)",
  "universe": "Persona 3 & 5",
  "stats": [
   "STR",
   "ABL",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza (God's Hand), Durabilidad, Habilidades (Rayo), Voluntad",
  "req": "Sabotaje de Sigilo ( LOUD_MOUTH ) y débil al Viento: Grita a todo pulmón y anula cualquier habilidad de sigilo propia.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "LOUD_MOUTH",
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Ryuji Sakamoto",
   "url": null
  }
 },
 {
  "id": 230,
  "name": "Ann Takamaki (Panther)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN",
   "EST"
  ],
  "good": "Habilidades (Fuego + Encanto/Dormina), Arma (Látigo), Estética Glamour",
  "req": "Encanto y débil al Hielo: Hipnotiza rivales con baja Voluntad/Mentalidad; frágil frente a hielo.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "FIRE",
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Ann Takamaki",
   "url": null
  }
 },
 {
  "id": 231,
  "name": "Morgana (Mona)",
  "universe": "Persona 3 & 5",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad (Bus + agilidad felina), Habilidades (Viento y curación)",
  "req": "Ego frágil y débil al Rayo: Pierde concentración si lo llaman gato; vulnerable a electricidad.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "HEAL_CLEANSE"
  ],
  "portrait": {
   "wikiTitle": "Morgana",
   "url": null
  }
 },
 {
  "id": 232,
  "name": "Yusuke Kitagawa (Fox)",
  "universe": "Persona 3 & 5",
  "stats": [
   "SPD",
   "ABL",
   "WPN",
   "EST"
  ],
  "good": "Velocidad, Arma (Katana), Habilidades (Hielo), Estética Artística",
  "req": "Hambre constante y débil al Fuego: Baja resistencia por falta de dinero/comida.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "ART_GENIUS",
   "POOR_BROKE"
  ],
  "portrait": {
   "wikiTitle": "Yusuke Kitagawa",
   "url": null
  }
 },
 {
  "id": 233,
  "name": "Makoto Niijima (Queen)",
  "universe": "Persona 3 & 5",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "IQ (Estratega), Velocidad (Motocicleta Johanna), Fuerza, Habilidades (Nuclear)",
  "req": "Rigidez y débil a Psíquico: Se presiona por ser perfecta; sufre ante ataques mentales.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "NUCLEAR_RAD",
   "GENIUS_IQ",
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Makoto Niijima",
   "url": null
  }
 },
 {
  "id": 234,
  "name": "Futaba Sakura (Oracle)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Hacker genio), Habilidades (Escaneo de debilidades y hackeo cognitivo)",
  "req": "Agorafobia y físico nulo: Cae al instante si la pones en Fuerza/Durabilidad; combo con Silver Wolf/Sombra.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "EMP_HACK",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Futaba Sakura",
   "url": null
  }
 },
 {
  "id": 235,
  "name": "Haru Okumura (Noir)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "WPN",
   "MND"
  ],
  "good": "Arma (Hacha gigante y lanzagranadas), Habilidades (Psíquico y reflejo), Mentalidad sádica",
  "req": "Baja velocidad y débil a Nuclear: Lenta en desplazamiento; sádica en combate.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "PSYCHIC",
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Haru Okumura",
   "url": null
  }
 },
 {
  "id": 236,
  "name": "Goro Akechi (Crow)",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Detective), Habilidades (Loki - Psicosis + Todopoderoso), Arma (Espada láser)",
  "req": "Inestabilidad mental: Su rencor y obsesión pueden llevarlo a autodestruirse.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "LIGHT",
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "ALMIGHTY",
   "GENIUS_IQ",
   "PSYCHOSIS_BERSERK"
  ],
  "portrait": {
   "wikiTitle": "Goro Akechi",
   "url": null
  }
 },
 {
  "id": 237,
  "name": "Sumire Yoshizawa (Violet)",
  "universe": "Persona 3 & 5",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad (Gimnasta), Arma (Estoque/rifle), Habilidades (Bendición/Luz)",
  "req": "Crisis de identidad y débil a Oscuridad: Pierde fuerza si quiebran su confianza mental.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "IDENTITY_SPLIT"
  ],
  "portrait": {
   "wikiTitle": "Sumire Yoshizawa",
   "url": null
  }
 },
 {
  "id": 238,
  "name": "Takuto Maruki",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Actualización de la Realidad — Adam Kadmon), IQ",
  "req": "Vulnerable a Voluntad pura: Su ilusión perfecta se rompe ante voluntades inquebrantables.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "MIND_CONTROL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Takuto Maruki",
   "url": null
  }
 },
 {
  "id": 239,
  "name": "Lavenza",
  "universe": "Persona 3 & 5",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Fusión de Personas + Megidolaon), IQ",
  "req": "Leyes de Habitación Terciopelo: Requiere un Comodín o Voluntad firme para desatar su poder.",
  "dims": {
   "energy": [
    "COGNITIVE_PERSONA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Lavenza",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 240,
  "name": "Kurumi Tokisaki (Nightmare)",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "ABL",
   "IQ",
   "WPN",
   "EST"
  ],
  "good": "Velocidad ( SPEED_TIER_5 ), Habilidades (Zafkiel - tiempo, clones y balas temporales), IQ, Arma, Estética Gótica",
  "req": "Consumo de tiempo vital: Cura retroceso físico propio (Deku/Megumin), pero sin Durabilidad/regeneración se queda sin tiempo.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "MIND_CHARM",
    "TIME"
   ],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [
    "TIME_COST"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "TIME_REWIND"
  ],
  "portrait": {
   "wikiTitle": "Kurumi Tokisaki",
   "url": null
  },
  "speedTier": 5
 },
 {
  "id": 241,
  "name": "Tohka Yatogami (Princess / Tenka)",
  "universe": "Date A Live",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad, Arma (Sandalphon / Halvanhelev), Voluntad",
  "req": "Gula extrema + Forma Inversa: Se distrae con comida (kinako bread); si cae en desesperación entra en modo Inverso.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "SPACE_CUT",
   "FOOD_GLUTTON",
   "INVERSE_DARK"
  ],
  "portrait": {
   "wikiTitle": "Tohka Yatogami",
   "url": null
  }
 },
 {
  "id": 242,
  "name": "Origami Tobiichi (Angel / Devil)",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_4 — Propulsión AST / Metatron rayos de luz), IQ, Arma, FLIGHT",
  "req": "Trauma con Espíritus: Si lleva habilidades de monstruo/Espíritu entra en frenesí autodestructivo.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SPIRIT_TRAUMA"
  ],
  "portrait": {
   "wikiTitle": "Origami Tobiichi",
   "url": null
  },
  "speedTier": 4
 },
 {
  "id": 243,
  "name": "Kotori Itsuka (Efreet)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Regeneración absoluta por llamas de fénix + Camael), IQ",
  "req": "Doble personalidad por cintas: Con Mentalidad tímida pierde sus cintas negras y llora; con mentalidad sádica quema todo.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "RIBBON_SPLIT"
  ],
  "portrait": {
   "wikiTitle": "Kotori Itsuka",
   "url": null
  }
 },
 {
  "id": 244,
  "name": "Yoshino Himekawa (Hermit)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Zadkiel - hielo absoluto y marioneta gigante), Durabilidad",
  "req": "Dependencia de Yoshinon: Sin objeto de anclaje o Voluntad fuerte entra en pánico total.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "PUPPET_ANCHOR"
  ],
  "portrait": {
   "wikiTitle": "Yoshino Himekawa",
   "url": null
  }
 },
 {
  "id": 245,
  "name": "Kaguya Yamai (Berserk)",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Velocidad ( SPEED_TIER_3 — supersónica aérea), Arma (Lanza El Re'em), Voluntad, FLIGHT",
  "req": "Habla chuunibyou: Pierde tiempo haciendo poses teatrales antes de atacar.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Kaguya Yamai",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 246,
  "name": "Yuzuru Yamai (Berserk)",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_3 ), Arma (Péndulo El Na'ash), IQ analítico, FLIGHT",
  "req": "Mitad de un todo: Posee solo la mitad del poder original del Espíritu del Viento.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yuzuru Yamai",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 247,
  "name": "Miku Izayoi (Diva)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Gabriel - lavado de cerebro sónico y Encanto), Estética Idol",
  "req": "Odio a los hombres / Silencio: Si llevas mentalidad masculina arrogante te sabotea; nula ofensiva física sin voz.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "MIND_CHARM",
    "SOUND"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MIND_CONTROL",
   "HATES_MEN"
  ],
  "portrait": {
   "wikiTitle": "Miku Izayoi",
   "url": null
  }
 },
 {
  "id": 248,
  "name": "Natsumi Kyouno (Witch)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Haniel - metamorfosis y copia de armas/ Ángeles), Estética Bruja",
  "req": "Complejo de inferioridad: Si critican su forma real entra en crisis nerviosa y huye.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SHAPESHIFT",
   "ILLUSION"
  ],
  "portrait": {
   "wikiTitle": "Natsumi Kyouno",
   "url": null
  }
 },
 {
  "id": 249,
  "name": "Nia Honjou (Sister)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "IQ",
   "EST"
  ],
  "good": "IQ / Habilidades (Rasiel — libro omnisciente que reescribe el futuro), Estética Monja",
  "req": "Físico nulo + Resaca: Cero resistencia cuerpo a cuerpo; requiere alto IQ para dibujar desenlaces.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [
    "REQ_GENIUS_IQ"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "ART_GENIUS"
  ],
  "portrait": {
   "wikiTitle": "Nia Honjou",
   "url": null
  }
 },
 {
  "id": 250,
  "name": "Mukuro Hoshimiya (Zodiac)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Michael — llave espacial que sella emociones o poderes rivales), Voluntad",
  "req": "Corazón sellado: Sella la habilidad/arma del rival en 1v1; celosa y posesiva si libera emociones.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "POWER_NULLIFY",
   "SPACE_CUT"
  ],
  "portrait": {
   "wikiTitle": "Mukuro Hoshimiya",
   "url": null
  }
 },
 {
  "id": 251,
  "name": "Mio Takamiya (Spirit of Origin)",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Ain Soph Aur / Ain — reescritura de realidad y borrado existencial), Durabilidad",
  "req": "Fijación absoluta: Nivel jefe final en 1v1; solo frenada por counters conceptuales (Aizawa, Toji, Silver Wolf).",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "SPACE_CUT",
   "DEATH_TOUCH",
   "OBSESSION_LOVE"
  ],
  "portrait": {
   "wikiTitle": "Mio Takamiya",
   "url": null
  }
 },
 {
  "id": 252,
  "name": "Mayuri",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Kerubiel - santuario celestial de rayos), Velocidad",
  "req": "Existencia efímera: Se desvanece tras liberar todo su poder acumulado.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "LIGHT",
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "EPHEMERAL_BODY"
  ],
  "portrait": {
   "wikiTitle": "Mayuri",
   "url": null
  }
 },
 {
  "id": 253,
  "name": "Shido Itsuka",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "DUR",
   "WIL"
  ],
  "good": "Habilidades (Sellado y uso múltiple de Ángeles), Durabilidad (Camael), Voluntad",
  "req": "Cero fuerza base sin sellos: Estudiante normal sin poderes sellados; susceptible a encantos.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "POWER_COPY"
  ],
  "portrait": {
   "wikiTitle": "Shido Itsuka",
   "url": null
  }
 },
 {
  "id": 254,
  "name": "Mana Takamiya",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Espada láser CR-Unit DEM), IQ táctico",
  "req": "Esperanza de vida reducida: Las modificaciones de DEM desgastaron su resistencia a largo plazo.",
  "dims": {
   "energy": [
    "TECH_CYBER"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SHORT_LIFESPAN"
  ],
  "portrait": {
   "wikiTitle": "Mana Takamiya",
   "url": null
  }
 },
 {
  "id": 255,
  "name": "Ellen Mira Mathers",
  "universe": "Date A Live",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Arma (Caledfwlch + equipo DEM), IQ",
  "req": "Dependencia de equipo: Fuera de su traje CR-Unit es una humana normal torpe.",
  "dims": {
   "energy": [
    "TECH_CYBER"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Ellen Mira Mathers",
   "url": null
  }
 },
 {
  "id": 256,
  "name": "Artemisia Bell Ashcroft",
  "universe": "Date A Live",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Equipo CR-Unit de élite), IQ",
  "req": "Mente manipulada: Sus recuerdos alterados la hacen vulnerable a hackeos mentales.",
  "dims": {
   "energy": [
    "TECH_CYBER"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "MIND_FRAGILE"
  ],
  "portrait": {
   "wikiTitle": "Artemisia Bell Ashcroft",
   "url": null
  }
 },
 {
  "id": 257,
  "name": "Isaac Westcott",
  "universe": "Date A Live",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio manipulador), Habilidades (Beelzebub + poder de Espíritu de Origen)",
  "req": "Arrogancia sádica: Alarga las peleas disfrutando el caos en lugar de rematar al instante.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO",
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Isaac Westcott",
   "url": null
  }
 },
 {
  "id": 258,
  "name": "Kazuma Satou",
  "universe": "KonoSuba",
  "stats": [
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "IQ (Astucia sucia), Habilidades (Steal — roba el arma clave del rival + Freeze/Snipe), Voluntad (Suerte)",
  "req": "Zero honor + Simp: Roba el Arma rival en 1v1, pero cae distraído ante encantos femeninos.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC",
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "STEAL_WEAPON",
   "LUCK_GAMBLER"
  ],
  "portrait": {
   "wikiTitle": "Kazuma Satou",
   "url": null
  }
 },
 {
  "id": 259,
  "name": "Aqua",
  "universe": "KonoSuba",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Purificación Divina, Resurrección infinita, Sacred Turn Undead, God Blow)",
  "req": "IQ 1 (Estupidez divina): En IQ/Mentalidad sabotea tus planes; counter letal contra no- muertos/demonios.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "UNDEAD_SLAYER"
  ],
  "portrait": {
   "wikiTitle": "Aqua",
   "url": null
  }
 },
 {
  "id": 260,
  "name": "Megumin",
  "universe": "KonoSuba",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Explosion — mayor daño mágico de un golpe), Voluntad explosiva",
  "req": "Un tiro y al suelo: Queda paralizada sin maná tras lanzar Explosion salvo con Rebobinado Temporal o batería de maná.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [
    "MANA_DRAIN"
   ],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Megumin",
   "url": null
  }
 },
 {
  "id": 261,
  "name": "Darkness (Lalatina)",
  "universe": "KonoSuba",
  "stats": [
   "DUR",
   "WIL"
  ],
  "good": "Durabilidad (Tanque indestructible ante explosiones), Voluntad inquebrantable",
  "req": "0% de puntería + Masoquismo: Falla el 100% de golpes físicos con arma; ideal con magia de área.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "NO_HIT_ACCURACY"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "MASOCHIST"
  ],
  "portrait": {
   "wikiTitle": "Darkness",
   "url": null
  }
 },
 {
  "id": 262,
  "name": "Wiz",
  "universe": "KonoSuba",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Archimaga Lich - Cursed Crystal Prison, Drain Touch), Durabilidad no-muerta",
  "req": "Maldición de No-Muerto: Daño crítico ante magia sagrada/purificación (Aqua, Kiriko, Ken Amada).",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "EXPLOSION",
   "HOLY_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Wiz",
   "url": null
  }
 },
 {
  "id": 263,
  "name": "Yunyun",
  "universe": "KonoSuba",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Magia elemental avanzada + teletransporte), IQ prodigio",
  "req": "Soledad extrema: Cae fácil en trampas psicológicas si el rival finge amistad.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "FIRE",
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yunyun",
   "url": null
  }
 },
 {
  "id": 264,
  "name": "Chris / Eris",
  "universe": "KonoSuba",
  "stats": [
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Velocidad (Ladrona maestra), Voluntad (Suerte divina), Arma (Dagas)",
  "req": "Identidad oculta: Se contiene contra enemigos humanos si revela su forma divina.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "LUCK_GAMBLER",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Chris / Eris",
   "url": null
  }
 },
 {
  "id": 265,
  "name": "Vanir",
  "universe": "KonoSuba",
  "stats": [
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "IQ / Habilidades (Ojo que Todo lo Ve + Rayo de la Muerte + posesión), Durabilidad",
  "req": "Vulnerable a magia sagrada: Su cuerpo de tierra se deshace ante luz pura; se distrae con negocios.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "UNDEAD_DEMON"
   ],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "GENIUS_IQ",
   "HOLY_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Vanir",
   "url": null
  }
 },
 {
  "id": 266,
  "name": "Kana Arima",
  "universe": "Oshi no Ko",
  "stats": [
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "IQ (Lectura escénica), Voluntad profesional, Habilidades (Actuación Camaleónica)",
  "req": "Humana sin poderes + Sensible: Susceptible a encanto masculino estilo Aqua; sin defensa física propia.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Kana Arima",
   "url": null
  }
 },
 {
  "id": 267,
  "name": "Aquamarine Hoshino",
  "universe": "Oshi no Ko",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Manipulación fría y medicina), Mentalidad (Calculador implacable)",
  "req": "Obsesión autodestructiva: Inmune a encantos, pero físico humano normal dispuesto a sacrificarse.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "REVENGE_SELF_HARM"
  ],
  "portrait": {
   "wikiTitle": "Aquamarine Hoshino",
   "url": null
  }
 },
 {
  "id": 268,
  "name": "Ruby Hoshino",
  "universe": "Oshi no Ko",
  "stats": [
   "ABL",
   "WIL",
   "EST"
  ],
  "good": "Voluntad ciega, Habilidades (Brillo Idol - Encanto escénico), Estética Idol",
  "req": "Ingenuidad / Físico humano: Cero combate físico; vulnerable a manipulación emocional.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Ruby Hoshino",
   "url": null
  }
 },
 {
  "id": 269,
  "name": "Ai Hoshino",
  "universe": "Oshi no Ko",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Mentira Perfecta / Carisma Absoluto), Estética Idol Suprema",
  "req": "Físico humano vulnerable: Hipnotiza multitudes con carisma, pero carece de resistencia física.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "IDOL_SUPREME"
  ],
  "portrait": {
   "wikiTitle": "Ai Hoshino",
   "url": null
  }
 },
 {
  "id": 270,
  "name": "Akane Kurokawa",
  "universe": "Oshi no Ko",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Perfilado psicológico), Habilidades (Inmersión Total - imita mentes y estilos)",
  "req": "Absorción de personalidad: Si imita mentes corruptas (Sukuna, Akechi) pierde su cordura.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "MIND_MIRROR"
  ],
  "portrait": {
   "wikiTitle": "Akane Kurokawa",
   "url": null
  }
 },
 {
  "id": 271,
  "name": "Mem-cho",
  "universe": "Oshi no Ko",
  "stats": [
   "IQ",
   "EST"
  ],
  "good": "IQ (Estrategia viral), Estética Cyber-Idol / Streamer",
  "req": "Humana normal: Aporta estilo, lectura social y soporte sin poder destructivo propio.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mem-cho",
   "url": null
  }
 },
 {
  "id": 272,
  "name": "Hikaru Kamiki",
  "universe": "Oshi no Ko",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Manipulación silenciosa), Mentalidad (Psicópata encantador)",
  "req": "Cobardía física directa: Nunca pelea de frente; activa encanto masculino oscuro.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC",
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Hikaru Kamiki",
   "url": null
  }
 },
 {
  "id": 273,
  "name": "Subaru Natsuki",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "Habilidades (Regreso por Muerte + Mano Invisible + Cor Leonis), IQ (Bucles), Voluntad",
  "req": "Tabú del Corazón + Trauma: Con Voluntad fuerte memoriza y gana cualquier duelo; con mentalidad cobarde colapsa; telepatía activa la Mano de Satella.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [
    "HEART_TABOO"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "RETURN_BY_DEATH"
  ],
  "portrait": {
   "wikiTitle": "Subaru Natsuki",
   "url": null
  }
 },
 {
  "id": 274,
  "name": "Reinhard van Astrea",
  "universe": "Re:Zero",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Arma (Espada Reid), Habilidades (Protecciones Divinas + Fénix)",
  "req": "Espada Reid selectiva + Autoridades: La espada no sale ante débiles; sus protecciones fallan ante Autoridades/realidad.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "DIVINE_PROTECTION",
   "PHOENIX_REVIVE",
   "HONOR_CODE",
   "REID_LOCK"
  ],
  "portrait": {
   "wikiTitle": "Reinhard van Astrea",
   "url": null
  }
 },
 {
  "id": 275,
  "name": "Emilia",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Magia espiritual de hielo y cero absoluto), Voluntad pura, SNOW_SPECIALIST",
  "req": "Ingenuidad: Le cuesta leer engaños maliciosos y sufre desgaste si abusa sin control; ventaja en ARENA_SNOW .",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "EMPATHIC"
  ],
  "portrait": {
   "wikiTitle": "Emilia",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 276,
  "name": "Rem",
  "universe": "Re:Zero",
  "stats": [
   "STR",
   "ABL",
   "WPN"
  ],
  "good": "Fuerza (Cuerno Oni), Arma (Lucero del alba), Habilidades (Agua y curación)",
  "req": "Frenesí Oni: Con cuerno activo pierde racionalidad táctica y se sacrifica sin dudar.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Rem",
   "url": null
  }
 },
 {
  "id": 277,
  "name": "Ram",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Intuición aguda), Habilidades (Viento cortante y clarividencia)",
  "req": "Sin cuerno: Resistencia física muy baja y agotamiento rápido tras pocos ataques.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "STAMINA_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Ram",
   "url": null
  }
 },
 {
  "id": 278,
  "name": "Beatrice (Betty)",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Al Shamak dimensional + EMM invulnerable + EMT antimagia), IQ (400 años)",
  "req": "Consumo de maná exclusivo: Sin batería de maná entra en modo ahorro tras pocos hechizos.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [
    "MANA_DRAIN"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SPACE_CUT",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Beatrice",
   "url": null
  }
 },
 {
  "id": 279,
  "name": "Garfiel Tinsel",
  "universe": "Re:Zero",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Transformación bestial + Protección de la Tierra), Velocidad",
  "req": "Debe tocar el suelo: Si lo elevan al aire o pelean en ARENA_SEA pierde su regeneración terrestre.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "DIVINE_PROTECTION",
   "EARTH_GROUND_REQ"
  ],
  "portrait": {
   "wikiTitle": "Garfiel Tinsel",
   "url": null
  },
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 280,
  "name": "Otto Suwen",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Estratega negociador), Habilidades (Alma del Lenguaje - espionaje animal)",
  "req": "Sobrecarga sensorial: Físico de comerciante normal; sufre migrañas sin control.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "DIVINE_PROTECTION",
   "BEAST_SUMMON",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Otto Suwen",
   "url": null
  }
 },
 {
  "id": 281,
  "name": "Roswaal L. Mathers",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Mago maestro de los 6 elementos + vuelo), IQ maquinador, FLIGHT",
  "req": "Esclavo del Evangelio: Entra en desesperación si los eventos rompen la profecía de su tomo.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "FIRE",
    "ICE",
    "WIND"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "GOSPEL_SLAVE"
  ],
  "portrait": {
   "wikiTitle": "Roswaal L. Mathers",
   "url": null
  }
 },
 {
  "id": 282,
  "name": "Satella (Bruja de la Envidia)",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (2,000 Manos Invisibles, control temporal y miasma), Durabilidad inmortal",
  "req": "Doble personalidad: La Bruja de la Envidia destruye todo sin distinguir aliados ni entorno.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "SHADOW",
    "TIME"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "IDENTITY_SPLIT"
  ],
  "portrait": {
   "wikiTitle": "Satella",
   "url": null
  }
 },
 {
  "id": 283,
  "name": "Echidna (Bruja de la Codicia)",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Sabiduría casi infinita + Tomo de la Sabiduría), Habilidades mágicas",
  "req": "Físico nulo: En Fuerza, Velocidad o Durabilidad se queda sin aliento tras dar tres pasos.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE",
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "ZERO_STAMINA_FAIL"
  ],
  "portrait": {
   "wikiTitle": "Echidna",
   "url": null
  }
 },
 {
  "id": 284,
  "name": "Regulus Corneas",
  "universe": "Re:Zero",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Quietud de un Objeto — invulnerabilidad absoluta y toque letal)",
  "req": "Corazón de León (5 segundos): Sin vínculos/aliados en la ficha dura solo 5s antes de sufrir un paro cardíaco.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "INVULNERABLE_ULT",
   "FIVE_SEC_LIMIT"
  ],
  "portrait": {
   "wikiTitle": "Regulus Corneas",
   "url": null
  }
 },
 {
  "id": 285,
  "name": "Petelgeuse Romanée- Conti",
  "universe": "Re:Zero",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Mano Invisible telequinética + posesión de cuerpos)",
  "req": "Locura extrema: Se autolesiona en mitad del combate por fanatismo demente.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "MADNESS"
  ],
  "portrait": {
   "wikiTitle": "Petelgeuse Romanée- Conti",
   "url": null
  }
 },
 {
  "id": 286,
  "name": "Sirius Romanée-Conti",
  "universe": "Re:Zero",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Lavado del Alma — sincroniza daño y emociones + cadenas de fuego)",
  "req": "Daño compartido mortal: Si el rival te mata de un golpe, muere contigo al instante.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "WRATH_DAMAGE_LINK",
   "MADNESS"
  ],
  "portrait": {
   "wikiTitle": "Sirius Romanée-Conti",
   "url": null
  }
 },
 {
  "id": 287,
  "name": "Capella Emerada Lugunica",
  "universe": "Re:Zero",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Metamorfosis biológica absoluta, regeneración y sangre de dragón)",
  "req": "Arrogancia: Juega con los rivales subestimándolos en lugar de rematar.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "SHAPESHIFT"
  ],
  "portrait": {
   "wikiTitle": "Capella Emerada Lugunica",
   "url": null
  }
 },
 {
  "id": 288,
  "name": "Pandora",
  "universe": "Re:Zero",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Reescritura de Fenómenos — niega su propia muerte), IQ manipulador",
  "req": "Cero ofensiva física directa: Depende de alterar eventos y manipular terceros.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "PHOENIX_REVIVE"
  ],
  "portrait": {
   "wikiTitle": "Pandora",
   "url": null
  }
 },
 {
  "id": 289,
  "name": "Rudeus Greyrat",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Magia sin cántico nivel Dios + Ojo de Previsión), IQ, Arma (Armadura MK-I)",
  "req": "Sin Touki ( NO_TOUKI ): Cañón de cristal sin blindaje; cae ante encantos femeninos si no tiene voluntad fría.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "LIGHTNING",
    "WATER"
   ],
   "body": [
    "MECHA",
    "NO_TOUKI"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "FUTURE_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Rudeus Greyrat",
   "url": null
  }
 },
 {
  "id": 290,
  "name": "Eris Boreas Greyrat",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Espada de Luz), Arma (Espada Fénix), Voluntad",
  "req": "Cero estrategia: Se lanza de cabeza sin pensar; sufre ante ilusiones o trampas de IQ.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "LIGHT_SPEED_SLASH",
   "RECKLESS"
  ],
  "portrait": {
   "wikiTitle": "Eris Boreas Greyrat",
   "url": null
  }
 },
 {
  "id": 291,
  "name": "Roxy Migurdia",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Magia masiva de Agua y Rayo - Cumulonimbus), IQ erudita",
  "req": "Sin telepatía + Físico pequeño: Baja resistencia cuerpo a cuerpo; su agua apaga pólvora/fuego.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "LIGHTNING",
    "WATER"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Roxy Migurdia",
   "url": null
  }
 },
 {
  "id": 292,
  "name": "Sylphiette / Fitz",
  "universe": "Mushoku Tensei",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Habilidades (Magia silenciosa de Viento y Sanación/Desintoxicación), Velocidad",
  "req": "Soporte táctico: Menor potencia destructiva bruta; excelente curación y sigilo.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Sylphiette / Fitz",
   "url": null
  }
 },
 {
  "id": 293,
  "name": "Paul Greyrat",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma, Velocidad, Fuerza (Maestro en los 3 Estilos de Espada), IQ de combate",
  "req": "Mujeriego empedernido: Cae al instante ante encantos femeninos.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Paul Greyrat",
   "url": null
  }
 },
 {
  "id": 294,
  "name": "Ghislaine Dedoldia",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Velocidad (Espada de Luz + Ojo Demoníaco de maná), Durabilidad",
  "req": "Analfabeta: Cero pensamiento abstracto; vulnerable a trampas cognitivas.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "LIGHT_SPEED_SLASH"
  ],
  "portrait": {
   "wikiTitle": "Ghislaine Dedoldia",
   "url": null
  }
 },
 {
  "id": 295,
  "name": "Ruijerd Superdia",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Tercer ojo + siglos de guerra), Arma (Tridente), Voluntad",
  "req": "Código de honor estricto: Jamás ataca niños ni usa trucos sucios.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Ruijerd Superdia",
   "url": null
  }
 },
 {
  "id": 296,
  "name": "Zanoba Shirone",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Niño Bendito — fuerza monstruosa e invulnerabilidad física)",
  "req": "Obsesión por figuras/muñecas: Se paraliza admirando a The Herta, Aigis o Yoshinon; débil a magia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "TANK_BODY",
   "DOLL_OBSESSION",
   "MAGIC_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Zanoba Shirone",
   "url": null
  }
 },
 {
  "id": 297,
  "name": "Cliff Grimoire",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Investigador de maldiciones), Habilidades (Magia divina y ruptura de maldiciones)",
  "req": "Cero combate físico: Neutraliza maldiciones internas de su propia ficha.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "CURSE_BREAKER",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Cliff Grimoire",
   "url": null
  }
 },
 {
  "id": 298,
  "name": "Orsted (Dios Dragón)",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "Fuerza, Velocidad, Durabilidad, Habilidades, IQ (2da Potencia Mundial + absorción mágica)",
  "req": "Maldición del Odio + Maná lento: Anula encantos y vínculos sociales propios; tarda años en regenerar maná.",
  "dims": {
   "energy": [
    "HAKI_AURA",
    "MAGIC"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "CURSE_HATRED",
   "MANA_THROTTLE"
  ],
  "portrait": {
   "wikiTitle": "Orsted",
   "url": null
  }
 },
 {
  "id": 299,
  "name": "Hitogami (Dios Humano)",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ / Habilidades (Clarividencia futura múltiple + manipulación en sueños)",
  "req": "Cero combate físico directo: Opera desde el vacío y tiene pánico absoluto a Orsted.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "MIND_CONTROL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Hitogami",
   "url": null
  }
 },
 {
  "id": 300,
  "name": "Badigadi",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Inmortalidad biológica absoluta), Fuerza (6 brazos + Armadura Dios Luchador)",
  "req": "Ingenuidad / Alcohol: Fácil de distraer con fiestas; objetivo gigante.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Badigadi",
   "url": null
  }
 },
 {
  "id": 301,
  "name": "Kishirika Kishirisu",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Concesión de Ojos Demoníacos — Previsión/Clarividencia)",
  "req": "Hambre constante + Físico débil: Cae sobornada con cualquier comida.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Kishirika Kishirisu",
   "url": null
  }
 },
 {
  "id": 302,
  "name": "Perugius Dola",
  "universe": "Mushoku Tensei",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (12 Familiares + barreras espaciales y Chaos Breaker), IQ",
  "req": "Odio visceral a demonios: Pierde compostura ante razas demoníacas/maldiciones.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "BEAST_SUMMON"
  ],
  "portrait": {
   "wikiTitle": "Perugius Dola",
   "url": null
  }
 },
 {
  "id": 303,
  "name": "Kalman III (Aleksander)",
  "universe": "Mushoku Tensei",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Inmortalidad híbrida), Arma (Espada Kajakut gravitacional)",
  "req": "Ego de héroe: Busca duelos honorables en lugar de rematar rápido.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "GRAVITY"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "HONOR_CODE"
  ],
  "portrait": {
   "wikiTitle": "Kalman III",
   "url": null
  }
 },
 {
  "id": 304,
  "name": "Gal Farion",
  "universe": "Mushoku Tensei",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_5 — Espada de Luz más rápida corta antes del pensamiento), Arma",
  "req": "Fragilidad mental ante derrotas: Su confianza colapsa si bloquean su corte.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "LIGHT_SPEED_SLASH"
  ],
  "portrait": {
   "wikiTitle": "Gal Farion",
   "url": null
  },
  "speedTier": 5
 },
 {
  "id": 305,
  "name": "Dusk (Sui Sibling)",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Pintura de Mundos — encierra en dimensiones de tinta viva), IQ artista",
  "req": "Aislamiento: Sinergia con artistas (Yusuke/Nia/Mona Lisa); vulnerable a cortes dimensionales desde dentro.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "INK_MAGIC",
   "ART_GENIUS",
   "LAZY_STALL"
  ],
  "portrait": {
   "wikiTitle": "Dusk",
   "url": null
  }
 },
 {
  "id": 306,
  "name": "Chongyue",
  "universe": "Arknights",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Gran Maestro de artes marciales Sui), Voluntad",
  "req": "Fragmentación divina: Estilo marcial puramente físico de corto y medio alcance; habla solemne.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "DRAGON_FORM",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Chongyue",
   "url": null
  },
  "splitFrom": "Chongyue / Nian / Ling"
 },
 {
  "id": 307,
  "name": "Nian",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Forja divina y escudos de hierro fundido), Arma (Escudo/Espada), Habilidades",
  "req": "Apatía creativa ( LAZY_LOW_EFFORT ): Se distrae con películas malas o proyectos raros si no hay presión real.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [
    "LAZY_LOW_EFFORT"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "DRAGON_FORM",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Nian",
   "url": null
  },
  "splitFrom": "Chongyue / Nian / Ling"
 },
 {
  "id": 308,
  "name": "Ling",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Invocación de dragones de poesía y sueños), IQ poético",
  "req": "Resaca constante: Su estado etílico nubla decisiones rígidas, aunque potencia creatividad caótica.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "DRAGON_FORM",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Ling",
   "url": null
  },
  "splitFrom": "Chongyue / Nian / Ling"
 },
 {
  "id": 309,
  "name": "Amiya (Señora Demonios)",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Quimera — Daño Verdadero que ignora armaduras + lectura emocional), Voluntad",
  "req": "Sobrecarga de Oripatía: Cristaliza su propio cuerpo si rompe sus anillos limitadores.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "TRUE_DAMAGE",
   "EMPATHIC",
   "ORIPATHY_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Amiya",
   "url": null
  }
 },
 {
  "id": 310,
  "name": "Kal'tsit",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "IQ",
   "DUR"
  ],
  "good": "IQ (1,000 años de conocimiento), Habilidades (Soporte táctico y Daño Verdadero), Durabilidad",
  "req": "Monólogos largos: Explica todo en acertijos; potencia al máximo a Mon3tr.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "TRUE_DAMAGE"
  ],
  "portrait": {
   "wikiTitle": "Kal'tsit",
   "url": null
  }
 },
 {
  "id": 311,
  "name": "Doctor (Rhodes Island)",
  "universe": "Arknights",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Mente táctica sobrehumana que gana guerras imposibles), Mentalidad fría",
  "req": "Físico humano nulo: Colapsa si cae en Fuerza, Velocidad o Durabilidad.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "ZERO_STAMINA_FAIL"
  ],
  "portrait": {
   "wikiTitle": "Doctor",
   "url": null
  }
 },
 {
  "id": 312,
  "name": "Skadi (Abyssal Hunter)",
  "universe": "Arknights",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Durabilidad (Fuerza colosal y regeneración Seaborn), Arma (Espadón)",
  "req": "Corrupción Ishar-mla: Si pierde control mental despierta la mente colmena Seaborn; ventaja acuática en ARENA_SEA .",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SEABORN_BERSERK"
  ],
  "portrait": {
   "wikiTitle": "Skadi",
   "url": null
  },
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 313,
  "name": "Gladiia",
  "universe": "Arknights",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_2 — supersónica acuática), Arma (Lanza de caza), IQ táctico",
  "req": "Arrogancia aristocrática: Desprecia tácticas desordenadas; rinde al máximo en ARENA_SEA .",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "MADNESS"
  ],
  "portrait": {
   "wikiTitle": "Gladiia",
   "url": null
  },
  "splitFrom": "Gladiia & Specter",
  "speedTier": 2,
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 314,
  "name": "Specter",
  "universe": "Arknights",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Durabilidad (Inmortalidad temporal berserker), Arma (Sierra circular gigante), Fuerza",
  "req": "Inestabilidad mental: Alterna locura religiosa y lucidez dolorosa; queda aturdida tras su frenesí inmortal.",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "MADNESS"
  ],
  "portrait": {
   "wikiTitle": "Specter",
   "url": null
  },
  "splitFrom": "Gladiia & Specter"
 },
 {
  "id": 315,
  "name": "Ch'en Hui-chieh",
  "universe": "Arknights",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Arma, Velocidad, Fuerza (Chi Xiao — espada que corta Artes), Voluntad",
  "req": "Impulsividad: Chi Xiao exige pureza de intención y drena mucha estamina.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Ch'en Hui-chieh",
   "url": null
  }
 },
 {
  "id": 316,
  "name": "Surtr",
  "universe": "Arknights",
  "stats": [
   "STR",
   "ABL",
   "WPN"
  ],
  "good": "Fuerza, Arma, Habilidades (Laevateinn — gigante de magma e infierno)",
  "req": "Amnesia dolorosa + Consumo vital: Twilight drena su propia vida mientras ataca.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Surtr",
   "url": null
  }
 },
 {
  "id": 317,
  "name": "Texas",
  "universe": "Arknights",
  "stats": [
   "SPD",
   "WPN",
   "MND"
  ],
  "good": "Velocidad, Arma (Espadas dobles de Artes y lluvia de filos), Mentalidad estoica ( STOIC_IMMUNE )",
  "req": "Contención del pasado: Reprime su instinto mafioso de Siracusa salvo presión extrema.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Texas",
   "url": null
  },
  "splitFrom": "Texas & Lappland"
 },
 {
  "id": 318,
  "name": "Lappland",
  "universe": "Arknights",
  "stats": [
   "SPD",
   "ABL",
   "WPN",
   "MND"
  ],
  "good": "Arma / Habilidades (Ondas de vacío que silencian habilidades pasivas), Velocidad, Mentalidad sádica",
  "req": "Obsesión + Oripatía: Anula pasivas rivales (Sirius, Reinhard Fénix), pero actúa de forma errática e impredecible.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Lappland",
   "url": null
  },
  "splitFrom": "Texas & Lappland"
 },
 {
  "id": 319,
  "name": "Patriot (Wendigo)",
  "universe": "Arknights",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Guerrero invencible que bloquea magia), Arma (Alabarda), Voluntad",
  "req": "Oripatía terminal al 60%: Cuerpo cristalizado que se consume con cada movimiento.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "TANK_BODY",
   "ORIPATHY_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "Patriot",
   "url": null
  }
 },
 {
  "id": 320,
  "name": "Talulah Artorius",
  "universe": "Arknights",
  "stats": [
   "STR",
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Habilidades (Fuego Negro inmortal de Draco), Fuerza, Arma, IQ",
  "req": "Posesión de Koschei: La Serpiente Inmortal toma el control si flaquea su voluntad.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "DRAGON_FORM",
   "MIND_FRAGILE"
  ],
  "portrait": {
   "wikiTitle": "Talulah Artorius",
   "url": null
  }
 },
 {
  "id": 321,
  "name": "W (Wis'adel)",
  "universe": "Arknights",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "Arma (Explosivos C4, minas y baterías Sarkaz), IQ de emboscadas",
  "req": "Cero lealtad ciega: Traiciona planes aburridos; vulnerable sin trampas.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EXPLOSION",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "W",
   "url": null
  }
 },
 {
  "id": 322,
  "name": "FrostNova (Yelena)",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Hielo absoluto que congela el aire), Voluntad noble, SNOW_SPECIALIST",
  "req": "Cuerpo congelado por Oripatía: Cañón de cristal que acelera su propia cristalización; potencia máxima en ARENA_SNOW .",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "ORIPATHY_DRAIN"
  ],
  "portrait": {
   "wikiTitle": "FrostNova",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 323,
  "name": "Mostima",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Cerradura y Llave — ralentiza y detiene el tiempo subjetivo rival), IQ",
  "req": "Restricción de báculos: Sinergia brutal con Tracer/Kurumi al crear diferencia temporal.",
  "dims": {
   "energy": [],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mostima",
   "url": null
  }
 },
 {
  "id": 324,
  "name": "Młynar Nearl",
  "universe": "Arknights",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma, Durabilidad (Espada de luz dorada devastadora), Voluntad",
  "req": "Pasividad inicial: Necesita acumular postura leyendo su periódico antes de atacar.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHT"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "CHARGE_DELAY"
  ],
  "portrait": {
   "wikiTitle": "Młynar Nearl",
   "url": null
  }
 },
 {
  "id": 325,
  "name": "Theresa",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Corona Civilight Eterna — borra recuerdos y pacifica), Voluntad",
  "req": "Pacifismo extremo: Odia matar directamente; soporte y control benigno puro.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "MEMORY_MIND",
   "HEAL_CLEANSE",
   "PACIFIST_LOCK"
  ],
  "portrait": {
   "wikiTitle": "Theresa",
   "url": null
  }
 },
 {
  "id": 326,
  "name": "Priestess",
  "universe": "Arknights",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Creadora del Originium), Habilidades (Asimilación y sistemas orbitales)",
  "req": "Cero físico humano actual: Opera mediante sistemas y recuerdos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "EMP_HACK",
   "ZERO_STAMINA_FAIL"
  ],
  "portrait": {
   "wikiTitle": "Priestess",
   "url": null
  }
 },
 {
  "id": 327,
  "name": "Mon3tr",
  "universe": "Arknights",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Exoesqueleto cristalino), Habilidades (Meltdown Daño Verdadero), Velocidad",
  "req": "Entidad biomecánica: Inmune a PEM, pero Grace intenta desmontarlo; sin Kal'tsit/Doctor actúa por instinto.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "TRUE_DAMAGE",
   "BIO_CRYSTAL",
   "OVERHEAT"
  ],
  "portrait": {
   "wikiTitle": "Mon3tr",
   "url": null
  }
 },
 {
  "id": 328,
  "name": "Rover (Errante)",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades (Absorción de Ecos y Resonancia múltiple), Arma (Espada), Voluntad",
  "req": "Amnesia inicial: Escala resonando con Ecos y aliados de la ficha.",
  "dims": {
   "energy": [
    "ETHER_HONKAI"
   ],
   "concepts": [
    "LIGHT",
    "SHADOW"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "AMNESIA_LOST"
  ],
  "portrait": {
   "wikiTitle": "Rover",
   "url": null
  }
 },
 {
  "id": 329,
  "name": "Phrolova",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Batuta Carmesí — Tacet Discords e ilusiones sónicas), IQ",
  "req": "Físico frágil: Vulnerable si le cierran distancia cuerpo a cuerpo.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "BEAST_SUMMON",
   "ILLUSION"
  ],
  "portrait": {
   "wikiTitle": "Phrolova",
   "url": null
  }
 },
 {
  "id": 330,
  "name": "Carlotta Montelli",
  "universe": "Wuthering Waves",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Velocidad, Arma (Pistolas y rifle de cristal Glacio), IQ mafiosa",
  "req": "Munición de cristal: Sus proyectiles pueden ser absorbidos por D.Va/Genji.",
  "dims": {
   "energy": [],
   "concepts": [
    "ICE"
   ],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Carlotta Montelli",
   "url": null
  }
 },
 {
  "id": 331,
  "name": "Iuno",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Manipulación lunar, mareas/gravedad y flechas astrales), IQ",
  "req": "Ciclo lunar: Exige precisión y concentración para alinear disparos.",
  "dims": {
   "energy": [],
   "concepts": [
    "GRAVITY",
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "SNIPER"
  ],
  "portrait": {
   "wikiTitle": "Iuno",
   "url": null
  }
 },
 {
  "id": 332,
  "name": "Camellya",
  "universe": "Wuthering Waves",
  "stats": [
   "STR",
   "SPD",
   "ABL"
  ],
  "good": "Velocidad, Habilidades (Enredaderas carmesí Havoc), Fuerza",
  "req": "Overclock extremo: Desgarra su propio cuerpo sin regeneración o Rebobinado Temporal.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "OVERCLOCK"
   ],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "PLANT_NATURE"
  ],
  "portrait": {
   "wikiTitle": "Camellya",
   "url": null
  }
 },
 {
  "id": 333,
  "name": "Jinhsi",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Jué - Dragón Centinela y manipulación temporal/espectral), Voluntad",
  "req": "Sobrecarga de resonancia: Canalizar a Jué al 100% lleva su cuerpo al límite.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHT",
    "TIME"
   ],
   "body": [],
   "costs": [
    "OVERCLOCK"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "DRAGON_FORM"
  ],
  "portrait": {
   "wikiTitle": "Jinhsi",
   "url": null
  }
 },
 {
  "id": 334,
  "name": "Changli",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Estratega maestra), Habilidades (Fuego Fénix), Arma (Espada)",
  "req": "Consumo vital por llamas: Quema su propia energía vital con cada liberación máxima.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Changli",
   "url": null
  }
 },
 {
  "id": 335,
  "name": "The Shorekeeper",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ / Habilidades (Sonoro Sphere — curación total, protección y datos estelares)",
  "req": "Anclada al sistema Tethys: Baja ofensiva física directa; soporte supremo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "HEAL_CLEANSE",
   "GENIUS_IQ",
   "STELLAR_DATA"
  ],
  "portrait": {
   "wikiTitle": "The Shorekeeper",
   "url": null
  }
 },
 {
  "id": 336,
  "name": "Calcharo",
  "universe": "Wuthering Waves",
  "stats": [
   "STR",
   "SPD",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Arma (Mandoble Electro + espectro resonante)",
  "req": "Riesgo de Overclock: Lleva su sistema nervioso al borde de la mutación Tacet.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "OVERCLOCK"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Calcharo",
   "url": null
  }
 },
 {
  "id": 337,
  "name": "Yinlin",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Zapstring — marioneta eléctrica e hilos), IQ infiltradora",
  "req": "Cuerpo humano normal: Depende de distancia y trampas eléctricas.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING",
    "MIND_CHARM"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "PUPPET_ARMY"
  ],
  "portrait": {
   "wikiTitle": "Yinlin",
   "url": null
  }
 },
 {
  "id": 338,
  "name": "Jiyan",
  "universe": "Wuthering Waves",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Lanza Aero y dragón espectral), Voluntad de general",
  "req": "Trauma de guerra: Predecible ante trucos sucios por su honor militar.",
  "dims": {
   "energy": [],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "DRAGON_FORM"
  ],
  "portrait": {
   "wikiTitle": "Jiyan",
   "url": null
  }
 },
 {
  "id": 339,
  "name": "Zani",
  "universe": "Wuthering Waves",
  "stats": [
   "STR",
   "IQ",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Escudo pesado transformable en espadón ardiente), IQ",
  "req": "Necesita descanso: Pierde motivación si la pelea pasa de su horario laboral.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "TANK_BODY",
   "LAZY_STALL"
  ],
  "portrait": {
   "wikiTitle": "Zani",
   "url": null
  }
 },
 {
  "id": 340,
  "name": "Brant",
  "universe": "Wuthering Waves",
  "stats": [
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Velocidad, Arma (Espada, pistola y gancho aéreo), Voluntad teatral",
  "req": "Imprudente: Prioriza acrobacias espectaculares sobre la cobertura.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "GUNSLINGER",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Brant",
   "url": null
  }
 },
 {
  "id": 341,
  "name": "Scar",
  "universe": "Wuthering Waves",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Portales espaciales, cartas explosivas y forma Tacet), IQ",
  "req": "Obsesión por corromper: Pierde tiempo jugando psicológicamente en lugar de rematar.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "TELEPORT_PORTAL",
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Scar",
   "url": null
  }
 },
 {
  "id": 342,
  "name": "Kayoko Onikata",
  "universe": "Blue Archive",
  "stats": [
   "IQ",
   "WPN",
   "EST"
  ],
  "good": "IQ (Cerebro táctico Problem Solver 68), Arma (Pistola silenciosa), Estética Gótica",
  "req": "Intimidación involuntaria: Asusta aliados tímidos; protegida por Halo balístico.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Kayoko Onikata",
   "url": null
  }
 },
 {
  "id": 343,
  "name": "Kisaki (Ryuuge Kisaki)",
  "universe": "Blue Archive",
  "stats": [
   "IQ",
   "WIL",
   "EST"
  ],
  "good": "IQ (Líder suprema de Shanhaijing), Voluntad autoritaria, Estética Qipao",
  "req": "Cuerpo enfermizo: Salud física debilitada; depende de estrategia y guardia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Kisaki",
   "url": null
  }
 },
 {
  "id": 344,
  "name": "Aris / Kei (Tendou Aris)",
  "universe": "Blue Archive",
  "stats": [
   "DUR",
   "WPN"
  ],
  "good": "Arma (Espada de Luz: Supernova), Durabilidad (Androide Princesa Sin Nombre)",
  "req": "Vulnerable a PEM/Hackeo IA: Sombra y Silver Wolf pueden intentar hackear su núcleo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "CYBORG",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "ORBITAL_LASER",
   "EMP_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Aris / Kei",
   "url": null
  }
 },
 {
  "id": 345,
  "name": "Takanashi Hoshino",
  "universe": "Blue Archive",
  "stats": [
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Durabilidad (Escudo Horus imparable), Arma (Escopeta táctica), Voluntad",
  "req": "Perezosa (\"Uhe~\"): Se queda dormida si no percibe peligro real para sus aliados.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "TANK_BODY",
   "SHIELD_WALL",
   "LAZY_STALL"
  ],
  "portrait": {
   "wikiTitle": "Takanashi Hoshino",
   "url": null
  }
 },
 {
  "id": 346,
  "name": "Shiroko Terror (Anubis)",
  "universe": "Blue Archive",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Portales dimensionales y autoridad Chroma), Velocidad, Arma",
  "req": "Corrupción de Chroma: Vulnerable a purificación divina (Aqua, Kiriko).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DEATH_TOUCH",
   "TELEPORT_PORTAL"
  ],
  "portrait": {
   "wikiTitle": "Shiroko Terror",
   "url": null
  }
 },
 {
  "id": 347,
  "name": "Misono Mika",
  "universe": "Blue Archive",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza física monstruosa (atraviesa muros a puños), Velocidad ( SPEED_TIER_2 ), Arma (Subfusil), Voluntad",
  "req": "Inestabilidad emocional: Fácil de manipular por estrategas fríos (Aqua Hoshino, Makima).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "BERSERKER",
   "MIND_FRAGILE"
  ],
  "portrait": {
   "wikiTitle": "Misono Mika",
   "url": null
  },
  "speedTier": 2
 },
 {
  "id": 348,
  "name": "Sorasaki Hina",
  "universe": "Blue Archive",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Ametralladora Destructor), IQ (Comandante perfecta), Velocidad",
  "req": "Agotamiento crónico: Pierde rendimiento si no tiene soporte táctico.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "OVERWORKED"
  ],
  "portrait": {
   "wikiTitle": "Sorasaki Hina",
   "url": null
  }
 },
 {
  "id": 349,
  "name": "Hayase Yuuka",
  "universe": "Blue Archive",
  "stats": [
   "IQ",
   "DUR"
  ],
  "good": "IQ (Calculadora humana de probabilidad), Durabilidad (Escudos de energía)",
  "req": "Obsesión por presupuesto: Penaliza armas/explosiones carísimas en su propia ficha.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "SHIELD_WALL"
  ],
  "portrait": {
   "wikiTitle": "Hayase Yuuka",
   "url": null
  }
 },
 {
  "id": 350,
  "name": "Tsukatsuki Rio",
  "universe": "Blue Archive",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio de Millennium), Habilidades (Ejército mecanizado Avant-Garde)",
  "req": "Paranoia extrema: Sus decisiones puramente lógicas alienan aliados emocionales.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "HALO_SHIELD",
    "MECHA"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Tsukatsuki Rio",
   "url": null
  }
 },
 {
  "id": 351,
  "name": "Joumae Saori",
  "universe": "Blue Archive",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Arma (Rifle y combate cuerpo a cuerpo), Voluntad",
  "req": "Ingenuidad fuera de guerra: Fácil de confundir en trucos sociales.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Joumae Saori",
   "url": null
  }
 },
 {
  "id": 352,
  "name": "Rikuhachima Aru",
  "universe": "Blue Archive",
  "stats": [
   "WPN",
   "EST"
  ],
  "good": "Arma (Francotirador explosivo), Estética Jefa Mafiosa",
  "req": "Pánico interno: Entra en pánico silencioso cuando cualquier plan se sale de control.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SNIPER"
  ],
  "portrait": {
   "wikiTitle": "Rikuhachima Aru",
   "url": null
  }
 },
 {
  "id": 353,
  "name": "Wakamo Kosaka",
  "universe": "Blue Archive",
  "stats": [
   "STR",
   "SPD",
   "WPN"
  ],
  "good": "Arma (Rifle con bayoneta y explosivos), Velocidad, Fuerza",
  "req": "Ceguera yandere: Abandona cualquier estrategia si cae encantada.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "HALO_SHIELD"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "EXPLOSION"
  ],
  "portrait": {
   "wikiTitle": "Wakamo Kosaka",
   "url": null
  }
 },
 {
  "id": 354,
  "name": "Michael Kaiser",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Metavisión + Ojo Depredador), Velocidad, Fuerza/Arma (Kaiser Impact)",
  "req": "Complejo de inferioridad: Entra en crisis de ego si alguien supera su jugada perfecta.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "METAVISION",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Michael Kaiser",
   "url": null
  }
 },
 {
  "id": 355,
  "name": "Rin Itoshi",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "SPD",
   "IQ",
   "WIL"
  ],
  "good": "IQ (Control del campo), Velocidad ( SPEED_TIER_1 ), Fuerza (Modo Destructor), Voluntad",
  "req": "Fijación con Sae: Pierde racionalidad frente a figuras superiores que lo hacen sentir inferior.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "METAVISION",
   "GENIUS_IQ",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Rin Itoshi",
   "url": null
  },
  "speedTier": 1
 },
 {
  "id": 356,
  "name": "Yoichi Isagi",
  "universe": "Blue Lock",
  "stats": [
   "SPD",
   "IQ",
   "WIL"
  ],
  "good": "IQ (Metavisión Suprema + Egocentrismo adaptativo), Velocidad ( SPEED_TIER_1 ), Voluntad",
  "req": "Físico base promedio: Sin poderes mágicos; lee el campo al nivel de Fu Xuan.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "METAVISION",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Yoichi Isagi",
   "url": null
  },
  "speedTier": 1
 },
 {
  "id": 357,
  "name": "Sae Itoshi",
  "universe": "Blue Lock",
  "stats": [
   "SPD",
   "IQ"
  ],
  "good": "IQ (Metavisión de élite mundial), Velocidad (Regate pasivo- reactivo)",
  "req": "Desinterés por débiles: Pierde motivación si lo combinas con stats mediocres.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "METAVISION",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Sae Itoshi",
   "url": null
  }
 },
 {
  "id": 358,
  "name": "Seishiro Nagi",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "SPD"
  ],
  "good": "Velocidad, Fuerza (Control y reflejos físicos sobrehumanos)",
  "req": "Cero motivación propia: Sin un estratega en IQ (Isagi, Doctor) se queda sin hacer nada.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "REFLEX_GOD",
   "LAZY_STALL"
  ],
  "portrait": {
   "wikiTitle": "Seishiro Nagi",
   "url": null
  }
 },
 {
  "id": 359,
  "name": "Shoei Barou",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Tanque imparable), Voluntad (Ego absoluto)",
  "req": "Se niega a cooperar: Sabotea sinergias de amistad/equipo (Comodín Persona, Sunday).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO",
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "TANK_BODY"
  ],
  "portrait": {
   "wikiTitle": "Shoei Barou",
   "url": null
  }
 },
 {
  "id": 360,
  "name": "Ryusei Shidou",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "SPD",
   "MND"
  ],
  "good": "Fuerza, Velocidad (Instinto físico animal), Mentalidad explosiva",
  "req": "Expulsión por violencia: Incompatible con mentalidades rígidas o moralistas.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY",
    "EGO_SOLO"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Ryusei Shidou",
   "url": null
  }
 },
 {
  "id": 361,
  "name": "Meguru Bachira",
  "universe": "Blue Lock",
  "stats": [
   "SPD",
   "MND"
  ],
  "good": "Velocidad (Regate impredecible), Mentalidad creativa y libre",
  "req": "Juego puramente intuitivo: Vulnerable contra trampas calculadas de área.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "INSTINCT_DRIBBLE"
  ],
  "portrait": {
   "wikiTitle": "Meguru Bachira",
   "url": null
  }
 },
 {
  "id": 362,
  "name": "Noel Noa",
  "universe": "Blue Lock",
  "stats": [
   "STR",
   "SPD",
   "IQ"
  ],
  "good": "Fuerza, Velocidad, IQ (Ambidiestro y racionalidad mecánica #1)",
  "req": "Cero improvisación emocional: Todo lo mide por lógica pura.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "METAVISION",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Noel Noa",
   "url": null
  }
 },
 {
  "id": 363,
  "name": "Jinpaichi Ego",
  "universe": "Blue Lock",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Arquitecto psicológico del Egoísmo), Mentalidad manipuladora",
  "req": "Físico nulo: Entrenador flaco sin combate físico directo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "EGO_SOLO"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "ZERO_STAMINA_FAIL"
  ],
  "portrait": {
   "wikiTitle": "Jinpaichi Ego",
   "url": null
  }
 },
 {
  "id": 364,
  "name": "Asta",
  "universe": "Black Clover",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad, Arma (Espadas de Antimagia borran toda magia), Voluntad",
  "req": "Cero maná + Antimagia propia: Borra cualquier magia aliada en tu ficha; muy ruidoso ( LOUD_MOUTH , anula sigilo).",
  "dims": {
   "energy": [
    "ANTI_MAGIC",
    "ZERO_ENERGY"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "LOUD_MOUTH"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Asta",
   "url": null
  }
 },
 {
  "id": 365,
  "name": "Yuno Grinberryall",
  "universe": "Black Clover",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, Habilidades (Doble Grimorio: Viento Sylph + Magia Estelar), IQ, FLIGHT",
  "req": "Arrogancia silenciosa: Confía demasiado en su talento frente a trucos sucios.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "LIGHT",
    "WIND"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "TELEPORT_PORTAL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Yuno Grinberryall",
   "url": null
  }
 },
 {
  "id": 366,
  "name": "Yami Sukehiro",
  "universe": "Black Clover",
  "stats": [
   "STR",
   "IQ",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Katana + Corte Dimensional oscuro), IQ (Ki), Voluntad",
  "req": "Problemas intestinales: Se ausenta en momentos clave; corta dimensiones como Sukuna.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "SHADOW"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SPACE_CUT",
   "FUTURE_SIGHT"
  ],
  "portrait": {
   "wikiTitle": "Yami Sukehiro",
   "url": null
  }
 },
 {
  "id": 367,
  "name": "Noelle Silva",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades (Armadura de Valkiria + Dragón del Mar de agua), Voluntad",
  "req": "Control emocional: Su agua dispersa sangre/pólvora propia; vulnerable a rayos masivos.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "ARMOR_VALKYRIE"
  ],
  "portrait": {
   "wikiTitle": "Noelle Silva",
   "url": null
  }
 },
 {
  "id": 368,
  "name": "Julius Novachrono",
  "universe": "Black Clover",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad ( SPEED_TIER_5 ), Habilidades (Magia del Tiempo — acelera, detiene y rebobina heridas), IQ",
  "req": "Proteger civiles: Cura retroceso físico propio con tiempo; vulnerable a ataques globales simultáneos.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "TIME_REWIND",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Julius Novachrono",
   "url": null
  },
  "speedTier": 5
 },
 {
  "id": 369,
  "name": "Mereoleona Vermillion",
  "universe": "Black Clover",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Durabilidad (Calidus Brachium — fuego vivo), Voluntad",
  "req": "Imprudencia absoluta: Jamás retrocede ni se cubre ante agua o antimagia.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Mereoleona Vermillion",
   "url": null
  }
 },
 {
  "id": 370,
  "name": "Lucius Zogratis",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Magia de Alma + Tiempo de Astaroth + Gravedad), IQ",
  "req": "Complejo de salvador: Subestima a quienes carecen de maná/destino (Asta, Toji).",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "SOUL",
    "TIME"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "MIND_CONTROL",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Lucius Zogratis",
   "url": null
  }
 },
 {
  "id": 371,
  "name": "Nacht Faust",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Magia de Sombras + 4 demonios), IQ espía",
  "req": "Odio a ruidosos: Sabotea aliados escandalosos (Asta, Ryuji, Bakugo); débil ante luz intensa.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "SHADOW"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "TELEPORT_PORTAL",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Nacht Faust",
   "url": null
  }
 },
 {
  "id": 372,
  "name": "Vanessa Enoteca",
  "universe": "Black Clover",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Hilo Rojo del Destino — Rouge niega cualquier muerte)",
  "req": "Consumo de maná + Resaca: Gasta mucho maná evitando golpes fatales.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [
    "MANA_DRAIN"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "FATE_STRING",
   "PHOENIX_REVIVE",
   "ALCOHOLIC"
  ],
  "portrait": {
   "wikiTitle": "Vanessa Enoteca",
   "url": null
  }
 },
 {
  "id": 373,
  "name": "Zora Ideale",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Trampas mágicas), Habilidades (Magia de Ceniza — devuelve ataques al doble)",
  "req": "Bajo maná base: Depende 100% de preparar trampas y reflejar ataques rivales.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "COUNTER_PARRY",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Zora Ideale",
   "url": null
  }
 },
 {
  "id": 374,
  "name": "Licht",
  "universe": "Black Clover",
  "stats": [
   "SPD",
   "WPN"
  ],
  "good": "Velocidad ( SPEED_TIER_4 — luz), Arma (Magia de Espadas a velocidad de la luz + absorción mágica)",
  "req": "Contención moral: Prefiere no matar si puede evitarlo.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [
   "ENERGY_ABSORB"
  ],
  "portrait": {
   "wikiTitle": "Licht",
   "url": null
  },
  "speedTier": 4
 },
 {
  "id": 375,
  "name": "Zenon",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Magia de Huesos + Dominio Espacial Absoluto de Belcebú), IQ frío",
  "req": "Contrato demoníaco: Pierde inmortalidad y control espacial si cortan su conexión diabólica o usan Antimagia.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "SPACE"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Zenon",
   "url": null
  },
  "splitFrom": "Tríada Oscura (Zenon/Dante/Vanica)",
  "tagsInferred": true
 },
 {
  "id": 376,
  "name": "Dante",
  "universe": "Black Clover",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad (Regeneración corporal infinita), Habilidades (Magia de Gravedad de Lucifero), Fuerza",
  "req": "Arrogancia sádica: Subestima enemigos sin magia y pierde compostura ante golpes que superan su ego.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "GRAVITY"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Dante",
   "url": null
  },
  "splitFrom": "Tríada Oscura (Zenon/Dante/Vanica)",
  "tagsInferred": true
 },
 {
  "id": 377,
  "name": "Vanica",
  "universe": "Black Clover",
  "stats": [
   "SPD",
   "ABL",
   "MND"
  ],
  "good": "Habilidades (Magia de Sangre + Maldiciones de Megicula), Velocidad, Mentalidad sádica",
  "req": "Sed de pelea caótica: Mantiene vivos a rivales fuertes por diversión en lugar de rematar al instante.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "BLOOD"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Vanica",
   "url": null
  },
  "splitFrom": "Tríada Oscura (Zenon/Dante/Vanica)",
  "tagsInferred": true
 },
 {
  "id": 378,
  "name": "Charlotte Roselei",
  "universe": "Black Clover",
  "stats": [
   "ABL",
   "WPN"
  ],
  "good": "Habilidades (Espinas Rojas/Azules — absorbe maldiciones), Arma",
  "req": "Colapso por romance: Huye gritando si cae ante encanto masculino.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "PLANT_NATURE"
  ],
  "portrait": {
   "wikiTitle": "Charlotte Roselei",
   "url": null
  }
 },
 {
  "id": 379,
  "name": "Luck Voltia",
  "universe": "Black Clover",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad ( SPEED_TIER_3 ), Habilidades (Magia de Rayo supersónica)",
  "req": "Cero táctica: Solo busca pelear sin plan alguno.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Luck Voltia",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 380,
  "name": "Charmy Pappitson",
  "universe": "Black Clover",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Magia de Comida — devora magia y restaura 100% maná aliado)",
  "req": "Batería de maná infinita: Recarga al instante a Megumin, Beatrice y Rudeus.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "MANA_BATTERY",
   "FOOD_GLUTTON"
  ],
  "portrait": {
   "wikiTitle": "Charmy Pappitson",
   "url": null
  }
 },
 {
  "id": 381,
  "name": "Secre Swallowtail (Nero)",
  "universe": "Black Clover",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Magia de Sellado — sella heridas y poderes enemigos)",
  "req": "Baja ofensiva directa: Soporte y sellado puro.",
  "dims": {
   "energy": [
    "MAGIC"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "POWER_NULLIFY",
   "HEAL_CLEANSE"
  ],
  "portrait": {
   "wikiTitle": "Secre Swallowtail",
   "url": null
  }
 },
 {
  "id": 382,
  "name": "Monkey D. Luffy (Gear 5)",
  "universe": "One Piece",
  "stats": [
   "STR",
   "SPD",
   "DUR",
   "WIL"
  ],
  "good": "Fuerza, Durabilidad (Toon Force Nika + goma inmune a rayos), Voluntad (Haki Conquistador), Velocidad",
  "req": "Límite Gear 5 + Agua ( DEVIL_FRUIT ): Queda anciano agotado tras Gear 5; pierde todo poder en el agua ( ARENA_SEA ).",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "LIGHTNING",
    "REALITY_WARP"
   ],
   "body": [
    "DEVIL_FRUIT"
   ],
   "costs": [
    "MANA_DRAIN"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "DEVIL_FRUIT_WATER_WEAK",
   "RUBBER_INSULATOR"
  ],
  "portrait": {
   "wikiTitle": "Monkey D. Luffy",
   "url": null
  },
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 383,
  "name": "Roronoa Zoro",
  "universe": "One Piece",
  "stats": [
   "STR",
   "DUR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Santoryu Enma + Haki Conquistador), Durabilidad, Voluntad",
  "req": "Orientación nula ( ZERO_NAVIGATION ): Si lo pones en IQ se pierde camino al duelo sin navegante.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "ZERO_NAVIGATION"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Roronoa Zoro",
   "url": null
  }
 },
 {
  "id": 384,
  "name": "Sanji (Vinsmoke)",
  "universe": "One Piece",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Velocidad (Invisible), Fuerza (Ifrit Jambe — fuego azul), Durabilidad (Germa)",
  "req": "Nunca golpea mujeres: Cae encantado o indefenso ante cualquier oponente femenino.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "REGEN_IMMORTAL"
   ],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "NEVER_HIT_WOMEN"
  ],
  "portrait": {
   "wikiTitle": "Sanji",
   "url": null
  }
 },
 {
  "id": 385,
  "name": "Nami",
  "universe": "One Piece",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ (Navegante genio), Arma (Clima-Tact + Zeus — rayos e ilusiones)",
  "req": "Físico humano + Codicia: Cero defensa física directa; corrige la desorientación de Zoro.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "GREED_MONEY"
  ],
  "portrait": {
   "wikiTitle": "Nami",
   "url": null
  }
 },
 {
  "id": 386,
  "name": "Nico Robin",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Arqueóloga), Habilidades (Hana Hana no Mi + Demonio Fleur)",
  "req": "Daño compartido en brazos: Recibe daño si hieren sus extremidades brotadas; debilidad al agua.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "BIND_CONTROL",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Nico Robin",
   "url": null
  }
 },
 {
  "id": 387,
  "name": "Trafalgar Law",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Ope Ope no Mi - ROOM espacial y Puncture Wille), IQ cirujano",
  "req": "Consumo masivo de estamina: El Despertar agota su energía rápido; debilidad al agua.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "SPACE_CUT",
   "TELEPORT_PORTAL",
   "GENIUS_IQ",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Trafalgar Law",
   "url": null
  }
 },
 {
  "id": 388,
  "name": "Shanks (El Pelirrojo)",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Voluntad, Habilidades (Haki Conquistador que anula Visión Futura), Arma (Gryphon)",
  "req": "Un solo brazo: Depende de Haki monstruoso y velocidad explosiva.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "POWER_NULLIFY"
  ],
  "portrait": {
   "wikiTitle": "Shanks",
   "url": null
  }
 },
 {
  "id": 389,
  "name": "Dracule Mihawk",
  "universe": "One Piece",
  "stats": [
   "STR",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Yoru - espada negra suprema), IQ (Ojos de Halcón), Fuerza",
  "req": "Apatía: Se retira si no hay un rival digno.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Dracule Mihawk",
   "url": null
  }
 },
 {
  "id": 390,
  "name": "Kaido",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Fuerza, Durabilidad (Escamas de Dragón Azul indestructibles), Habilidades, FLIGHT",
  "req": "Arrogancia de tanque: Se deja golpear para probar al rival; debilidad al agua si cae sumergido.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "DRAGON_FORM",
   "TANK_BODY",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Kaido",
   "url": null
  }
 },
 {
  "id": 391,
  "name": "Charlotte Katakuri",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ / Habilidades (Haki Observación Visión Futura + Mochi despertado), Arma",
  "req": "Código de honor: Se hiere a sí mismo si hay interferencia externa; debilidad al agua.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "FUTURE_SIGHT",
   "HONOR_CODE",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Charlotte Katakuri",
   "url": null
  }
 },
 {
  "id": 392,
  "name": "Portgas D. Ace",
  "universe": "One Piece",
  "stats": [
   "SPD",
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Mera Mera no Mi — Logia de fuego), Velocidad, Voluntad",
  "req": "Impulsivo + Agua/Magma ( DEVIL_FRUIT ): Cae fácil en provocaciones verbales y pierde poderes en agua o frente a magma.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "DEVIL_FRUIT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "INTANGIBLE",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Portgas D. Ace",
   "url": null
  },
  "splitFrom": "Portgas D. Ace & Sabo"
 },
 {
  "id": 393,
  "name": "Sabo",
  "universe": "One Piece",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Habilidades (Mera Mera no Mi + Ryusoken Garras de Dragón), IQ revolucionario, Velocidad",
  "req": "Debilidad al agua ( DEVIL_FRUIT ): Más disciplinado que Ace, pero el agua marina o de Dagon/Noelle apaga su Logia.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "DEVIL_FRUIT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "INTANGIBLE",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Sabo",
   "url": null
  },
  "splitFrom": "Portgas D. Ace & Sabo"
 },
 {
  "id": 394,
  "name": "Kizaru (Borsalino)",
  "universe": "One Piece",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad ( SPEED_TIER_4 — Pika Pika no Mi velocidad de la luz), Habilidades láser, FLIGHT",
  "req": "Actitud perezosa: Nunca pelea con prisa real; vulnerable a Haki o agua.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "LIGHT"
   ],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "INTANGIBLE",
   "LAZY_STALL",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Kizaru",
   "url": null
  },
  "speedTier": 4
 },
 {
  "id": 395,
  "name": "Aokiji (Kuzan)",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL"
  ],
  "good": "Habilidades (Hie Hie no Mi — congela océanos), Fuerza física, SNOW_SPECIALIST",
  "req": "Falta de convicción: Duda de su camino; vulnerable a fuego/magma extremo; domina ARENA_SNOW y congela el mar.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "ICE"
   ],
   "body": [],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "INTANGIBLE",
   "LAZY_STALL",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Aokiji",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 396,
  "name": "Akainu (Sakazuki)",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL",
   "WIL"
  ],
  "good": "Fuerza, Habilidades (Magu Magu no Mi — magma destructivo), Voluntad absoluta",
  "req": "Cero flexibilidad: Destruye todo sin importar daños colaterales; debilidad al agua.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Akainu",
   "url": null
  }
 },
 {
  "id": 397,
  "name": "Barbanegra (Teach)",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "DUR"
  ],
  "good": "Habilidades (Yami Yami anula poderes + Gura Gura terremotos), Durabilidad",
  "req": "Recibe el doble de dolor: No es intangible; sufre mucho contra golpes físicos puros.",
  "dims": {
   "energy": [],
   "concepts": [
    "SHADOW"
   ],
   "body": [
    "DEVIL_FRUIT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Barbanegra",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 398,
  "name": "Boa Hancock",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL"
  ],
  "good": "Habilidades (Mero Mero — petrifica por encanto + Haki Conquistador), Fuerza",
  "req": "Encanto petrificante: Convierte en piedra al instante a cualquiera sin mentalidad estoica.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "PETRIFY_STONE",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Boa Hancock",
   "url": null
  }
 },
 {
  "id": 399,
  "name": "Buggy el Payaso",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Bara Bara - inmunidad absoluta a cortes/espadas), Voluntad (Suerte)",
  "req": "Débil a golpes contundentes: Invencible ante espadachines, pero cae de un puñetazo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SLASH_IMMUNE",
   "LUCK_GAMBLER",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Buggy el Payaso",
   "url": null
  }
 },
 {
  "id": 400,
  "name": "Monkey D. Garp",
  "universe": "One Piece",
  "stats": [
   "STR",
   "SPD",
   "WIL"
  ],
  "good": "Fuerza, Velocidad (Galaxy Impact con Haki puro sin fruta), Voluntad",
  "req": "Edad avanzada: Sin debilidad al agua; se contiene si enfrenta familia o discípulos queridos.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Monkey D. Garp",
   "url": null
  }
 },
 {
  "id": 401,
  "name": "Gol D. Roger",
  "universe": "One Piece",
  "stats": [
   "STR",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Arma (Ace — Kamusari), Voluntad (Rey de los Piratas — Haki Conquistador supremo)",
  "req": "Sin Fruta del Diablo + Enfermedad: Inmune al castigo marino, pero su enfermedad terminal limita combates prolongados.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "CHRONIC_ILLNESS"
  ],
  "portrait": {
   "wikiTitle": "Gol D. Roger",
   "url": null
  },
  "splitFrom": "Gol D. Roger & Barbablanca"
 },
 {
  "id": 402,
  "name": "Barbablanca",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza, Durabilidad, Arma (Murakumogiri), Habilidades (Gura Gura no Mi — terremotos que parten mares)",
  "req": "Enfermedad terminal + Agua ( DEVIL_FRUIT ): Sufre infartos sin soporte médico en la ficha y pierde poder si cae al mar.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "DEVIL_FRUIT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Barbablanca",
   "url": null
  },
  "splitFrom": "Gol D. Roger & Barbablanca",
  "tagsFromCodex": true
 },
 {
  "id": 403,
  "name": "Uta",
  "universe": "One Piece",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Uta Uta no Mi - encierra en mundo de sueños omnipotente), Estética Idol",
  "req": "Agotamiento por canto: Si se duerme o pierde la voz se rompe el mundo de sueños.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM",
    "SOUND"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "DREAM_WORLD",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Uta",
   "url": null
  }
 },
 {
  "id": 404,
  "name": "Eustass Kid",
  "universe": "One Piece",
  "stats": [
   "STR",
   "ABL"
  ],
  "good": "Fuerza, Habilidades (Jiki Jiki — magnetismo masivo + Damned Punk)",
  "req": "Desarma metales/mechas: Arranca espadas y armaduras rivales en 1v1; imprudente.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "MAGNET_PULL",
   "RECKLESS",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Eustass Kid",
   "url": null
  }
 },
 {
  "id": 405,
  "name": "Bartolomeo",
  "universe": "One Piece",
  "stats": [
   "DUR"
  ],
  "good": "Durabilidad (Bari Bari no Mi — barreras literalmente indestructibles)",
  "req": "Límite de área: Necesita cruzar los dedos y solo cubre un área fija.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SHIELD_WALL",
   "INVULNERABLE_ULT",
   "DEVIL_FRUIT_WATER_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Bartolomeo",
   "url": null
  }
 },
 {
  "id": 406,
  "name": "Alisa Mikhailovna Kujou (Alya)",
  "universe": "Roshidere",
  "stats": [
   "IQ",
   "WIL",
   "EST"
  ],
  "good": "IQ (Académico top), Voluntad (Perfeccionismo rígido), Estética ( SCHOOL_UNIFORM )",
  "req": "Válvula Rusa ( TSUNDERE_LEAK ): Suelta sus planes en ruso; si coincide en ficha o 1v1 con hablantes de ruso ( RUSSIAN_FLUENT : Masachika, Mikhail, Reze, Catalina la Grande, Anna Pavlova, Lyudmila Pavlichenko) o lectores mentales, sufre bloqueo por vergüenza.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "RUSSIAN_FLUENT",
    "TSUNDERE_LEAK"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "RUSSIAN_SPEAKER",
   "CHARM_AESTHETIC",
   "RUSSIAN_CONFUSION"
  ],
  "portrait": {
   "wikiTitle": "Alisa Mikhailovna Kujou",
   "url": null
  }
 },
 {
  "id": 407,
  "name": "Masachika Kuze",
  "universe": "Roshidere",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Prodigio oculto, lectura psicológica y RUSSIAN_FLUENT ), Mentalidad (Calma estratégica)",
  "req": "Modo Vago ( LAZY_LOW_EFFORT ): Si la ficha tiene mentalidad/debilidad floja o apática, su IQ queda apagado; solo se activa si protege a alguien cercano o enfrenta presión real.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "LAZY_LOW_EFFORT"
   ],
   "psyche": [
    "RUSSIAN_FLUENT"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "RUSSIAN_SPEAKER",
   "LAZY_STALL",
   "STRATEGIST"
  ],
  "portrait": {
   "wikiTitle": "Masachika Kuze",
   "url": null
  }
 },
 {
  "id": 408,
  "name": "Yuki Suou",
  "universe": "Roshidere",
  "stats": [
   "ABL",
   "IQ",
   "EST"
  ],
  "good": "IQ (Manipulación política/teatral), Habilidades ( DUAL_PERSONA : Princesa / Gremlin Otaku), Estética",
  "req": "Choque de Tono: Su lado otaku desorienta rivales caóticos, pero choca y pierde iniciativa frente a aliados o enemigos ultra- estoicos ( STOIC_IMMUNE ). Humana sin poderes físicos.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "CHAOTIC_COMEDY",
    "DUAL_PERSONA",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "CHARM_AESTHETIC",
   "MANIPULATOR",
   "OTAKU_GREMLIN"
  ],
  "portrait": {
   "wikiTitle": "Yuki Suou",
   "url": null
  }
 },
 {
  "id": 409,
  "name": "Maria Mikhailovna Kujou (Masha)",
  "universe": "Roshidere",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades ( MATERNAL_CALM : desarma hostilidad y calma estrés mental), Estética ( IDOL_GLAMOUR )",
  "req": "Cero Filo Asesino: Absorbe culpa y traumas internos ( HEART_TABOO ), pero su pacifismo e ingenuidad frenan el remate final en combates brutales.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "HEART_TABOO"
   ],
   "psyche": [
    "MATERNAL_CALM"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "NO_KILL_INSTINCT",
   "RUSSIAN_SPEAKER",
   "CHARM_AESTHETIC",
   "HEAL_CLEANSE"
  ],
  "portrait": {
   "wikiTitle": "Maria Mikhailovna Kujou",
   "url": null
  }
 },
 {
  "id": 410,
  "name": "Ayano Kimishima",
  "universe": "Roshidere",
  "stats": [
   "SPD",
   "WIL",
   "EST"
  ],
  "good": "Velocidad ( SPEED_TIER_1 — Sigilo sin presencia), Voluntad (Lealtad absoluta), Estética (Maid clásica)",
  "req": "Sirvienta sin Iniciativa ( NO_INITIATIVE ): Indetectable en sigilo, pero no actúa ni remata si en IQ o Mentalidad no hay un líder que le dé órdenes claras.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "NO_INITIATIVE"
   ],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "STEALTH_ASSASSIN",
   "MAID_LOYALTY"
  ],
  "portrait": {
   "wikiTitle": "Ayano Kimishima",
   "url": null
  },
  "speedTier": 1
 },
 {
  "id": 411,
  "name": "Chisaki Sarashina",
  "universe": "Roshidere",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Velocidad ( SPEED_TIER_1 ), Durabilidad (Maestra de Kendo y artes marciales humanas)",
  "req": "Fobia Paranormal ( SUPERNATURAL_PHOBIA ): Excelente en choque físico terrenal, pero entra en COWARD_PANIC ante fantasmas, maldiciones o espectros ( UNDEAD_DEMON ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "SUPERNATURAL_PHOBIA"
   ],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "KENDO_MASTER",
   "FIERY_TEMPER"
  ],
  "portrait": {
   "wikiTitle": "Chisaki Sarashina",
   "url": null
  },
  "speedTier": 1
 },
 {
  "id": 412,
  "name": "Touya Kenzaki",
  "universe": "Roshidere",
  "stats": [
   "STR",
   "WIL",
   "MND"
  ],
  "good": "Fuerza (Físico de élite), Voluntad (Carisma de Presidente), Mentalidad (Liderazgo)",
  "req": "Exceso de Formalidad: Humano normal sin trucos sucios; sufre contra ataques de área, magia o habilidades que rompen las reglas formales del duelo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "SCHOOL_UNIFORM"
  },
  "legacyTags": [
   "LEADER_AURA",
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Touya Kenzaki",
   "url": null
  }
 },
 {
  "id": 413,
  "name": "Nonoa Miyamae",
  "universe": "Roshidere",
  "stats": [
   "IQ",
   "MND"
  ],
  "good": "IQ (Lectura fría sin filtros), Mentalidad ( APATHETIC_VOID : sociópata analítica)",
  "req": "Vacío Empático: Inmune a encanto y culpa (arruina armas de Asa/Yoru), pero abandona la pelea si deja de parecerle entretenida.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "APATHETIC_VOID",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "OBSERVANT"
  ],
  "portrait": {
   "wikiTitle": "Nonoa Miyamae",
   "url": null
  }
 },
 {
  "id": 414,
  "name": "Qin Shi Huang",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "IQ (Emperador absoluto y lectura de Qi / puntos de flujo), Habilidades (Redirección marcial / Chi You), Voluntad",
  "req": "Dolor Empático ( SYMPATHETIC_PAIN ): Siente en su propio cuerpo el daño que sufre el rival o su propia arma; con venda/concentración aguanta, pero se expone si le rompen el foco.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "SYMPATHETIC_PAIN"
   ],
   "psyche": [
    "DIVINE_PRIDE",
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "COUNTER_PARRY",
   "CHI_YOU"
  ],
  "portrait": {
   "wikiTitle": "Qin Shi Huang",
   "url": null
  }
 },
 {
  "id": 415,
  "name": "Alvitr (Valkiria)",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "ABL",
   "MND"
  ],
  "good": "Habilidades ( DIVINE_VOLUNDR : convierte voluntades y armas en armaduras/formas de combate), Mentalidad (Tenacidad terca)",
  "req": "Choque de Carácter: Su terquedad y discusiones frontales chocan con personajes arrogantes o impacientes; requiere un portador compatible para brillar en Arma/Objeto.",
  "dims": {
   "energy": [
    "DIVINE_VOLUNDR"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Alvitr",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 416,
  "name": "Lu Bu",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza (Impacto devastador / Sky Eater), Velocidad, Durabilidad (Guerrero marcial supremo)",
  "req": "Cero Táctica / Sed de Duelo: Busca el choque frontal más duro sin esquivar o planificar; se desmotiva o se expone ante rivales escurridizos o trampas puras.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "SPEAR_MASTER",
   "SHIELD_BREAKER",
   "BERSERKER",
   "RECKLESS"
  ],
  "portrait": {
   "wikiTitle": "Lu Bu",
   "url": null
  }
 },
 {
  "id": 417,
  "name": "Adam (Adán)",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "SPD",
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Réplica refleja de técnicas/movimientos rivales), Velocidad, Voluntad",
  "req": "Sobrecalentamiento Ocular ( OVERHEAT_EYES ): Copiar técnicas físicas/divinas de alto impacto quema su sistema nervioso si el combate se alarga sin respiro.",
  "dims": {
   "energy": [
    "HAKI_AURA"
   ],
   "concepts": [],
   "body": [],
   "costs": [
    "OVERCLOCK",
    "OVERHEAT_EYES"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "EYES_OF_LORD",
   "COPY_TECHNIQUE",
   "OVERHEAT"
  ],
  "portrait": {
   "wikiTitle": "Adam",
   "url": null
  }
 },
 {
  "id": 418,
  "name": "Thor",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "STR",
   "DUR",
   "WPN"
  ],
  "good": "Fuerza (Golpe de trueno / Mjölnir), Durabilidad, Arma (Mjölnir despertado)",
  "req": "Apatía / Búsqueda de Igual: Si no ve un rival digno de despertar su poder real, peleará a medias o perderá interés.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Thor",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 419,
  "name": "Zeus",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Velocidad ( SPEED_TIER_5 — Puño que Superó el Tiempo), Fuerza, Durabilidad",
  "req": "Forma Muscular / Exceso de Confianza: Su forma más letal exige desgaste físico; suele subestimar o jugar con el rival al inicio.",
  "dims": {
   "energy": [],
   "concepts": [
    "TIME"
   ],
   "body": [],
   "costs": [
    "OVERCLOCK"
   ],
   "psyche": [
    "DIVINE_PRIDE"
   ],
   "aesthetic": "HEAVY_ARMOR"
  },
  "legacyTags": [
   "BERSERKER",
   "MARTIAL_ARTS"
  ],
  "portrait": {
   "wikiTitle": "Zeus",
   "url": null
  },
  "speedTier": 5
 },
 {
  "id": 420,
  "name": "Poseidón",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad ( SPEED_TIER_4 — 40-Day Flood), Habilidades (Presión absoluta con tridente)",
  "req": "Orgullo Divino ( DIVINE_PRIDE ): Desprecia por completo a quienes considera inferiores; si el rival sobrevive o rompe su arrogancia, pierde la compostura.",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "DIVINE_PRIDE",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [
   "EGO_LOCK",
   "SPEAR_MASTER"
  ],
  "portrait": {
   "wikiTitle": "Poseidón",
   "url": null
  },
  "speedTier": 4
 },
 {
  "id": 421,
  "name": "Jack el Destripador",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "IQ",
   "WPN"
  ],
  "good": "IQ (Trampas, engaños y lectura emocional), Arma (Objetos convertidos en armas letales mediante Völundr)",
  "req": "Físico Humano / Dependencia del Entorno: Sin espacio, preparación ni engaño pierde ventaja frente a tanques o golpes directos sin margen de maniobra.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "TRICKSTER",
   "EMOTION_SIGHT",
   "DIVINE_GLOVES"
  ],
  "portrait": {
   "wikiTitle": "Jack el Destripador",
   "url": null
  }
 },
 {
  "id": 422,
  "name": "Simo Häyhä",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "SPD",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Rifle de precisión / puntería letal), IQ (Sigilo, camuflaje y lectura del terreno), Velocidad, SNOW_SPECIALIST",
  "req": "Dependencia de Cobertura y Silencio ( SNIPER_STEALTH ): Brilla a distancia y oculto (ventaja suprema en ARENA_SNOW ); si un aliado ruidoso ( LOUD_MOUTH ) delata su posición, sufre cuerpo a cuerpo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SNIPER_STEALTH"
   ],
   "costs": [
    "SELF_DESTRUCT",
    "SNOW_SPECIALIST"
   ],
   "psyche": [
    "APATHETIC_VOID",
    "LOUD_MOUTH",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "SNIPER",
   "STEALTH_ASSASSIN"
  ],
  "portrait": {
   "wikiTitle": "Simo Häyhä",
   "url": null
  },
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 423,
  "name": "Loki",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Engaño, manipulación, caos y lectura de puntos ciegos), Habilidades (Ilusiones, suplantación y trucos sucios)",
  "req": "Juego Sucio / Arrogancia Juguetona: Prefiere manipular antes que pelear de frente; si el rival lee sus engaños o corta la distancia sin margen de truco, se expone.",
  "dims": {
   "energy": [
    "AUTHORITY_DIVINE"
   ],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Loki",
   "url": null
  },
  "tagsInferred": true
 },
 {
  "id": 424,
  "name": "Buda",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "SPD",
   "ABL",
   "WPN",
   "WIL"
  ],
  "good": "Habilidades (Arma divina adaptable + Visión del Alma que anticipa intenciones), Velocidad, Voluntad",
  "req": "Dependencia del Alma / Rebeldía: Anticipa movimientos ligados al alma, pero choca frente a máquinas, entidades sin alma clara o vacíos ( APATHETIC_VOID ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "APATHETIC_VOID",
    "IRON_WILL"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "SOUL_SIGHT",
   "SCAN_PREDICT",
   "SHAPE_WEAPON"
  ],
  "portrait": {
   "wikiTitle": "Buda",
   "url": null
  }
 },
 {
  "id": 425,
  "name": "Shiva",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "STR",
   "SPD",
   "DUR"
  ],
  "good": "Fuerza, Velocidad (Ritmo de combate impredecible / Tandava Karma), Durabilidad",
  "req": "Autodestrucción por Calor ( OVERCLOCK ): Su danza y forma Karma elevan potencia y ritmo a niveles brutales, pero queman su propio cuerpo si estira el combate.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [
    "OVERCLOCK"
   ],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "MARTIAL_ARTS",
   "OVERHEAT",
   "BERSERKER"
  ],
  "portrait": {
   "wikiTitle": "Shiva",
   "url": null
  }
 },
 {
  "id": 426,
  "name": "Beelzebub",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio científico y táctico oscuro), Habilidades (Vibraciones ofensivas/defensivas y caos destructivo)",
  "req": "Deseo de Muerte / Maldición Interna: Su carga maldita y actitud nihilista hacen que le dé igual arriesgarse o recibir daño si el intercambio le resulta liberador.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "SELF_DESTRUCT"
   ],
   "psyche": [],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "VIBRATION_SONIC",
   "SHIELD_WALL",
   "GENIUS_IQ",
   "DEATH_WISH"
  ],
  "portrait": {
   "wikiTitle": "Beelzebub",
   "url": null
  }
 },
 {
  "id": 427,
  "name": "Nikola Tesla",
  "universe": "Shuumatsu no Valkyrie",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio inventor y científico), Habilidades (Prisión/campo de desplazamiento y movilidad rápida con tecnología)",
  "req": "Dependencia del Entorno/Preparación: Su ventaja sube al desplegar su campo magnético, pero sin margen ni espacio para armar su jugada sufre ante golpes directos.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "MECHA"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TECHWEAR_CYBER"
  },
  "legacyTags": [
   "GENIUS_IQ",
   "TELEPORT_ZONE",
   "CHARGE_LIMIT"
  ],
  "portrait": {
   "wikiTitle": "Nikola Tesla",
   "url": null
  }
 },
 {
  "id": 428,
  "name": "Tanjiro Kamado",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "ABL",
   "IQ",
   "WIL"
  ],
  "good": "Voluntad, IQ (Olfato táctico y lectura de aperturas), Habilidades (Respiración del Agua / Hinokami Kagura)",
  "req": "Consumo de Respiración ( BREATH_STAMINA ): El Hinokami Kagura exige alto gasto físico y calor; si se queda sin aire o aguante, baja su ritmo.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE",
    "WATER"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "BREATH_STAMINA"
   ],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "UNDEAD_SLAYER",
   "OVERHEAT"
  ],
  "portrait": {
   "wikiTitle": "Tanjiro Kamado",
   "url": null
  }
 },
 {
  "id": 429,
  "name": "Nezuko Kamado",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "STR",
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad (Regeneración demoníaca), Fuerza, Habilidades (Sangre Explosiva que quema demonios)",
  "req": "Sol Letal ( SUNLIGHT_LETHAL ): Si sale el escenario de Día sin sombra o protección, sufre quemaduras graves o se inhabilita.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "SUNLIGHT_LETHAL"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "DEMON_SUN_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Nezuko Kamado",
   "url": null
  }
 },
 {
  "id": 430,
  "name": "Zenitsu Agatsuma",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad ( SPEED_TIER_3 — Impulso explosivo y cortes a velocidad relámpago), Habilidades (Respiración del Rayo)",
  "req": "Pánico vs. Foco: Si entra en pánico ( COWARD_PANIC ) sin caer en su estado de concentración/inconsciencia combativa, rinde muy por debajo de su velocidad.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHTNING"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "COWARD_PANIC"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "SLEEP_FOCUS"
  ],
  "portrait": {
   "wikiTitle": "Zenitsu Agatsuma",
   "url": null
  },
  "speedTier": 3
 },
 {
  "id": 431,
  "name": "Inosuke Hashibira",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "STR",
   "SPD",
   "MND"
  ],
  "good": "Fuerza, Velocidad (Reflejos salvajes y flexibilidad corporal), Mentalidad (Instinto indomable)",
  "req": "Impulsividad sin Plan: Va directo al choque instintivo; si el rival usa trampas mentales o engaños elaborados, puede caer de cabeza.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [
    "LOW_IQ"
   ],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "BEAST_INSTINCT",
   "RECKLESS"
  ],
  "portrait": {
   "wikiTitle": "Inosuke Hashibira",
   "url": null
  }
 },
 {
  "id": 432,
  "name": "Giyu Tomioka",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "SPD",
   "ABL",
   "MND"
  ],
  "good": "Habilidades (Pilar del Agua — defensa fluida y cortes precisos), Velocidad, Mentalidad (Calma estoica)",
  "req": "Reserva / Aislamiento: Su estilo defensivo y sereno aguanta mucho, pero si se cierra demasiado en su carga o choca con estilos muy impredecibles, pierde iniciativa.",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "STOIC_IMMUNE"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "COUNTER_PARRY"
  ],
  "portrait": {
   "wikiTitle": "Giyu Tomioka",
   "url": null
  }
 },
 {
  "id": 433,
  "name": "Kyojuro Rengoku",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "STR",
   "ABL",
   "WIL"
  ],
  "good": "Fuerza, Voluntad (Espíritu inquebrantable), Habilidades (Pilar de la Llama — golpes ígneos contundentes)",
  "req": "Choque Frontal / Desgaste: Va de frente con todo y protege sin ceder, pero si enfrenta ataques de largo alcance o desgaste prolongado sin respiro, acumula cansancio.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "HERO_WILL"
  ],
  "portrait": {
   "wikiTitle": "Kyojuro Rengoku",
   "url": null
  }
 },
 {
  "id": 434,
  "name": "Shinobu Kocho",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "SPD",
   "IQ"
  ],
  "good": "Velocidad (Empujes y movilidad rapidísima), IQ (Pilar del Insecto — veneno de glicinia y precisión)",
  "req": "Fuerza Física Baja: No decapita por fuerza bruta; depende de estocadas rápidas y veneno, por lo que le cuesta cerrar contra inmunes a veneno o armaduras sin punto débil.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON",
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "POISON",
   "GENIUS_IQ"
  ],
  "portrait": {
   "wikiTitle": "Shinobu Kocho",
   "url": null
  }
 },
 {
  "id": 435,
  "name": "Muzan Kibutsuji",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "DUR"
  ],
  "good": "Durabilidad (Regeneración extrema y múltiples cerebros/células), Fuerza, Velocidad, Habilidades",
  "req": "Sol Letal ( SUNLIGHT_LETHAL ) y Arrogancia: El sol lo destruye o frena gravemente; su control tiránico y arrogancia generan fricciones ante voluntades rebeldes o daño celular/conceptual.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "SUNLIGHT_LETHAL"
   ],
   "psyche": [
    "DIVINE_PRIDE"
   ],
   "aesthetic": "GOTHIC_DARK"
  },
  "legacyTags": [
   "DEMON_SUN_WEAK"
  ],
  "portrait": {
   "wikiTitle": "Muzan Kibutsuji",
   "url": null
  }
 },
 {
  "id": 436,
  "name": "Akaza",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "STR",
   "SPD",
   "ABL"
  ],
  "good": "Velocidad, Fuerza, Habilidades (Luna Superior Tres — Brújula de Espíritu de Combate)",
  "req": "Sol Letal ( SUNLIGHT_LETHAL ) y Brújula Condicionada ( NO_FIGHT_SPIRIT ): Si el rival pelea a distancia sin exponer espíritu de lucha cercano o tiene vacío emocional ( APATHETIC_VOID ), su brújula pierde precisión.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "NO_FIGHT_SPIRIT",
    "SUNLIGHT_LETHAL"
   ],
   "psyche": [
    "APATHETIC_VOID"
   ],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [
   "DEMON_SUN_WEAK",
   "MARTIAL_ARTS",
   "BATTLE_SPIRIT_COMPASS"
  ],
  "portrait": {
   "wikiTitle": "Akaza",
   "url": null
  }
 },
 {
  "id": 437,
  "name": "Kokushibo",
  "universe": "Kimetsu no Yaiba",
  "stats": [
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, Habilidades (Luna Superior Uno — Respiración de la Luna y filo múltiple), IQ (Siglos de experiencia)",
  "req": "Sol Letal ( SUNLIGHT_LETHAL ) y Obsesión: Técnica y experiencia de élite absoluta, pero carga con orgullo, envidia y apego marcial que condicionan su duelo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "REGEN_IMMORTAL",
    "SWORDSMAN",
    "UNDEAD_DEMON"
   ],
   "costs": [
    "SUNLIGHT_LETHAL"
   ],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [
   "DEMON_SUN_WEAK",
   "SCAN_PREDICT"
  ],
  "portrait": {
   "wikiTitle": "Kokushibo",
   "url": null
  }
 },
 {
  "id": 438,
  "name": "Pan Yinhu",
  "universe": "Zenless Zone Zero",
  "stats": [
   "STR",
   "DUR"
  ],
  "good": "Durabilidad (Maestro culinario marcial de Suibian Temple), Fuerza, Soporte",
  "req": "Soporte gastronómico: Restaura vitalidad y calma hambre extrema (Tohka, Kishirika), pero es lento ante enemigos ágiles.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Pan Yinhu",
   "url": null
  },
  "tagsFromCodex": true,
  "tagsInferred": true
 },
 {
  "id": 439,
  "name": "Tomoe Gozen",
  "universe": "Majo Taisen",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Arma (Katana/Naginata y arco), Voluntad",
  "req": "Honor Marcial ( HONOR_DUELIST ): Rechaza trucos sucios; su magia escala según su deseo de justicia y honor.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "HONOR_DUELIST"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Tomoe Gozen",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 440,
  "name": "Elizabeth Báthory",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "WPN",
   "MND"
  ],
  "good": "Arma (Instrumentos de tortura), Habilidades (Magia de Sangre y Dolor), Mentalidad ( SADISTIC )",
  "req": "Sadismo Extremo ( BLOOD / SADISTIC ): Se potencia con el dolor ajeno y propio, pero subestima rivales estoicos ( STOIC_IMMUNE ).",
  "dims": {
   "energy": [],
   "concepts": [
    "BLOOD"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "SADISTIC",
    "STOIC_IMMUNE"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Elizabeth Báthory",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 441,
  "name": "Jeanne d'Arc",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Voluntad ( IRON_WILL ), Habilidades (Magia de la Nada / Absorción de deseos y fuego purificador)",
  "req": "Fuego y Vacío ( FIRE ): Su poder responde al deseo de los demás; si enfrenta mentes vacías ( APATHETIC_VOID ) pierde resonancia.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "APATHETIC_VOID",
    "IRON_WILL"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Jeanne d'Arc",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 442,
  "name": "Wu Zetian",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ",
   "MND"
  ],
  "good": "IQ (Estratega imperial), Habilidades (Magia de Autoridad y Dominación), Mentalidad ( DIVINE_PRIDE )",
  "req": "Arrogancia Imperial: Exige sumisión; choca con egos absolutos ( EGO_SOLO ) y voluntades inquebrantables.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "DIVINE_PRIDE",
    "EGO_SOLO"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Wu Zetian",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 443,
  "name": "Cleopatra",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Magia del Amor / Encanto letal al contacto MIND_CHARM ), Estética ( DIVINE_ROYAL )",
  "req": "Dependencia de Contacto y Encanto: Inútil frente a mentes estoicas ( STOIC_IMMUNE ), vacías ( APATHETIC_VOID ) o ataques a distancia.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "APATHETIC_VOID",
    "STOIC_IMMUNE"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Cleopatra",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 444,
  "name": "Himiko",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Manipulación y engaño), Habilidades (Magia de la Mentira — vuelve realidad sus engaños REALITY_WARP )",
  "req": "Físico Frágil ( GLASS_CANNON ): Su magia requiere que el rival crea o dude de sus mentiras; vulnerable si descubren el truco.",
  "dims": {
   "energy": [],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Himiko",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 445,
  "name": "Mary Read",
  "universe": "Majo Taisen",
  "stats": [
   "STR",
   "ABL",
   "WPN"
  ],
  "good": "Fuerza, Arma (Alfanje y pistolas piratas), Habilidades (Magia del Mar / Invocación oceánica WATER )",
  "req": "Ventaja Marina / Agua ( ARENA_SEA ): Destaca al máximo en el mar y ahoga usuarios de Frutas del Diablo, pero depende de impulso agresivo.",
  "dims": {
   "energy": [],
   "concepts": [
    "WATER"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mary Read",
   "url": null
  },
  "tagsFromCodex": true,
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 446,
  "name": "Mata Hari",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "ABL",
   "IQ",
   "EST"
  ],
  "good": "Velocidad, IQ (Espionaje e infiltración), Habilidades (Magia del Secreto), Estética ( IDOL_GLAMOUR )",
  "req": "Sigilo y Misterio ( SNIPER_STEALTH ): Pierde ventaja si la exponen a la fuerza o en duelos frontales de fuerza bruta sin preparación.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SNIPER_STEALTH"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mata Hari",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 447,
  "name": "Marie Antoinette",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Magia del Miedo / Invocación de guillotinas y terror), Estética ( DIVINE_ROYAL )",
  "req": "Cañón de Cristal ( GLASS_CANNON ): Físico noble sin resistencia; su magia depende de infundir terror (falla ante IRON_WILL ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Marie Antoinette",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 448,
  "name": "Catalina la Grande",
  "universe": "Majo Taisen",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Fuerza, Velocidad, Arma (Cañones y sable), Habilidades (Magia de Conquista / Cambio de postura)",
  "req": "Rusa Fluida ( RUSSIAN_FLUENT ): Entiende las confesiones de Alya ( TSUNDERE_LEAK ); su cambio de estilo exige concentración constante.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "RUSSIAN_FLUENT",
    "TSUNDERE_LEAK"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Catalina la Grande",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 449,
  "name": "Marie Curie",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Genio científico REQ_GENIUS_IQ ), Habilidades (Magia de Probabilidad / Cálculo de infinitos futuros), Arma (Pistolas)",
  "req": "Desgaste Mental ( OVERCLOCK ): Procesar millones de posibilidades agota su físico humano normal ( GLASS_CANNON ).",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [
    "OVERCLOCK",
    "REQ_GENIUS_IQ"
   ],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Marie Curie",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 450,
  "name": "Huang Yueying",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "IQ (Inventora genial), Arma / Habilidades (Autómatas y maquinaria de guerra TECH_CYBER )",
  "req": "Dependencia Mecánica ( MECHA ): Sus inventos dominan el campo con tiempo, pero son vulnerables a PEM/hackeos (Sombra/Silver Wolf).",
  "dims": {
   "energy": [
    "TECH_CYBER"
   ],
   "concepts": [],
   "body": [
    "MECHA"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Huang Yueying",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 451,
  "name": "Yaoya Oshichi",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "WIL"
  ],
  "good": "Habilidades (Magia de Fuego pasional FIRE ), Voluntad",
  "req": "Piromanía Emocional: Su fuego escala con su obsesión amorosa, pero quema aliados/entorno propio y se apaga con agua.",
  "dims": {
   "energy": [],
   "concepts": [
    "FIRE"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yaoya Oshichi",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 452,
  "name": "Orihime",
  "universe": "Majo Taisen",
  "stats": [
   "ABL"
  ],
  "good": "Habilidades (Magia Celestial / Manipulación de deseos y gravedad/luz LIGHT )",
  "req": "Obsesión Egocéntrica: Vive en su propia fantasía de idol/diosa ( IDOL_GLAMOUR ); pierde foco si rompen su ilusión.",
  "dims": {
   "energy": [],
   "concepts": [
    "LIGHT"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": "IDOL_GLAMOUR"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Orihime",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 453,
  "name": "Bonnie Parker",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad, Arma (Subfusiles y explosivos GUNSLINGER ), Habilidades (Magia de Robo / Apropiación)",
  "req": "Imprudente ( STREET_CHAOS ): Dispara sin cobertura; baja durabilidad física frente a ataques de área.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "STREET_CHAOS"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Bonnie Parker",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 454,
  "name": "Mona Lisa",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Lectura psicológica y artística), Habilidades (Magia de Reflexión / Copia la percepción del rival)",
  "req": "Pasividad Inicial: Depende de cómo el oponente la percibe; baja ofensiva física directa sin reflejo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Mona Lisa",
   "url": null
  },
  "tagsFromCodex": true,
  "tagsInferred": true
 },
 {
  "id": 455,
  "name": "Agatha Christie",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Genio detective y misterio), Habilidades (Magia de Trampas e Ilusión narrativa)",
  "req": "Cero Combate Físico ( GLASS_CANNON ): Necesita plantear un escenario de misterio; sufre contra atacantes directos sin paciencia.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Agatha Christie",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 456,
  "name": "Isabelle de Bavaria",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Magia de Indulgencia / Manipulación sensorial), Estética ( DIVINE_ROYAL )",
  "req": "Hedonismo / Pereza ( LAZY_LOW_EFFORT ): Evita el esfuerzo físico directo; depende de debilitar la voluntad del rival.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [
    "LAZY_LOW_EFFORT"
   ],
   "psyche": [],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Isabelle de Bavaria",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 457,
  "name": "Anna Pavlova",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "ABL"
  ],
  "good": "Velocidad ( SPEED_TIER_2 ), Habilidades (Magia de Danza / Gravedad y equilibrio aéreo WIND )",
  "req": "Rusa Fluida ( RUSSIAN_FLUENT ) + Fragilidad: Entiende ruso (counter de Alya); físico de bailarina muy vulnerable a impactos directos.",
  "dims": {
   "energy": [],
   "concepts": [
    "WIND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "RUSSIAN_FLUENT"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Anna Pavlova",
   "url": null
  },
  "tagsFromCodex": true,
  "speedTier": 2
 },
 {
  "id": 458,
  "name": "Yim Wing-Chun",
  "universe": "Majo Taisen",
  "stats": [
   "STR",
   "SPD",
   "ABL",
   "IQ"
  ],
  "good": "Velocidad, Fuerza, Habilidades (Artes marciales internas / Desvío de flujo VIBRATION_QI ), IQ",
  "req": "Alcance Corto: Maestra absoluta en cuerpo a cuerpo y redirección (sinergia con Qin Shi Huang), pero sin ataques a distancia.",
  "dims": {
   "energy": [],
   "concepts": [
    "VIBRATION_QI"
   ],
   "body": [],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yim Wing-Chun",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 459,
  "name": "Lakshmibai",
  "universe": "Majo Taisen",
  "stats": [
   "STR",
   "SPD",
   "WPN",
   "WIL"
  ],
  "good": "Fuerza, Velocidad, Arma (Sable y pistola), Voluntad ( IRON_WILL )",
  "req": "Sacrificio Heroico: Pelea sin retroceder por su pueblo, exponiéndose a daños mortales contra enemigos con ventaja elemental.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [],
   "costs": [],
   "psyche": [
    "IRON_WILL"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Lakshmibai",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 460,
  "name": "Sasaki Rui",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad, Arma (Katana SWORDSMAN ), Habilidades (Magia de Corte invisible WIND )",
  "req": "Estilo Tradicional ( TRADITIONAL_BLADE ): Letal en duelos de espada, pero vulnerable a ataques mágicos de área o a distancia.",
  "dims": {
   "energy": [],
   "concepts": [
    "WIND"
   ],
   "body": [
    "SWORDSMAN"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": "TRADITIONAL_BLADE"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Sasaki Rui",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 461,
  "name": "Lyudmila Pavlichenko",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ",
   "WPN"
  ],
  "good": "Arma (Rifle francotirador GUNSLINGER ), IQ, Habilidades (Magia de Caza / Tiro inevitable SNIPER_STEALTH ), SNOW_SPECIALIST",
  "req": "Rusa Fluida ( RUSSIAN_FLUENT ) + Sigilo: Entiende ruso (counter de Alya); brilla oculta a distancia (como Simo Häyhä y en ARENA_SNOW ), sufre cuerpo a cuerpo.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "GUNSLINGER",
    "SNIPER_STEALTH"
   ],
   "costs": [
    "SNOW_SPECIALIST"
   ],
   "psyche": [
    "RUSSIAN_FLUENT"
   ],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Lyudmila Pavlichenko",
   "url": null
  },
  "tagsFromCodex": true,
  "arenaTags": [
   "ARENA_SNOW"
  ]
 },
 {
  "id": 462,
  "name": "Murasaki Shikibu",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ"
  ],
  "good": "IQ (Erudita literaria), Habilidades (Magia de Escritura / Reescritura de historia REALITY_WARP )",
  "req": "Físico Nulo ( GLASS_CANNON ): Necesita tiempo para escribir/narrar; vulnerable a ataques relámpago (Blitz).",
  "dims": {
   "energy": [],
   "concepts": [
    "REALITY_WARP"
   ],
   "body": [
    "GLASS_CANNON"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Murasaki Shikibu",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 463,
  "name": "Yang Guifei",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "EST"
  ],
  "good": "Habilidades (Encanto imperial absoluto MIND_CHARM ), Estética ( DIVINE_ROYAL )",
  "req": "Vulnerabilidad Física: Paraliza a susceptibles ( SIMP_SUSCEPTIBLE ), pero cae rápido ante mentes estoicas o vacías.",
  "dims": {
   "energy": [],
   "concepts": [
    "MIND_CHARM"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "SIMP_SUSCEPTIBLE"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Yang Guifei",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 464,
  "name": "Charlotte Corday",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "ABL",
   "WPN"
  ],
  "good": "Velocidad, Arma (Daga oculta), Habilidades (Magia de Asesinato / Golpe sorpresa SNIPER_STEALTH )",
  "req": "Un Solo Intento: Su magia maximiza el asesinato furtivo, pero si falla el primer golpe queda muy expuesta.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "SNIPER_STEALTH"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Charlotte Corday",
   "url": null
  },
  "tagsFromCodex": true
 },
 {
  "id": 465,
  "name": "Amelia Earhart",
  "universe": "Majo Taisen",
  "stats": [
   "SPD",
   "WIL"
  ],
  "good": "Velocidad ( SPEED_TIER_2 ), Cuerpo/Equipo ( FLIGHT / Propulsión aérea), Voluntad",
  "req": "Sin Cobertura Aérea ( ARENA_SEA ventaja): Domina el aire y evade ataques terrestres, pero es blanco visible en cielo despejado.",
  "dims": {
   "energy": [],
   "concepts": [],
   "body": [
    "FLIGHT"
   ],
   "costs": [],
   "psyche": [],
   "aesthetic": null
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Amelia Earhart",
   "url": null
  },
  "tagsFromCodex": true,
  "speedTier": 2,
  "arenaTags": [
   "ARENA_SEA"
  ]
 },
 {
  "id": 466,
  "name": "Maria Anna Mozart",
  "universe": "Majo Taisen",
  "stats": [
   "ABL",
   "IQ",
   "EST"
  ],
  "good": "Habilidades (Magia Sonora / Ondas musicales SOUND ), IQ musical, Estética ( DIVINE_ROYAL )",
  "req": "Sabotaje de Sigilo ( LOUD_MOUTH ): Sus ondas sónicas amplifican habilidades musicales (Robin, Astra Yao, Jiro), pero delatan cualquier sigilo propio.",
  "dims": {
   "energy": [],
   "concepts": [
    "SOUND"
   ],
   "body": [],
   "costs": [],
   "psyche": [
    "LOUD_MOUTH"
   ],
   "aesthetic": "DIVINE_ROYAL"
  },
  "legacyTags": [],
  "portrait": {
   "wikiTitle": "Maria Anna Mozart",
   "url": null
  },
  "tagsFromCodex": true
 }
];
