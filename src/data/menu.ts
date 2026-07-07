export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  details?: string[]; // for brunches or items with complex compositions
  pieces?: number; // for chicken items
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "plats-senegalais",
    name: "Plats Sénégalais",
    description: "Nos spécialités traditionnelles sénégalaises riches en saveurs.",
    items: [
      { id: "tiebou-diene", name: "Tiebou Diène", price: 6000, description: "Le plat national sénégalais : riz rouge mijoté aux épices, accompagné de poisson farci (sea bream) et de légumes braisés (manioc, carotte, aubergine, chou)." },
      { id: "yassa-poulet", name: "Yassa Poulet", price: 7000, description: "Poulet mariné grillé, servi avec une sauce aux oignons caramélisés au citron et à la moutarde, accompagné de riz blanc." },
      { id: "yassa-poisson", name: "Yassa Poissons", price: 7000, description: "Poisson grillé mariné, servi avec sa sauce onctueuse aux oignons citronnés et riz blanc parfumé." },
      { id: "c-bon", name: "C'Bon", price: 8000, description: "Un délicieux plat signature composé de grillades de viande tendre ou de poisson avec un accompagnement au choix." },
      { id: "dakhine", name: "Dakhine", price: 5000, description: "Mijoté traditionnel crémeux de riz et de viande (ou poisson) avec de la pâte d'arachide et des épices locales." },
      { id: "mborokhe", name: "Mborokhé (Saka Saka)", price: 6000, description: "Sauce à base de feuilles de manioc pilées, d'huile de palme et de morceaux de viande ou poisson, accompagnée de riz." },
      { id: "soupe-kandia", name: "Soupe Kandia", price: 6000, description: "Sauce onctueuse de gombos et d'huile de palme garnie de fruits de mer et de viande de bœuf, servie avec du riz blanc." },
      { id: "paella", name: "Paella Sénégalaise", price: 8000, description: "Notre version revisitée de la paella espagnole aux influences locales, généreusement garnie de fruits de mer et d'épices." }
    ]
  },
  {
    id: "fast-food",
    name: "Fast Food (Poulet & Burgers)",
    description: "Burgers gourmets, chawarmas croustillants et seaux de poulet frit à partager.",
    items: [
      { id: "chicken-pass-4", name: "Chicken Pass + Frite Mayo Ketchup", price: 5000, pieces: 4, description: "4 morceaux de poulet frit croustillant servis avec une portion généreuse de frites dorées, sauce mayonnaise et ketchup." },
      { id: "big-pass-pass", name: "Le Big Pass Pass (Combo)", price: 10500, pieces: 9, description: "Seau de 9 pièces de poulet frit croustillant servi avec frites, mayonnaise, ketchup, plus 1 boisson rafraîchissante et 1 burger classique offert." },
      { id: "prestige-big-pass", name: "Le Prestige Big Pass Pass", price: 12000, pieces: 9, description: "Le combo ultime : 9 pièces de poulet frit, 1 burger gourmand, 1 Chawarma garni, 2 boissons au choix et frites croustillantes." },
      { id: "chicken-burger-double", name: "Chicken Burger Double", price: 3500, description: "Double steak de poulet croustillant avec tranches de fromage fondu, laitue fraîche, tomate et sauce maison dans un pain brioché moelleux." },
      { id: "big-chawarma", name: "Big Chawarma", price: 4000, description: "Pain libanais enroulé garni de viande ou poulet mariné émincé, tomates, oignons, frites intérieures et sauce ail ou sésame gourmande." },
      { id: "cuisse-poulet", name: "Cuisse de poulet + Frite Mayo Ketchup", price: 2000, pieces: 1, description: "Une belle cuisse de poulet dorée et croustillante, servie avec frites dorées et sauces mayo-ketchup." },
      { id: "aile-poulet", name: "L'aile de Poulet + Frite Mayo Ketchup", price: 1000, pieces: 1, description: "Aile de poulet croustillante épicée, accompagnée de frites croustillantes et sauces." },
      { id: "dos-poulet", name: "Dos de poulet + Frite Mayo Ketchup", price: 1000, pieces: 1, description: "Morceau de dos de poulet frit assaisonné, servi avec frites dorées et sauces." }
    ]
  },
  {
    id: "pizzas",
    name: "Pizzas",
    description: "Nos pizzas artisanales cuites au four, généreusement garnies.",
    items: [
      { id: "pizza-reine", name: "Pizza Reine", price: 7000, description: "Sauce tomate, jambon, fromage, champignons." },
      { id: "pizza-fruits-de-mer", name: "Pizza Fruits de Mer", price: 8000, description: "Crevettes, calamar, sauce tomate, fromage, olives noires, oignons, poivrons verts et rouges." },
      { id: "pizza-exotique-poulet", name: "Pizza Exotique au Poulet Grillé", price: 8000, description: "Poulet grillé, sauce tomate, fromage, olives noires, ananas, oignons, poivrons verts et rouges." },
      { id: "pizza-margherita", name: "Pizza Margherita", price: 6000, description: "Sauce tomate, fromage, olives noires, basilic frais." },
      { id: "pizza-orientale", name: "Pizza Orientale", price: 8000, description: "Viande hachée, sauce tomate, fromage, olives, poivrons verts, jaunes et rouges, oignons." }
    ]
  },
  {
    id: "salades",
    name: "Salades Gourmandes",
    description: "Salades fraîches et équilibrées, préparées à la minute.",
    items: [
      { id: "salade-cesar", name: "Salade César", price: 5000, description: "Salade verte croquante, morceaux de poulet grillé tendre, tomates cerises, fromage râpé, croûtons croustillants, œufs durs et sauce César maison." },
      { id: "salade-nicoise", name: "Salade Niçoise", price: 5000, description: "Lit de salade verte, thon à l'huile, olives noires, pommes de terre fondantes, tomates, haricots verts croquants, œufs durs, et vinaigrette légère." },
      { id: "salade-composee", name: "Salade Composée", price: 5000, description: "Mélange frais : salade verte, carottes râpées, cornichons, tomates, betterave, œufs durs, maïs doux, olives vertes, sauce vinaigrette et mayonnaise." },
      { id: "salade-vegetarienne", name: "Salade Végétarienne", price: 5000, description: "Un régal sain : salade verte croquante, carottes râpées, tomates fraîches, maïs doux, concombres juteux et pommes de terre." },
      { id: "salade-vegetale", name: "Salade Végétale", price: 5000, description: "Mélange croquant de radis émincés, carottes, tomates fraîches, salade verte, concombres, oignons et olives vertes, arrosé d'huile d'olive." },
      { id: "salade-mixe", name: "Salade Mixte", price: 5000, description: "Salade verte, carottes et navets coupés en macédoine fine, œufs durs, maïs doux et sauce vinaigrette traditionnelle." },
      { id: "salade-exotique-crevette", name: "Salade Exotique au Crevette", price: 6000, description: "Salade verte avec morceaux de pommes vertes acidulées, ananas juteux, carottes râpées, tomates, concombres, olives, surmontée de crevettes marinées." },
      { id: "salade-cocktail-mer", name: "Salade Cocktail Fruits de Mer", price: 7000, description: "Mélange raffiné : salade verte, crevettes sautées, calamar tendre, poulpe frais mariné au citron, carottes râpées, concombre et tomates." },
      { id: "salade-pecheurs", name: "Salade du Pêcheur", price: 7000, description: "Salade verte croquante surmontée d'un délicieux tartare de lotte, carottes, tomates, le tout relevé d'une sauce parfumée au citron vert." }
    ]
  },
  {
    id: "brunch",
    name: "Brunch Spécial",
    description: "Des formules brunch complètes pour réveiller vos matins.",
    items: [
      {
        id: "brunch-solo",
        name: "Brunch Solo",
        price: 10000,
        description: "Formule brunch complète pour une personne.",
        details: [
          "Café ou Thé au choix",
          "Salade fraîche",
          "Tacos garni",
          "Thiakry (dessert de mil traditionnel)",
          "Croissant croustillant",
          "Crêpes au Nutella",
          "Pancake moelleux",
          "Yaourt nature",
          "Jus naturel de fruits frais",
          "Eau Minérale PM (Petite)",
          "Salade de fruits frais"
        ]
      },
      {
        id: "brunch-duo",
        name: "Brunch Duo",
        price: 20000,
        description: "Formule brunch généreuse à partager à deux.",
        details: [
          "2 Cafés ou Thés au choix",
          "Thiakry traditionnel",
          "Salade fraîche",
          "Tacos",
          "Croissants",
          "Crêpes au Nutella",
          "Pancake moelleux",
          "Yaourt nature",
          "Jus naturel",
          "Salade de fruits",
          "Eau Minérale GM (Grande)"
        ]
      },
      {
        id: "brunch-trio",
        name: "Brunch Trio",
        price: 25000,
        description: "Formule brunch de groupe pour trois personnes. Option d'ajouter des personnes supplémentaires.",
        details: [
          "3 Cafés ou Thés",
          "Tacos garnis",
          "Crêpes au Nutella",
          "Pancakes",
          "Croissants",
          "Thiakry traditionnel",
          "Yaourt nature",
          "Jus naturel",
          "Eau Minérale GM (Grande)",
          "+5 000 F par personne supplémentaire"
        ]
      }
    ]
  },
  {
    id: "cocktails",
    name: "Cocktails",
    description: "Une sélection de cocktails fruités et rafraîchissants pour toutes vos envies.",
    items: [
      { id: "citron-presse", name: "Citron Pressé", price: 3000 },
      { id: "jus-orange", name: "Jus D'orange Pressé", price: 3000 },
      { id: "jus-pamplemousse", name: "Jus De Pamplemousse Pressé", price: 3000 },
      { id: "diablo-menthe", name: "Diablo Menthe", price: 3000 },
      { id: "mojito-classique", name: "Mojito Classique", price: 3000 },
      { id: "mojito-passion", name: "Mojito Passion", price: 3000 },
      { id: "mojito-pasteque", name: "Mojito Pastèque", price: 3000 },
      { id: "mojito-kiwi", name: "Mojito Kiwi", price: 3000 },
      { id: "diablo-fraise", name: "Diablo Fraise", price: 3000 },
      { id: "diablo-mangue", name: "Diablo Mangue", price: 3000 },
      { id: "orange-ananas", name: "Orange Ananas", price: 3000 },
      { id: "cocktail-ananas", name: "Cocktail Ananas", price: 3000 },
      { id: "pasteque-citron", name: "Pastèque Citron", price: 3000 },
      { id: "orange-clem-ananas", name: "Orange Clémentine Ananas", price: 3000 },
      { id: "menthe-au-lait", name: "Menthe Au Lait", price: 3000 },
      { id: "passion-orange", name: "Passion Orange", price: 3000 },
      { id: "madd-passion", name: "Madd Passion", price: 3000 }
    ]
  },
  {
    id: "milk-shakes",
    name: "Milk-Shakes",
    description: "Des milkshakes onctueux et crémeux, préparés à la demande.",
    items: [
      { id: "shake-choc-cafe", name: "Chocolat café glacé", price: 3000 },
      { id: "shake-choc-banane", name: "Chocolat lait banane", price: 3000 },
      { id: "shake-corossol-banane", name: "Lait corossol banane", price: 3000 },
      { id: "shake-vanille-banane", name: "Lait glacé vanille banane", price: 3000 },
      { id: "shake-fraise", name: "Fraise lait", price: 3000 },
      { id: "shake-vanille-cookie", name: "Vanille cookies lait", price: 3000 },
      { id: "shake-oreo-choc-banane", name: "Oreo chocolat lait banane", price: 3000 },
      { id: "shake-exotique-coco", name: "Exotique lait de coco vanille sucre de canne", price: 3000 }
    ]
  },
  {
    id: "smoothies",
    name: "Smoothies",
    description: "Mélanges de fruits frais mixés pour un plein de vitamines.",
    items: [
      { id: "smoothie-coco", name: "Noix de coco", price: 3000 },
      { id: "smoothie-fraise-mangue-banane", name: "Fraise mangue banane", price: 3000 },
      { id: "smoothie-ananas-mangue-papaye", name: "Ananas mangue papaye", price: 3000 },
      { id: "smoothie-mangue-banane-orange-ananas", name: "Mangue banane orange ananas", price: 3000 },
      { id: "smoothie-mangue-melon", name: "Mangue melon", price: 3000 },
      { id: "smoothie-bouye-corossol", name: "Bouye corossol", price: 3000 },
      { id: "smoothie-mangue-corossol", name: "Mangue corossol", price: 3000 },
      { id: "smoothie-ananas-banane", name: "Ananas banane", price: 3000 },
      { id: "smoothie-melon-orange", name: "Melon Orange", price: 3000 },
      { id: "smoothie-melon-passion", name: "Melon passion", price: 3000 },
      { id: "smoothie-coco-raisin-banane", name: "Lait de coco raisin banane", price: 3000 },
      { id: "smoothie-banane-pommes", name: "Banane pommes", price: 3000 },
      { id: "smoothie-kiwi-orange", name: "Kiwi Orange", price: 3000 },
      { id: "smoothie-fraise-kiwi", name: "Fraise kiwi", price: 3000 }
    ]
  },
  {
    id: "detox",
    name: "Boissons Détox",
    description: "Des élixirs sains à base de légumes et d'herbes pour purifier le corps.",
    items: [
      { id: "detox-carotte-citron-gingembre", name: "Carottes citron gingembre", price: 3000 },
      { id: "detox-jus-carottes", name: "Jus de carottes", price: 3000 },
      { id: "detox-moringa-gingembre-citron", name: "Moringa gingembre citron", price: 3000 },
      { id: "detox-concombre-epinard-menthe", name: "Concombre épinard Menthe", price: 3000 },
      { id: "detox-jus-concombre", name: "Jus de Concombre", price: 3000 },
      { id: "detox-tomate-citron", name: "Tomate citron", price: 3000 },
      { id: "detox-passion-orange-citron", name: "Passion Orange citron", price: 3000 },
      { id: "detox-amande-miel-datte", name: "Amande miel Datte lait", price: 3000 },
      { id: "detox-souchet-datte", name: "Souchet lait Datte", price: 3000 }
    ]
  },
  {
    id: "jus-locaux",
    name: "Jus Locaux",
    description: "Jus traditionnels ouest-africains faits maison.",
    items: [
      { id: "bissap-rouge", name: "Bissap rouge", price: 1000, description: "Infusion de fleurs d'hibiscus rouge, rafraîchissante et parfumée." },
      { id: "bissap-blanc-ananas", name: "Bissap blanc ananas", price: 1500, description: "Infusion de fleurs d'hibiscus blanc mariée au jus d'ananas frais." },
      { id: "bouye", name: "Bouye", price: 1500, description: "Jus traditionnel à base de pain de singe (fruit du baobab), crémeux et acidulé." },
      { id: "ditakh", name: "Ditakh", price: 1500, description: "Jus rafraîchissant extrait du fruit du ditax sauvage." },
      { id: "madd-jus", name: "Madd", price: 1500, description: "Jus de madd, fruit sauvage acidulé et sucré." },
      { id: "sirop-classique", name: "Sirop", price: 2500 },
      { id: "sirop-gingembre-citron", name: "Sirop gingembre citron", price: 2500 },
      { id: "sirop-fraise-lait", name: "Sirop fraise lait", price: 2500 },
      { id: "sirop-menthe-lait", name: "Sirop menthe lait", price: 2500 },
      { id: "sirop-passion-lait", name: "Sirop passion lait", price: 2500 },
      { id: "sirop-framboise-lait", name: "Sirop framboise lait", price: 2500 },
      { id: "sirop-grenadine-lait", name: "Sirop grenadine lait", price: 2500 },
      { id: "sirop-orange-ananas", name: "Sirop orange ananas", price: 2500 },
      { id: "expresso-glace", name: "Expresso glacé", price: 3000 },
      { id: "expresso-tonic", name: "Expresso tonic", price: 3000 },
      { id: "expresso-coca", name: "Expresso coca", price: 3000 },
      { id: "expresso-lait-glace", name: "Expresso lait glacé", price: 3000 },
      { id: "expresso-caramel", name: "Expresso caramel", price: 3000 },
      { id: "expresso-pistache", name: "Expresso pistache", price: 3000 },
      { id: "expresso-menthe", name: "Expresso menthe", price: 3000 },
      { id: "expresso-agrume", name: "Expresso agrume", price: 3000 }
    ]
  },
  {
    id: "boissons-chaudes",
    name: "Boissons Chaudes",
    description: "Cafés, thés et chocolats chauds pour accompagner vos repas.",
    items: [
      { id: "cafe-court", name: "Café Expresso Court", price: 1000 },
      { id: "cafe-long", name: "Café Expresso Long", price: 1500 },
      { id: "cafe-lait", name: "Café Expresso + Lait", price: 2000 },
      { id: "the-vert", name: "Thé Vert", price: 1000 },
      { id: "chocolat-chaud", name: "Chocolat Chaud", price: 1500 },
      { id: "ataya", name: "Ataya", price: 500, description: "Thé à la menthe sénégalais traditionnel servi en trois étapes de brassage mousseux." }
    ]
  }
];

