// Prime 131 — Training Calendar: February 2027, Week 1 lessons.
// Loaded before training-2027-02.js, which links these to the calendar.

const TC_2027_02_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Quintessa / Patz & Hall */
  const wine = {
    id: "tc-2027-02-w1-wine",
    title: "Quintessa & Patz & Hall: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Quintessa",
        sections: [
          sec("One Estate, One Ecosystem",
            "Agustín Huneeus set out to make one unified estate wine in Rutherford, instead of splitting his land into separate parcels. The 280-acre property is farmed as one biodynamic ecosystem, and the vineyard is laid out like a natural amphitheater around a small lake. That shape controls airflow and sunlight across the vines.<br><br>Huneeus also created Faust, and the family is involved with Flowers and Leviathan, all on our list. The winemaker is Rebekah Wineburg. A Cabernet Sauvignon blend with Cabernet Franc, Merlot and Petit Verdot: blackberry, cassis, violet.<br><br><b>Say it:</b> “It's a biodynamic Rutherford estate laid out like an amphitheater around a lake. Same family as Faust and Flowers. Blackberry, cassis and violet.”",
            "Australian Tomahawk, USDA Prime Porterhouse for Two, Chicken Fried Lobster.", "Pairs with")
        ]
      },
      {
        title: "Patz & Hall",
        sections: [
          sec("Two Couples, One Name",
            "James Hall and Donald Patz became close friends at Flora Springs Winery in the 1980s. In 1988 they launched their own label with Anne Moses and Heather Patz. The name is simply the founders' surnames: winemaker James Hall, enologist Anne Moses, and Donald and Heather Patz on sales and marketing.<br><br>The Sonoma Coast Chardonnay blends fruit from 23 single-vineyard sites. Fermentation is slow, sometimes into early winter, with weekly stirring of the lees for a toasty depth. In 2024 James Hall bought the winery back after eight years of corporate ownership. Lemon curd, wet stone, honeysuckle.<br><br><b>Say it:</b> “It's named for the two founding couples, and the winemaker bought the winery back in 2024. It's a textured Sonoma Coast Chardonnay: lemon curd, wet stone, honeysuckle.”",
            "Lobster, Scottish Salmon, Chicken Fried Lobster.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How is the Quintessa vineyard laid out?",
        ["Like an amphitheater around a small lake", "In straight rows on a hillside", "Around a castle", "In terraces by a river"], 0),
      q("How is the Quintessa estate farmed?",
        ["Biodynamically, as one ecosystem", "Conventionally in parcels", "Hydroponically", "Dry-farmed only"], 0),
      q("Where does the name Patz & Hall come from?",
        ["The surnames of the founders", "A town in Sonoma", "A vineyard", "A Burgundy village"], 0),
      q("What did James Hall do in 2024?",
        ["Bought the winery back from corporate owners", "Sold the winery", "Moved to Napa", "Retired"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · American Whiskey (Other States) */
  const other = {
    id: "tc-2027-02-w1-whiskey",
    title: "American Whiskey Beyond Kentucky",
    category: "Bar",
    chapters: [
      {
        title: "How These Differ",
        sections: [
          sec("What They Share",
            "These whiskeys come from outside the usual Kentucky story: Texas, Utah, Ohio and Vermont. What changes the taste is how each one is made, from the grain to the barrel to the climate, so we'll go one at a time.")
        ]
      },
      {
        title: "Texas",
        sections: [
          sec("Garrison Brothers Small Batch",
            "Hye, Texas. Opened in 2006 by Dan and Nancy Garrison, the first legal bourbon distillery in Texas since Prohibition. A wheated bourbon, roughly 74% corn, 15% wheat, 11% barley, with a fresh mash for every batch (sweet mash). Barrels age in steel barns with no climate control, so the Hill Country heat cycles the whiskey in and out of the wood and speeds up aging. At least 3 years, 47% ABV. <b>Tastes:</b> golden apple, honey, baking spice, saddle leather."),
          sec("Garrison Brothers HoneyDew",
            "The same Small Batch bourbon, aged at least 4 years, infused with honey. Master Distiller Donnis Todd's team cuts cubes from spent bourbon barrels, soaks them in Burleson's Texas wildflower honey, and steeps them in the bourbon for about seven months. 40% ABV. <b>Tastes:</b> wildflower honey, elderberry, peach, toasted oak."),
          sec("Blackland Texas Pecan Brown Sugar",
            "Fort Worth. Blackland makes whiskey from Texas grain grown on the Blackland Prairie, the soil belt the distillery is named for. This is its house bourbon blend, infused with pecan essence and Muscovado brown sugar from Mauritius. It's a flavored bourbon at 35% ABV, made to bring sweeter drinkers into bourbon. <b>Tastes:</b> toasted pecan, brown sugar, vanilla, oak."),
          sec("TX Blended Whiskey",
            "Fort Worth. The first product from Firestone & Robertson, founded in 2010, and a true blended whiskey: straight bourbon, whiskey from ex-bourbon barrels and grain spirit, with at least 20% straight whiskey. 41% ABV. The TX Whiskey Ranch sits on the grounds of a former golf course, Glen Garden Country Club. <b>Tastes:</b> vanilla, honey, caramel, toasted oak.")
        ]
      },
      {
        title: "Utah, Ohio, Vermont and Kentucky",
        sections: [
          sec("High West",
            "Park City and Wanship, Utah. Founded in 2006 by David and Jane Perkins, and Utah's first legal distillery since 1870. The first still was in a historic Park City livery stable. This is a blend of straight bourbons, at least 2 years old. <b>Tastes:</b> sweet corn, vanilla, dried fruit, baking spice."),
          sec("Noble Oak",
            "Newtown, Ohio, owned by Edrington, the company behind The Macallan. The bourbon spends at least a year in new charred American oak, then a second stage on Spanish sherry oak staves, using a process called Compression Finishing: heat and pressure that speed up the wood's flavor. The sherry staves are sourced the same way Macallan's casks are. <b>Tastes:</b> honey, dried fruit, cinnamon, baked pie spice."),
          sec("WhistlePig Piggyback 6yr Bourbon",
            "Shoreham, Vermont. A farm-to-glass house that built its name on rye. The bourbon is 97% corn, 2% rye, 1% malted barley, aged 6 years in Char #3 new American oak, 50% ABV. The name came from a Frenchman who called a groundhog a “whistle pig.” <b>Tastes:</b> caramel, vanilla, roasted nuts, cinnamon."),
          sec("WhistlePig Snout to Tail 10yr Bourbon",
            "Distilled in Kentucky, finished in Vermont. 80% corn, 20% rye and malted barley, aged 10 years. The finish is a “Two-Headed Toast”: each barrel has one head medium-toasted (the snout) and one toasted with smoked maple (the tail), and the barrels are turned 180 degrees during aging. Bottled at 88 proof, a nod to the roughly 880 miles between the Vermont farm and the Kentucky outpost. <b>Tastes:</b> toasted oak, caramel, roasted almond, toffee."),
          sec("Bulleit Bourbon",
            "Made by Bulleit Distilling Co. (Diageo) in Shelbyville, Kentucky. A high-rye recipe: 68% corn, 28% rye, 4% malted barley, aged at least 6 years, 45% ABV. More rye than most bourbons, so it's spicier and less sweet. <b>Tastes:</b> rye spice, vanilla, dried fruit, toasted oak.")
        ]
      }
    ],
    test: [
      q("Which distillery was the first legal bourbon distillery in Texas since Prohibition?",
        ["Garrison Brothers", "Blackland", "TX Whiskey", "Noble Oak"], 0),
      q("How is the Garrison Brothers HoneyDew flavored?",
        ["Barrel cubes soaked in wildflower honey, steeped in the bourbon", "Honey is added to the grain", "It's aged in honey barrels", "Honey liqueur is mixed in"], 0),
      q("What is Blackland Texas Pecan Brown Sugar?",
        ["A flavored bourbon at 35% ABV", "A straight rye", "A single barrel bourbon", "A barrel proof whiskey"], 0),
      q("What makes TX Blended Whiskey a blend?",
        ["Straight bourbon, ex-bourbon barrel whiskey and grain spirit", "Two bourbons from Kentucky", "Rye and wheat only", "Corn and sherry"], 0),
      q("What was High West's distinction in Utah?",
        ["First legal distillery since 1870", "Largest distillery", "Only rye distillery", "First to age in sherry"], 0),
      q("What does Noble Oak use for its second stage?",
        ["Spanish sherry oak staves", "Port pipes", "Wine barrels", "Rum casks"], 0),
      q("What is the Two-Headed Toast?",
        ["A barrel with one head medium-toasted and one smoked-maple toasted", "A double distillation", "Two barrels blended", "A toasted grain"], 0),
      q("Which of these has the most rye in the mash bill?",
        ["Bulleit Bourbon (28%)", "WhistlePig Piggyback Bourbon (2%)", "Garrison Brothers (0%)", "They are all the same"], 0)
    ]
  };

  /* COCKTAILS · Vieux Carré */
  const vieux = {
    id: "tc-2027-02-w1-cocktail",
    title: "Vieux Carré: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Vieux Carré",
        sections: [
          sec("The Build",
            "¾ oz rye whiskey<br>¾ oz cognac<br>¾ oz sweet vermouth<br>1 tsp Bénédictine<br>2 dashes Peychaud's bitters<br>2 dashes Angostura bitters<br><br>Stirred with ice and strained over a large ice cube into a rocks glass. Lemon twist or cherry."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> deep amber, clear<br><b>Aroma:</b> herbal, spiced, dried fruit<br><b>Texture:</b> rich, silky<br><b>Taste:</b> herbal, spicy, dried fruit, rounded<br><b>Finish:</b> long, warm, layered"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a whiskey and cognac drink.”<br><br><b>Painted:</b> “It's a New Orleans classic: rye and cognac in equal parts, with sweet vermouth and an herbal liqueur. It's rich, spicy and layered, boozy but smooth.”",
            "A guest who wants something complex and boozy, layered rather than simple.", "Best for"),
          sec("The French Quarter Story",
            "It was created in the 1930s at the Hotel Monteleone in New Orleans' French Quarter. “Vieux Carré” is French for “old square,” the historic name of that neighborhood. It's one of the few classics that blends two full base spirits, rye and cognac, in equal measure.")
        ]
      }
    ],
    test: [
      q("What does Vieux Carré mean?",
        ["Old square", "Old fashioned", "French Quarter", "Royal Street"], 0),
      q("Which two base spirits are in it?",
        ["Rye whiskey and cognac", "Bourbon and rum", "Gin and vodka", "Tequila and mezcal"], 0),
      q("How is it made?",
        ["Stirred and strained over a large ice cube", "Shaken and served up", "Built in a highball", "Blended"], 0),
      q("Where was it created?",
        ["Hotel Monteleone, New Orleans", "A Paris bar", "A Kentucky distillery", "A New York hotel"], 0)
    ]
  };

  /* APPETIZERS · Edamame */
  const edamame = {
    id: "tc-2027-02-w1-edamame",
    title: "Edamame: The Bean on the Branch",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Beans on a Branch",
            "Edamame are young soybeans, picked while still green and steamed in the pod. The Japanese name means “stem beans” or “beans on a branch,” because they were traditionally sold still attached to the stem. In Japan they're a classic snack with beer.<br><br>You eat the beans and leave the pod. Pop them out with your teeth.",
            "“Edamame means ‘beans on a branch.’ They're young soybeans, steamed in the pod. Squeeze the beans out and leave the shell.”", "Say it")
        ]
      },
      {
        title: "Two Ways We Serve It",
        sections: [
          sec("Sea Salt and Lemon",
            "Japanese soybeans steamed until hot, seasoned with Maldon sea salt and served with a lemon wedge. This one is gluten free."),
          sec("Spiced",
            "The steamed beans are sautéed with sesame oil and our chili garlic sauce: chili pepper, garlic, rice vinegar, sesame, pickled ginger juice and soy. This version is not gluten free."),
          sec("Allergens",
            "Soy is the main allergen in both. The spiced version adds gluten, sesame, garlic, vinegar and chili. Always confirm with the kitchen.")
        ]
      }
    ],
    test: [
      q("What are edamame?",
        ["Young soybeans", "Green peas", "Fava beans", "Peanuts"], 0),
      q("What does the name mean?",
        ["Beans on a branch", "Green pearls", "Salted beans", "Mountain beans"], 0),
      q("Do you eat the pod?",
        ["No, only the beans", "Yes, all of it", "Only the ends", "Only if fried"], 0),
      q("Which salt do we use?",
        ["Maldon sea salt", "Kosher salt", "Table salt", "Smoked salt"], 0),
      q("Which version is not gluten free?",
        ["The spiced version", "Sea salt and lemon", "Both", "Neither"], 0),
      q("What is in the chili garlic sauce?",
        ["Chili, garlic, rice vinegar, sesame, soy", "Mayo and sriracha", "Butter and herbs", "Miso and honey"], 0)
    ]
  };

  /* ENTRÉES · Loaded Mashed Potato */
  const mash = {
    id: "tc-2027-02-w1-mash",
    title: "Loaded Mashed Potato: The Side With a Show",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Side That Eats Like a Dish",
            "This is mashed potato with braised short ribs inside, melted raclette on top, and a truffle jus poured at the table like a soufflé. It's a side, but it's rich enough to share.<br><br><b>Raclette</b> is a Swiss cheese that melts smoothly. The name comes from the French word for “to scrape,” because the melted cheese is scraped off the wheel.",
            "“It's mashed potato loaded with braised short rib, topped with melted raclette, and we pour the truffle jus at the table.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Build",
            "Idaho potatoes whipped with heavy cream and butter, warmed with braised short ribs, then moved to a serving dish. Topped with raclette and melted in the salamander. Finished with chives. The truffle jus is served tableside: veal demi, red wine, shallots, garlic and black truffles."),
          sec("Allergens",
            "Contains dairy, garlic, onion and alcohol. Alcohol, garlic and onion can be removed. Check with the kitchen.",
            "Any steak on the menu.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is inside the mashed potato?",
        ["Braised short ribs", "Bacon", "Crab", "Mushrooms"], 0),
      q("What cheese goes on top?",
        ["Raclette", "Gruyère", "Parmesan", "Cheddar"], 0),
      q("What is melted in the salamander?",
        ["The raclette", "The butter", "The chives", "The jus"], 0),
      q("How is the truffle jus served?",
        ["Tableside, like a soufflé", "In a side cup", "Baked in", "Cold"], 0),
      q("What potato do we use?",
        ["Idaho", "Yukon Gold", "Red bliss", "Sweet potato"], 0),
      q("What is raclette named after?",
        ["The French word for to scrape", "A Swiss village", "A cow breed", "A cheese maker"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Botan Ebi */
  const botan = {
    id: "tc-2027-02-w1-botanebi",
    title: "Botan Ebi: The Peony Shrimp",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Spot Prawn",
            "Botan ebi (boh-TAHN EH-bee) is spot prawn. “Botan” is the Japanese word for peony, the flower, and “ebi” is shrimp. It's served raw, and it's a large, firm bite with a natural sweetness.<br><br>The head is often fried separately so the guest gets a crunchy, flavorful bonus bite alongside the raw tail.",
            "“Botan ebi is spot prawn, named for the peony flower. Sweet, firm and served raw, and the head can come out fried.”", "Say it")
        ]
      },
      {
        title: "How It's Served",
        sections: [
          sec("Sashimi or Nigiri",
            "Served raw and whole, or as nigiri. Ask for the head fried if the guest wants it. Contains shellfish.",
            "A guest who likes sweet, soft raw shellfish and wants the head as a bonus.", "Best for")
        ]
      }
    ],
    test: [
      q("What is botan ebi?",
        ["Spot prawn", "Scallop", "Squid", "Crab"], 0),
      q("What does botan mean?",
        ["Peony", "Spot", "Sweet", "Red"], 0),
      q("How is it served?",
        ["Raw, as sashimi or nigiri", "Fried only", "Boiled", "Grilled"], 0),
      q("What can be fried separately?",
        ["The head", "The tail", "The shell only", "The roe"], 0),
      q("What does it taste like?",
        ["Naturally sweet, with a firm bite", "Smoky", "Salty and soft", "Bitter"], 0),
      q("Which allergen is in it?",
        ["Shellfish", "Dairy", "Gluten", "Nuts"], 0)
    ]
  };

  return [wine, other, vieux, edamame, mash, botan];
})();
