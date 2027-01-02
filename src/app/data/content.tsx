import type { ReactNode } from "react";

// ================================================
// Données site - Mode "pré-ouverture"
// - Tout ton contenu original est conservé en commentaire.
// - La version "DRAFT" affiche des placeholders publics.
// - Les "Infos pratiques" RESTENT actives.
// ================================================

export type Cocktail = {
  name: string;
  notes: string;
  price: number;
  happyHourPrice?: number;
};
export type CocktailSection = { title: string; subtitle?: string; items: Cocktail[] };

export type BeerItem = {
  name: string;
  style?: string;
  price?: number;
  sizeCl?: number;
  happyHourPrice?: number;
  byGlass?: number;
  glassCl?: number;
  happyHourByGlass?: number;
  pint?: number;
  pintCl?: number;
  happyHourPint?: number;
};


export type SoftItem = {
  name: string;
  price: number;
  sizeCl: number;
  notes?: string;
  happyHourPrice?: number;
};

// ================================================
// SOFTS
// ================================================

export const SOFTS: SoftItem[] = [
  // {
  //   name: "Rooibos Bio glacé maison",
  //   notes: "fruit de la passion, fève de tonka, baie de Jamaïque",
  //   price: 5,
  //   sizeCl: 30,
  // },
  // {
  //   name: "Limonade maison",
  //   notes: "Gingembre, citron, menthe",
  //   price: 4.5,
  //   sizeCl: 30,
  // },
  // { name: "Ninkasi - Ginger Ale Bio", price: 5, sizeCl: 25 },
    { name: "Ninkasi Tonic", price: 5, sizeCl: 25 },
    { 
  name: "ChariTea - Mate Bio",
  price: 5,
  sizeCl: 33,
},
  {
    name: "Uma - Orangeade Bio",
    price: 6,
    sizeCl: 33,
  },
  {
    name: "Uma - Ginger Beer Bio",
    price: 6,
    sizeCl: 33,
  },
  {
    name: "JNPR - Tonic Bio",
    notes: "sans sucres, sans édulcorant",
    price: 6,
    sizeCl: 33,
  },
  { name: "Archipel - Kombucha Framboise Bio", price: 6.5, sizeCl: 33 },
    {
    name: "Schorles - Groseille ou Cassis Bio",
    price: 6.5,
    sizeCl: 33,
  },
  //     {
  //   name: "Océan 52 - Eau minérale pétillante",
  //   price: 3.5,
  //   sizeCl: 33,
  // },
    {
  name: "Pink Sun -  bière sans alcool",
  notes: "West coast IPA - 0,3%",
  price: 7,
  sizeCl: 33,
},
];

// ================================================
// BEERS
// ================================================

export const BEERS: BeerItem[] = [
  // === PRESSION (2 lignes) ===
  {
    name: "La Débauche - Pils",
    style: "Pilsner — 4.8%",
    byGlass: 4,
    glassCl: 25,
    pint: 7,
    pintCl: 50,
    happyHourPint: 6,
  },
  {
    name: "La Débauche Alma - Session IPA",
    style: "Session IPA — 4,5%",
    byGlass: 4.5,
    glassCl: 25,
    pint: 8.5,
    pintCl: 50,
  },

  // === CANETTE (1 ligne) ===
  // {
  //   name: "Fauve - Pic Flamboyant (canette)",
  //   style: "Sour aux fruits tropicaux — 5%",
  //   price: 7.5,
  //   sizeCl: 33,
  // },
  //   {
  //   name: "Fauve - Rejaillir le feu (canette)",
  //   style: "Neipa — 6,2%",
  //   price: 7.5,
  //   sizeCl: 33,
  // },  
  
    {
    name: "Fauve - Rouge soleil (canette)",
    style: "Pastry sour fruits rouges — 6%",
    price: 7.5,
    sizeCl: 33,
  },
  {
    name: "Fauve - Garde à vous (canette)",
    style: "Bière de garde ambrée — 6.5%",
    price: 7.5,
    sizeCl: 33,
  },
  {
  name: "Azimut - Blanche Lime Basilic (canette)",
  style: "Blanche au citron et basilic — 4,5%",
  price: 8.5,
  sizeCl: 44,
},
  {
  name: "Pink Sun - sans alcool ",
  style: "West coast ipa — 0,3%",
  price: 7,
  sizeCl: 33,
},

            {
  name: "Fils de pomme -  Cidre",
  style: "Cidre Brut — 5.5%",

        price: 7,
        sizeCl: 33,
},

            {
  name: "Fils de pomme - Poiré",
  style: "Le poiré — 3.5%",

        price: 7,
        sizeCl: 33,
},
];

