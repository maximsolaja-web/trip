"use strict";
// Mountain restaurants, checked December 25, 2026 on zermatt.swiss, lovevda.it and the restaurants' own sites. Positions: zermatt.swiss and OpenStreetMap.
// lift/run = nearest on the map, straight line. u = position known, opening and details not confirmed. Left out because closed over these dates: Gandegghütte, Restaurant Z'Mutt, Käsestube Furgg (opens January 23).
// shut = weekday it is closed (0 = Sunday).
// rate = [Tripadvisor score, review count] as shown in search results on December 26, 2026. good/watch = paraphrased from reviews.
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
  ],
  "photos": [
   {
    "src": "img/lunch-vrony-1.webp",
    "alt": "The Chez Vrony terrace facing the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-vrony-2.webp",
    "alt": "A long wooden table at Chez Vrony",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-vrony-3.webp",
    "alt": "Loungers on the Chez Vrony terrace",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.7,
   2439
  ],
  "good": "Setting, food and service"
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
  "hours": "11:30 to 16:00",
  "run": [
   "e",
   "6",
   "Easy Run"
  ],
  "photos": [
   {
    "src": "img/lunch-findlerhof-1.webp",
    "alt": "The Findlerhof terrace in winter",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-findlerhof-2.webp",
    "alt": "Findlerhof with the Matterhorn beyond",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-findlerhof-3.webp",
    "alt": "A plated dish at Findlerhof",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.8,
   541
  ],
  "good": "Food, views, rustic charm",
  "watch": "Cramped indoors; steep muddy access path"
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
  "hours": "09:30 to 16:00, closed Thursdays",
  "run": [
   "e",
   "6",
   "Easy Run"
  ],
  "photos": [
   {
    "src": "img/lunch-adler-1.webp",
    "alt": "The terrace at Adler Hitta with long tables facing the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-adler-2.webp",
    "alt": "Adler Hitta beside the snowy slope in Findeln",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.3,
   338
  ],
  "good": "Matterhorn views, food, apres-ski",
  "watch": "Tight tables, crowding, mixed value",
  "shut": 4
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
  ],
  "photos": [
   {
    "src": "img/lunch-paradise-1.webp",
    "alt": "@Paradise and its terrace in summer",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "good": "Terrace views, friendly service, homemade food"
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
  ],
  "photos": [
   {
    "src": "img/lunch-enzian-1.webp",
    "alt": "The snowy Enzian terrace with red chairs",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-enzian-2.webp",
    "alt": "A table at Enzian facing the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.6,
   317
  ],
  "good": "Cooking, friendly service, terrace view, fair prices",
  "watch": "Small, so book ahead"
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
  ],
  "photos": [
   {
    "src": "img/lunch-fluhalp-1.webp",
    "alt": "Fluhalp below the snowy peaks",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-fluhalp-2.webp",
    "alt": "Fluhalp at dusk with the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.4,
   309
  ],
  "good": "Matterhorn views, Swiss food, friendly staff",
  "watch": "Not cheap"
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
  ],
  "photos": [
   {
    "src": "img/lunch-rothorn-1.webp",
    "alt": "The Rothorn terrace with sheepskins and the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-rothorn-2.webp",
    "alt": "The dining room at Rothorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-rothorn-3.webp",
    "alt": "A window table at Rothorn",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.2,
   309
  ],
  "good": "Views, service, pizzas"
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
  "hours": "08:30 to 16:15",
  "tip": "Next to the Sunnegga funicular, so non-skiers can join.",
  "lift": "Zermatt to Sunnegga funicular",
  "run": [
   "e",
   "7",
   "Standard"
  ],
  "photos": [
   {
    "src": "img/lunch-sunnegga-1.webp",
    "alt": "Buffet Bar Sunnegga beside the piste with the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-sunnegga-2.webp",
    "alt": "The dining room at Sunnegga",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   3.5,
   158
  ],
  "good": "Panoramic terrace, easy access",
  "watch": "Standard mountain fare"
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
  ],
  "photos": [
   {
    "src": "img/lunch-ried-1.webp",
    "alt": "The front of Chalet Ried in summer",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.4,
   97
  ],
  "good": "Terrace Matterhorn view, food",
  "watch": "Some poor service; high prices"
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
  ],
  "photos": [
   {
    "src": "img/lunch-othmars-1.webp",
    "alt": "The bear statue at Othmar's Hut in the snow",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-othmars-2.webp",
    "alt": "The view from Othmar's Hut",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.4,
   120
  ],
  "good": "Food, salmon, views",
  "watch": "Service sometimes slow"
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
  ],
  "photos": [
   {
    "src": "img/lunch-gruensee-1.webp",
    "alt": "Grünsee Mountain Lodge with a skier passing",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-gruensee-2.webp",
    "alt": "Grünsee Mountain Lodge in summer",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.6,
   47
  ],
  "good": "Fondue, wine, outdoor seating views"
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
  ],
  "photos": [
   {
    "src": "img/lunch-riffelberg-1.webp",
    "alt": "Buffet and Bar Riffelberg in the snow below the Matterhorn",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-riffelberg-2.webp",
    "alt": "The dining room at Riffelberg",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   3.4,
   128
  ],
  "good": "Self-service spätzle stand, bar"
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
  "hours": "11:30 to 15:30",
  "tip": "Ski-in, ski-out.",
  "run": [
   "i",
   "41",
   "Landtunnel"
  ],
  "photos": [
   {
    "src": "img/lunch-albosco-1.webp",
    "alt": "The Al Bosco terrace in the snow with the Matterhorn behind",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-albosco-2.webp",
    "alt": "The front of Al Bosco in summer",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.1,
   116
  ],
  "good": "Pizza, friendly staff, terrace view",
  "watch": "Some find it overpriced; service slipped"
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
  ],
  "photos": [
   {
    "src": "img/lunch-alphitta-1.webp",
    "alt": "Alphitta in the snow at sunset",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-alphitta-2.webp",
    "alt": "The wood-panelled dining room at Alphitta",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-alphitta-3.webp",
    "alt": "Beams and antlers inside Alphitta",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "good": "Views, hosts, cosy atmosphere, live music",
  "watch": "Food good rather than exceptional"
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
  ],
  "photos": [
   {
    "src": "img/lunch-zumsee-1.webp",
    "alt": "Zum See deep in snow",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-zumsee-2.webp",
    "alt": "The old timber house at Zum See",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-zumsee-3.webp",
    "alt": "Cremeschnitte at Zum See",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.6,
   687
  ],
  "good": "Food, fish soup, desserts, friendly setting",
  "watch": "Pricey; sometimes slow service"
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
  ],
  "photos": [
   {
    "src": "img/lunch-blatten-1.webp",
    "alt": "Blatten and its old timber barns in summer",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-blatten-2.webp",
    "alt": "The hamlet of Blatten",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.7,
   494
  ],
  "good": "View, rösti, service"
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
  ],
  "photos": [
   {
    "src": "img/lunch-alm-1.webp",
    "alt": "The timber dining room at Alm",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   5.0,
   74
  ],
  "good": "Fresh trout, family atmosphere",
  "hours": "10:30 to 17:00, closed Mondays",
  "shut": 1,
  "warn": "Its listing contradicts itself: open from December 11, but also closed until December 31. Call first."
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
  "lift": "Furi to Riffelberg",
  "photos": [
   {
    "src": "img/lunch-simi-1.webp",
    "alt": "Simi at Furi in summer",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-simi-2.webp",
    "alt": "The flower-lined terrace at Simi",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.7,
   134
  ],
  "good": "Hearty food, schnitzel, service, value",
  "hours": "09:00 to 17:00, hot food 11:30 to 16:00"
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
  ],
  "photos": [
   {
    "src": "img/lunch-schwarzsee-1.webp",
    "alt": "The Schwarzsee terrace in winter",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-schwarzsee-2.webp",
    "alt": "A window table at Schwarzsee",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   3.6,
   212
  ],
  "good": "Matterhorn view, terrace music",
  "watch": "Food, prices and service weaker"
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
  "hours": "09:00 to 17:00, hot food 11:30 to 16:00",
  "tip": "Direct access from the slopes.",
  "run": [
   "i",
   "52",
   "Stafelalp"
  ],
  "photos": [
   {
    "src": "img/lunch-stafelalp-1.webp",
    "alt": "The front of Stafelalp in summer",
    "credit": "Photo: zermatt.swiss"
   },
   {
    "src": "img/lunch-stafelalp-2.webp",
    "alt": "Stafelalp among the larches",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.2,
   172
  ],
  "good": "Views, food, friendly service",
  "watch": "Pricey; a few service complaints"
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
  ],
  "photos": [
   {
    "src": "img/lunch-ice-1.webp",
    "alt": "The buffet at ICE",
    "credit": "Photo: restaurant-zermatt.ch"
   },
   {
    "src": "img/lunch-ice-2.webp",
    "alt": "The dining room at ICE",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   4.1,
   197
  ],
  "good": "Views, reasonable prices",
  "watch": "Service; few vegetarian options"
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
  ],
  "photos": [
   {
    "src": "img/lunch-glacier-1.webp",
    "alt": "The food counter at Matterhorn Glacier Paradise",
    "credit": "Photo: zermatt.swiss"
   }
  ],
  "rate": [
   3.5,
   121
  ],
  "good": "Views",
  "watch": "Value and service rated low"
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
  ],
  "photos": [
   {
    "src": "img/lunch-etoile-1.webp",
    "alt": "The dining room at Chalet Etoile",
    "credit": "Photo: Chalet Etoile"
   },
   {
    "src": "img/lunch-etoile-2.webp",
    "alt": "A carved stag under the Matterhorn at Chalet Etoile",
    "credit": "Photo: Chalet Etoile"
   },
   {
    "src": "img/lunch-etoile-3.webp",
    "alt": "A corner table at Chalet Etoile",
    "credit": "Photo: Chalet Etoile"
   }
  ],
  "rate": [
   4.4,
   1119
  ],
  "good": "Food and setting",
  "watch": "Expensive, often fully booked"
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
  ],
  "photos": [
   {
    "src": "img/lunch-bontadini-1.webp",
    "alt": "The Bontadini restaurant in the snow",
    "credit": "Photo: cervinia.it"
   }
  ],
  "rate": [
   4.3,
   276
  ],
  "good": "Views, fondue, truffle ravioli",
  "watch": "pricier, small portions, slow service"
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
  ],
  "photos": [
   {
    "src": "img/lunch-cretaz-1.webp",
    "alt": "The Baita Cretaz terrace beside the slope",
    "credit": "Photo: Baita Cretaz"
   },
   {
    "src": "img/lunch-cretaz-2.webp",
    "alt": "Grilled meat and vegetables at Baita Cretaz",
    "credit": "Photo: Baita Cretaz"
   }
  ],
  "rate": [
   4.2,
   465
  ],
  "good": "Food and setting",
  "watch": "Mixed service and consistency"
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
  ],
  "rate": [
   4.1,
   96
  ],
  "good": "Matterhorn view, dining room atmosphere",
  "watch": "High prices; toilets"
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
  ],
  "rate": [
   4.1,
   346
  ],
  "good": "Simple good food, cheaper than Zermatt side",
  "watch": "Very busy"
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
  "lift": "Gran Sometta",
  "run": [
   "i",
   "38",
   "Gran Sometta 2"
  ],
  "hours": "11:00 to 16:00",
  "phone": "+39 338 664 2596",
  "good": "Staff, goulash, soup, polenta",
  "watch": "Food, toilets, waits, prices"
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
  "lift": "Cime Bianche Laghi",
  "run": [
   "i",
   "7",
   "Ventina Goillet"
  ],
  "hours": "11:00 to 15:00",
  "phone": "+39 348 494 2442",
  "rate": [
   3.4,
   47
  ],
  "good": "Friendly staff, venison polenta, views",
  "watch": "Service and food quality inconsistent"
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
  ],
  "rate": [
   4.4,
   150
  ],
  "good": "Food, pizza, reasonable prices",
  "watch": "Some rude staff; pricey wine"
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
  "lift": "Becca d'Aran",
  "run": [
   "i",
   "1",
   "Gran Pista di Valtournenche"
  ],
  "hours": "12:00 to 15:30",
  "phone": "+39 324 606 0020",
  "cuisine": "Aosta Valley cooking",
  "rate": [
   4.1,
   88
  ],
  "good": "Food, views, desserts, staff",
  "watch": "Waits, order mistakes, prices"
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
  ],
  "good": "Cosy, kind staff, pasta",
  "watch": "Ordering system, waiting times"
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
  ],
  "good": "Value, lamb steaks, polenta, service",
  "watch": "Some long waits"
 },
 {
  "id": "bluelounge",
  "name": "Blauhärd 2581",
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
  "site": "https://restaurant-zermatt.ch/en/overview/",
  "lift": "Blauherd to Rothorn",
  "run": [
   "i",
   "11",
   "Rotweng"
  ],
  "hours": "10:00 to 15:45",
  "cuisine": "Swiss, with a sun terrace",
  "tip": "Formerly the Blue Lounge. Live music and DJs on some days.",
  "photos": [
   {
    "src": "img/lunch-bluelounge-1.webp",
    "alt": "The terrace at Blauhärd 2581 facing the Matterhorn",
    "credit": "Photo: restaurant-zermatt.ch"
   }
  ],
  "rate": [
   4.3,
   281
  ],
  "good": "Quick friendly staff, views, burgers, pizza"
 }
];
