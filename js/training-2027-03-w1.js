// Prime 131 — Training Calendar: March 2027, Week 1 lessons.
// Loaded before training-2027-03.js, which links these to the calendar.

const TC_2027_03_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Grace Family Reliquus / Mason */
  const wine = {
    id: "tc-2027-03-w1-wine",
    title: "Grace Family “Reliquus” & Mason Sauvignon Blanc: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Grace Family Vineyards “Reliquus”",
        sections: [
          sec("A Station Wagon Full of Grapes",
            "In 1978, Dick and Ann Grace's first harvest was picked by family and friends and driven to Caymus Winery in the back of a station wagon. Charlie Wagner tasted the fruit and insisted it be bottled on its own. That's widely seen as the start of the modern cult Cabernet movement in Napa. Grace Family was also the first American winery to use the word “family” in its name.<br><br>The vineyard is just a few acres on a St. Helena hillside, farmed without pesticides since the start. Over the decades the wines were guided by Heidi Barrett and Randy Dunn. The winemaker is Helen Keplinger. 100% Cabernet Sauvignon: blackberry, cassis, violet.<br><br><b>Say it:</b> “The first harvest was driven to Caymus in a station wagon, and Charlie Wagner said bottle it on its own. That's the start of Napa's cult Cabernets. Blackberry, cassis and violet.”",
            "Australian Tomahawk, 18oz American Ribeye, Chicken Fried Lobster.", "Pairs with")
        ]
      },
      {
        title: "Mason Sauvignon Blanc",
        sections: [
          sec("A Pioneer of Napa Sauvignon Blanc",
            "Randy Mason has spent over 40 years focused almost entirely on Sauvignon Blanc. Before starting his own label in 1993, he managed vineyards for Chappellet and spent 14 years as head winemaker at Lakespring Winery. The cellar approach is minimalist, and the fruit is built around the Yount Mill Vineyard in Yountville, so the grapes do most of the talking.<br><br>This wine has landed on Wine Spectator's Top 100 of the Year, at #57. Grapefruit, gooseberry, fig.<br><br><b>Say it:</b> “Randy Mason has made Sauvignon Blanc for over 40 years, and this one made Wine Spectator's Top 100. Grapefruit, gooseberry and fig.”",
            "Fried Shishitos, Edamame, Grilled Asparagus.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How did Grace Family's first harvest get to Caymus?",
        ["In the back of a station wagon", "By train", "By helicopter", "In a truck"], 0),
      q("What is Grace Family's distinction in its name?",
        ["First American winery to use “family” in its name", "Oldest winery in Napa", "Largest winery", "First organic winery"], 0),
      q("Who is the winemaker at Mason Cellars?",
        ["Randy Mason", "Helen Keplinger", "Jenny Wagner", "Heidi Barrett"], 0),
      q("What year did Randy Mason start his own label?",
        ["1993", "1978", "2010", "1950"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Scotch Blends */
  const blends = {
    id: "tc-2027-03-w1-blends",
    title: "Scotch Blends",
    category: "Bar",
    chapters: [
      {
        title: "What a Blend Is",
        sections: [
          sec("Malt and Grain",
            "A single malt comes from one distillery. A blended Scotch combines malt whisky from several distilleries with grain whisky, and the blender's job is to make the same taste every year. That's why blends are usually softer and more consistent than single malts. Blended malt, like Monkey Shoulder, blends only malts.")
        ]
      },
      {
        title: "Blends on Our List",
        sections: [
          sec("Buchanan's 12yr",
            "Blends malt and grain whiskies to a soft, citrus-and-honey house style. James Buchanan, the founder, was Canadian-born, which was unusual among the major Scotch blending houses. Positioned as an accessible entry into blended Scotch. 40% ABV. <b>Tastes:</b> citrus, honey, orange, dark chocolate."),
          sec("Dewar's White Label",
            "Built around Aberfeldy single malt, which is owned by the same company, and nearly all of Aberfeldy goes into this blend. The signature step is double aging: the components are blended, then rested together a second time in oak casks before bottling. No age statement, 40% ABV. <b>Tastes:</b> honey, vanilla, light smoke, dried fruit."),
          sec("Monkey Shoulder",
            "A blended malt: three Speyside single malts from distilleries owned by William Grant & Sons, Glenfiddich, Balvenie and Kininvie, matured in first-fill ex-bourbon casks. The name refers to an old injury: maltmen who spent hours turning malted barley by hand with a wooden shovel (a “schiel”) could end up with a drooping shoulder. No age statement, 40% ABV. <b>Tastes:</b> zesty orange, vanilla, honey, spiced oak.")
        ]
      }
    ],
    test: [
      q("What is in a blended Scotch?",
        ["Malt whisky from several distilleries plus grain whisky", "Only one distillery's malt", "Only grain whisky", "Only peated malt"], 0),
      q("What is a blended malt?",
        ["A blend of single malts only", "A blend of malt and grain", "A single malt", "A flavored whisky"], 0),
      q("What is Dewar's signature technique?",
        ["Double aging", "Peat smoking", "Triple distillation", "Sherry finishing"], 0),
      q("Which single malt is the backbone of Dewar's White Label?",
        ["Aberfeldy", "Talisker", "Lagavulin", "Macallan"], 0),
      q("Which three distilleries are in Monkey Shoulder?",
        ["Glenfiddich, Balvenie and Kininvie", "Macallan, Glenlivet and Talisker", "Lagavulin, Bowmore and Laphroaig", "Dalmore, Aberfeldy and Cragganmore"], 0),
      q("Where does the name Monkey Shoulder come from?",
        ["A shoulder injury among maltmen", "A zoo", "A rock", "A brewery"], 0),
      q("What nationality was James Buchanan?",
        ["Canadian-born", "Irish", "American", "English"], 0),
      q("What is the ABV of these three blends?",
        ["40%", "43%", "46%", "50%"], 0)
    ]
  };

  /* COCKTAILS · Margarita */
  const marg = {
    id: "tc-2027-03-w1-cocktail",
    title: "Margarita: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Margarita",
        sections: [
          sec("The Build",
            "2 oz blanco tequila<br>1 oz fresh lime juice<br>¾ oz orange liqueur<br><br>Half the rim of a rocks glass is salted. The drink is shaken with ice and strained over fresh ice. Lime wheel."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale, cloudy, frosty<br><b>Aroma:</b> lime, agave<br><b>Texture:</b> crisp, cold<br><b>Taste:</b> tart, citrusy, salty-sweet<br><b>Finish:</b> clean, bright, lingering lime"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a tequila drink with lime.”<br><br><b>Painted:</b> “It's the classic: blanco tequila, fresh lime and orange liqueur, with salt on half the rim. It's tart, crisp and refreshing, and the salt makes the agave sing.”",
            "The most requested tequila cocktail, and a safe, crowd-pleasing default.", "Best for"),
          sec("The Origin",
            "Its exact origin is one of the most disputed in cocktail history, with at least four separate people credited across Mexico and the U.S. in the 1930s and '40s. Say so: it's a great conversation starter.")
        ]
      }
    ],
    test: [
      q("What tequila goes in a Margarita?",
        ["Blanco", "Añejo", "Extra añejo", "Mezcal"], 0),
      q("How is the rim done?",
        ["Half the rim is salted", "The whole rim is sugared", "No rim", "Chili sugar"], 0),
      q("How many people are credited with inventing it?",
        ["At least four", "One", "Two", "Nobody"], 0),
      q("Which word describes the finish best?",
        ["Clean, bright, lingering lime", "Smoky, dark, heavy", "Creamy, sweet, thick", "Bitter, dry, medicinal"], 0)
    ]
  };

  /* APPETIZERS · Yellowtail Serrano Roll */
  const serrano = {
    id: "tc-2027-03-w1-serrano",
    title: "Yellowtail Serrano Roll: Heat From a Pepper and a Root",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Two Kinds of Heat",
            "This roll plays two heats against each other. The sharp, nose-clearing kick of wasabi, and the fresh green heat of serrano pepper. Cool cucumber and buttery yellowtail sit in the middle.<br><br><b>Yellowtail</b> is hamachi, a rich, buttery fish. <b>Kizami wasabi</b> is chopped wasabi mixed with horseradish, soy, sugar and oil.",
            "“It's yellowtail with cucumber and chopped wasabi inside, topped with a slice of serrano and wasabi mayo. It's got a clean kick.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Roll",
            "Seasoned sushi rice and sesame on nori, filled with hamachi, cucumber, kizami wasabi and scallions. Cut into 8 pieces. Garnished with serrano pepper, wasabi mayo and micro greens."),
          sec("Wasabi Mayo",
            "Wasabi, mayo, lemon juice and salt."),
          sec("Allergens",
            "Contains fish, onion, mustard, soy, chili and eggs.")
        ]
      }
    ],
    test: [
      q("What fish is in the roll?",
        ["Yellowtail (hamachi)", "Salmon", "Tuna", "Eel"], 0),
      q("What is on top?",
        ["Serrano pepper and wasabi mayo", "Spicy tuna", "Avocado", "Eel sauce"], 0),
      q("What is kizami wasabi?",
        ["Chopped wasabi with horseradish, soy, sugar and oil", "A pickled ginger", "A sesame seed", "A seaweed"], 0),
      q("How many pieces is the roll?",
        ["8", "6", "10", "4"], 0),
      q("What is inside besides yellowtail?",
        ["Cucumber, kizami wasabi and scallions", "Avocado and crab", "Mango", "Cream cheese"], 0),
      q("Which allergen is in the roll?",
        ["Eggs (from the mayo)", "Dairy", "Peanuts", "Shellfish"], 0)
    ]
  };

  /* ENTRÉES · Ricotta Stuffed Mac & Cheese */
  const mac = {
    id: "tc-2027-03-w1-mac",
    title: "Ricotta Stuffed Mac & Cheese: Comfort, Built to Order",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Shells With Surprise",
            "This isn't elbow macaroni. Big shell pasta is stuffed with ricotta, covered with a sharp white cheddar sauce, and baked until hot. So each bite has a creamy center and a cheesy outside.<br><br>The shells are cooked and stuffed ahead. When an order comes in, they're covered in warm cheese sauce and heated in the oven, so it arrives bubbling.",
            "“Big shells stuffed with ricotta, covered in sharp white cheddar sauce, baked to order and finished with toasted breadcrumbs.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Pieces",
            "<b>Cheese sauce:</b> garlic, shallots, heavy cream, flour, butter, white sharp cheddar and salt. <b>Pasta:</b> big shells, blanched, cooled and stuffed with ricotta. <b>Garnish:</b> toasted breadcrumbs and parsley."),
          sec("Allergens",
            "Contains dairy, garlic, onion and gluten.",
            "Any steak, and the Marinated Chicken.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What pasta do we use?",
        ["Big shells", "Elbows", "Penne", "Rigatoni"], 0),
      q("What are the shells stuffed with?",
        ["Ricotta", "Mozzarella", "Crab", "Mushrooms"], 0),
      q("Which cheese is in the sauce?",
        ["White sharp cheddar", "Gruyère", "Parmesan", "Gouda"], 0),
      q("What goes on top?",
        ["Toasted breadcrumbs and parsley", "Truffle", "Bacon", "Chives"], 0),
      q("How is it heated?",
        ["In the oven when the order comes in", "On the grill", "Fried", "Microwaved"], 0),
      q("Which allergen is in it?",
        ["Gluten", "Shellfish", "Fish", "Nuts"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Madai */
  const madai = {
    id: "tc-2027-03-w1-madai",
    title: "Madai: The King of Fish",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Fish for Celebrations",
            "Madai (mah-DYE) is red sea bream, also called Japanese snapper. In Japan it's considered the king of fish and a symbol of good fortune, and it's traditionally served at celebrations and New Year's festivals.",
            "“Madai is red sea bream, the king of fish in Japan and a symbol of good luck. It's clean and lightly sweet.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Taste and Technique",
            "Translucent white fish with a firm texture and an extremely clean flavor with subtle sweetness. It's often skin-scalded before slicing, a technique called <b>yubiki</b>, which softens the skin and adds a light smoky note. Served raw as sashimi or pressed nigiri-style over rice. Contains fish.",
            "A guest who wants a clean, delicate fish, or a celebration.", "Best for")
        ]
      }
    ],
    test: [
      q("What is madai?",
        ["Red sea bream", "Yellowtail", "Amberjack", "Mackerel"], 0),
      q("What does madai symbolize in Japan?",
        ["Good fortune", "War", "The sea", "Winter"], 0),
      q("What is yubiki?",
        ["Scalding the skin before slicing", "Curing in salt", "Smoking", "Marinating in soy"], 0),
      q("What does madai taste like?",
        ["Very clean with subtle sweetness", "Rich and oily", "Smoky", "Strongly fishy"], 0),
      q("When is it traditionally served?",
        ["Celebrations and New Year's", "Funerals", "Only in summer", "Breakfast"], 0),
      q("How is it served?",
        ["Raw as sashimi or nigiri", "Fried", "Braised", "Steamed"], 0)
    ]
  };

  return [wine, blends, marg, serrano, mac, madai];
})();