// // Affichage public – Carte mixologie
export const MIXO_SECTIONS: CocktailSection[] = [
  {
    title: "Léger",
    subtitle: "( 2 à 3 cl d’alcool )",
    items: [
      {
        name: "Été perdu",
        notes:
          "Frais, exotique — Rhum, Rooibos glacé, fruit de la passion, fêve de tonka & citron.",
        price: 9,
        happyHourPrice: 8,

      },
      // {
      //   name: "Haïku",
      //   notes: "Doux, floral — Umeshu, liqueur cuir lointain, citron & eau pétillante.",
      //   price: 10,
      // },

// {      name: "Saudade",
//                    notes:
//                              "Floral, légèrement amer — Porto blanc, Suze, citron & émulsifiant.",
//                                      price: 10,
//                                            },
      //       {
      //   name: "Pedro y Palomino",
      //   notes:
      //     "Tannique, pétillant —  Xérès oloroso, mirabelle, super vin & ginger beer.",
      //   price: 11,
      // },
                  {
        name: "Jaÿsinia",
        notes:
          "Floral, pétillant — Fleur de sureau, bergamote, prosecco, eau pétillante, eau de fleur d'oranger",
        price: 11,
      },
    ],
  },
  {
    title: "Modéré",
    subtitle: "( 4 à 5 cl d’alcool )",
    items: [
            {
        name: "Marie-Antoinette",
        notes:
          "Doux, enveloppant — Vodka, sirop d’hibiscus aux épices douces & verveine glacée.",
        price: 12,
        happyHourPrice: 11,
      },
                  {
        name: "Road 83 Baby",
        notes:
          "Frais, boisé, épicé — Bourbon, sirop d'érable, BBQ bitters & eau pétillante.",
        price: 13,
        happyHourPrice: 12,
      },
                  {
        name: "Huayna Picchu",
        notes:
          "Soyeux, profond — Pisco, fino, vermouth rouge.",
        price: 12,
      },
      //       {
      //   name: "Mushu",
      //   notes:
      //     "Frais, végétal — Vodka, liqueur de pandan, sirop de wasabi, coriandre & citron.",
      //   price: 12,
      // },
//             {
//   name: "Coldbrew martini",
//   notes:
//     "Gourmand — Vodka, liqueur de café, café extrait à froid du Guatemala.",
//   price: 12,
// },
//       {
//   name: "Rivage épicé",
//   notes:
//     "Doux, profond — Rhum Tidal Spice, thé noir, sucre de canne, poivre sansho & Memphis BBQ.",
//   price: 13,
// },
      {
  name: "Sexy nana",
  notes:
    "Gourmand, exotique — Vodka, liqueur de pandan, ananas, vanille, citron & prosecco.",
  price: 13,
},
      {
        name: "Épine verte",
        notes:
          "Végétal, acidulé — Mezcal, poivron vert, cacahuète, citron & épices Jamaican jerk.",
        price: 13,
      },
      {
        name: "Fumée d’Amalfi",
        notes: "Fumé, amer — Gin, lapsang souchong, pamplemousse, Cynar & citron.",
        price: 13,
      },
      // {
      //   name: "Back to the roots",
      //   notes:
      //     "Herbacé, acidulé — Gin, mastika, citron, sucre de canne, thym & émulsifiant.",
      //   price: 13,
      // },
    ],
  },
  {
    title: "Puissant",
    subtitle: "( 5 à 7 cl d’alcool )",
    items: [
      {
  name: "Ame Negroni",
  notes: "Fumé, amer — Mezcal au café, vermouth rouge & campari.",
  price: 13,
},
      // {
      //   name: "Hanami",
      //   notes: "Puissant, patissier — Calvados, umeshu, vermouth, teinture de prunes et écorses du sishuan & orange bitter.",
      //   price: 13,
      // },
      // {
      //   name: "Tramonto a Capri",
      //   notes: "Onctueux, floral — Grappa, citron vert, sucre de canne & émulsifiant.",
      //   price: 14,
      // },
      // {
      //   name: "Vent des Caraïbes",
      //   notes:
      //     "Exotique, acidulé — Rhum ananas, rhum des Caraïbes, citron vert, sucre de canne & sel.",
      //   price: 14,
      // },
            {
        name: "Ong-bak",
        notes:
          "Herbacé, acidulé — Rhum agricole thaïlandais, basilic thaï, citron vert, sucre de canne & sel.",
        price: 14,
      },
      // {
      //   name: "Grain sauvage",
      //   notes:
      //     "Umami, épicé — Whisky de malt & de seigle, sirop de sarrasin & curry, Abbotts bitters.",
      //   price: 13,
      // },
      {
        name: "L’Ombre du Noyer",
        notes: "Boisé, oxydatif — Whisky, whisky tourbé, vermouth, amontillado, liqueur Denoix.",
        price: 16,
      },
    ],
  },
  {
    title: "Omakase",
    subtitle: "( Sur mesure )",
    items: [
      {
        name: "Omakase",
        notes:
          "Une création personnalisée, respectueuse de vos souhaits, fondée sur le savoir-faire de la maison.",
        price: 15,
      },
    ],
  },
  {
    title: "Sans alcool",
    subtitle: "( 0 cl d’alcool )",
    items: [
      {
        name: "Latitude Gingembre",
        notes:
          "Exotique, épicé — Gingembre, curry de Madras, fruit de la passion, citron, eau pétillante, sel",
        price: 8,
        happyHourPrice: 7,
      },
            {
        name: "Poire défendue",
        notes:
          "Gourmand, fruité — Thé vert glacé au jasmin, purée de poire, thym",
        price: 8,
        happyHourPrice: 7,
      },
      // {
      //   name: "Aube Italienne",
      //   notes: "Amer, pétillant — BTR (amer sans alcool), tonic, agrumes",
      //   price: 6,
      // },
      {
        name: "Paprika Tonic",
        notes: "Frais, végétal — Poivron vert, paprika, tonic, citron",
        price: 8,
        happyHourPrice: 7,
      },
      {
        name: "Éclat d’Automne",
        notes:
          "Gourmand, épicé — Osco rouge, sirop d’hibiscus aux épices douces, verveine glacée",
        price: 8,
        happyHourPrice: 7,
      },
    ],
  },
];

