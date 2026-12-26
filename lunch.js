"use strict";
// Mountain restaurants, checked December 25, 2026 on zermatt.swiss, lovevda.it and the restaurants' own sites. Positions: zermatt.swiss and OpenStreetMap.
// lift/run = nearest on the map, straight line. u = position known, opening and details not confirmed. Left out because closed this winter: Gandegghütte, Restaurant Z'Mutt.
const LUNCH = [
 {
  "id": "vrony",
  "name": "Chez Vrony",
  "sec": "S",
  "ll": [
   46.01175,
   7.7675
  ],
  "xy": [
   1487.0,
   432.1
  ],
  "alt": 2100,
  "phone": "+41 27 967 25 52",
  "site": "http://www.chezvrony.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJsIjoiZGUiLCJyIjoiRlQ0WkpCM1g0WWczbWo1YXciLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Swiss alpine, regional",
  "dishes": [
   "Home dry-cured meat",
   "Homemade sausage",
   "Alpine cheese"
  ],
  "book": 1,
  "hours": "11:30 to 16:00",
  "lift": "Findelbahn, Eja to Breitboden",
  "run": [
   "e",
   "6",
   "Easy Run"
  ]
 },
 {
  "id": "findlerhof",
  "name": "Findlerhof",
  "sec": "S",
  "ll": [
   46.01098,
   7.76428
  ],
  "xy": [
   1455.9,
   442.9
  ],
  "alt": 2051,
  "phone": "+41 27 967 25 88",
  "site": "http://www.findlerhof.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiM2FRNExrdHcyRUNFWkJvQzIiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional, Italian",
  "dishes": [
   "Truffle ravioli",
   "Mussel spaghetti",
   "Liver"
  ],
  "book": 1,
  "hours": "11:45 to 16:00",
  "run": [
   "e",
   "6",
   "Easy Run"
  ]
 },
 {
  "id": "adler",
  "name": "Adler Hitta",
  "sec": "S",
  "ll": [
   46.0128,
   7.76299
  ],
  "xy": [
   1443.5,
   417.5
  ],
  "alt": 2140,
  "phone": "+41 27 967 10 58",
  "site": "http://www.adler-hitta.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJsIjoiZGUiLCJyIjoiZmllYm16YlN5a3NYN1BEaWciLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional, Swiss",
  "dishes": [
   "Wood-fire roast spring chicken"
  ],
  "book": 1,
  "hours": "09:30 to 16:00",
  "run": [
   "e",
   "6",
   "Easy Run"
  ]
 },
 {
  "id": "paradise",
  "name": "@Paradise",
  "sec": "S",
  "ll": [
   46.01306,
   7.77222
  ],
  "xy": [
   1532.7,
   414.0
  ],
  "alt": 2180,
  "phone": "+41 27 967 34 51",
  "site": "https://www.paradisezermatt.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoibVNuWnIzekpDTk5YNDNoUmkiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional, international",
  "book": 1,
  "hours": "10:00 to 17:00",
  "lift": "Leisee shuttle",
  "run": [
   "i",
   "6a",
   "Easy Run via Paradies"
  ]
 },
 {
  "id": "enzian",
  "name": "Enzian",
  "sec": "S",
  "ll": [
   46.01127,
   7.76521
  ],
  "xy": [
   1464.9,
   438.8
  ],
  "alt": 2070,
  "phone": "+41 27 967 64 04",
  "site": "http://www.enzian-zermatt.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiRHdLRnpMWjhlenFveHVQZDkiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional with French flair",
  "dishes": [
   "Homemade cakes and tarts"
  ],
  "book": 1,
  "hours": "10:30 to 15:30",
  "lift": "Findelbahn, Eja to Breitboden",
  "run": [
   "e",
   "6",
   "Easy Run"
  ]
 },
 {
  "id": "fluhalp",
  "name": "Fluhalp",
  "sec": "S",
  "ll": [
   46.01274,
   7.81092
  ],
  "xy": [
   1907.1,
   418.4
  ],
  "alt": 2606,
  "phone": "+41 27 967 25 97",
  "site": "https://www.fluhalp.swiss/",
  "cuisine": "Italian, regional",
  "dishes": [
   "Fondue and raclette"
  ],
  "hours": "09:00 to 16:00",
  "tip": "Live band during the winter season.",
  "run": [
   "i",
   "19",
   "Fluhalp"
  ]
 },
 {
  "id": "rothorn",
  "name": "Rothorn Ristorante Pizzeria",
  "sec": "S",
  "ll": [
   46.02101,
   7.79778
  ],
  "xy": [
   1780.0,
   303.5
  ],
  "alt": 3070,
  "phone": "+41 27 967 26 75",
  "site": "https://zermatt.swiss/en/p/rothorn-ristorante-pizzeria-01tVj000005Dka4IAC",
  "cuisine": "Italian and Mediterranean",
  "hours": "10:00 to 15:30, hot food from 11:00",
  "book": 1,
  "lift": "Kumme gondola",
  "run": [
   "i",
   "14",
   "Kumme"
  ]
 },
 {
  "id": "sunnegga",
  "name": "Buffet Bar Sunnegga",
  "sec": "S",
  "ll": [
   46.017,
   7.76998
  ],
  "xy": [
   1511.0,
   359.3
  ],
  "alt": 2270,
  "phone": "+41 27 967 30 46",
  "site": "https://restaurant-zermatt.ch/#buffet-bar-sunnegga",
  "cuisine": "Regional, Swiss",
  "hours": "09:00 to 17:00",
  "tip": "Next to the Sunnegga funicular, so non-skiers can join.",
  "lift": "Zermatt to Sunnegga funicular",
  "run": [
   "e",
   "7",
   "Standard"
  ]
 },
 {
  "id": "ried",
  "name": "Chalet Ried",
  "sec": "S",
  "ll": [
   46.03169,
   7.76297
  ],
  "xy": [
   1443.3,
   155.0
  ],
  "alt": 1790,
  "phone": "+41 27 967 42 84",
  "site": "https://www.chalet-ried.ch/",
  "cuisine": "Mediterranean with French and Asian influences",
  "dishes": [
   "Fish",
   "Game",
   "Homemade cakes"
  ],
  "book": 1,
  "hours": "10:00 to 18:00",
  "run": [
   "i",
   "2",
   "Ried"
  ]
 },
 {
  "id": "othmars",
  "name": "Othmar's Hut",
  "sec": "S",
  "ll": [
   46.03061,
   7.76533
  ],
  "xy": [
   1466.0,
   170.0
  ],
  "alt": 1900,
  "site": "https://othmars-huette.ch/",
  "cuisine": "Mountain hut with a small menu",
  "phone": "+41 27 967 17 61",
  "hours": "Hot food 11:30 to 17:00",
  "tip": "Right on piste 2.",
  "run": [
   "i",
   "2",
   "Ried"
  ]
 },
 {
  "id": "gruensee",
  "name": "Grünsee Mountain Lodge",
  "sec": "G",
  "ll": [
   46.00599,
   7.7797
  ],
  "xy": [
   1605.1,
   512.2
  ],
  "alt": 2280,
  "phone": "+41 79 900 23 00",
  "site": "https://gruenseemountainlodge.ch/",
  "cuisine": "Regional",
  "dishes": [
   "Fondue and raclette",
   "Homemade cakes"
  ],
  "hours": "09:30 to 15:30, hot food 11:00 to 15:00",
  "tip": "Ski-in, ski-out, between Gornergrat and Rothorn.",
  "run": [
   "i",
   "26",
   "Grünsee"
  ]
 },
 {
  "id": "riffelberg",
  "name": "Buffet & Bar Riffelberg",
  "sec": "G",
  "ll": [
   45.9927,
   7.75427
  ],
  "xy": [
   1359.1,
   697.0
  ],
  "alt": 2560,
  "phone": "+41 27 966 65 09",
  "site": "https://restaurant-zermatt.ch/#buffet-&-bar-riffelberg",
  "cuisine": "Regional, self-service",
  "dishes": [
   "Spätzle"
  ],
  "hours": "08:30 to 16:15",
  "tip": "By the Riffelberg train stop, so non-skiers can join.",
  "lift": "Furi to Riffelberg",
  "run": [
   "e",
   "38",
   "Rotenboden"
  ]
 },
 {
  "id": "albosco",
  "name": "Al Bosco, Riffelalp Resort",
  "sec": "G",
  "ll": [
   46.00194,
   7.75051
  ],
  "xy": [
   1322.7,
   568.6
  ],
  "alt": 2222,
  "phone": "+41 27 966 05 55",
  "site": "https://www.riffelalp.com/de/kulinarik/ristorante-al-bosco/",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiZ3JScFR2dU5ETllzRVdxdEYiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Italian and Swiss alpine",
  "dishes": [
   "Matterhorn pizza",
   "Riffelalp Gamelle soup",
   "Tiramisu"
  ],
  "hours": "10:00 to 15:30",
  "tip": "Ski-in, ski-out.",
  "run": [
   "i",
   "41",
   "Landtunnel"
  ]
 },
 {
  "id": "alphitta",
  "name": "Alphitta",
  "sec": "G",
  "ll": [
   46.00151,
   7.74984
  ],
  "xy": [
   1316.2,
   574.5
  ],
  "alt": 2210,
  "phone": "+41 76 461 94 22",
  "site": "http://www.alphitta.ch",
  "cuisine": "Traditional and modern",
  "hours": "09:00 to 17:00",
  "run": [
   "i",
   "41",
   "Landtunnel"
  ]
 },
 {
  "id": "zumsee",
  "name": "Zum See",
  "sec": "F",
  "ll": [
   46.00655,
   7.73197
  ],
  "xy": [
   1143.4,
   504.4
  ],
  "alt": 1760,
  "phone": "+41 27 967 20 45",
  "site": "http://www.zumsee.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiR2NEUGVUNnNOQlNGZ1FpWVoiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Swiss, Mediterranean, French",
  "dishes": [
   "Cremeschnitte",
   "Mediterranean fish soup",
   "Rösti"
  ],
  "book": 1,
  "hours": "10:00 to 17:00",
  "run": [
   "f",
   "49",
   "Bielti"
  ]
 },
 {
  "id": "blatten",
  "name": "Blatten",
  "sec": "F",
  "ll": [
   46.00698,
   7.73575
  ],
  "xy": [
   1179.9,
   498.5
  ],
  "alt": 1730,
  "phone": "+41 27 967 20 96",
  "site": "http://www.blatten-zermatt.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJsIjoiZGUiLCJyIjoiOWhGcUxwQ1JjWkduaExIbWgiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional, Italian",
  "dishes": [
   "Fish",
   "Fondue and raclette"
  ],
  "hours": "10:00 to 18:00",
  "run": [
   "i",
   "50",
   "Blatten"
  ]
 },
 {
  "id": "alm",
  "name": "Alm by Sonnmatten",
  "sec": "F",
  "ll": [
   46.00039,
   7.73671
  ],
  "xy": [
   1189.2,
   590.1
  ],
  "alt": 1840,
  "phone": "+41 27 552 00 51",
  "reserve": "https://www.rentatable.online/r/restaurant-alm?view=widget&from=directory",
  "cuisine": "Alpine hut",
  "dishes": [
   "Veal Wiener schnitzel",
   "Trout from their own ponds",
   "Kaiserschmarrn"
  ],
  "tip": "A few minutes on foot from Furi station.",
  "lift": "Furi to Riffelberg",
  "run": [
   "i",
   "43",
   "Skiroute Moos"
  ]
 },
 {
  "id": "simi",
  "name": "Simi",
  "sec": "F",
  "ll": [
   46.00069,
   7.73321
  ],
  "xy": [
   1155.3,
   585.9
  ],
  "alt": 1830,
  "phone": "+41 27 967 26 95",
  "site": "http://www.restaurantsimi.ch",
  "cuisine": "Swiss traditional, Italian",
  "dishes": [
   "Tuna steak in a pistachio crust",
   "Spare ribs",
   "Apple strudel"
  ],
  "tip": "One minute from Furi station.",
  "lift": "Furi to Riffelberg"
 },
 {
  "id": "schwarzsee",
  "name": "Restaurant Schwarzsee",
  "sec": "F",
  "ll": [
   45.99107,
   7.71026
  ],
  "xy": [
   933.3,
   719.7
  ],
  "alt": 2570,
  "phone": "+41 27 967 22 63",
  "site": "http://www.schwarzsee-zermatt.ch",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiUGI2REFLTXBGeHZENU5uRWUiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Classic alpine",
  "dishes": [
   "Fondue and raclette",
   "Fish"
  ],
  "hours": "09:00 to 15:30",
  "lift": "Furi to Schwarzsee",
  "run": [
   "i",
   "61",
   "Skiweg"
  ]
 },
 {
  "id": "stafelalp",
  "name": "Stafelalp",
  "sec": "F",
  "ll": [
   46.00435,
   7.68731
  ],
  "xy": [
   711.4,
   535.0
  ],
  "alt": 2200,
  "phone": "+41 27 967 30 62",
  "site": "https://www.matthiol.ch/stafelalp-zermatt",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiNUxobXlFb2l5WHVFdjJnZGMiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Regional and seasonal",
  "dishes": [
   "Potato and truffle soup"
  ],
  "book": 1,
  "hours": "09:00 to 16:00",
  "tip": "Direct access from the slopes.",
  "run": [
   "i",
   "52",
   "Stafelalp"
  ]
 },
 {
  "id": "ice",
  "name": "ICE Buffet Bar",
  "sec": "F",
  "ll": [
   45.97163,
   7.72227
  ],
  "xy": [
   1049.5,
   989.8
  ],
  "alt": 2900,
  "phone": "+41 27 967 18 12",
  "site": "https://restaurant-zermatt.ch/",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiZU5TWFAycUxyV3R5eWhQcWEiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "cuisine": "Self-service, Swiss and Asian",
  "dishes": [
   "Rösti",
   "Älpler macaroni",
   "Asian dishes"
  ],
  "hours": "08:30 to 15:00",
  "lift": "Schwarzsee to Trockener Steg",
  "run": [
   "i",
   "66",
   "Theodulsee"
  ]
 },
 {
  "id": "glacier",
  "name": "Matterhorn Glacier Paradise",
  "sec": "F",
  "ll": [
   45.93748,
   7.7292
  ],
  "xy": [
   1116.6,
   1464.5
  ],
  "alt": 3800,
  "phone": "+41 27 966 01 01",
  "site": "https://www.matterhornparadise.ch/de/erleben/kulinarik/restaurant-matterhorn-glacier-paradise",
  "cuisine": "Swiss and international",
  "hours": "09:15 to 15:15",
  "tip": "At the top station.",
  "lift": "Trockener Steg to Matterhorn Glacier Paradise",
  "run": [
   "e",
   "86",
   "Gobba di Rollin"
  ]
 },
 {
  "id": "etoile",
  "name": "Chalet Etoile",
  "sec": "C",
  "ll": [
   45.94553,
   7.6662
  ],
  "xy": [
   507.1,
   1352.6
  ],
  "alt": 2630,
  "site": "https://www.chaletetoile.it/",
  "cuisine": "Aosta Valley and Swedish",
  "dishes": [
   "Swedish fish soup",
   "Seared tuna",
   "Reindeer carpaccio"
  ],
  "phone": "+39 0166 940220",
  "hours": "12:00 to 16:00",
  "book": 1,
  "run": [
   "e",
   "6",
   "Plan Maison 1"
  ]
 },
 {
  "id": "bontadini",
  "name": "Bontadini",
  "sec": "C",
  "ll": [
   45.94793,
   7.69408
  ],
  "xy": [
   776.8,
   1319.3
  ],
  "alt": 3020,
  "phone": "+39 335 250312",
  "cuisine": "Italian and Aosta Valley",
  "dishes": [
   "Baked lasagne",
   "Truffle ravioli",
   "Gnocchi with Castelmagno"
  ],
  "site": "https://www.cervinia.it/en/ospitalita-servizi/bontadini",
  "hours": "11:30 to 16:00",
  "lift": "Bontadini",
  "run": [
   "i",
   "6",
   "Fornet 1"
  ]
 },
 {
  "id": "cretaz",
  "name": "Baita Cretaz",
  "sec": "C",
  "ll": [
   45.93966,
   7.63243
  ],
  "xy": [
   180.4,
   1434.2
  ],
  "alt": 2060,
  "site": "https://www.hotelbaitacretaz.com/restaurant",
  "cuisine": "Aosta Valley and Italian",
  "dishes": [
   "Fondue",
   "Pappardelle with duck sauce",
   "Venison sirloin"
  ],
  "phone": "+39 0166 949914",
  "hours": "12:00 to 14:00",
  "lift": "Campetto",
  "run": [
   "e",
   "2",
   "Cretaz"
  ]
 },
 {
  "id": "teodulo",
  "name": "Rifugio Teodulo",
  "sec": "C",
  "ll": [
   45.94406,
   7.70851
  ],
  "xy": [
   916.4,
   1373.1
  ],
  "alt": 3317,
  "cuisine": "Mountain hut",
  "dishes": [
   "Soups",
   "Pasta",
   "Panini"
  ],
  "phone": "+39 0166 949400",
  "hours": "11:30 to 16:00",
  "lift": "Bontadini",
  "run": [
   "i",
   "6",
   "Plateau Rosa - Bontadini"
  ]
 },
 {
  "id": "guide",
  "name": "Rifugio Guide del Cervino",
  "sec": "C",
  "ll": [
   45.93389,
   7.70812
  ],
  "xy": [
   912.6,
   1514.4
  ],
  "alt": 3480,
  "phone": "+39 0166 948369",
  "cuisine": "Mountain hut",
  "hours": "11:30 to 16:00",
  "warn": "One listing says this hut is temporarily closed. Call first.",
  "lift": "Funivia del Plateau Rosa",
  "run": [
   "i",
   "6",
   "Plateau Rosa - Bontadini"
  ]
 },
 {
  "id": "ventina",
  "name": "Bar Ventina",
  "sec": "C",
  "ll": [
   45.92163,
   7.69263
  ],
  "xy": [
   762.8,
   1684.8
  ],
  "alt": 3060,
  "cuisine": "Self-service",
  "u": 1,
  "lift": "Gran Sometta",
  "run": [
   "i",
   "38",
   "Gran Sometta 2"
  ]
 },
 {
  "id": "laghi",
  "name": "Cime Bianche Laghi",
  "sec": "C",
  "ll": [
   45.92999,
   7.68008
  ],
  "xy": [
   641.4,
   1568.6
  ],
  "alt": 2810,
  "cuisine": "Self-service and snacks",
  "u": 1,
  "lift": "Cime Bianche Laghi",
  "run": [
   "i",
   "7",
   "Ventina Goillet"
  ]
 },
 {
  "id": "pousset",
  "name": "Pousset",
  "sec": "C",
  "ll": [
   45.92334,
   7.67423
  ],
  "xy": [
   584.8,
   1661.1
  ],
  "alt": 2700,
  "cuisine": "Pizzeria and restaurant",
  "u": 1,
  "lift": "Lago Goillet",
  "run": [
   "i",
   "7",
   "Ventina Goillet"
  ]
 },
 {
  "id": "baracon",
  "name": "Lo Baracon dou Tène",
  "sec": "V",
  "ll": [
   45.89487,
   7.66152
  ],
  "xy": [
   461.8,
   2056.8
  ],
  "alt": 2400,
  "u": 1,
  "lift": "Becca d'Aran",
  "run": [
   "i",
   "1",
   "Gran Pista di Valtournenche"
  ]
 },
 {
  "id": "motta",
  "name": "La Motta",
  "sec": "V",
  "ll": [
   45.90417,
   7.65496
  ],
  "xy": [
   398.4,
   1927.5
  ],
  "alt": 2440,
  "u": 1,
  "lift": "Motta",
  "run": [
   "e",
   "7",
   "Rientro 1"
  ]
 },
 {
  "id": "roisette",
  "name": "La Roisette",
  "sec": "V",
  "ll": [
   45.89414,
   7.64893
  ],
  "xy": [
   340.1,
   2067.0
  ],
  "alt": 2290,
  "u": 1,
  "lift": "Salette",
  "run": [
   "e",
   "7",
   "Rientro 1"
  ]
 },
 {
  "id": "bluelounge",
  "name": "Blue Lounge",
  "sec": "S",
  "ll": [
   46.01678,
   7.78691
  ],
  "xy": [
   1674.8,
   362.3
  ],
  "alt": 2570,
  "phone": "+41 27 967 35 24",
  "site": "https://restaurant-zermatt.ch/en/overview/#blue-lounge",
  "u": 1,
  "lift": "Blauherd to Rothorn",
  "run": [
   "i",
   "11",
   "Rotweng"
  ]
 },
 {
  "id": "furgg",
  "name": "Käsestube Furgg",
  "sec": "F",
  "ll": [
   45.98784,
   7.71254
  ],
  "xy": [
   955.4,
   764.5
  ],
  "alt": 2420,
  "site": "https://restaurant-zermatt.ch/",
  "u": 1,
  "lift": "Theodul Express, Furgg to Sandiger Boden",
  "run": [
   "i",
   "61",
   "Skiweg"
  ]
 }
];
