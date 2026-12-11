/* L'Authentique — carte commune aux 3 versions (source unique).
   Prix en euros. Les pizzas sont nouvelles : prix à valider par le restaurant. */
window.RESTO = {
  nom: "L'Authentique",
  baseline: "Cuisine traditionnelle française & italienne",
  adresse: "1 Rue Labouche",
  cp: "31100",
  ville: "Toulouse",
  tel: "07 60 80 80 41",
  telHref: "+33760808041",
  halal: "Viandes 100 % Halal, origine certifiée",
  pain: "1re panière de pain offerte · 2e panière : 1,50 €",
  horaires: [
    { jours: "Lundi", services: [] },
    { jours: "Mardi", services: ["12:00–14:00", "19:30–22:30"] },
    { jours: "Mercredi", services: ["12:00–14:00", "19:30–22:30"] },
    { jours: "Jeudi", services: ["12:00–14:00", "19:30–22:30"] },
    { jours: "Vendredi", services: ["19:30–00:00"] },
    { jours: "Samedi", services: ["19:30–00:00"] },
    { jours: "Dimanche", services: ["19:30–22:30"] }
  ],
  /* index JS getDay() : 0 = dimanche */
  creneaux: {
    0: [["19:30", "22:00"]],
    1: [],
    2: [["12:00", "13:30"], ["19:30", "22:00"]],
    3: [["12:00", "13:30"], ["19:30", "22:00"]],
    4: [["12:00", "13:30"], ["19:30", "22:00"]],
    5: [["19:30", "23:15"]],
    6: [["19:30", "23:15"]]
  },
  reservation: { min: 2, max: 10 }
};