// ================================================
// WINES
// ================================================

export type WineItem = {
  name: string;
  domain?: string;
  region?: string;
  grapes?: string; // cépage(s)
  notes?: string; // notes aromatiques
  byGlass?: number; // prix au verre (nombre, ex: 6.5)
  glassCl?: number; // volume du verre en cL (ex: 12)
  bottle?: number; // prix bouteille
  bottleCl?: number; // volume bouteille en cL (ex: 75)
};

export type WineSection = { title: string; items: WineItem[] };

export const WINES: WineSection[] = [
  {
    title: "Blanc engagés",
    items: [
      {
        name: "Les Pierres Dorées",
        domain: "Dom. des Prévelières",
        region: "Beaujolais -",
        grapes: "100% chardonnay",
        notes: "Solaire et végétal : agrumes, poire",
        byGlass: 6,
        glassCl: 12,
        bottle: 29,
        bottleCl: 75,
      },
      // {
      //   name: "Entre ciel et terre",
      //   domain: "dom. Prapin",
      //   region: "Coteaux-du-Lyonnais - VDF",
      //   grapes: "100% chardonnay",
      //   notes: "Fruité et minéral : pêche, ananas",
      //   byGlass: 6.5,
      //   glassCl: 12,
      //   bottle: 33,
      //   bottleCl: 75,
      // },
      {
        name: "Recto Verso",
        domain: "dom. Accoles",
        region: "Ardèche -",
        grapes: "grenache, clairette rose & blanche",
        notes: "Riche et hors-normes : violette, mentholé",
        byGlass: 7,
        glassCl: 12,
        bottle: 34,
        bottleCl: 75,
      },

            {
        name: "Le p'tit chenin",
        domain: "dom. de la Garrelière",
        region: "Loire",
        grapes: "100% chardonnay",
        notes: "Frais, acidulé : zest de citron, yuzu",
        bottle: 32,
        bottleCl: 75,
      },
      //             {
      //   name: "Pente des coutis",
      //   domain: "Dom. Colin",
      //   region: "Loire -",
      //   grapes: "100% chenin",
      //   notes: "Doux & fruité : pêche de vigne",
      //   bottle: 38,
      //   bottleCl: 75,
      // },
            {
  name: "Le blanc de la Mariée",
  domain: "dom. dom. de la Garrelière",
  region: "Loire",
  grapes: "100% sauvignon blanc",
  notes: "Minéral et fruité : fruit exotique, abricot",
  bottle: 36,
  bottleCl: 75,
},
//       {
//   name: "Le Grand Frais",
//   domain: "dom. Hautes Noëlles",
//   region: "Loire - AOP Gros Plant du Pays Nantais",
//   grapes: "100% folle blanche",
//   notes: "Vif et floral : fleurs blanches, citron, salin",
//   bottle: 28,
//   bottleCl: 75,
// },
      // {
      //   name: "4 Faïsses",
      //   domain: "dom. Accoles",
      //   region: "Ardèche -",
      //   grapes: "100% chardonnay",
      //   notes: "Frais et généreux : poire, fleurs blanches",
      //   bottle: 36,
      //   bottleCl: 75,
      // },
      {
        name: "Fronteira blanc",
        domain: "Clot de l’Oum",
        region: "Ariège",
        grapes: "carignan blanc & gris, macabeu, lledoner pellut, mourvèdre",
        notes: "Complexe et frais : fleurs, agrume, minéral",
        bottle: 37,
        bottleCl: 75,
      },
      {
  name: "Zephyr",
  domain: "dom. Hautes Noëlles",
  region: "Loire - Muscadet Côtes de Grandlieu",
  grapes: "100% melon de Bourgogne",
  notes: "Complexe et minéral : fruits blancs, amande, salin",
  bottle: 38,
  bottleCl: 75,
},
      // {
      //   name: "Les cerisiers",
      //   domain: "dom. Prapin",
      //   region: "Coteaux-du-Lyonnais",
      //   grapes: "100% chardonnay",
      //   notes: "Chaleureux et fruité : boisé, fruits exotiques, beurre",
      //   bottle: 36,
      //   bottleCl: 75,
      // },
    ],
  },
  {
    title: "Rouge engagés",
    items: [
      //       {
      //   name: "L’envol du milan noir",
      //   domain: "dom. Prapin",
      //   region: "Coteaux-du-Lyonnais -",
      //   grapes: "100% gamaret",
      //   notes: "Velouté et fruité : cassis, verveine",
      //   // byGlass: 6.5,
      //   // glassCl: 12,
      //   bottle: 32,
      //   bottleCl: 75,
      // },
                              {
        name: "Aux saules",
        domain: "Cosima Bassouls",
        region: "Beaujolais -",
        grapes: "100% gamay",
        notes: "Léger et profond : violette, herbacé",
        byGlass: 7,
        glassCl: 12,
        bottle: 35,
        bottleCl: 75,
      },
                  {
        name: "Le tigre",
        domain: "Château des adouzes",
        region: "Languedoc -",
        grapes: "Faugères AOP - carignan, grenache Noir, syrah",
        notes: "Intense et racé :  fruits noirs mûrs, épices douces, poivre noir",
        byGlass: 6,
        glassCl: 12,
        bottle: 30,
        bottleCl: 75,
      },

      //             {
      //   name: "Entre Copains",
      //   domain: "dom. Prapin",
      //   region: "Coteaux-du-Lyonnais -",
      //   grapes: "100% gamay",
      //   notes: "Léger et fruité : framboise, fraise",
      //   //         byGlass: 6,
      //   // glassCl: 12,
      //   bottle: 29,
      //   bottleCl: 75,
      // },
            {
        name: "Les toto",
        domain: "Clot de l’Oum",
        region: "Ariège -",
        grapes: "Côtes catalanes 100% syrah",
        notes: "Léger, fruité, floral : violette, cassis, épices",
                        // byGlass: 7,
                //         glassCl: 12,
        bottle: 29,
        bottleCl: 75,
      },
      //             {
      //   name: "Aux vergers",
      //   domain: "Cosima Bassouls",
      //   region: "Beaujolais -",
      //   grapes: "100% gamay",
      //   notes: "Léger et profond : violette, herbacé",
      //   byGlass: 7,
      //   glassCl: 12,
      //   bottle: 35,
      //   bottleCl: 75,
      // },
      //             {
      //   name: "Espoir d’y vin",
      //   domain: "dom. Prapin",
      //   region: "Coteaux-du-Lyonnais -",
      //   grapes: "100% syrah",
      //   notes: "Fruité et épicé : fruits rouges, poivre, menthol",
      //   glassCl: 12,
      //   bottle: 35,
      //   bottleCl: 75,
      // },
                        {
        name: "La parade des faucons",
        domain: "dom. Prapin",
        region: "Coteaux-du-Lyonnais -",
        grapes: "100% syrah",
        notes: "Riche et épicé : fruits très mûrs, poivre, menthol",
        glassCl: 12,
        bottle: 35,
        bottleCl: 75,
      },

                        {
        name: "Bel Soula",
        domain: "dom. Balansa",
        region: "Corbières, Languedoc -",
        grapes: "Carignan, grenache, syrah",
        notes: "Structuré et fruité : tanins fins, fraîcheur, garrigue, épices",
        bottle: 35,
        bottleCl: 75,
      },
//       {
//   name: "Les Coulaires",
//   domain: "Domaine Vendome",
//   region: "Crozes-Hermitage",
//   grapes: "100% syrah",
//   notes: "Frais et épicé : mûre, violette, poivre noir",
//   byGlass: 8.5,
//   glassCl: 12,
//   bottle: 52,
//   bottleCl: 75,
// },
      {
        name: "Compagnie des papillons",
        domain: "Clot de l’Oum",
        region: "Ariège -",
        grapes: "carignan, syrah, grenache",
        notes: "Épicé et fruité : violette, framboise",
                        // byGlass: 7,
                        //         glassCl: 12,
        bottle: 34,
        bottleCl: 75,
      },
      {
  name: "Pichao",
  domain: "Clot de l’Oum",
  region: "Ariège - IGP Côtes Catalanes -",
  grapes: "100% syrah",
  notes: "Hors-norme et épicé : fruits noirs, lard fumé, poivre",
  bottle: 44,
  bottleCl: 75,
},
    ],
  },
  {
    title: "Rosé / Orange engagés",
    items: [
      {
        name: "Gamay Rosé",
        domain: "Dom. des Prévelières",
        region: "Beaujolais -",
        grapes: "100% Gamay",
        // notes: "Aromatique et ample : fruits exotiques, pêche, abricot",
        // byGlass: 5.5,
        // glassCl: 12,
        bottle: 25,
        bottleCl: 75,
      },
          {
        name: "Aux innocents les mains pleines",
        domain: "Dom. de Bon Augure",
        region: "Pays d'Hérault -",
        grapes: "chardonnay, sauvignon, grenache gris,",
        notes: "Original, salin : foin, épices, abricot",
        bottle: 31,
        bottleCl: 75,
      },
      //       {
      //   name: "Solis Lumen Rosé",
      //   domain: "Dom. Montrose",
      //   region: "IGP Pays d'Oc -",
      //   grapes: "80% Grenache, 20% Cinsualt",
      //   notes: "Frais et fruité : fruits rouges, agrumes",
      //   // byGlass: 5,
      //   // glassCl: 12,
      //   bottle: 24,
      //   bottleCl: 75,
      // },
    ],
  },
  {
    title: "Pétillant",
    items: [
      {
        name: "Prosecco La donna geli Extra Dry",
        region: "Italie",
        byGlass: 7,
        glassCl: 12,
        bottle: 35,
        bottleCl: 75,
      },
      {
        name: "Extra brut",
        domain: "Dom. Mittnacht frères",
        region: "Alsace - Crémant d'Alsace",
        grapes: "100% pinot noir",
        notes: "Complexe et bulle fine : pomme, poire",
        bottle: 42,
        bottleCl: 75,
      },
            {
  name: "Pétillant Naturel - Holograppe",
  domain: "Dom. Balansa",
  region: "Languedoc -",
  grapes: "carignan blanc, carignan gris",
  notes: "Tendu et salin : agrumes, pomme fraîche, finale iodée",
  bottle: 44,
  bottleCl: 75,
},
    ],
  },
];