// Map specific menu item IDs to high-quality images
export const itemImageMap: Record<string, string> = {
  // Plats Sénégalais
  "tiebou-diene": "/images/plats-senegalais/tiebou-dienesf1.png",
  "yassa-poulet": "/images/plats-senegalais/yassa-pouletsf1.png",
  "yassa-poisson": "/images/plats-senegalais/yassa-poisson1.png",
  "c-bon": "/images/plats-senegalais/c-bon1.png",
  "dakhine": "/images/plats-senegalais/dakhine1.png",
  "mborokhe": "/images/plats-senegalais/mborokhe1.png",
  "soupe-kandia": "/images/plats-senegalais/soupe-kandia1.png",
  "paella": "/images/plats-senegalais/paella-senegalaise1.png",
  // Fast Food
  "chicken-pass-4": "/images/fast-food/chicken-pass.png",
  "big-pass-pass": "/images/fast-food/big-pass-pass1.png",
  "prestige-big-pass": "/images/fast-food/prestige-big-pass1.png",
  "chicken-burger-double": "/images/fast-food/chicken-burger-double1.png",
  "big-chawarma": "/images/fast-food/big-chawarma1.png",
  "cuisse-poulet": "/images/fast-food/cuisse-poulet1.png",
  "aile-poulet": "/images/fast-food/aile-poulet2.png",
  "dos-poulet": "/images/fast-food/dos-poulet1.png",
  // Salades
  "salade-cesar": "/images/salades/salade-cesar1.png",
  "salade-nicoise": "/images/salades/salade_nicoise.png",
  "salade-composee": "/images/salades/salade-composee1.png",
  "salade-vegetarienne": "/images/salades/salade-vegetarienne1.png",
  "salade-vegetale": "/images/salades/salade-vegetarienne1.png",
  "salade-mixe": "/images/salades/salade_mixte.png",
  "salade-exotique-crevette": "/images/salades/salade_exotique_crevette.png",
  "salade-cocktail-mer": "/images/salades/salade_cocktail_fruits_mer.png",
  "salade-pecheurs": "/images/salades/salade_pecheur.png",
  // Pizzas
  "pizza-reine": "/images/pizzas/pizza-reine1.png",
  "pizza-fruits-de-mer": "/images/pizzas/pizza-fruits-de-mer1.png",
  "pizza-exotique-poulet": "/images/pizzas/pizza-exotique-poulet1.png",
  "pizza-margherita": "/images/pizzas/pizza-margherita1.png",
  "pizza-orientale": "/images/pizzas/pizza-orientale1.png",
  // Brunch
  "brunch-solo": "/images/brunch/brunch-solo.jpg",
  "brunch-duo": "/images/brunch/brunch-duo.jpg",
  "brunch-trio": "/images/brunch/brunch-trio.jpg",
  // Boissons
  "citron-presse": "/images/boissons/jus-cocktails/citron-presse.png",
  "jus-orange": "/images/boissons/jus-cocktails/orange-presse.png",
  "jus-pamplemousse": "/images/boissons/jus-cocktails/pamplemousse-presse.png",
  "diablo-menthe": "/images/boissons/jus-cocktails/menth.png",
  "mojito-classique": "/images/boissons/jus-cocktails/mojitho-classique.png",
  "mojito-passion": "/images/boissons/jus-cocktails/229fe8f010f6d84d254ed479a7322e24-removebg-preview.png",
  "mojito-pasteque": "/images/boissons/jus-cocktails/mojito-pastheque.png",
  "mojito-kiwi": "/images/boissons/jus-cocktails/mojito-kiwi.png",
  "diablo-fraise": "/images/boissons/jus-cocktails/diablo-fraise.png",
  "diablo-mangue": "/images/boissons/jus-cocktails/diablo-mangue.png",
  "orange-ananas": "/images/boissons/jus-cocktails/orange-annana.png",
  "cocktail-ananas": "/images/boissons/jus-cocktails/cocktail-annana.png",
  "pasteque-citron": "/images/boissons/jus-cocktails/e585d4211bb043d1f753956d872c89bd-removebg-preview.png",
  "orange-clem-ananas": "/images/boissons/jus-cocktails/clementine-annana.png",
  "menthe-au-lait": "/images/boissons/jus-cocktails/menth-lait.png",
  "passion-orange": "/images/boissons/jus-cocktails/passion-orange.png",
  "madd-passion": "/images/boissons/jus-cocktails/madd.png",
  // Milk-Shakes
  "shake-choc-cafe": "/images/boissons/mil-shakes/chocolat-cafe.png",
  "shake-choc-banane": "/images/boissons/mil-shakes/chocolat-banane.png",
  "shake-corossol-banane": "/images/boissons/mil-shakes/lait-banane.png",
  "shake-vanille-banane": "/images/boissons/mil-shakes/vanille-banane.png",
  "shake-fraise": "/images/boissons/mil-shakes/fraise-lait.png",
  "shake-vanille-cookie": "/images/boissons/mil-shakes/vanille-cookies-lait.png",
  "shake-oreo-choc-banane": "/images/boissons/mil-shakes/oreo-chocolat-lait.png",
  "shake-exotique-coco": "/images/boissons/mil-shakes/exotique.png",
  // Smoothies
  "smoothie-coco": "/images/boissons/smoothies/noix-coco.png",
  "smoothie-fraise-mangue-banane": "/images/boissons/smoothies/fraise-mangue-banane.png",
  "smoothie-ananas-mangue-papaye": "/images/boissons/smoothies/anana-mangue-papaye.png",
  "smoothie-mangue-banane-orange-ananas": "/images/boissons/smoothies/mangue-banane-orange-ananas.png",
  "smoothie-mangue-melon": "/images/boissons/smoothies/mangue-melon.png",
  "smoothie-bouye-corossol": "/images/boissons/smoothies/bouye.png",
  "smoothie-mangue-corossol": "/images/boissons/smoothies/mangue-carossol.png",
  "smoothie-ananas-banane": "/images/boissons/smoothies/anana-banane.png",
  "smoothie-melon-orange": "/images/boissons/smoothies/melon-orange.png",
  "smoothie-melon-passion": "/images/boissons/smoothies/melon-passion.png",
  "smoothie-coco-raisin-banane": "/images/boissons/smoothies/lait-coco-raisin.png",
  "smoothie-banane-pommes": "/images/boissons/smoothies/banane-pomme.png",
  "smoothie-kiwi-orange": "/images/boissons/smoothies/kiwi-orange.png",
  "smoothie-fraise-kiwi": "/images/boissons/smoothies/kiwi-fraise.png",
  // Detox
  "detox-carotte-citron-gingembre": "/images/boissons/detox/carottes-citron-gingembre.png",
  "detox-jus-carottes": "/images/boissons/detox/jus-carotte.png",
  "detox-moringa-gingembre-citron": "/images/boissons/detox/moringa-gingembre-citron.png",
  "detox-concombre-epinard-menthe": "/images/boissons/detox/comcombre-epinard-menth.png",
  "detox-jus-concombre": "/images/boissons/detox/jus-concombre.png",
  "detox-tomate-citron": "/images/boissons/detox/tomate-citron.png",
  "detox-passion-orange-citron": "/images/boissons/detox/passion-orange-citron.png",
  "detox-amande-miel-datte": "/images/boissons/detox/amamde-miel-datte-lait.png",
  "detox-souchet-datte": "/images/boissons/detox/souchet-lait-datte.png",
  // Jus Locaux
  "bissap-rouge": "/images/boissons/jus-locaux/bisap-rouge.png",
  "bissap-blanc-ananas": "/images/boissons/jus-locaux/bissap-blanc.png",
  "bouye": "/images/boissons/jus-locaux/bouye.png",
  "ditakh": "/images/boissons/jus-locaux/ditakh.png",
  "madd-jus": "/images/boissons/jus-locaux/madd.png",
  "sirop-classique": "/images/boissons/jus-locaux/sirop.png",
  "sirop-gingembre-citron": "/images/boissons/jus-locaux/sirop-gngembre-citron.png",
  "sirop-fraise-lait": "/images/boissons/jus-locaux/sirop-fraise-lait.png",
  "sirop-menthe-lait": "/images/boissons/jus-locaux/sirop-menth-lait.png",
  "sirop-passion-lait": "/images/boissons/jus-locaux/sirop-passion-lait.png",
  "sirop-framboise-lait": "/images/boissons/jus-locaux/sirop-framboise.png",
  "sirop-grenadine-lait": "/images/boissons/jus-locaux/sirop-grenadine-lait.png",
  "sirop-orange-ananas": "/images/boissons/jus-locaux/sirop-orange-anana.png",
  "expresso-glace": "/images/boissons/jus-locaux/expesso-glace.png",
  "expresso-tonic": "/images/boissons/jus-locaux/expresso-tonic.png",
  "expresso-coca": "/images/boissons/jus-locaux/expresso-coca.png",
  "expresso-lait-glace": "/images/boissons/jus-locaux/expresso-lait-glace.png",
  "expresso-caramel": "/images/boissons/jus-locaux/expresso-caramel.png",
  "expresso-pistache": "/images/boissons/jus-locaux/expresso-pistache.png",
  "expresso-menthe": "/images/boissons/jus-locaux/expresso-menth.png",
  "expresso-agrume": "/images/boissons/jus-locaux/expresso-agrume.png",
  // Chauds
  "cafe-court": "/images/boissons/chauds/cafe-expresso-court.png",
  "cafe-long": "/images/boissons/chauds/cafe-expresso-long.png",
  "cafe-lait": "/images/boissons/chauds/cafe-expresso-lait.png",
  "the-vert": "/images/boissons/chauds/the-vert.png",
  "chocolat-chaud": "/images/boissons/chauds/chocolat-chaud.png",
  "ataya": "/images/boissons/chauds/ataya.png",
};

