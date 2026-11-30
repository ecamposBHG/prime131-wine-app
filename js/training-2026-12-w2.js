// Prime 131 — Training Calendar: December 2026, Week 2 lessons.
// Loaded before training-2026-12.js, which links these to the calendar.

const TC_2026_12_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Caymus / Cakebread Chardonnay */
  const wine = {
    id: "tc-2026-12-w2-wine",
    title: "Caymus & Cakebread: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Caymus Cabernet Sauvignon",
        sections: [
          sec("A Family Name in American Wine",
            "Caymus is one of the most recognized and awarded Cabernet names in the United States, run by the Wagner family. Chuck Wagner is the winemaker. The house style is rich and generous: long maceration and careful oak aging, built to drink well now.<br><br>The family is close to other wines on our list. Chuck's daughter, Jenny, runs Emmolo, our Sauvignon Blanc, and the Wagners' early belief in a neighbor's grapes helped launch Grace Family Vineyards. Blackberry, cassis, mocha.<br><br><b>Say it:</b> “Caymus is one of the most famous names in American Cabernet, from the Wagner family. It's rich, ripe and generous: blackberry, cassis, mocha.”",
            "Ribeye, Short Rib, Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Cakebread Cellars Chardonnay",
        sections: [
          sec("The Wine That Started It",
            "Chardonnay is the wine that launched Cakebread Cellars in 1973. The family still owns and runs it, now with the founders' sons, after more than 50 years. Winemaker: Niki Williams. Part of the fruit comes from the Hudson Vineyard, which we also pour.<br><br>The team presses whole clusters, ages the wine on its lees for creaminess, and manages malolactic fermentation carefully so it stays balanced, not heavy. Citrus, pear, tropical fruit and a touch of vanilla.<br><br><b>Say it:</b> “This is the wine the Cakebread family started with in 1973, and they still run the winery. It's creamy but balanced: citrus, pear, tropical fruit.”",
            "Marinated Chicken, Jumbo Lump Mini Crab Cakes, Mac & Cheese.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Who is the winemaker at Caymus?",
        ["Chuck Wagner", "Niki Williams", "Michael Silacci", "Brittany Sherwood"], 0),
      q("Which Sauvignon Blanc on our list does Chuck Wagner's daughter run?",
        ["Emmolo", "Mason", "Simi", "Freemark Abbey"], 0),
      q("In what year did Cakebread Cellars start with Chardonnay?",
        ["1953", "1973", "1993", "2003"], 1),
      q("What does aging on the lees add to the Cakebread Chardonnay?",
        ["Creaminess", "Smoke", "Tannin", "Sweetness"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Rums */
  const rums = {
    id: "tc-2026-12-w2-rums",
    title: "Rums: How Each One Is Made and Tastes",
    category: "Bar",
    chapters: [
      {
        title: "What Makes It Rum",
        sections: [
          sec("Sugarcane, Two Ways",
            "Rum is distilled from sugarcane. Most is made from <b>molasses</b>, the dark syrup left after sugar is extracted. Some is made from fresh cane juice.<br><br>The still shapes the style. <b>Pot stills</b> make heavier, richer, more flavorful rum. <b>Column stills</b> make lighter, cleaner rum. Many rums blend both.<br><br>Aging happens in barrels, often used American whiskey barrels. In warm climates aging is fast, so a young rum can drink older than its years. Rums labeled “white” may be aged, then filtered clear.")
        ]
      },
      {
        title: "White and Light",
        sections: [
          sec("Bacardi Superior",
            "Don Facundo Bacardí created the light, filtered style of white rum in 1862, in Santiago de Cuba. Today it's made in Puerto Rico. Aged at least one year in charred American oak, then filtered. <b>Tastes:</b> vanilla, almond, citrus, clean finish.<br><br>It's the base of the Piña Colada, created at the Caribe Hilton in 1954."),
          sec("Diplomático Planas",
            "From Venezuela. A white rum built for cocktails: aged up to six years, then distilled once more in a column still to strip the color while keeping body. <b>Tastes:</b> tropical fruit, creamy vanilla, coconut."),
          sec("Malibu",
            "A coconut liqueur, not a straight rum. It's white rum from Barbados blended with sweet coconut liqueur, bottled at a low 21% ABV. No dairy or coconut milk. <b>Tastes:</b> coconut, sweet, tropical, light.")
        ]
      },
      {
        title: "Aged and Sipping",
        sections: [
          sec("Appleton Estate Signature",
            "Jamaica. Appleton has operated since 1749, the oldest sugar and rum estate in Jamaica. A blend of 15 pot and column still rums. <b>Tastes:</b> dried apricot, orange peel, molasses, toasted nut."),
          sec("Mount Gay Black Barrel",
            "Barbados. Mount Gay's oldest surviving deed dates to 1703, making it the world's oldest commercial rum distillery. Pot and column rums aged 3 to 7 years in used American whiskey barrels, then finished six months in heavily charred bourbon barrels. <b>Tastes:</b> toasted oak, orange zest, black pepper, toffee."),
          sec("Brugal 1888",
            "Dominican Republic. Named for the year Andrés Brugal founded the company. Aged first in ex-bourbon casks, then finished in ex-sherry casks. The family has run it for five generations. <b>Tastes:</b> dried fruit, sherry nuttiness, toffee, oak spice."),
          sec("Flor de Caña 12",
            "Nicaragua. Aged at the base of the active San Cristóbal volcano, where the heat is credited with speeding maturation. Bottled with no added sugar. <b>Tastes:</b> vanilla, baked apple, honey, warm spice."),
          sec("Diplomático Ambassador",
            "Venezuela. 100% pot still rum, aged a minimum of 12 years in ex-bourbon casks, then finished two years in Pedro Ximénez sherry casks. 47% ABV. <b>Tastes:</b> dark chocolate, dried fig, Christmas spice, sherry sweetness.")
        ]
      }
    ],
    test: [
      q("What is rum distilled from?",
        ["Sugarcane", "Grain", "Agave", "Grapes"], 0),
      q("What kind of still makes heavier, richer rum?",
        ["Pot still", "Column still", "Steam still", "Neither"], 0),
      q("Which rum is a coconut liqueur?",
        ["Malibu", "Bacardi Superior", "Brugal 1888", "Mount Gay"], 0),
      q("Which rum is aged at the base of an active volcano?",
        ["Flor de Caña 12", "Appleton Estate", "Brugal 1888", "Diplomático Planas"], 0),
      q("Which distillery has the world's oldest surviving deed, dated 1703?",
        ["Mount Gay", "Appleton", "Bacardi", "Brugal"], 0),
      q("What is Diplomático Ambassador finished in?",
        ["Pedro Ximénez sherry casks", "New oak", "Wine barrels", "Stainless steel"], 0),
      q("How many rums are blended into Appleton Estate Signature?",
        ["15", "3", "40", "One"], 0),
      q("Which white rum was created in 1862?",
        ["Bacardi Superior", "Diplomático Planas", "Malibu", "Brugal 1888"], 0)
    ]
  };

  /* COCKTAILS · Scottish Manhattan */
  const scottishManhattan = {
    id: "tc-2026-12-w2-cocktail",
    title: "Scottish Manhattan: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Scottish Manhattan",
        sections: [
          sec("The Build",
            "2 oz Glenfiddich 12yr single malt<br>1 oz Martini &amp; Rossi sweet vermouth<br>2 dashes Angostura bitters<br><br>Stirred with ice and strained into a martini glass. Garnished with a cherry.<br><br>It's a Manhattan built on Scotch instead of bourbon or rye. Glenfiddich means “Valley of the Deer” in Gaelic."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> deep amber, clear, polished<br><b>Aroma:</b> malt, dried fruit, baking spice<br><b>Texture:</b> smooth, silky, weighty<br><b>Taste:</b> malty, dried fruit, sweet vermouth, bitters<br><b>Finish:</b> warm, spiced, dry"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a Manhattan with Scotch.”<br><br><b>Painted:</b> “It's a Manhattan with a Scottish accent: malty Glenfiddich single malt, rich sweet vermouth and a few dashes of bitters, stirred cold. Smooth and warm, with dried fruit and baking spice.”",
            "A Manhattan drinker who wants malty and rounded instead of the usual bourbon or rye.", "Best for"),
          sec("The Manhattan Story",
            "The Manhattan's origin is debated. The most famous legend ties it to New York's Manhattan Club in the 1870s. What is clear is the formula: whiskey, sweet vermouth and bitters. Swap in Scotch and the drink is commonly called a Rob Roy, a name tied to a New York hotel in the 1890s. Ours uses single malt.")
        ]
      }
    ],
    test: [
      q("Which Scotch is in the Scottish Manhattan?",
        ["Glenfiddich 12yr", "Macallan 18", "Lagavulin 16", "Johnnie Walker Black"], 0),
      q("What does Glenfiddich mean in Gaelic?",
        ["Valley of the Deer", "Mountain of Gold", "River of Smoke", "House of Malt"], 0),
      q("How is it prepared?",
        ["Stirred and strained", "Shaken", "Blended", "Built on ice"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's a good Manhattan.”", "“It's got Scotch in it.”", "“Malty single malt, rich sweet vermouth and bitters, stirred cold. Smooth and warm, with dried fruit and spice.”", "“It's strong.”"], 2)
    ]
  };

  /* APPETIZERS · Jumbo Lump Mini Crab Cakes */
  const crabCakes = {
    id: "tc-2026-12-w2-crabcakes",
    title: "Jumbo Lump Crab Cakes: A Chesapeake Classic",
    category: "Food",
    chapters: [
      {
        title: "Where It Comes From",
        sections: [
          sec("Maryland and the Blue Crab",
            "The crab cake is a Maryland icon, built on the blue crab of the Chesapeake Bay. A crab has a few large pieces of meat from its swimming legs. Those large, whole pieces are called <b>jumbo lump</b>, the most prized and expensive meat in the crab. A crab cake made with lump meat is mostly crab, with just enough binder to hold it together.<br><br>The Maryland style is seasoned with Old Bay, a blend created by Gustav Brunn, a spice maker who fled Germany and settled in Baltimore, in 1939.",
            "“Jumbo lump is the biggest, most prized meat from the blue crab. It's mostly crab, barely held together.”", "Say it")
        ]
      },
      {
        title: "How We Make Them",
        sections: [
          sec("The Cakes",
            "Maryland crab mixed with mayo, Old Bay, lemon juice and zest, egg, panko and chives, formed into five small cakes (4 oz total) and fried until golden brown."),
          sec("The Plate",
            "Plated with a frisée salad dressed in lime-honey vinaigrette, and a spicy mayo that carries a Japanese accent: shichimi togarashi (Japanese seven spice), sesame oil, chili oil, ponzu and yuzu juice. Old Bay on one side, Japan on the other.<br><br>Contains shellfish, eggs, gluten, sesame, soy and chili.",
            "Cakebread Chardonnay, Pol Roger Rosé.", "Pairs with"),
          sec("Say It at the Table",
            "“They're Maryland-style crab cakes made with jumbo lump crab, so it's mostly crab. Five small cakes, fried golden, with a spicy mayo made with yuzu and Japanese seven spice, and a crisp lime-honey salad.”")
        ]
      }
    ],
    test: [
      q("What is “jumbo lump” crab meat?",
        ["The largest, most prized pieces of crab meat", "Shredded claw meat", "Imitation crab", "Crab roe"], 0),
      q("What seasoning is the Maryland classic?",
        ["Old Bay", "Cajun blend", "Garam masala", "Curry powder"], 0),
      q("How many crab cakes come per order?",
        ["Two", "Three", "Five", "Eight"], 2),
      q("What gives the spicy mayo its Japanese accent?",
        ["Shichimi togarashi and yuzu juice", "Chipotle", "Sriracha only", "Horseradish"], 0),
      q("Which Japanese citrus is in the spicy mayo?",
        ["Yuzu", "Lime", "Orange", "Grapefruit"], 0),
      q("Which allergens are in the dish?",
        ["Shellfish, eggs, gluten, sesame, soy", "Peanuts only", "Fish and nuts", "No allergens"], 0)
    ]
  };

  /* ENTRÉES · Whole Roasted Lobster */
  const lobster = {
    id: "tc-2026-12-w2-lobster",
    title: "Whole Roasted Lobster: Built Shell and All",
    category: "Food",
    chapters: [
      {
        title: "The Lobster Itself",
        sections: [
          sec("Why It Turns Red",
            "A live lobster is dark blue-green, almost brown. It turns red when it's cooked. The shell holds a red pigment that is locked in a protein bond. Heat breaks the bond and the red shows. That is why a cooked lobster is red.<br><br>A lobster grows by molting, shedding its shell and growing a larger one. A fresh-molted lobster is softer-shelled.",
            "“It's a live Maine lobster. It only turns red once it's cooked. Heat releases the pigment in the shell.”", "Say it")
        ]
      },
      {
        title: "How We Build It",
        sections: [
          sec("Poached, Cooled, Rebuilt",
            "A live 1.5 lb Maine lobster is lightly poached, then cooled in ice water, which stops the cooking and lets the meat release cleanly from the shell. The meat is diced into bite-size pieces and put back into the shell, so the guest never has to crack anything.<br><br>In service it is topped with garlic ponzu butter and roasted in a high-heat oven until medium well. Served with a grilled lemon."),
          sec("The Butter",
            "Garlic ponzu butter: jalapeño, garlic, togarashi (Japanese seven spice), salt, shiso leaves (Japanese mint) and house ponzu. It's rich, citrusy, a little spicy, a little herbal.<br><br>Contains shellfish, dairy, soy, garlic and alcohol.",
            "Joseph Drouhin “Les Folatières”, Dom Pérignon.", "Pairs with"),
          sec("Say It at the Table",
            "“It's a live Maine lobster, cooked in the shell and taken out, cut up, and put back in so it's ready to eat. Then it's roasted under a garlic butter made with ponzu, jalapeño and shiso, a Japanese mint.”")
        ]
      }
    ],
    test: [
      q("What color is a live lobster?",
        ["Dark blue-green or brown", "Bright red", "Orange", "White"], 0),
      q("Why is the lobster cooled in ice water after poaching?",
        ["It stops the cooking and releases the meat from the shell", "To make it colder for serving", "To clean it", "To add salt"], 0),
      q("How big is our whole lobster?",
        ["1.5 lbs", "5 lbs", "8 oz", "3 lbs"], 0),
      q("What is shiso?",
        ["A Japanese mint", "A pepper", "A seaweed", "A mushroom"], 0),
      q("How is the butter-topped lobster finished?",
        ["Roasted in a high-heat oven", "Fried", "Grilled raw", "Steamed"], 0),
      q("What does the meat go back into?",
        ["The shell", "A bowl", "A pastry", "A skewer"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Scottish Salmon */
  const salmon = {
    id: "tc-2026-12-w2-salmon",
    title: "Scottish Salmon: From Fjord to Nigiri",
    category: "Food",
    chapters: [
      {
        title: "The Fish",
        sections: [
          sec("Raised in Strong Currents",
            "Our salmon is Atlantic salmon raised in the strong currents of Scottish fjords. The currents keep the fish swimming against the flow, which builds even marbling: firm muscle with fine lines of fat. High in oil, soft and silky, with a buttery finish.<br><br>It's cold-water fish, and the cold is why it's rich.",
            "“It's raised in strong Scottish currents. The fish swims hard, so it's firm, but it's fatty too, so it melts.”", "Say it"),
          sec("A Newcomer to Sushi",
            "Raw salmon is a recent addition to sushi. In the 1980s, Norway ran a campaign to convince Japan to eat its salmon raw, and it worked. Today salmon is one of the most-ordered pieces of sushi in the world.")
        ]
      },
      {
        title: "How It's Served",
        sections: [
          sec("On Our Menu",
            "Sliced to order and served raw as sashimi, or pressed over rice as nigiri. Sometimes it's finished with a light sear, called aburi style, which melts the surface fat and adds a toasty note.<br><br>Contains fish. Nigiri contains vinegar and mustard.",
            "Joseph Drouhin “Les Folatières”.", "Pairs with"),
          sec("Say It at the Table",
            "“It's Scottish Atlantic salmon, raised in strong currents, so it's firm but very buttery. We serve it raw as sashimi or nigiri, or lightly seared for a toasty finish.”")
        ]
      }
    ],
    test: [
      q("Where is our salmon raised?",
        ["Scottish fjords", "Alaska", "Chile", "Japan"], 0),
      q("What kind of salmon is it?",
        ["Atlantic", "Sockeye", "King", "Coho"], 0),
      q("What does aburi style mean?",
        ["A light sear", "Deep fried", "Smoked", "Cured"], 0),
      q("What do the strong currents give the fish?",
        ["Firm muscle with fine marbling", "A smoky flavor", "A dry texture", "Extra salt"], 0),
      q("What decade did Norway run its campaign to get Japan eating raw salmon?",
        ["The 1980s", "The 1880s", "The 1920s", "The 2010s"], 0),
      q("How is it prepared?",
        ["Sliced to order", "Frozen and shaved", "Slow-cooked", "Pickled"], 0)
    ]
  };

  return [wine, rums, scottishManhattan, crabCakes, lobster, salmon];
})();