// ================================================
// BRUT_FOOD
// ================================================

export const BRUT_FOOD: { title: string; items: { name: string; price: number }[] } = {
  title: "Brut Food",
  items: [
    { name: "Olives verte d’Italie / Kalamata", price: 5 },
    { name: "Artichauts alla Romana", price: 6 },
    // { name: "Salade de courgette coréenne (oi muchim)", price: 6 },
    { name: "Houmous de petits pois et amandes, betterave multicolores", price: 8 },
    { name: "Croquettes de choux-fleurs au paprika, crème sweet & sour", price: 10 },
    // { name: "Croquettes de scamorza, tomates anciennes, harissa maison", price: 12 },
    { name: "Saucisse laotienne à la citronnelle", price: 9.5 },
    { name: "Brillat savarin & noix", price: 8 },
      { name: "Saint-marcelin rôti, miel, noix & gochugaru", price: 9 },
    // { name: "Tomme de brebis basque", price: 8.5 },
    // { name: "Burrata des Pouilles, pesto végétal aux graines de tournesol", price: 10 },
    { name: "Sprats légèrement fumés ( cousin de la sardine )", price: 9.5 },
    // { name: "Terrine de campagne & pickles", price: 9 },
    // { name: "Saucisson de bellota", price: 10 },
    // { name: "Jambon Serrano Gran Reserva", price: 10 },
        // { name: "Lomo Serrano Reserva", price: 11 },
    { name: "Jambon Basque Duroc 30 mois d’affinage", price: 12 },
    // { name: "Dessert à boire alcoolisé", price: 13 },
        // { name: "Bûche vanille, framboise, croustillant praliné aux amandes", price: 8 },

    // { name: "Le dessert d'Olmé", price: 6.5 },
  ],
};
// ================================================
// INFOS PRATIQUES (ACTIF - NON MODIFIÉ)
// ================================================