// Helper to resolve image URL for any menu item
export const getItemImage = (itemId: string): string => {
  if (itemImageMap[itemId]) {
    return itemImageMap[itemId];
  }

  // Fallbacks based on category/ID prefixes
  if (itemId.includes("pizza")) return "/images/pizzas/pizza-reine.png";
  if (itemId.includes("burger") || itemId.includes("chawarma") || itemId.includes("chicken") || itemId.includes("poulet")) return "/images/fast-food/chicken-pass-4.png";
  if (itemId.includes("salade")) return "/images/salades/salade-cesar1.png";
  if (itemId.includes("brunch")) return "/images/brunch/brunch-solo.jpg";

  if (itemId.includes("mojito") || itemId.includes("cocktail") || itemId.includes("jus") || itemId.includes("orange") || itemId.includes("citron")) return "/images/boissons/jus-cocktails/mojitho-classique.png";
  if (itemId.includes("shake")) return "/images/boissons/mil-shakes/lait-banane.png";
  if (itemId.includes("smoothie")) return "/images/boissons/smoothies/fraise-mangue-banane.png";
  if (itemId.includes("detox")) return "/images/boissons/detox/jus-concombre.png";
  if (itemId.includes("ataya") || itemId.includes("cafe") || itemId.includes("the")) return "/images/boissons/chauds/ataya.png";

  return "/images/plats-senegalais/yassa-poulet.png"; // general fallback
};