window.CARTE = [
  {
    id: "entrees", titre: "Entrées", sous: "Pour commencer",
    items: [
      { id: "camembert", nom: "Camembert rôti aux figues", desc: "Rôti au four en terrine, confiture de figues maison, salade fraîche, baguette croustillante.", prix: 16.90, tags: ["Fait maison"] },
      { id: "perigourdine", nom: "Salade périgourdine", desc: "Gésiers confits, foie gras mi-cuit, magret séché, mesclun, toasts grillés, vinaigrette maison.", prix: 22.70, tags: ["Signature"] },
      { id: "foiegras", nom: "Foie gras mi-cuit maison", desc: "Confiture de figues maison, jeunes pousses d'épinard et mesclun.", prix: 22.90, tags: ["Fait maison"] },
      { id: "carpaccio", nom: "Carpaccio de bœuf", desc: "Pesto maison, tomates cerises, oignons frits, copeaux de parmesan, balsamique.", prix: 20.00, options: [{ nom: "Burrata crémeuse", prix: 7.00 }] },
      { id: "burrata", nom: "Burrata méditerranéenne", desc: "Pesto maison, tomates, olives grecques, oignons frits, noix concassées.", prix: 17.90 },
      { id: "crevettes", nom: "Crevettes & guacamole", desc: "Crevettes croustillantes, guacamole citron vert-coriandre, sauce cocktail maison.", prix: 17.30, petit: { nom: "Format léger", prix: 12.90 } },
      { id: "cesar", nom: "César Palace, la vraie", desc: "Romaine, poulet émincé, œuf, tomates cerises, parmesan, croûtons et sauce César maison.", prix: 17.30, petit: { nom: "Format léger", prix: 12.90 } }
    ]
  },
  {
    id: "plats", titre: "Plats", sous: "Viandes, volailles & mer",
    items: [
      { id: "rossini", nom: "Tournedos façon Rossini", desc: "Filet de bœuf grillé, foie gras poêlé, sauce maison, frites maison.", prix: 32.10, tags: ["Quantité limitée", "Signature"] },
      { id: "filet", nom: "Filet de bœuf", desc: "Grillé, frites maison. Sauce au choix : poivre vert, bleu ou champignons.", prix: 28.50, tags: ["Quantité limitée"] },
      { id: "entrecote-brie", nom: "Entrecôte au brie", desc: "Entrecôte grillée, fondue de brie, frites maison, sauce au choix.", prix: 29.30 },
      { id: "entrecote", nom: "L'éternelle entrecôte", desc: "Entrecôte grillée, frites maison. Sauce bleu, poivre ou champignons.", prix: 25.90 },
      { id: "fauxfilet", nom: "Faux-filet de bœuf", desc: "Grillé à point, frites maison, sauce au choix.", prix: 20.90 },
      { id: "magret", nom: "Magret de canard", desc: "Pommes de terre persillées à l'ail, sauce miel-romarin maison.", prix: 27.90, tags: ["Selon arrivage"] },
      { id: "agneau", nom: "Souris d'agneau confite", desc: "Cuisson lente, pommes de terre persillées, sauce miel-romarin.", prix: 26.90, tags: ["Quantité limitée"] },
      { id: "burger", nom: "Le Chef's burger", desc: "Bœuf effiloché basse température, crudités marinées, poutine maison.", prix: 20.90 },
      { id: "ballotine", nom: "Ballotine de poulet aux champignons", desc: "Farcie aux champignons, risotto crémeux, sauce maison.", prix: 22.10 },
      { id: "gratine", nom: "Escalope de poulet gratinée", desc: "Bacon de dinde, mozzarella, sauce du chef, pommes de terre persillées.", prix: 23.10 },
      { id: "forestiere", nom: "Escalope de poulet forestière", desc: "Sauce forestière aux champignons de Paris frais.", prix: 20.90 },
      { id: "gambas", nom: "Gambas persillées & risotto", desc: "Gambas grillées, risotto crémeux au parmesan, sauce bisque.", prix: 25.90 },
      { id: "poisson", nom: "Poisson du jour", desc: "Pêche du jour, poêlée de légumes, sauce au pistou.", prix: 23.10, tags: ["Selon arrivage"] }
    ],
    extras: [
      { nom: "Supplément accompagnement", desc: "Frites maison, risotto, pommes persillées, légumes, fondue de brie", prix: 3.50 },
      { nom: "Supplément sauce", desc: "Poivre, forestière, miel-romarin, bleu, sauce du chef", prix: 2.50 }
    ]
  },
  {
    id: "pates", titre: "Pâtes fraîches", sous: "Tagliatelles maison",
    items: [
      { id: "tagliasaumon", nom: "Tagliatelles au saumon", desc: "Saumon fumé, pesto, citron frais, crème légère.", prix: 19.30 },
      { id: "tagliapoulet", nom: "Tagliatelles au poulet", desc: "Poulet émincé, champignons sautés, sauce crémeuse.", prix: 19.30 }
    ]
  },
  {
    id: "pizzas", titre: "Pizzas", sous: "Toutes nos pizzas font 31 cm", nouveau: true,
    taille: "31 cm",
    halal: true,
    legende: "FDL : mozzarella Fior di Latte (fleur de lait)",
    groupes: [
      {
        titre: "Rossa · base sauce tomate",
        items: [
          { id: "margherita", nom: "Margherita", desc: "Sauce tomate, mozzarella FDL.", prix: 12.50 },
          { id: "bufalina", nom: "Bufalina", desc: "Base tomate, mozzarella di bufala, sauce basilic.", prix: 14.00 },
          { id: "parmigiana", nom: "Parmigiana", desc: "Base tomate, mozzarella FDL, aubergine grillée, tomates cerises confites, basilic, parmesan.", prix: 14.50 },
          { id: "vegetariana", nom: "Vegetariana", desc: "Base tomate, mozzarella FDL, champignons, aubergine, courgette, poivron, filet de roquette, tomates cerises.", prix: 15.00 },
          { id: "calzone", nom: "Calzone", desc: "Base tomate, mozzarella FDL, jambon blanc de dinde, champignons, œuf.", prix: 15.00 },
          { id: "regina", nom: "Regina", desc: "Base tomate, mozzarella FDL, jambon blanc de dinde, champignons, olives.", prix: 15.00 },
          { id: "capricciosa", nom: "Capricciosa", desc: "Base tomate, mozzarella FDL, jambon blanc de dinde, champignons, artichauts, anchois, olives.", prix: 16.50 },
          { id: "salami", nom: "Salami", desc: "Base tomate, mozzarella FDL, salami spianata épicé, olives.", prix: 14.50 },
          { id: "pastrami", nom: "Pastrami", desc: "Base tomate, mozzarella FDL, pastrami posé à la sortie du four, burrata, filet de roquette.", prix: 16.50 },
          { id: "napoletana", nom: "Napoletana", desc: "Base tomate, mozzarella FDL, anchois, olives, câpres.", prix: 14.00 },
          { id: "siciliana", nom: "Siciliana", desc: "Base tomate, mozzarella FDL, thon, oignons, câpres, olives.", prix: 14.50 }
        ]
      },
      {
        titre: "Bianca · base crème fraîche",
        items: [
          { id: "4fromages", nom: "4 Fromages", desc: "Crème fraîche, mozzarella FDL, gorgonzola, parmigiano, provolone.", prix: 15.00 },
          { id: "chevremiel", nom: "Chèvre-miel", desc: "Crème fraîche, mozzarella FDL, chèvre, miel, noix.", prix: 15.00 },
          { id: "blancheneige", nom: "Blanche-Neige", desc: "Crème fraîche, mozzarella FDL, jambon blanc de dinde.", prix: 13.00 },
          { id: "tartiflette", nom: "Tartiflette", desc: "Crème fraîche, mozzarella FDL, lardons de dinde, oignons, pommes de terre, reblochon.", prix: 16.00 },
          { id: "carbonara", nom: "Carbonara", desc: "Crème fraîche, mozzarella FDL, lardons de dinde, parmesan, œuf.", prix: 15.50 },
          { id: "saumon", nom: "Saumon", desc: "Crème fraîche, mozzarella FDL, saumon, noix, persillade, burrata.", prix: 17.50 }
        ]
      }
    ]
  },
  {
    id: "enfant", titre: "Menu enfant", sous: "13,00 €",
    menu: { prix: 13.00, lignes: ["Steak frites ou escalope de poulet panée frites", "1 boule de glace", "1 boisson multifruits"] },
    items: [ { id: "menuenfant", nom: "Menu enfant", desc: "Steak frites ou escalope panée frites · 1 boule de glace · 1 boisson multifruits.", prix: 13.00 } ]
  },
  {
    id: "desserts", titre: "Desserts", sous: "Faits maison",
    items: [
      { id: "creme", nom: "Crème brûlée", desc: "Vanille de Madagascar, sucre roux caramélisé.", prix: 8.10 },
      { id: "micuit", nom: "Mi-cuit au chocolat", desc: "Cœur fondant, glace vanille, chantilly maison.", prix: 8.10 },
      { id: "tiramisu", nom: "Tiramisu du moment", desc: "Selon l'inspiration du chef.", prix: 8.10 },
      { id: "pistache", nom: "Tartelette pistache fusion", desc: "Insert pistache, ganache chocolat blanc vanille, éclats de pistache.", prix: 9.90 },
      { id: "pavlova", nom: "Pavlova framboise-vanille", desc: "Meringue croustillante, crème vanille Bourbon, framboises maison.", prix: 9.90 }
    ]
  },
  {
    id: "glaces", titre: "Coupes glacées", sous: "Glaces & sorbets",
    items: [
      { id: "choco-liegeois", nom: "Chocolat liégeois", desc: "Chocolat, vanille de Madagascar, sauce chocolat, chantilly.", prix: 7.90 },
      { id: "cafe-liegeois", nom: "Café liégeois", desc: "Café arabica, vanille, sauce café, chantilly.", prix: 7.90 },
      { id: "boules", nom: "Composez votre coupe", desc: "Vanille, fraise, chocolat, café · Sorbets framboise, passion, citron.", prix: 2.00, prixTexte: "1 boule 2,00 € · 2 boules 3,80 € · 3 boules 5,70 €", note: "Chantilly +0,50 €" },
      { id: "smarties", nom: "Smarties folies (enfant)", desc: "Glace, Smarties et bonbons.", prix: 2.90 }
    ]
  },
  {
    id: "cocktails", titre: "Cocktails sans alcool", sous: "Créations maison",
    items: [
      { id: "baker", nom: "Joséphine Baker", desc: "Mangue, ananas, crème de coco.", prix: 8.90, tags: ["Signature"] },
      { id: "pinacolada", nom: "Piña colada maison", desc: "Ananas et coco frappés.", prix: 8.90 },
      { id: "mojito", nom: "Virgin mojito classique", desc: "Menthe fraîche, citron vert.", prix: 6.90 },
      { id: "mojitoframb", nom: "Virgin mojito framboise", desc: "", prix: 7.90 },
      { id: "mojitoviolette", nom: "Virgin mojito violette", desc: "", prix: 7.90 },
      { id: "sanfrancisco", nom: "San Francisco", desc: "Pêche, orange, ananas.", prix: 7.50 }
    ]
  },
  {
    id: "boissons", titre: "Boissons", sous: "Softs, eaux & chaud",
    items: [
      { id: "diabolo", nom: "Diabolo", desc: "Menthe, fraise, grenadine, pêche, citron, violette.", prix: 4.90 },
      { id: "indien", nom: "Indien", desc: "Menthe, fraise, grenadine, pêche, citron.", prix: 4.90 },
      { id: "soda", nom: "Sodas", desc: "Coca, Coca Zéro, Coca Cherry, Fanta, Sprite, Orangina, limonade, Schweppes agrumes.", prix: 4.00 },
      { id: "plates", nom: "Boissons plates", desc: "Oasis, Ice Tea, jus d'ananas.", prix: 4.00 },
      { id: "evian", nom: "Evian", desc: "50 cl · 1 L", prix: 4.00, prixTexte: "4,00 € · 4,70 €" },
      { id: "pellegrino", nom: "San Pellegrino", desc: "50 cl · 1 L", prix: 4.00, prixTexte: "4,00 € · 4,70 €" },
      { id: "perrier", nom: "Perrier", desc: "", prix: 4.00 },
      { id: "sirop", nom: "Sirop à l'eau", desc: "Menthe, fraise, grenadine, pêche, citron.", prix: 2.00 },
      { id: "expresso", nom: "Expresso · allongé", desc: "", prix: 2.00, prixTexte: "2,00 € · 2,90 €" },
      { id: "cappuccino", nom: "Cappuccino", desc: "", prix: 3.70 },
      { id: "the", nom: "Thés", desc: "Thé vert, verveine.", prix: 2.90 }
    ]
  }
];

/* utilitaire commun */
window.euro = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };
