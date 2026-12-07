// Prime 131 — Training Calendar: February 2027, Week 2 lessons.
// Loaded before training-2027-02.js, which links these to the calendar.

const TC_2027_02_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Nicolas Feuillatte Rosé / Lallier Série R */
  const wine = {
    id: "tc-2027-02-w2-wine",
    title: "Nicolas Feuillatte Rosé & Lallier “Série R”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Nicolas Feuillatte Rosé Brut",
        sections: [
          sec("A Cooperative of Growers",
            "Nicolas Feuillatte is the youngest of the major Champagne houses, founded in 1976, and it has been France's best-selling Champagne brand since 2010. It's built on a cooperative model: about 5,000 individual growers who farm around 2,100 hectares. Henri Macquart began organizing the growers in 1972 to solve a surplus-harvest storage problem, and entrepreneur Nicolas Feuillatte lent his name to the result.<br><br>The fruit comes from 11 of Champagne's 17 Grand Cru villages. Chief winemaker: Guillaume Roffiaen. Pinot Noir, Chardonnay and Pinot Meunier: red berry, cherry, citrus.<br><br><b>Say it:</b> “It's a cooperative of about 5,000 growers, and it's the best-selling Champagne in France. This is the rosé: red berry, cherry and citrus, very joyful.”",
            "Jumbo Lump Mini Crab Cakes, Yellowtail Carpaccio, Tuna Tartare.", "Pairs with")
        ]
      },
      {
        title: "Lallier “Série R”",
        sections: [
          sec("A Grand Cru Village Since Roman Times",
            "René Lallier founded the house in 1906 in Aÿ, one of only 17 Grand Cru villages in Champagne. Aÿ's winemaking goes back to the Gallo-Roman era, and the writer Pliny the Elder mentioned it. The house is now part of the Campari Group, led by Dominique Demarville, who was formerly chef de cave at Veuve Clicquot.<br><br>Série R is 56% Pinot Noir and 44% Chardonnay. The Pinot Noir comes mainly from the Montagne de Reims and the Côte des Bar, and the Chardonnay mostly from the Côte des Blancs. Ripe fruit, acacia flower, white fruit.<br><br><b>Say it:</b> “It's from Aÿ, a Grand Cru village that was making wine in Roman times. The winemaker came from Veuve Clicquot. Fresh and intense: ripe fruit, acacia, white fruit.”",
            "East Coast Oysters, Jumbo Lump Mini Crab Cakes, Hotate.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many growers are in the Nicolas Feuillatte cooperative?",
        ["About 5,000", "About 50", "About 500", "About 50,000"], 0),
      q("Since when has Nicolas Feuillatte been France's best-selling Champagne brand?",
        ["2010", "1976", "1906", "2020"], 0),
      q("What village is Lallier based in?",
        ["Aÿ", "Épernay", "Reims", "Avize"], 0),
      q("What are the two grapes in Série R?",
        ["Pinot Noir and Chardonnay", "Chardonnay and Meunier", "Pinot Noir and Meunier", "Chardonnay only"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Scotch: Speyside */
  const speyside = {
    id: "tc-2027-02-w2-speyside",
    title: "Scotch: Speyside",
    category: "Bar",
    chapters: [
      {
        title: "Scotch, Briefly",
        sections: [
          sec("What Single Malt Means",
            "Single malt Scotch is made at one distillery from malted barley, then aged in oak. Scotland is divided into regions, and the region gives a general idea of the style. Each bottle on our list is different, so we go one by one."),
          sec("Speyside",
            "Speyside is in the north of Scotland and is the heart of single malt. The whiskies here are generally fruity and honeyed, not smoky. Three on our list:")
        ]
      },
      {
        title: "Speyside on Our List",
        sections: [
          sec("Glenfiddich 12yr",
            "Dufftown, on the same site since 1886 and still owned by the Grant family. It's a vatting of roughly 90% American ex-bourbon casks and 10% European ex-oloroso sherry casks, aged at least 12 years. 40% ABV. In 1963 William Grant & Sons began marketing Glenfiddich as a single malt, when the category barely existed commercially. <b>Tastes:</b> pear, green apple, honey, butterscotch."),
          sec("The Glenlivet 12yr",
            "One of the first distilleries licensed after the 1823 Excise Act. Double matured: first in ex-bourbon American oak, then in ex-oloroso European oak, at least 12 years total. 40% ABV. <b>Tastes:</b> green apple, citrus, vanilla, sherry."),
          sec("Cragganmore 12yr",
            "Founded in 1869 by John Smith, who had worked at Macallan and Glenlivet. It uses flat-topped spirit stills, not the usual swan-neck shape, and European larch washbacks that hold fermentation heat, for a heavier, more complex Speyside style. It's a main malt in Johnnie Walker Black Label. 40% ABV. <b>Tastes:</b> heather, stone fruit, smoked almond, peppery spice.")
        ]
      }
    ],
    test: [
      q("What does single malt mean?",
        ["Made at one distillery from malted barley", "Made from one cask", "Made from one grain only, any grain", "A blend of distilleries"], 0),
      q("How does Speyside whisky generally taste?",
        ["Fruity and honeyed, not smoky", "Heavily peated", "Briny and medicinal", "Sweet like rum"], 0),
      q("What has Glenfiddich 12 been credited with?",
        ["Starting the single malt industry by marketing it in 1963", "Inventing blended Scotch", "Being the first peated whisky", "The oldest distillery"], 0),
      q("What are the casks in Glenfiddich 12?",
        ["Mostly ex-bourbon, with some ex-oloroso sherry", "All sherry", "All new oak", "All wine casks"], 0),
      q("What does Glenlivet 12 mean by double matured?",
        ["Ex-bourbon American oak, then ex-oloroso European oak", "Distilled twice", "Aged twice as long", "Two barrels blended"], 0),
      q("Which distillery uses flat-topped stills and larch washbacks?",
        ["Cragganmore", "Glenlivet", "Glenfiddich", "Macallan"], 0),
      q("Which famous blend uses Cragganmore as a main malt?",
        ["Johnnie Walker Black Label", "Chivas Regal", "Dewar's", "Monkey Shoulder"], 0),
      q("What is the ABV of these three 12-year Speysides?",
        ["40%", "50%", "46%", "43%"], 0)
    ]
  };

  /* COCKTAILS · French 75 */
  const f75 = {
    id: "tc-2027-02-w2-cocktail",
    title: "French 75: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the French 75",
        sections: [
          sec("The Build",
            "1 oz gin<br>½ oz fresh lemon juice<br>½ oz simple syrup<br>Champagne to top<br><br>Gin, lemon and syrup are shaken with ice and strained into a flute, then topped with Champagne. Lemon twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale gold, bubbly<br><b>Aroma:</b> lemon, floral<br><b>Texture:</b> sparkling, light, crisp<br><b>Taste:</b> citrus, bright, floral<br><b>Finish:</b> dry, clean, lively"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a gin and Champagne drink.”<br><br><b>Painted:</b> “It's a classic: gin and fresh lemon, topped with Champagne. It's bright, floral and bubbly, and it feels like a celebration in a glass.”",
            "A celebratory, elegant choice, similar in energy to the Golden 'B' on the house list.", "Best for"),
          sec("The Name",
            "It's named after the powerful French 75mm field gun from World War I, supposedly because of how hard the drink was said to hit.")
        ]
      }
    ],
    test: [
      q("What is it topped with?",
        ["Champagne", "Soda", "Tonic", "Prosecco"], 0),
      q("What is the base spirit?",
        ["Gin", "Vodka", "Rum", "Whiskey"], 0),
      q("What glass does it come in?",
        ["Champagne flute", "Rocks", "Coupe", "Highball"], 0),
      q("What is it named after?",
        ["The French 75mm field gun from World War I", "A Paris address", "A racehorse", "A year"], 0)
    ]
  };

  /* APPETIZERS · Crunchy Spicy Tuna Roll */
  const tunaRoll = {
    id: "tc-2027-02-w2-tunaroll",
    title: "Crunchy Spicy Tuna Roll: Where the Crunch Comes From",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Crunch, Heat and Cream",
            "This roll is built around contrast. Soft tuna with heat, creamy avocado, and a crunch from <b>tama arare</b>, small crunchy rice crackers made from glutinous rice, with sweet soy. <b>Kaiware</b> is radish sprout, a peppery green garnish.",
            "“It's spicy tuna with avocado and crunchy rice pearls inside, finished with spicy mayo and a sweet soy glaze.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Roll",
            "Sushi rice and sesame on nori, with tuna mix, tama arare, avocado and kaiware inside. Cut into 8 pieces and finished with spicy mayo and eel sauce."),
          sec("The Tuna Mix",
            "Tuna, scallions, shallots, kimchi sauce, yuzu juice, eel sauce, ponzu and sriracha. The spicy mayo is Japanese mayo with togarashi, sesame oil, chili oil, ponzu, yuzu juice and salt. Eel sauce is soy, sugar, mirin and starch."),
          sec("Allergens",
            "Contains fish, onion, chili, citrus, soy and sesame. Eggs can be removed.")
        ]
      }
    ],
    test: [
      q("What gives the roll its crunch?",
        ["Tama arare", "Fried onion", "Tempura flakes", "Panko"], 0),
      q("What is kaiware?",
        ["Radish sprouts", "Seaweed", "Cucumber", "Pickled ginger"], 0),
      q("How many pieces is the roll?",
        ["8", "6", "10", "12"], 0),
      q("What is on top?",
        ["Spicy mayo and eel sauce", "Wasabi and ginger", "Ponzu only", "Caviar"], 0),
      q("What is in the tuna mix besides tuna?",
        ["Scallions, shallots, kimchi sauce, yuzu, ponzu, sriracha", "Cream cheese", "Mango", "Cucumber and crab"], 0),
      q("Which allergen is in it?",
        ["Fish", "Dairy", "Nuts", "Shellfish"], 0)
    ]
  };

  /* ENTRÉES · American Tenderloin: The Cut */
  const tenderloin = {
    id: "tc-2027-02-w2-tenderloin",
    title: "8oz American Tenderloin: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Tenderloin, American Wagyu",
            "The tenderloin is the muscle that sits along the backbone and does very little work, which is why it's the most tender cut. Ours is American Wagyu from Snake River Farms, gold grade, so you get that tenderness with the marbling Wagyu is known for.<br><br>It's the Wagyu version of the filet. The Classics filet is the plain tenderloin; this one carries more fat inside the meat.",
            "“It's the most tender cut, from American Wagyu, so it's soft and also richer than a regular filet.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire",
            "Seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses the wood: post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side."),
          sec("Say It at the Table",
            "“It's our American Wagyu tenderloin, 8 ounces, cooked over live wood. You choose the wood, and it comes with roasted garlic.”")
        ]
      }
    ],
    test: [
      q("Where is the tenderloin on the animal?",
        ["Along the backbone", "The shoulder", "The belly", "The leg"], 0),
      q("Why is it so tender?",
        ["The muscle does very little work", "It's aged longest", "It's pounded", "It's marinated"], 0),
      q("Which farm does the beef come from?",
        ["Snake River Farms", "Creekstone", "Kagawa", "Greater Omaha"], 0),
      q("What size is it?",
        ["8 oz", "12 oz", "16 oz", "4 oz"], 0),
      q("What is brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Olive oil", "Soy"], 0),
      q("What is the side garnish?",
        ["Garlic confit", "Béarnaise", "Chimichurri", "Truffle butter"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Chimichurri */
  const chimi = {
    id: "tc-2027-02-w2-chimichurri",
    title: "Chimichurri: The Green Sauce for Steak",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Argentina's Steak Sauce",
            "Chimichurri is the classic steak sauce of Argentina: fresh herbs, vinegar, oil and chili. It's raw, bright and sharp, made to cut through the richness of grilled beef. Where steak sauce is dark and sweet, chimichurri is green and tangy.",
            "“It's Argentina's steak sauce: fresh herbs, vinegar and chili, bright enough to cut through the richness of the beef.”", "Say it")
        ]
      },
      {
        title: "Ours",
        sections: [
          sec("What's in It",
            "Parsley, cilantro, capers, red wine vinegar, salt, toasted chili flakes, black pepper and sunflower oil. All mixed together and served at room temperature. It's a great condiment for steaks and chicken."),
          sec("Allergens",
            "Contains vinegar and chili.",
            "Any steak, and the Marinated Chicken.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Which country is chimichurri from?",
        ["Argentina", "Mexico", "Spain", "Peru"], 0),
      q("What is the base of the sauce?",
        ["Fresh herbs, vinegar and oil", "Tomato", "Cream", "Mayonnaise"], 0),
      q("Which two herbs are in ours?",
        ["Parsley and cilantro", "Basil and mint", "Thyme and sage", "Dill and tarragon"], 0),
      q("What do the capers add?",
        ["A briny, tangy bite", "Sweetness", "Smoke", "Creaminess"], 0),
      q("How is it served?",
        ["At room temperature", "Hot", "Frozen", "Warm in butter"], 0),
      q("What does it pair with besides steak?",
        ["Chicken", "Desserts", "Oysters", "Sushi"], 0)
    ]
  };

  return [wine, speyside, f75, tunaRoll, tenderloin, chimi];
})();
