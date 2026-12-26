"use strict";
// Checked on the restaurants' own sites and menus, December 25, 2026. xy = pin position in pixels on the village map.
const PLACES = {
 "max": {
  "name": "Chez Max Julen",
  "address": "Kirchstrasse 44, 3920 Zermatt",
  "phone": "+41 27 967 40 44",
  "cuisine": "Open-fire grill and Valais classics",
  "price": "Grill mains CHF 51 to 79",
  "hours": "Wednesday to Monday, 17:30 to 22:30. Closed Tuesday",
  "site": "https://www.chezmaxjulen.ch/",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiZlk1TFR2R2ZTZGtlZGtjRDgiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "menu": {
   "url": "https://www.chezmaxjulen.ch/s/PDF-Speisekarte-Abend-WI26_27-Kopie.pdf",
   "label": "Winter menu (PDF)",
   "found": true
  },
  "xy": [
   483,
   1844
  ],
  "photos": [
   {
    "src": "img/max-1.jpg",
    "alt": "The dining room at Chez Max Julen, with a timber gallery and tall windows",
    "credit": "Photo: Chez Max Julen"
   }
  ],
  "dishes": [
   [
    "Tagliata Chez Max",
    "Sliced beef entrecôte with prawns, arugula and parmesan."
   ],
   [
    "Châteaubriand",
    "A 500 g beef fillet, for two or more people."
   ],
   [
    "Snails Chez Max",
    "With onion, garlic, capers, olives, parsley and mushrooms."
   ],
   [
    "Zurich-style sliced veal",
    "A house speciality, served with rösti and vegetables."
   ]
  ]
 },
 "postli": {
  "name": "Pöstli Stübli",
  "address": "Unique Hotel Post, Bahnhofstrasse 41, 3920 Zermatt",
  "phone": "+41 27 967 19 31",
  "cuisine": "Traditional Swiss and Valais",
  "price": "Fondue and hot stone from CHF 31",
  "hours": "Daily from 18:00. Kitchen until 22:30",
  "site": "https://www.hotelpost.ch/en/restaurants/",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoiZGFjS1BrTHdDM1dNMnBGREUiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9&locale=en",
  "menu": {
   "url": "https://www.hotelpost.ch/UserFiles/downloads/2dba1243b8d05ffb3c9199b918d020a3/stuebli-hauptkarte-winter2026-a4-online.pdf",
   "label": "Winter menu (PDF)",
   "found": true
  },
  "xy": [
   266,
   1366
  ],
  "photos": [
   {
    "src": "img/postli-1.jpg",
    "alt": "Cheese fondue for two at Pöstli Stübli",
    "credit": "Photo: Unique Hotel Post"
   },
   {
    "src": "img/postli-2.jpg",
    "alt": "The timber-lined dining room, hung with cowbells",
    "credit": "Photo: Unique Hotel Post"
   },
   {
    "src": "img/postli-3.jpg",
    "alt": "A set table under a row of cowbells",
    "credit": "Photo: Unique Hotel Post"
   },
   {
    "src": "img/postli-4.jpg",
    "alt": "High tables in the Stübli",
    "credit": "Photo: Unique Hotel Post"
   }
  ],
  "dishes": [
   [
    "Fondue Nature",
    "The classic house cheese blend, for sharing."
   ],
   [
    "Stübli rösti",
    "With bacon, raclette cheese and a fried egg."
   ],
   [
    "Älplermagronen",
    "Alpine macaroni with cream and cheese, homemade apple purée and crispy onions."
   ],
   [
    "Meat on the hot stone",
    "Swiss beef or a trio of fillets that you cook at the table."
   ]
  ]
 },
 "carbon": {
  "name": "Carbon",
  "address": "Hotel Ambassador, Spissstrasse 10, 3920 Zermatt",
  "phone": "+41 27 966 26 11",
  "cuisine": "French and Spanish, with Alpine touches",
  "price": "Mains CHF 45 to 60",
  "hours": "Daily, 18:30 to 22:00",
  "site": "https://www.ambassadorzermatt.com/en/restaurant-carbon/",
  "reserve": "https://widget.thefork.com/en/a675b7f6-a862-4bb3-8d56-5cf472e6e72f?step=date",
  "menu": {
   "url": "https://www.ambassadorzermatt.com/wp-content/uploads/Carbon_Speiskarte_EN.pdf",
   "label": "Menu (PDF)",
   "found": true
  },
  "xy": [
   860,
   187
  ],
  "photos": [
   {
    "src": "img/carbon-1.jpg",
    "alt": "A steak being sauced at the table",
    "credit": "Photo: Hotel Ambassador Zermatt"
   },
   {
    "src": "img/carbon-2.jpg",
    "alt": "The candlelit dining room at Carbon",
    "credit": "Photo: Hotel Ambassador Zermatt"
   },
   {
    "src": "img/carbon-3.jpg",
    "alt": "A caramelised tart with ice cream",
    "credit": "Photo: Hotel Ambassador Zermatt"
   },
   {
    "src": "img/carbon-4.jpg",
    "alt": "A dish revealed at the table",
    "credit": "Photo: Hotel Ambassador Zermatt"
   }
  ],
  "dishes": [
   [
    "Swiss beef tartare",
    "Prepared at the table, 80 g, made to share."
   ],
   [
    "Bouillabaisse Oriol",
    "The signature fish soup of head chef Oriol Fernandez."
   ],
   [
    "Langoustine ravioli",
    "Homemade, with an essence of langoustine heads."
   ],
   [
    "Crêpe Suzette",
    "Flambéed at the table with Grand Marnier, with vanilla ice cream."
   ]
  ]
 },
 "schafer": {
  "name": "Schäferstube",
  "address": "Tradition Julen Hotel, Riedstrasse 2, 3920 Zermatt",
  "phone": "+41 27 966 76 00",
  "cuisine": "Valais grill, lamb, fondue and raclette",
  "price": "Lamb and grill mains CHF 35 to 78",
  "hours": "Daily, 18:00 to 22:30. Second seating from 20:45",
  "site": "https://www.julen.ch/en/restaurant-schaeferstube/",
  "reserve": "https://www.julen.ch/en/restaurant-schaeferstube/",
  "menu": {
   "url": "https://www.julen.ch/assets/Files/Stubli_25-26_EN-1.pdf",
   "label": "Menu (PDF, 2025/26)",
   "found": true
  },
  "xy": [
   680,
   1977
  ],
  "photos": [
   {
    "src": "img/schafer-1.jpg",
    "alt": "The rustic Schäferstube dining room",
    "credit": "Photo: Tradition Julen"
   },
   {
    "src": "img/schafer-2.jpg",
    "alt": "Lamb roasting over the open fire",
    "credit": "Photo: Tradition Julen"
   },
   {
    "src": "img/schafer-3.jpg",
    "alt": "A pot of cheese fondue",
    "credit": "Photo: Tradition Julen"
   }
  ],
  "dishes": [
   [
    "Grilled rack of lamb",
    "With potato gratin and vegetables. The classic comes in two servings."
   ],
   [
    "Fondue Schäferstübli",
    "A meat fondue made with lamb."
   ],
   [
    "Raclette",
    "From the whole milk of the family's own cows."
   ],
   [
    "Braised lamb shank",
    "In a rich red wine sauce, with potato gratin."
   ]
  ]
 },
 "rex": {
  "name": "The Rex",
  "address": "Stockhorn by the rex, Riedstrasse 11, 3920 Zermatt",
  "phone": "+41 27 967 17 47",
  "cuisine": "Seasonal cooking over an open wood fire",
  "price": "New Year's Eve menu CHF 175 a person",
  "hours": "Tuesday to Sunday, 18:15 to 23:00. Closed Monday",
  "warn": "December 31 is a set tasting menu with raw deer, fish and gluten. A vegetarian version exists. Tell them about allergies and children ahead of time. It is sold as a prepaid ticket, so check that yours is paid.",
  "site": "https://www.hotel-rex.ch/stockhorn",
  "reserve": "https://www.exploretock.com/therexzermatt/",
  "menu": {
   "url": "https://cdn.prod.website-files.com/5dc6dfc16ade633cd7f3439d/6afb425a0012110121ae73f3_New_Years_Menu_Stockhorn.pdf",
   "label": "New Year's menu (PDF)",
   "found": true
  },
  "xy": [
   833,
   2040
  ],
  "dishTitle": "From the New Year's Eve menu",
  "photos": [
   {
    "src": "img/rex-1.jpg",
    "alt": "The old timber and stone Stockhorn building at night",
    "credit": "Photo: the rex"
   },
   {
    "src": "img/rex-2.jpg",
    "alt": "Seasonal plates and natural wine",
    "credit": "Photo: the rex"
   },
   {
    "src": "img/rex-3.jpg",
    "alt": "The open wood fire",
    "credit": "Photo: the rex"
   },
   {
    "src": "img/rex-4.jpg",
    "alt": "A beetroot dish",
    "credit": "Photo: the rex"
   }
  ],
  "dishes": [
   [
    "Deer tartare",
    "With juniper emulsion, microgreens and brioche."
   ],
   [
    "Saffron arancini",
    "Made with saffron from Mund, with lemon aioli."
   ],
   [
    "Poached trout",
    "With soft-baked fennel and yuzu ponzu."
   ],
   [
    "Beef tenderloin",
    "With potato cream, Brussels sprouts and black truffle jus."
   ]
  ]
 },
 "gitan": {
  "name": "Le Gitan",
  "address": "Le Gitan Grill, Bahnhofstrasse 64, 3920 Zermatt",
  "phone": "+41 27 968 19 40",
  "cuisine": "Open-fire grill",
  "price": "Grill mains CHF 45 to 64",
  "hours": "Daily, 18:00 to 23:30. Hot food until 21:30",
  "warn": "Le Gitan says fake messages are going around asking guests to confirm bookings. Do not tap the link or give card details. Call them instead.",
  "site": "https://www.legitan.ch/",
  "reserve": "https://mytools.aleno.me/reservations/v2.0/reservations.html?k=eyJrIjoid2l2dTVrM2lsNm15cnBiOWlwdzZ4bmViajhycnVkaWRpZ280bGZwODBsbzlhNGlweTEiLCJyIjoicUJ6ZjN2UUtiZWZtQzh6R3AiLCJzIjoiaHR0cHM6Ly9teXRvb2xzLmFsZW5vLm1lLyJ9",
  "menu": {
   "url": "https://www.legitan.ch/_files/ugd/28e4ea_bc6aceacda2f40f4aefe00b81d3f5799.pdf",
   "label": "Menu (PDF)",
   "found": true
  },
  "xy": [
   262,
   1303
  ],
  "photos": [
   {
    "src": "img/gitan-1.jpg",
    "alt": "The open grill at Le Gitan",
    "credit": "Photo: Le Gitan"
   },
   {
    "src": "img/gitan-2.jpg",
    "alt": "The candlelit dining room",
    "credit": "Photo: Le Gitan"
   },
   {
    "src": "img/gitan-3.jpg",
    "alt": "Haus Darioli on Bahnhofstrasse at night",
    "credit": "Photo: Le Gitan"
   }
  ],
  "dishes": [
   [
    "Gitan beef skewer",
    "The house skewer, 170 g or 250 g."
   ],
   [
    "Rack of lamb with herbs",
    "For two or more people."
   ],
   [
    "Gambas Gitan",
    "Tiger prawns with tomatoes, olives and herbs."
   ],
   [
    "Linguine with lobster",
    "As a half or full portion."
   ]
  ]
 },
 "cervin": {
  "name": "Cervin Grill",
  "address": "Grill Le Cervin, Mont Cervin Palace, Bahnhofstrasse 31, 3920 Zermatt",
  "phone": "+41 27 966 88 88",
  "cuisine": "Charcoal grill, seafood and pasta",
  "price": "Beef CHF 62 to 98, sharing cuts up to CHF 220",
  "dress": "Smart casual, according to a travel agency. The hotel site states none",
  "hours": "Daily, 18:00 to 21:30",
  "site": "https://www.montcervinpalace.ch/en/restaurants-bars/grill-le-cervin/",
  "reserve": "https://www.montcervinpalace.ch/en/restaurants-bars/grill-le-cervin/",
  "menu": {
   "url": "https://assets.builderassets.com/site-media/1296/mcp_grill_le_cervin_menu_winter26.pdf",
   "label": "Winter menu (PDF)",
   "found": true
  },
  "xy": [
   384,
   1213
  ],
  "photos": [
   {
    "src": "img/cervin-1.jpg",
    "alt": "The timber dining room and open kitchen at Grill Le Cervin",
    "credit": "Photo: Mont Cervin Palace"
   },
   {
    "src": "img/cervin-2.jpg",
    "alt": "Grilled steak with herb butter",
    "credit": "Photo: Mont Cervin Palace"
   },
   {
    "src": "img/cervin-3.jpg",
    "alt": "Plates served at the table",
    "credit": "Photo: Mont Cervin Palace"
   },
   {
    "src": "img/cervin-4.jpg",
    "alt": "Flames in the charcoal grill",
    "credit": "Photo: Mont Cervin Palace"
   }
  ],
  "dishes": [
   [
    "Swiss Grand Cru beef",
    "Swiss fillet dry-aged for 28 days, or entrecôte, from the charcoal grill."
   ],
   [
    "Beef ravioli",
    "With creamy savoy cabbage, pearl onions and dried bacon foam."
   ],
   [
    "Whole grilled sole",
    "A 500 g sole from the grill."
   ],
   [
    "Arctic char tartare",
    "With green apple, golden beet, sour cream and rye crisps."
   ]
  ]
 }
};
const BASE = [
  {id: "d26", date: "2026-12-26", time: "20:30", rid: "max"}, {id: "d27", date: "2026-12-27", time: "18:15", rid: "postli"},
  {id: "d28", date: "2026-12-28", time: "18:30", rid: "carbon"}, {id: "d30", date: "2026-12-30", time: "20:45", rid: "schafer"},
  {id: "d31", date: "2026-12-31", time: "20:15", rid: "rex"}, {id: "j01", date: "2027-01-01", time: "20:00", options: ["gitan", "cervin"], pick: "cervin"}
];