export type InfosContent = {
  heading: string;
  address: string[];
  opening: string[];
  contact: string[];
  groups: ReactNode;
  terraces: string;
  reservation: ReactNode;
};

export const INFOS: InfosContent = {
  heading: "Infos, réservation",
  address: ["15 rue montesquieu", "69007 LYON"],
  opening: ["Mardi - Mercredi → 17h30 - 00h", "Jeudi - Samedi → 17h30 - 01h"],
  contact: ["contact@olmebar.com", "07 50 95 25 35"],
 groups: (
  <>
    Un espace dédié pour vos évènements (anniversaire, afterwork, pot de départ, pot de thèse, vernissage ...). Privatisation
    possible sur demande par mail sur{" "}
    <a
      href="mailto:contact@olmebar.com"
      className="underline underline-offset-4 decoration-o-green/40 hover:decoration-o-green"
    >
      contact@olmebar.com
    </a>
    .
  </>
),

  terraces: "Dès mars, deux terrasses cosy pour profiter de l’extérieur ou de l'intérieur climatisé.",
  reservation: (
      <>
    La réservation n’est pas obligatoire, mais recommandée par{" "}
    <a
      href="https://reservation.laddition.com/booking/olm%C3%A9#/date"
      target="_blank"
      rel="noreferrer"
      className="underline underline-offset-4 decoration-o-green/40 hover:decoration-o-green"
    >
      <strong>ici</strong>
    </a>
    .
  </>
  ),
};

// ================================================
// TABS (ACTIF)
// ================================================

export const TABS = [
  { id: "mixologie", idx: 1, label: "Mixologie", color: "red" as const },
  { id: "vins", idx: 2, label: "Vins, bières & softs", color: "sand" as const },
  { id: "food", idx: 3, label: "Brut Food", color: "cream" as const },
  { id: "infos", idx: 4, label: "Infos, Réserver", color: "blue" as const },
];
