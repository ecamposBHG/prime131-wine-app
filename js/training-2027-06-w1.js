// Prime 131 — Training Calendar: June 2027, Week 1 lessons.
// Loaded before training-2027-06.js, which links these to the calendar.

const TC_2027_06_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Sokol Blosser / Château Fuissé */
  const wine = {
    id: "tc-2027-06-w1-wine",
    title: "Sokol Blosser & Château Fuissé: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Sokol Blosser “Redland Cuvée”",
        sections: [
          sec("A Prune Orchard and a VW Camper",
            "In 1968, Bill Blosser and Susan Sokol Blosser found an abandoned prune orchard southwest of Portland, arriving in a VW camper with no farming background. They planted Pinot Noir there in 1971, before Oregon had much of a wine industry. Today the estate is certified organic and B Corp certified, run by their children, with Alex Sokol Blosser as winemaker.<br><br>“Redland” is the iron-rich Jory soil of the Dundee Hills, volcanic in origin and rust red. This blend draws from vineyards across the Willamette Valley, so it's more fruit-forward and easier to drink than the estate's single-vineyard bottlings. Red cherry, cranberry, rhubarb, baking spice.<br><br><b>Say it:</b> “It's an Oregon Pinot from one of the founding families of the valley: red cherry, cranberry and rhubarb, bright and easy with food.”",
            "Marinated Chicken, Grilled Romaine Salad, Scottish Salmon.", "Pairs with")
        ]
      },
      {
        title: "Château Fuissé “Tête de Cuvée”",
        sections: [
          sec("The Benchmark of Pouilly-Fuissé",
            "The domaine dates to 1368, and the Vincent family has run Château Fuissé since 1862. Antoine Vincent, the fifth generation, makes the wine after taking over from his father, Jean-Jacques. His sister Bénédicte and her husband run the commercial side.<br><br>Tête de Cuvée is a blend of more than 40 of the estate's best parcels across Pouilly and Fuissé, each vinified separately, then aged on its lees in oak. Grapefruit, white peach, green apple, vanilla, with a creamy texture.<br><br><b>Say it:</b> “Château Fuissé is the benchmark estate for Pouilly-Fuissé, run by the same family since 1862. It's a blend of more than 40 parcels: grapefruit, white peach and a creamy oak finish.”",
            "Scottish Salmon, Salt-Grilled Branzino, Marinated Chicken.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What did Bill and Susan Sokol Blosser find in 1968?",
        ["An abandoned prune orchard", "A cattle ranch", "A vineyard for sale", "An old winery"], 0),
      q("What does “Redland” refer to?",
        ["Iron-rich Jory soil in the Dundee Hills", "A red grape variety", "A red barn", "A type of barrel"], 0),
      q("Which family has run Château Fuissé since 1862?",
        ["The Vincent family", "The Saget family", "The Mondavi family", "The Sokol family"], 0),
      q("How many parcels go into Tête de Cuvée?",
        ["More than 40", "One", "About 5", "Exactly 12"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Johnnie Walker & Chivas Regal */
  const blends = {
    id: "tc-2027-06-w1-blends",
    title: "Johnnie Walker & Chivas Regal: Blended Scotch",
    category: "Bar",
    chapters: [
      {
        title: "What Blended Means",
        sections: [
          sec("Many Distilleries, One Recipe",
            "A blended Scotch is made by combining whiskies from many distilleries into one consistent recipe. A single malt comes from one distillery. Both brands on our list are blends, and the blender's job is to make the same flavor every year.")
        ]
      },
      {
        title: "Johnnie Walker",
        sections: [
          sec("Johnnie Walker Black",
            "Aged a minimum of 12 years and built from whisky from more than three dozen distilleries. Peated malts such as Talisker and Lagavulin supply the smoke, and Cardhu supplies a gentler malt backbone. <b>Tastes:</b> vanilla, dried fruit, smoke, spice. It started as “Old Highland Whisky” in 1820, and got its color-based name in 1909, when customers began asking for bottles by label color."),
          sec("Johnnie Walker Blue",
            "No age statement, on purpose. It's blended from the brand's rarest stocks, including, at times, whisky from distilleries that have closed, so quality of the components sets the recipe instead of a printed number. <b>Tastes:</b> honey, smoke, dried fruit, dark chocolate. It's an allocated bottle and our top shelf pick on this list for a guest who wants to make an impression.")
        ]
      },
      {
        title: "Chivas Regal",
        sections: [
          sec("Chivas Regal 12 & 15",
            "Built around Strathisla, one of the oldest working distilleries in Speyside, and blended by Colin Scott, master blender since 1989. The first Chivas Regal in 1909 was a 25-year-old blend. The 12 Year came with the brand's return to the US after Prohibition, in 1938. The 15 Year (allocated) uses the same recipe with three more years of age. <b>12 tastes:</b> fruit, honey, hazelnut, vanilla. <b>15 tastes:</b> dried fruit, honey, toffee, spice.")
        ]
      },
      {
        title: "Telling Them Apart",
        sections: [
          sec("The Short Version",
            "<b>Smoky:</b> Johnnie Walker Black, thanks to Talisker and Lagavulin in the blend.<br><b>Soft and honeyed:</b> Chivas Regal, built on Strathisla.<br><b>Rare and rich:</b> Johnnie Walker Blue.<br><b>A step up from the 12:</b> Chivas 15, with more depth and toffee.")
        ]
      }
    ],
    test: [
      q("What is a blended Scotch?",
        ["Whiskies from many distilleries combined into one recipe", "Whisky from a single distillery", "Whisky mixed with grain neutral spirit only", "Whisky aged in two countries"], 0),
      q("Which peated malts give Johnnie Walker Black its smoke?",
        ["Talisker and Lagavulin", "Macallan and Glenfiddich", "Strathisla and Cardhu", "Laphroaig and Ardbeg"], 0),
      q("What is Johnnie Walker Black's minimum age?",
        ["12 years", "No age statement", "18 years", "25 years"], 0),
      q("Why does Johnnie Walker Blue have no age statement?",
        ["The recipe is built on the quality of rare stocks, not a printed age", "It's too young", "It's a new brand", "It's required by law"], 0),
      q("Which distillery sits at the heart of Chivas Regal?",
        ["Strathisla", "Talisker", "Lagavulin", "Cardhu"], 0),
      q("Who has been Chivas Regal's master blender since 1989?",
        ["Colin Scott", "Jim McEwan", "Dave Pickerell", "Richard Paterson"], 0),
      q("What was Chivas Regal's first product in 1909?",
        ["A 25-year-old blend", "A 12-year-old blend", "A single malt", "A bourbon"], 0),
      q("Which flavor profile fits Chivas Regal 12?",
        ["Fruit, honey, hazelnut, vanilla", "Heavy smoke and tar", "Dark chocolate and smoke", "Pepper and citrus"], 0)
    ]
  };

  /* COCKTAILS · Paper Plane */
  const paperplane = {
    id: "tc-2027-06-w1-cocktail",
    title: "Paper Plane: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Paper Plane",
        sections: [
          sec("The Build",
            "¾ oz bourbon<br>¾ oz Aperol<br>¾ oz Amaro Nonino<br>¾ oz fresh lemon juice<br><br>Shaken with ice and strained into a chilled coupe. No garnish."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> amber-orange, clear<br><b>Aroma:</b> citrus, orange peel, herbal<br><b>Texture:</b> crisp, silky<br><b>Taste:</b> bitter, citrusy, herbal, balanced<br><b>Finish:</b> clean, lightly bitter"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a bourbon drink with Aperol.”<br><br><b>Painted:</b> “It's equal parts bourbon, Aperol, amaro and lemon: bitter, citrusy and balanced. It's a modern classic.”",
            "A guest who wants something bitter, citrusy and modern instead of a straightforward Old Fashioned.", "Best for"),
          sec("The Story",
            "Created in 2008 by bartender Sam Ross for the opening menu at The Violet Hour in Chicago, and named after the M.I.A. song “Paper Planes.” The equal-parts ratio is why it spread so fast among bartenders: it's easy to remember and easy to scale.")
        ]
      }
    ],
    test: [
      q("What is the ratio of a Paper Plane?",
        ["Equal parts: ¾ oz of each ingredient", "2 oz bourbon, ½ oz of the rest", "Mostly Aperol", "1 oz bourbon, ¼ oz of the rest"], 0),
      q("Which amaro goes into it?",
        ["Amaro Nonino", "Fernet-Branca", "Averna", "Campari"], 0),
      q("Who created it?",
        ["Sam Ross", "Harry Craddock", "Trader Vic", "Jerry Thomas"], 0),
      q("What is it named after?",
        ["The M.I.A. song “Paper Planes”", "A Chicago airline", "A classic cocktail book", "A bar in Houston"], 0)
    ]
  };

  /* APPETIZERS · Sushi Rolls: Explaining the Menu */
  const rolls = {
    id: "tc-2027-06-w1-rolls",
    title: "Sushi Rolls: Explaining the Menu",
    category: "Food",
    chapters: [
      {
        title: "The Basics",
        sections: [
          sec("How Every Roll Is Made",
            "Each roll starts with seasoned sushi rice spread on nori, filled, rolled and cut into 8 equal pieces. The rice is seasoned with rice vinegar, salt, sugar and konbu seaweed. Nearly all contain fish, shellfish, soy, sesame or egg, so ask about allergies first.")
        ]
      },
      {
        title: "Eight Rolls, One Line Each",
        sections: [
          sec("The Specialty Rolls",
            "<b>Prime 131 Roll:</b> shrimp tempura, seared foie gras, avocado and shiso, topped with sliced A5 wagyu, yuzu aioli and eel sauce. The most luxurious one.<br><b>Dragon Roll:</b> shrimp tempura, Maryland blue crab salad and mango, topped with avocado, spicy mayo and sriracha.<br><b>Miso Salmon Roll:</b> kanpyo, asparagus tempura and avocado, topped with torched Scottish salmon, truffle oil, teriyaki miso and ponzu."),
          sec("The Tuna and Yellowtail Rolls",
            "<b>Crunchy Spicy Tuna Roll:</b> a spicy tuna mix with avocado, tama arare (crispy rice puffs) and kaiware (radish sprouts), with spicy mayo and eel sauce.<br><b>Negi Toro Roll:</b> bluefin otoro and scallions, rolled seaweed outside. Caviar can be added for a charge.<br><b>Yellowtail Serrano Roll:</b> hamachi, cucumber, kizami wasabi and scallions, topped with serrano pepper and wasabi mayo."),
          sec("The Familiar Ones",
            "<b>131 California Roll:</b> king crab, avocado and cucumber with spicy mayo, finished with orange tobiko and fresh lemon.<br><b>Seared Spicy Salmon Tartare Roll:</b> a spiced salmon mix with seared salmon, spicy aioli, ponzu and arare.")
        ]
      },
      {
        title: "Recommending",
        sections: [
          sec("Match the Guest",
            "<b>New to sushi, or wants cooked:</b> 131 California Roll or Dragon Roll (shrimp tempura).<br><b>Wants luxury:</b> Prime 131 Roll or Negi Toro Roll.<br><b>Wants heat:</b> Yellowtail Serrano or Crunchy Spicy Tuna.<br><br>Wine on the list pairs the California Roll and Crunchy Spicy Tuna Roll with Emmolo Sauvignon Blanc, and the Negi Toro Roll with Flowers Pinot Noir. Sake by the glass, Yoshi No Gawa “Winter Warrior,” is listed with the sushi roll program.")
        ]
      }
    ],
    test: [
      q("How many pieces is each roll cut into?",
        ["8", "4", "6", "12"], 0),
      q("What tops the Prime 131 Roll?",
        ["Sliced A5 wagyu", "Salmon", "Eel", "Tobiko only"], 0),
      q("What is in the Dragon Roll?",
        ["Shrimp tempura, blue crab salad, mango", "Raw tuna and avocado", "Salmon and cream cheese", "Eel and cucumber"], 0),
      q("What are tama arare?",
        ["Crispy rice puffs", "Fish eggs", "Pickled ginger", "Seaweed salad"], 0),
      q("Which roll has hamachi and kizami wasabi?",
        ["Yellowtail Serrano Roll", "Negi Toro Roll", "Dragon Roll", "Miso Salmon Roll"], 0),
      q("Which roll is rolled with the seaweed outside?",
        ["Negi Toro Roll", "Dragon Roll", "131 California Roll", "Crunchy Spicy Tuna Roll"], 0)
    ]
  };

  /* ENTRÉES · Tomahawk: The Cut */
  const tomahawk = {
    id: "tc-2027-06-w1-tomahawk",
    title: "32oz Australian Tomahawk: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("What a Tomahawk Is",
            "A 32 oz bone-in cut from the rib section, with the full rib bone left on for presentation. It's Wagyu graded 9+, seasoned with salt and pepper, finished with rendered A5 wagyu fat and garlic confit. The guest chooses the wood it's cooked over: live post oak, pecan or bourbon wood.",
            "“It's a 32-ounce bone-in Australian Wagyu rib steak, cooked over live wood: post oak, pecan or bourbon wood.”", "Say it")
        ]
      },
      {
        title: "The Beef",
        sections: [
          sec("Sher Wagyu",
            "The Wagyu is from Sher Wagyu, run by Nick and Vicki Sher, who calved the first purebred Wagyu embryo calf in Australia on February 11, 1992. The Fullblood herd is based at Ballan, in central Victoria. The cattle are traceable to their Japanese ancestors and DNA registered. The beef is natural, hormone and antibiotic free.<br><br>The cattle are pasture fed until 18 months, then grain fed for 400+ days."),
          sec("Selling It",
            "It's a big-format steak, for a guest who wants a big cut. Ask which wood they'd like. It contains garlic.",
            "Caymus Cabernet by the glass. The bottle list pairs it with Napa Cabernets such as Joseph Phelps, Duckhorn, Silver Oak, Far Niente and Opus One.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How big is the Australian Tomahawk?",
        ["32 oz", "16 oz", "48 oz", "24 oz"], 0),
      q("What wood choices does a guest have?",
        ["Live post oak, pecan or bourbon wood", "Hickory only", "Mesquite or oak", "Charcoal only"], 0),
      q("Which farm raises the Wagyu?",
        ["Sher Wagyu", "Snake River Farms", "Kobe Cattle Co.", "Creekstone"], 0),
      q("Where is the Fullblood herd based?",
        ["Ballan, central Victoria", "Sydney", "Perth", "Queensland"], 0),
      q("How long are the cattle grain fed?",
        ["400+ days", "30 days", "6 weeks", "They aren't"], 0),
      q("What finishes the steak besides salt and pepper?",
        ["Rendered A5 wagyu fat and garlic confit", "Béarnaise", "Truffle butter", "Soy glaze"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Premium Sashimi Platter */
  const sashimi = {
    id: "tc-2027-06-w1-sashimi",
    title: "Premium Sashimi Platter",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Chef Picks the Fish",
            "The Premium Sashimi Platter is the chef's choice of 5, 9 or 12 kinds of the day's freshest sashimi, two pieces of each kind. It's served over crushed ice, lit from underneath, with daikon, shiso and other garnishes. The fish changes with what's best that day, and can include yellowfin tuna (maguro), lean bluefin (akami), medium fatty bluefin (chutoro), fatty bluefin (otoro), Scottish salmon, fresh oysters with ponzu, salmon roe (ikura) and red sea bream (madai).",
            "“It's the chef's choice of the freshest fish today, two pieces of each, on crushed ice. You choose 5, 9 or 12 kinds.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "The platter contains fish and shellfish. The kitchen can adjust for soy, gluten and shellfish. Bluefin tuna is cut into three: akami (lean), chutoro (medium fatty) and otoro (fattiest).",
            "Yoshi No Gawa “Winter Warrior” sake, a clean junmai ginjo built for raw fish.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many kinds can a guest choose?",
        ["5, 9 or 12", "3, 6 or 9", "Only 5", "Only 12"], 0),
      q("How many pieces of each kind?",
        ["Two", "One", "Four", "Six"], 0),
      q("What is it served over?",
        ["Crushed ice with light underneath", "A hot stone", "Rice", "A wooden board only"], 0),
      q("Which is the fattiest cut of bluefin?",
        ["Otoro", "Akami", "Chutoro", "Madai"], 0),
      q("What is akami?",
        ["Lean bluefin tuna", "Red sea bream", "Salmon roe", "Fatty tuna"], 0),
      q("Which sake is paired?",
        ["Yoshi No Gawa “Winter Warrior”", "Tozai Snow Maiden", "Dassai 23", "Hakkaisan"], 0)
    ]
  };

  return [wine, blends, paperplane, rolls, tomahawk, sashimi];
})();
