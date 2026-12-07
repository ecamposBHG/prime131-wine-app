// Prime 131 — Training Calendar: May 2027, Week 3 lessons.
// Loaded before training-2027-05.js, which links these to the calendar.

const TC_2027_05_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Domus Aurea / Freemark Abbey */
  const wine = {
    id: "tc-2027-05-w3-wine",
    title: "Domus Aurea & Freemark Abbey: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Viña Quebrada de Macul “Domus Aurea”",
        sections: [
          sec("Chile's Eucalyptus Hillside",
            "This is a single, family-owned hillside vineyard on the eastern edge of Santiago, at the foot of the Andes, planted in 1970, decades before Chile's shift toward hillside sites. The fruit was so prized that other top Chilean wineries bought it for years, until the Peña family finally bottled their own wine under this label in 1996.<br><br>The vineyard is lined with eucalyptus trees, and they give the wine its signature minty, mentholated edge, unique to this pocket of the Maipo Valley. Winemaker: Ignacio Recabarren. Cabernet Sauvignon with Petit Verdot, Merlot and Cabernet Franc: cassis, eucalyptus, mint.<br><br><b>Say it:</b> “It's from a family hillside vineyard at the foot of the Andes, planted in 1970. The eucalyptus trees around the vines give it a minty note. Cassis, eucalyptus and mint.”",
            "18oz American Ribeye, Short Rib, Wagyu Skirt Steak.", "Pairs with")
        ]
      },
      {
        title: "Freemark Abbey",
        sections: [
          sec("California's First Female Vintner",
            "Freemark Abbey traces to 1886, when Josephine Tychson, the first female vintner in California, founded it. It's one of Napa's original Cabernet houses, and it was one of only twelve American producers chosen to represent the U.S. in the 1976 Judgment of Paris. Winemaker: Kristy Melton.<br><br>The Sauvignon Blanc is fermented in stainless steel and neutral French oak, oak that no longer gives much flavor, so the focus stays on the fruit's acidity and brightness. Citrus, honeydew melon, peach.<br><br><b>Say it:</b> “It was founded in 1886 by Josephine Tychson, the first female vintner in California. It was in the 1976 Judgment of Paris. This Sauvignon Blanc is bright: citrus, honeydew and peach.”",
            "Grilled Romaine Salad, Fire-Roasted Beets, Prime 131 Chopped Salad.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Where is Domus Aurea's vineyard?",
        ["At the foot of the Andes, near Santiago", "On the coast", "In Patagonia", "In the Atacama"], 0),
      q("What gives Domus Aurea its minty note?",
        ["Eucalyptus trees around the vineyard", "Mint plants", "Oak", "The soil"], 0),
      q("Who founded Freemark Abbey?",
        ["Josephine Tychson", "Robert Mondavi", "Heidi Barrett", "Isabelle Simi"], 0),
      q("What does neutral oak mean?",
        ["Oak that no longer gives much flavor", "New oak", "Oak from Hungary", "No barrel at all"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Glenfiddich 12, 15 & 16 */
  const glenfiddich = {
    id: "tc-2027-05-w3-glenfiddich",
    title: "Glenfiddich 12, 15 & 16",
    category: "Bar",
    chapters: [
      {
        title: "One Family, One Site",
        sections: [
          sec("The House",
            "Glenfiddich has distilled on the same site in Dufftown, in Speyside, since 1886, and the Grant family still owns it. William Grant & Sons began marketing it as a single malt in 1963, when the category barely existed, which is widely credited with starting the single malt industry.")
        ]
      },
      {
        title: "How the Three Differ",
        sections: [
          sec("12yr",
            "A vatting of roughly 90% American ex-bourbon casks and 10% European ex-oloroso sherry casks, aged at least 12 years. 40% ABV. <b>Tastes:</b> pear, green apple, honey, butterscotch."),
          sec("15yr",
            "Made differently: whiskies aged in ex-sherry casks, ex-bourbon casks and “ex-bourbon hybrid” casks (transferred into new oak for several months) go into a giant <b>Solera-style vat</b>, first filled in 1998 and never emptied more than halfway. It then marries a final time in smaller casks before bottling. Because the vat is never fully emptied, there may still be traces of whisky from the original 1998 filling in every bottle. 40% ABV. <b>Tastes:</b> brown sugar, raisin, cinnamon, vanilla."),
          sec("16yr",
            "Aged a step longer than the 12 and 15, matured across a blend of cask types at the same Dufftown distillery. <b>Tastes:</b> vanilla, dried fruit, oak spice, honey."),
          sec("Say It at the Table",
            "“They're all from the same Speyside distillery, family-owned since 1886. The 12 is fresh and fruity, the 15 is richer and has a bit of Solera aging, and the 16 is the most mature of the three.”")
        ]
      }
    ],
    test: [
      q("Where is Glenfiddich?",
        ["Dufftown, Speyside", "Islay", "Skye", "Orkney"], 0),
      q("When did the distillery start?",
        ["1886", "1963", "1998", "1779"], 0),
      q("What happened in 1963?",
        ["It began marketing as a single malt", "It was founded", "It moved", "It was sold"], 0),
      q("What are the casks in Glenfiddich 12?",
        ["About 90% American ex-bourbon and 10% European ex-oloroso", "All sherry", "All new oak", "All wine"], 0),
      q("What is the Glenfiddich 15 aged in?",
        ["A Solera-style vat that's never emptied more than half", "Rum casks", "A single barrel", "A steel tank"], 0),
      q("When was the 15 Solera vat first filled?",
        ["1998", "1886", "2010", "1963"], 0),
      q("Which one is the oldest of the three?",
        ["The 16", "The 12", "The 15", "They're equal"], 0),
      q("Who owns Glenfiddich?",
        ["The Grant family (William Grant & Sons)", "Diageo", "Bacardi", "Suntory"], 0)
    ]
  };

  /* COCKTAILS · Dark 'n' Stormy */
  const stormy = {
    id: "tc-2027-05-w3-cocktail",
    title: "Dark 'n' Stormy: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Dark 'n' Stormy",
        sections: [
          sec("The Build",
            "2 oz dark rum<br>Ginger beer to top<br><br>Built over ice in a highball, with the rum floated on top. Lime wedge."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> two-toned, dark, stormy<br><b>Aroma:</b> molasses, ginger, lime<br><b>Texture:</b> fizzy, bold<br><b>Taste:</b> spicy ginger, rich rum, lime<br><b>Finish:</b> warming, spicy, long"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's rum and ginger beer.”<br><br><b>Painted:</b> “It's dark rum over spicy ginger beer with a squeeze of lime. It looks like a storm cloud in the glass, and it's bold, fizzy and warming.”",
            "A guest who likes ginger beer and wants something bold but easy-drinking.", "Best for"),
          sec("The Trademark",
            "Gosling's Rum trademarked the name “Dark 'n' Stormy.” It's one of the only cocktail names ever protected as a registered trademark.")
        ]
      }
    ],
    test: [
      q("What is the base spirit?",
        ["Dark rum", "White rum", "Whiskey", "Vodka"], 0),
      q("What is it topped with?",
        ["Ginger beer", "Soda", "Cola", "Tonic"], 0),
      q("Who trademarked the name?",
        ["Gosling's Rum", "Bacardi", "Mount Gay", "Appleton"], 0),
      q("Which guest is it for?",
        ["Someone who likes ginger beer and wants something bold", "Someone who wants a sour", "Someone who wants a creamy drink", "Someone who wants a shot"], 0)
    ]
  };

  /* APPETIZERS · Miso Salmon Roll */
  const misoRoll = {
    id: "tc-2027-05-w3-misoroll",
    title: "Miso Salmon Roll: Sweet, Savory and Torched",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Roll With a Surprise Inside",
            "The surprise is <b>kanpyo</b>, shavings of sweet gourd, simmered until soft and savory-sweet. It sits inside with crispy asparagus tempura and creamy avocado. Slices of Scottish salmon go on top, are brushed with truffle oil and torched, and then finished with a teriyaki miso glaze, ponzu and micro greens.",
            "“It's a roll with tempura asparagus, avocado and sweet gourd inside, topped with torched Scottish salmon, truffle oil and a miso glaze.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Roll",
            "Seasoned sushi rice and nori, filled with avocado, kanpyo and tempura asparagus, rolled into 8 pieces. Sliced salmon on top, brushed with truffle oil and torched. Garnished with teriyaki miso sauce, micro greens and ponzu. The teriyaki miso is the same as the black cod marinade."),
          sec("Allergens",
            "Contains fish, garlic, gluten, sesame, soy, alcohol, citrus and vinegar.")
        ]
      }
    ],
    test: [
      q("What is kanpyo?",
        ["Shavings of sweet gourd", "Pickled radish", "Seaweed", "Dried tuna"], 0),
      q("What is the tempura inside the roll?",
        ["Asparagus", "Sweet potato", "Broccoli", "Zucchini"], 0),
      q("What is on top?",
        ["Torched Scottish salmon", "Tuna", "Eel", "Crab"], 0),
      q("What is brushed on the salmon before torching?",
        ["Truffle oil", "Soy", "Wasabi", "Mayo"], 0),
      q("What is the teriyaki miso the same as?",
        ["The black cod marinade", "Eel sauce", "Ponzu", "Spicy mayo"], 0),
      q("How many pieces is the roll?",
        ["8", "6", "4", "10"], 0)
    ]
  };

  /* ENTRÉES · Burger: Selling It */
  const burger = {
    id: "tc-2027-05-w3-burger",
    title: "Prime 131 Burger: Selling It",
    category: "Food",
    chapters: [
      {
        title: "What to Say",
        sections: [
          sec("The Pitch",
            "It's a woodfire-grilled burger: a house-blend prime beef patty on a grilled brioche bun, with grilled veal bacon, American cheese, bib lettuce, tomato and our special sauce. French fries come on the side with ketchup.<br><br>The special sauce is pickles, chili flakes, olive oil, ketchup, Dijon mustard and mayo. The bun and the bacon are grilled too.",
            "“It's a woodfire-grilled prime beef burger on a brioche bun, with veal bacon, American cheese and our special sauce, with fries.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "It's also on the Monday Steak Night menu. Contains chili, mustard, eggs, gluten, dairy and vinegar.",
            "Corazon del Sol, Oberon by the glass.", "Pairs with"),
          sec("Selling Up",
            "Suggest a glass of red with it, from the pairings above, and offer a side to share.")
        ]
      }
    ],
    test: [
      q("What kind of bun is it?",
        ["Grilled brioche", "Sesame", "Pretzel", "Potato"], 0),
      q("What kind of bacon?",
        ["Veal bacon", "Pork bacon", "Turkey bacon", "Beef jerky"], 0),
      q("What cheese is on it?",
        ["American cheese", "Cheddar", "Gruyère", "Blue"], 0),
      q("What is in the special sauce?",
        ["Pickles, chili flakes, ketchup, Dijon and mayo", "Mayo and horseradish", "BBQ and mustard", "Truffle and aioli"], 0),
      q("How is it cooked?",
        ["On the wood fire", "Fried", "Pan seared", "Baked"], 0),
      q("Which glass pours pair with it?",
        ["Corazon del Sol and Oberon", "Ruffino and Emmolo", "Stag's Leap and Miraval", "Flowers and Benton-Lane"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Black Forest: Pairing It */
  const blackForest = {
    id: "tc-2027-05-w3-blackforest",
    title: "Black Forest: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Dessert",
        sections: [
          sec("Cherries, Chocolate and Kirsch",
            "Black Forest cake is a German classic named for the Black Forest region, and it's built on three flavors: chocolate, cherries and kirsch, a cherry brandy. Ours is a composed dessert: cocoa cake soaked in kirsch syrup, layered with vanilla chantilly and amarena cherries, frozen, cut into blocks and wrapped in white chocolate mousse. It's coated in a chocolate shell and garnished with fresh cherries, chocolate corals and powdered sugar.<br><br>Contains dairy, eggs, gluten and alcohol."),
        ]
      },
      {
        title: "What to Pour",
        sections: [
          sec("The Match",
            "Cherry and dark chocolate want a dessert wine with dark fruit and enough sweetness. Warre's “Warrior Reserve” Port has blackberry, plum and dark chocolate, so it echoes the dessert directly. The Sandeman 20-Year Tawny's fig, almond and caramel is a softer, nuttier match."),
          sec("Say It at the Table",
            "“It's chocolate, cherry and kirsch, so I'd try the Warre's Port: it's blackberry and dark chocolate. If you want something softer, the Tawny is caramel and almond.”")
        ]
      }
    ],
    test: [
      q("What is kirsch?",
        ["A cherry brandy", "A chocolate liqueur", "A wine", "A syrup"], 0),
      q("What soaks the cocoa cake?",
        ["Kirsch syrup", "Rum", "Coffee", "Cream"], 0),
      q("What wraps the cake?",
        ["White chocolate mousse", "Ganache", "Fondant", "Caramel"], 0),
      q("Which Port echoes the dessert's dark fruit and chocolate?",
        ["Warre's Warrior Reserve", "Sandeman 20 Tawny", "Kracher", "Prosecco"], 0),
      q("What are amarena cherries?",
        ["Cherries in syrup", "Dried cherries", "Fresh cherries", "Cherry jam"], 0),
      q("Which allergen is in it?",
        ["Alcohol", "Shellfish", "Fish", "Peanuts"], 0)
    ]
  };

  return [wine, glenfiddich, stormy, misoRoll, burger, blackForest];
})();
