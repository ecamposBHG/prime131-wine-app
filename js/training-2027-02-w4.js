// Prime 131 — Training Calendar: February 2027, Week 4 lessons.
// Loaded before training-2027-02.js, which links these to the calendar.

const TC_2027_02_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Guigal Hermitage / Trimbach Riesling */
  const wine = {
    id: "tc-2027-02-w4-wine",
    title: "Guigal Hermitage & Trimbach Riesling: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "E. Guigal, Hermitage",
        sections: [
          sec("A Family Built on Small Parcels",
            "Etienne Guigal founded the estate in 1946 and began working in vineyards at 14. In 1961 he was struck by temporary blindness, and his 17-year-old son Marcel took over. Marcel expanded the family's holdings and bought the historic Château d'Ampuis in 1995. In Côte-Rôtie alone, Guigal makes an estimated 40% of the appellation's wine.<br><br>This Hermitage is 100% Syrah from four parcels the family owns on Hermitage's famous granite hill. The family buys only sites capable of great wine. Winemaker: Philippe Guigal. Blackberry, black olive, smoked meat, violet.<br><br><b>Say it:</b> “Guigal is one of the best producers in the Rhône. At 17, Marcel took over from his father. This is pure Syrah from the Hermitage hill: blackberry, black olive and smoky meat.”",
            "Australian Tomahawk, 18oz American Ribeye, Dinosaur Bone Marrow.", "Pairs with")
        ]
      },
      {
        title: "Trimbach Riesling",
        sections: [
          sec("Thirteen Generations of Dry Riesling",
            "Jean Trimbach arrived in Alsace from Switzerland in 1626 and became a winegrower in Riquewihr. Thirteen generations later, the family is still there. They're one of the largest owners of Grand Cru vineyards in Alsace, and the estate was certified HVE-3 in 2023.<br><br>Riesling is only 22% of all Alsace production, but it's 50% of what Trimbach makes. The house style avoids malolactic fermentation and bottles early, to keep the wine “concentrated, not heavy; fruity, not sweet; bracing rather than fat.” Winemaker: Pierre Trimbach with Julien. Green apple, lime, white flower.<br><br><b>Say it:</b> “The same family has made wine in Alsace since 1626. This is bone-dry Riesling: green apple, lime and white flowers. Crisp, not sweet.”",
            "Salt-Grilled Branzino, Scottish Salmon, Grilled Romaine Salad.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Which grape is the Guigal Hermitage?",
        ["100% Syrah", "Grenache", "Cabernet Sauvignon", "Pinot Noir"], 0),
      q("How old was Marcel Guigal when he took over in 1961?",
        ["17", "30", "45", "12"], 0),
      q("Since when has the Trimbach family made wine in Alsace?",
        ["1626", "1946", "1880", "1970"], 0),
      q("Is Trimbach Riesling sweet or dry?",
        ["Dry", "Sweet", "Off-dry", "Sparkling"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Scotch: Islay */
  const islay = {
    id: "tc-2027-02-w4-islay",
    title: "Scotch: Islay",
    category: "Bar",
    chapters: [
      {
        title: "The Smoke Island",
        sections: [
          sec("What Peat Does",
            "Islay is a small island on Scotland's west coast, best known for smoky whisky. The smoke comes from peat, which is burned to dry the malted barley. The more peat, the more smoke and the more briny, medicinal character. Three on our list, and they are all very different.")
        ]
      },
      {
        title: "Islay on Our List",
        sections: [
          sec("Lagavulin 16yr",
            "The classic big Islay. Official since 1816, with illicit distilling records back to 1742, on the southeast coast. The name is Gaelic for “hollow by the mill.” Peated malt from Port Ellen Maltings, aged in about 75% first-fill and 25% refill ex-bourbon American oak. 43% ABV. <b>Tastes:</b> dry peat smoke, brine, seaweed, driftwood."),
          sec("Bowmore 12yr",
            "One of Islay's oldest licensed distilleries, founded in 1779, using water from the River Laggan. Aged mostly in American oak (about 86%) with some sherry casks (about 14%). It sits in the middle of the island's range: smoky, but less medicinal than the southern-coast malts. 40% ABV. <b>Tastes:</b> grilled pineapple, charcoal ash, citrus, honey."),
          sec("Bruichladdich The Classic Laddie",
            "The surprise: made entirely from unpeated barley, even though it's from Islay. The distillery was mothballed for years and revived in 2001 by a team including master distiller Jim McEwan. Trickle-distilled, aged only in American oak on Islay, bottled non-chill-filtered at 50% ABV with no added color. <b>Tastes:</b> green apple, honeyed barley, vanilla, sea air.")
        ]
      }
    ],
    test: [
      q("What gives Islay whisky its smoke?",
        ["Peat burned to dry the malted barley", "Smoked barrels", "Smoked water", "Charcoal filtering"], 0),
      q("What does Lagavulin mean in Gaelic?",
        ["Hollow by the mill", "Smoky bay", "Black rock", "Peat hill"], 0),
      q("When was Bowmore founded?",
        ["1779", "1816", "2001", "1898"], 0),
      q("Which Islay malt is made from unpeated barley?",
        ["Bruichladdich The Classic Laddie", "Lagavulin", "Bowmore", "Talisker"], 0),
      q("Who is the master distiller who helped revive Bruichladdich?",
        ["Jim McEwan", "Dave Pickerell", "Bill Lumsden", "Donnis Todd"], 0),
      q("What is the ABV of The Classic Laddie?",
        ["50%", "40%", "43%", "46%"], 0),
      q("Which is the most heavily smoky on our list?",
        ["Lagavulin 16", "Bowmore 12", "Bruichladdich Classic Laddie", "They're identical"], 0),
      q("What does non-chill-filtered mean?",
        ["It's not chilled and filtered before bottling", "It's served warm", "It's filtered twice", "It's bottled cold"], 0)
    ]
  };

  /* COCKTAILS · Oaxacan Old Fashioned */
  const oaxacan = {
    id: "tc-2027-02-w4-cocktail",
    title: "Oaxacan Old Fashioned: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Oaxacan Old Fashioned",
        sections: [
          sec("The Build",
            "1½ oz reposado tequila<br>½ oz mezcal<br>1 barspoon agave syrup<br>2 dashes Angostura bitters<br><br>Stirred with ice and strained over a large ice cube into a rocks glass. An orange peel is expressed over the top and dropped in."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale amber, clear<br><b>Aroma:</b> smoke, orange oil, agave<br><b>Texture:</b> smooth, weighty<br><b>Taste:</b> smoky, agave, spicy, bold<br><b>Finish:</b> long, warm, smoky"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's an Old Fashioned with tequila.”<br><br><b>Painted:</b> “It's an Old Fashioned with tequila and a little mezcal instead of whiskey. It's smoky, a touch sweet from agave, and bold.”",
            "A guest who normally drinks Old Fashioneds and wants something smokier.", "Best for"),
          sec("The Story",
            "It's a modern riff on the classic Old Fashioned that swaps whiskey for tequila and mezcal, popularized during the 2000s craft cocktail movement. Mezcal is the smoky agave spirit. The smoke in mezcal comes from roasting the agave.")
        ]
      }
    ],
    test: [
      q("What replaces the whiskey in this Old Fashioned?",
        ["Reposado tequila and mezcal", "Rum", "Brandy", "Gin"], 0),
      q("What sweetens it?",
        ["Agave syrup", "Simple syrup", "Honey", "Sugar cube"], 0),
      q("What happens to the orange peel?",
        ["Expressed over the drink and dropped in", "Muddled", "Discarded", "Flamed only"], 0),
      q("Which guest is it best for?",
        ["An Old Fashioned drinker who wants something smokier", "A guest who wants something sweet and pink", "A guest who wants sparkling", "A guest who wants non-alcoholic"], 0)
    ]
  };

  /* APPETIZERS · Caviar: Serving & Guest Questions */
  const caviar = {
    id: "tc-2027-02-w4-caviar",
    title: "Prime 131 Reserve Caviar: Serving & Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "What We Serve",
        sections: [
          sec("Royal White Sturgeon",
            "Caviar is sturgeon roe. Ours is Royal White sturgeon caviar, farmed, with large pearls, a jet black color, and a creamy, buttery flavor with a smooth pop.",
            "“It's farmed sturgeon caviar with big black pearls. It's creamy and buttery, with a smooth pop.”", "Say it")
        ]
      },
      {
        title: "How It Comes",
        sections: [
          sec("The Service",
            "The caviar comes with mini blinis, shallots, chopped egg yolk and egg white, a mascarpone dressing and chives. Blinis are small, soft pancakes. The sides are there to build each bite: something warm and soft, something sharp, something creamy."),
          sec("Allergens",
            "Contains dairy, eggs, fish, gluten and onion. Confirm with the kitchen for any allergy.")
        ]
      },
      {
        title: "Guest Questions",
        sections: [
          sec("“What does it taste like?”",
            "“Creamy and buttery, with a gentle salt and a smooth pop when you bite the pearls.”"),
          sec("“Is it real?”",
            "Yes. It's real sturgeon caviar from a farm, not a substitute."),
          sec("“How do I eat it?”",
            "On a blini with a little of each garnish, or by itself. There's no wrong way. Take a small bite first."),
          sec("“Is it worth it?”",
            "“It's our reserve service. It's a classic celebration bite, and it's easy to share.” Offer a Champagne or sparkling wine alongside.")
        ]
      }
    ],
    test: [
      q("Which sturgeon is our caviar from?",
        ["Royal White", "Beluga", "Osetra only", "Paddlefish"], 0),
      q("Is our caviar wild or farmed?",
        ["Farmed", "Wild", "Imitation", "Smoked"], 0),
      q("What are blinis?",
        ["Small, soft pancakes", "Crackers", "Toast points", "Potato chips"], 0),
      q("What is in the dressing?",
        ["Mascarpone", "Sour cream only", "Mayo", "Cream cheese"], 0),
      q("How do you describe the flavor?",
        ["Creamy and buttery with a smooth pop", "Smoky", "Sour", "Spicy"], 0),
      q("What can you offer with it?",
        ["Champagne or sparkling wine", "Heavy red wine", "Whiskey only", "Sweet dessert wine"], 0)
    ]
  };

  /* ENTRÉES · USDA Prime NY Strip: The Cut */
  const strip = {
    id: "tc-2027-02-w4-nystrip",
    title: "16oz USDA Prime NY Strip: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("What Prime Means",
            "USDA Prime is the highest grade of beef, awarded for tenderness, juiciness and flavor. A big part of it is <b>marbling</b>: the flecks of fat inside the meat that add flavor. Younger beef produces the most tender meat.<br><br>The NY strip is a classic steakhouse cut with a firm bite and a beefy flavor. At 16 oz it's our largest strip, on the Classics side of the list.",
            "“It's USDA Prime, the top grade. A classic strip, with a beefy flavor and a firm bite.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire",
            "Seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side."),
          sec("Say It at the Table",
            "“It's a 16-ounce USDA Prime strip, cooked over live wood of your choice. It's finished with A5 wagyu fat and served with roasted garlic.”")
        ]
      }
    ],
    test: [
      q("What does USDA Prime mean?",
        ["The highest grade of beef", "Beef from the plains", "Grass-fed beef", "Aged beef"], 0),
      q("What is marbling?",
        ["Flecks of fat within the meat", "A cooking method", "A grade of corn", "The bone"], 0),
      q("What produces the most tender meat?",
        ["Younger beef", "Older beef", "Grass-fed only", "Smaller cattle"], 0),
      q("How big is this strip?",
        ["16 oz", "12 oz", "14 oz", "8 oz"], 0),
      q("What is brushed on before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Herb oil", "Soy"], 0),
      q("Which section is it in?",
        ["Classics", "Wagyu", "Australian", "Sides"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Lemon and Lime */
  const citrus = {
    id: "tc-2027-02-w4-lemonlime",
    title: "Lemon and Lime: The Dessert Built From Citrus",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Dessert You Can Pick Up",
            "Lemon and Lime is built around white chocolate shells shaped like half a lemon and half a lime, filled with citrus curd and chocolate corals. It's bright and sharp after a rich steak, and it looks like the fruit.<br><br>The plate has toasted meringue, citrus streusel, lemon and lime curd, and cocoa cake tucked between the shells. The meringue is torched, and fresh zest finishes it.",
            "“It's a citrus dessert: lemon and lime curd in white chocolate shells, with toasted meringue and crunchy streusel. It's light and tart after a steak.”", "Say it")
        ]
      },
      {
        title: "What's on the Plate",
        sections: [
          sec("The Components",
            "Lemon curd, lime curd, citrus streusel, Swiss meringue (toasted), cocoa mud cake, lemon and lime zest, white chocolate half-shells and chocolate corals. A curd is a thick, tart cream made from citrus juice, sugar, eggs and butter."),
          sec("Allergens",
            "Contains dairy, eggs, gluten and citrus.")
        ]
      }
    ],
    test: [
      q("What are the shells made of?",
        ["White chocolate", "Dark chocolate", "Sugar", "Phyllo"], 0),
      q("What fills the shells?",
        ["Lemon and lime curd with chocolate corals", "Whipped cream", "Ice cream", "Jam"], 0),
      q("What is torched?",
        ["The meringue", "The cake", "The curd", "The shells"], 0),
      q("What is hidden between the shells?",
        ["Cocoa cake", "Brownie", "Cookie", "Fruit"], 0),
      q("What is a curd?",
        ["A thick, tart cream made from citrus, sugar, eggs and butter", "A cheese", "A crumble", "A syrup"], 0),
      q("Which allergen is NOT in it?",
        ["Nuts", "Dairy", "Eggs", "Gluten"], 0)
    ]
  };

  return [wine, islay, oaxacan, caviar, strip, citrus];
})();
