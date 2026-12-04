// Prime 131 — Training Calendar: December 2026, Week 1 lessons.
// Loaded before training-2026-12.js, which links these to the calendar.

const TC_2026_12_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Opus One / Ladoucette Pouilly-Fumé */
  const wine = {
    id: "tc-2026-12-w1-wine",
    title: "Opus One & Ladoucette Pouilly-Fumé: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Opus One",
        sections: [
          sec("A Handshake Between Napa and Bordeaux",
            "Robert Mondavi, the man who put Napa Valley on the world map, and Baron Philippe de Rothschild of Château Mouton Rothschild, one of Bordeaux's five First Growths, first talked about making a wine together over a lunch in 1970. They sealed it with a handshake in 1979. It became one of the first Napa-Bordeaux partnerships ever made.<br><br>The wine is a Bordeaux-style blend of Cabernet Sauvignon, Cabernet Franc, Merlot, Petit Verdot and Malbec from the Oakville vineyard. The name signals ambition: a first great work. Winemaker: Michael Silacci. Cassis, black cherry, cedar.<br><br><b>Say it:</b> “Robert Mondavi and the Rothschilds of Château Mouton Rothschild shook hands on this wine in 1979. Napa fruit, Bordeaux philosophy, and the name means ‘first great work.’”",
            "Tomahawk, Porterhouse, Chicken Fried Lobster.", "Pairs with")
        ]
      },
      {
        title: "Ladoucette Pouilly-Fumé",
        sections: [
          sec("The Flint in the Glass",
            "Ladoucette is from Pouilly-Fumé in France's Loire Valley, directly across the Loire River from Sancerre. Two families, the Comte Lafond and Ladoucette families, have owned the area's largest and most famous vineyards since 1787, when the estate was bought from the illegitimate daughter of King Louis XV. Baron Patrick de Ladoucette took over in 1972.<br><br>“Fumé” means smoked, but nothing is smoked. The smoky, gunflint note comes from silex, or flint, running through the limestone and marl soil. It's 100% Sauvignon Blanc: citrus, green apple, flint, no oak.<br><br><b>Say it:</b> “This estate has been in the same two families since 1787, bought from King Louis XV's daughter. The smoky note is flint in the soil. If you like Sancerre, this is across the river.”",
            "East Coast Oysters, Tuna Tartare, Yellowtail Carpaccio.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Who founded Opus One together?",
        ["Robert Mondavi and Baron Philippe de Rothschild", "Joseph Phelps and Opus Rothschild", "Robert Parker and Baron Mouton", "Two Napa neighbors"], 0),
      q("In what year did the Opus One partnership become official?",
        ["1879", "1945", "1979", "2005"], 2),
      q("Where does Pouilly-Fumé's smoky note come from?",
        ["Flint in the soil", "Smoked oak barrels", "Wood fires in the cellar", "Toasted grapes"], 0),
      q("Which grape is Ladoucette Pouilly-Fumé?",
        ["Chardonnay", "Chenin Blanc", "Sauvignon Blanc", "Viognier"], 2)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Cognac */
  const cognac = {
    id: "tc-2026-12-w1-cognac",
    title: "Cognac: How It's Made and How It Tastes",
    category: "Bar",
    chapters: [
      {
        title: "What Makes It Cognac",
        sections: [
          sec("From Grapes to Brandy",
            "Cognac is a brandy from the Cognac region of France, so it starts with grapes, not grain or sugarcane. The main grape is Ugni Blanc. The wine is distilled twice in copper pot stills and the new spirit, called <b>eau-de-vie</b>, goes into French oak barrels to age.<br><br>Wood does most of the work: it adds vanilla and spice, and over decades it builds the dried-fruit, nutty, almost leathery character called <b>rancio</b>. Cellar masters then blend many eaux-de-vie, often of different ages, so a bottle tastes the same year after year."),
          sec("Age Names",
            "Cognac's age name is set by the youngest eau-de-vie in the blend:<br><b>VS:</b> at least 2 years<br><b>VSOP:</b> at least 4 years<br><b>XO:</b> at least 10 years<br><br>Most prestige bottlings go well past the minimum."),
          sec("The Crus",
            "The region is split into growing areas called crus. <b>Grande Champagne</b> is the most prestigious, and it makes long-lived, floral, refined eaux-de-vie. <b>Petite Champagne</b> is next. <b>Borderies</b> is the smallest and rarest, known for rich, spiced, nutty character. “Fine Champagne” on a label means a blend of Grande and Petite Champagne only. It has nothing to do with sparkling wine.")
        ]
      },
      {
        title: "Cognacs on Our List",
        sections: [
          sec("Rémy Martin 1738 & XO",
            "<b>1738:</b> named for the 1738 royal warrant King Louis XV gave Rémy Martin to plant vineyards. A Fine Champagne blend, 65% Grande Champagne and 35% Petite Champagne, from over 240 eaux-de-vie aged 4 to 20 years. <b>Tastes:</b> ripe apricot, toasted bread, butterscotch, baking spice.<br><br><b>XO:</b> over 400 eaux-de-vie, some aged more than 37 years, roughly 85% Grande Champagne. <b>Tastes:</b> ripe plum, candied orange, roasted cocoa, hazelnut, with a long finish."),
          sec("Martell Cordon Bleu",
            "Martell is one of the oldest cognac houses still operating, founded in 1715 by an Englishman. Cordon Bleu is built around a meaningful share of Borderies, the smallest and rarest cru. It is an XO-tier blend with no fixed age statement. <b>Tastes:</b> dried fruit, nutmeg, toasted oak, spice."),
          sec("Hennessy Paradis",
            "First assembled in 1979 by cellar master Maurice Fillioux from over 100 eaux-de-vie, the oldest more than a century old, drawn from several crus. <b>Tastes:</b> dark fruit, spice, toasted hazelnut, dark chocolate. It's on allocation, so availability varies."),
          sec("Louis XIII",
            "Rémy Martin's ultra-prestige blend: up to 1,200 eaux-de-vie, all from Grande Champagne, aged 40 to 100 years. Cellar masters work with components they will never see finished in their lifetime. <b>Tastes:</b> honey, dried rose, fig, leather.")
        ]
      }
    ],
    test: [
      q("What does cognac start from?",
        ["Grapes", "Grain", "Sugarcane", "Agave"], 0),
      q("How is cognac distilled?",
        ["Once in a column still", "Twice in copper pot stills", "Three times in steel", "Never: it's blended wine"], 1),
      q("What is the minimum age of an XO?",
        ["2 years", "4 years", "10 years", "25 years"], 2),
      q("Which is the smallest and rarest cru, used heavily in Martell Cordon Bleu?",
        ["Borderies", "Grande Champagne", "Petite Champagne", "Fins Bois"], 0),
      q("Which Rémy Martin is named for a 1738 royal warrant?",
        ["The 1738", "The XO", "Louis XIII", "VS"], 0),
      q("What does “Fine Champagne” on a cognac label mean?",
        ["It's sparkling", "A blend of Grande and Petite Champagne crus", "It's aged exactly 15 years", "It was made with Champagne grapes"], 1),
      q("Where do all of Louis XIII's eaux-de-vie come from?",
        ["Grande Champagne", "Borderies", "Several regions", "Bordeaux"], 0),
      q("Which cognac was first assembled in 1979 by Maurice Fillioux?",
        ["Hennessy Paradis", "Rémy Martin XO", "Martell Cordon Bleu", "Louis XIII"], 0)
    ]
  };

  /* COCKTAILS · Gold Fashioned */
  const goldFashioned = {
    id: "tc-2026-12-w1-cocktail",
    title: "Gold Fashioned: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Gold Fashioned",
        sections: [
          sec("The Build",
            "1.5 oz Jameson Irish Whiskey<br>0.5 oz WhistlePig PiggyBack 6yr Rye<br>0.25 oz Cabernet simple syrup (house prep)<br>2 dashes Angostura bitters<br><br>Stirred and strained over a large cube. Garnished with an orange peel and a Luxardo cherry.<br><br>The Cabernet syrup is red wine blended with sugar until smooth. The smooth Irish whiskey gets its backbone from a splash of spicy rye."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> amber, glossy, deep red cherry, bright orange peel<br><b>Aroma:</b> orange oil, oak, dark cherry<br><b>Texture:</b> smooth, round, silky<br><b>Taste:</b> whiskey, red wine sweetness, oak spice<br><b>Finish:</b> warm, lingering spice and bitters"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's just an Old Fashioned.”<br><br><b>Painted:</b> “It's an Old Fashioned made richer: smooth Irish whiskey and a little spicy rye, sweetened with a house red wine syrup instead of sugar, finished with orange peel and a Luxardo cherry. Smooth, warm, a little spiced.”",
            "An Old Fashioned drinker who wants something a touch sweeter and more layered.", "Best for"),
          sec("The Old Fashioned Story",
            "In 1806 a New York paper, <i>The Balance and Columbian Repository</i>, described a “cock-tail” as spirit, sugar, water and bitters. That is the recipe we now call an Old Fashioned. Later, bartenders began adding liqueurs and fruit to cocktails, and drinkers who wanted the original style started asking for the “old-fashioned” one. The name stuck.")
        ]
      }
    ],
    test: [
      q("Which two whiskeys are in the Gold Fashioned?",
        ["Jameson and WhistlePig PiggyBack Rye", "Maker's Mark and Bulleit", "Woodford and Jameson", "Crown Royal and Rye"], 0),
      q("What replaces the plain sugar syrup?",
        ["Honey syrup", "Cabernet simple syrup", "Agave", "Maple syrup"], 1),
      q("What is the garnish?",
        ["Orange peel and Luxardo cherry", "Mint", "A cinnamon stick", "Pineapple"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's our most popular.”", "“It's whiskey and syrup.”", "“Smooth Irish whiskey with a little spicy rye, a red wine syrup, orange oil and a Luxardo cherry. Warm and round.”", "“It's strong.”"], 2)
    ]
  };

  /* APPETIZERS · East Coast Oysters */
  const oysters = {
    id: "tc-2026-12-w1-oysters",
    title: "East Coast Oysters: Taste of the Water",
    category: "Food",
    chapters: [
      {
        title: "Why Every Oyster Tastes Different",
        sections: [
          sec("One Species, Many Waters",
            "East Coast oysters are all one species, the Eastern oyster, from Atlantic waters. Yet one from a cold, salty bay tastes different from one raised in a calmer, less salty estuary. The oyster takes on the character of the water it grows in: its salt, its minerals, its temperature. Oyster people call that <b>merroir</b>, the sea's version of terroir.<br><br>An oyster feeds by filtering the water around it, so what you taste is the place it lived.",
            "“Same species, different water. You're tasting where it grew up.”", "Say it"),
          sec("The Oldest Shortcut to a Meal",
            "Oysters have been eaten along the coast for thousands of years. Coastal communities left huge piles of discarded shells behind, called middens, that archaeologists still study. Eating one raw, straight from the shell, is as old as it gets.")
        ]
      },
      {
        title: "How We Serve Them",
        sections: [
          sec("Chilled",
            "Six freshly shucked East Coast oysters on the half shell with house shallot ponzu, fresh grated wasabi root and a lemon wedge.<br><br>The ponzu is made in house: gluten-free soy sauce, mirin, rice vinegar, sake, konbu, bonito flakes, shallots, orange peel and juice. The wasabi is the real root, grated, not the green paste most people know. That paste is usually horseradish dyed green. Real wasabi is gentler and sweeter."),
          sec("Roasted",
            "Shocked fresh, dressed with a charred fresno and coconut vinaigrette, topped with toasted panko, and roasted in the oven. The vinaigrette is red bell pepper, shiro dashi, fresno pepper, fish sauce, rice vinegar, coconut milk and lime. Creamy, spicy, bright, crunchy.",
            "Ladoucette Pouilly-Fumé, Louis Michel Chablis Vaillons, Dom Pérignon.", "Pairs with"),
          sec("Say It at the Table",
            "“They're East Coast oysters, served two ways: raw, with a house shallot ponzu and real grated wasabi root, or roasted with a charred chili and coconut sauce and a crunchy panko top. The raw ones taste of the sea. The roasted ones are creamy and spicy.”")
        ]
      }
    ],
    test: [
      q("What is the word for an oyster tasting of the water where it grew?",
        ["Merroir", "Middens", "Brine", "Mirin"], 0),
      q("What species are our East Coast oysters?",
        ["Pacific oysters", "Eastern oysters", "Kumamotos", "European flats"], 1),
      q("What fresh ingredient comes with the chilled oysters?",
        ["Grated wasabi root", "Horseradish paste", "Tabasco", "Cocktail sauce"], 0),
      q("What do the roasted oysters get finished with?",
        ["Hollandaise", "Charred fresno and coconut vinaigrette with toasted panko", "Garlic butter and cheese", "Cream sauce"], 1),
      q("What is most “wasabi” paste really made of?",
        ["Horseradish dyed green", "Pure wasabi", "Green mustard", "Seaweed"], 0),
      q("How many oysters come per order?",
        ["Three", "Six", "Twelve", "Eight"], 1)
    ]
  };

  /* ENTRÉES · Miso Marinated Cod */
  const cod = {
    id: "tc-2026-12-w1-cod",
    title: "Miso Marinated Cod: A Fish That Isn't Cod",
    category: "Food",
    chapters: [
      {
        title: "The Fish",
        sections: [
          sec("Black Cod Is Sablefish",
            "Our “cod” is Alaskan wild black cod, which is really sablefish. It's not related to true cod. It lives in deep, cold Pacific waters, and it's naturally very high in oil, which makes it buttery, rich and hard to overcook.<br><br>Chef Nobu Matsuhisa made miso-marinated black cod famous in the United States, and it became one of the most copied dishes in modern Japanese cooking.",
            "“It's called black cod, but it's actually sablefish. It's wild, from Alaska, and so rich it flakes like butter.”", "Say it")
        ]
      },
      {
        title: "The Cure and the Cook",
        sections: [
          sec("Twenty-Four Hours in Miso",
            "The fish is portioned into 8 oz pieces and cured for at least 24 hours in a marinade of white miso, sake, mirin and sugar. Miso is fermented soybean paste. It seasons the fish and, because it's sweet, it caramelizes beautifully when cooked.<br><br>In service it's cooked in the Jasper until caramelized, then the bones come out and it's served without skin."),
          sec("The Plate",
            "Grilled bok choy and a coconut lemongrass espuma, a light foam made with coconut milk, lime, kaffir lime leaf, ginger, lemongrass, cilantro, basil, mint and Thai chili, set with agar. It's garnished with dried chive powder. The foam adds cool, bright, herbal contrast to the sweet, caramelized fish.<br><br>Contains fish, soy, alcohol and garlic. Gluten-free version available."),
          sec("Say It at the Table",
            "“It's wild Alaskan black cod, which is actually sablefish: buttery and rich. We cure it in sweet white miso for a full day, then caramelize it and serve it with a cool coconut-lemongrass foam.”")
        ]
      }
    ],
    test: [
      q("What fish is “black cod”?",
        ["Sablefish", "Atlantic cod", "Haddock", "Pollock"], 0),
      q("How long is the fish cured in the miso marinade?",
        ["30 minutes", "At least 24 hours", "One week", "It isn't cured"], 1),
      q("What is miso?",
        ["Fermented soybean paste", "Rice vinegar", "Fish sauce", "Seaweed broth"], 0),
      q("What is served with the cod?",
        ["Grilled bok choy and coconut lemongrass espuma", "Mashed potatoes", "Spinach gratin", "Rice pilaf"], 0),
      q("Who made miso-marinated black cod famous in the US?",
        ["Chef Nobu Matsuhisa", "Julia Child", "Wolfgang Puck", "Chef Boyardee"], 0),
      q("Why is black cod hard to overcook?",
        ["It's very high in oil", "It's very lean", "It's frozen", "It's served raw"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Uni */
  const uni = {
    id: "tc-2026-12-w1-uni",
    title: "Uni: Sea Urchin, USA vs. Japan",
    category: "Food",
    chapters: [
      {
        title: "What You're Eating",
        sections: [
          sec("The Urchin",
            "Uni is the edible part of a sea urchin, the spiny, round creature that lives on rocky ocean floors. Inside, the urchin has five golden-orange tongues, called lobes. Each one is a reproductive organ. They're often called “roe,” though that's not quite right.<br><br>Urchins graze on kelp. What the kelp is like decides how the uni tastes: sweeter, richer, more mineral.",
            "“It's the creamy golden part inside a sea urchin. The urchin eats kelp, and that's what you taste.”", "Say it"),
          sec("Served Raw, Handled Gently",
            "Uni is delivered fresh and served raw, over rice as nigiri or on its own as sashimi. It's never cooked, and handled as little as possible because the texture is delicate: custard-like, creamy, melting.")
        ]
      },
      {
        title: "Two Origins on Our Menu",
        sections: [
          sec("Uni (U.S.A.)",
            "Domestic uni from Santa Barbara or Maine. It feeds on cold-water kelp forests off the American coast. The lobes are large and golden-orange with a thick, custard-like texture. <b>Tastes:</b> clean, sweet, fresh and ocean-bright."),
          sec("Uni (Japan)",
            "Japanese uni, typically Hokkaido Bafun or Murasaki. Hokkaido is prized worldwide because the urchins feed on mineral-dense kombu kelp. The lobes are smaller and firmer, a deep orange. <b>Tastes:</b> intense, rich, heavy umami.<br><br>Pronounced OO-nee."),
          sec("How to Offer It",
            "Is the guest new to uni? Start with U.S.A.: clean, sweet, creamy. A guest who already loves it, or likes bold flavors, will want Japan: smaller, deeper, richer.",
            "“Both are the same delicacy. The American one is clean and sweet. The Japanese one is smaller, firmer and much richer.”", "Say it")
        ]
      }
    ],
    test: [
      q("What does uni come from?",
        ["Sea urchin", "Sea cucumber", "Squid", "Scallop"], 0),
      q("What does an urchin eat that shapes how uni tastes?",
        ["Kelp", "Plankton", "Rice", "Crabs"], 0),
      q("Where does our domestic uni come from?",
        ["Santa Barbara or Maine", "Alaska", "Florida", "Hawaii"], 0),
      q("Which uni is smaller, firmer and richer in umami?",
        ["Japanese", "American", "They're the same", "Neither"], 0),
      q("Which kelp do Hokkaido urchins feed on?",
        ["Kombu", "Nori", "Wakame", "Hijiki"], 0),
      q("How is uni served?",
        ["Raw", "Deep fried", "Grilled", "Braised"], 0)
    ]
  };

  return [wine, cognac, goldFashioned, oysters, cod, uni];
})();
