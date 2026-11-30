// Prime 131 — Training Calendar: December 2026, Week 3 lessons.
// Loaded before training-2026-12.js, which links these to the calendar.

const TC_2026_12_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Heitz Lot C-91 / Louis Michel Chablis Vaillons */
  const wine = {
    id: "tc-2026-12-w3-wine",
    title: "Heitz “Lot C-91” & Louis Michel Vaillons: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Heitz Cellar “Lot C-91”",
        sections: [
          sec("A Blend Made Once, Brought Back",
            "Heitz Cellar released Napa's first single-vineyard Cabernet in 1966, from Martha's Vineyard. In 1969 Joe Heitz made one blend from his best vineyards, a one-time cuvée called Lot C-91. Decades later the winery brought it back to honor him.<br><br>Today it's blended from Heitz's most prized vineyards: Martha's, Trailside, Ink Grade, Linda Falls and The Only One. The idea is a wine greater than the sum of its single-vineyard parts. 100% Cabernet Sauvignon. Winemaker: Brittany Sherwood. Red and blue berries, spiced orange, Earl Grey.<br><br><b>Say it:</b> “Heitz made the first single-vineyard Cabernet in Napa. In 1969 Joe Heitz blended his best vineyards once, called it Lot C-91, and they've brought it back in his honor.”",
            "Ribeye, Short Rib, Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Louis Michel & Fils “Vaillons”",
        sections: [
          sec("Chablis Without Oak",
            "The Michel family has farmed in Chablis since 1850. By 1980 they had switched entirely from old oak barrels to stainless steel, to let Chablis's chalky Kimmeridgian limestone soil speak instead of oak. Today they're seen as the leading unoaked Chablis specialists, and widely considered one of the most underrated large domaines in the region. Winemaker: Guillaume Michel.<br><br>This is a 1er Cru, 100% Chardonnay. White peach, orange zest, flint. The opposite of a buttery Chardonnay.<br><br><b>Say it:</b> “The Michel family has farmed Chablis since 1850 and has never aged this wine in oak. It's all stainless steel, so it's pure: white peach, orange zest, flint.”",
            "East Coast Oysters, Hotate, Fire Grilled Shellfish Tower.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What did Heitz Cellar release in 1966 that was a first for Napa?",
        ["A single-vineyard Cabernet", "A sparkling wine", "A Pinot Noir", "A Chardonnay"], 0),
      q("How many times did Joe Heitz originally make Lot C-91?",
        ["Once, in 1969", "Every year", "Every decade", "Twice"], 0),
      q("What does Louis Michel age its Chablis in?",
        ["Stainless steel", "New French oak", "Concrete eggs", "Clay"], 0),
      q("Which grape is Chablis?",
        ["Chardonnay", "Sauvignon Blanc", "Riesling", "Chenin Blanc"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Mezcal */
  const mezcal = {
    id: "tc-2026-12-w3-mezcal",
    title: "Mezcal: How It's Made and How It Tastes",
    category: "Bar",
    chapters: [
      {
        title: "What Makes It Mezcal",
        sections: [
          sec("Agave in the Ground",
            "Mezcal is distilled from agave, and it can be made from many agave species. Most mezcal comes from the state of Oaxaca in Mexico. Espadín is the most common agave.<br><br>The signature step is the pit. The agave hearts, called piñas, are roasted underground in an earthen pit with wood and hot stones, covered, and left to cook. That's where the smoke comes from. The cooked piñas are crushed, often with a stone wheel called a tahona, fermented, then distilled.<br><br><b>Mezcal vs. tequila:</b> tequila is made from one agave, blue Weber, and is typically cooked in steam ovens. No pit, much less smoke."),
          sec("How to Describe It",
            "Not all mezcal is smoky in the same way. Some is bright and fruity with a touch of smoke, some is earthy and heavy. Talk about it as agave first, smoke second. “Joven” means unaged.",
            "“It's made like tequila's older cousin: roasted in an underground pit, so you get agave sweetness with a little campfire.”", "Say it")
        ]
      },
      {
        title: "Mezcals on Our List",
        sections: [
          sec("Ilegal Joven",
            "100% espadín agave from Tlacolula, Oaxaca, made by the Hernandez family at the Mal de Amor distillery. Pit-roasted, crushed with a tahona, double-distilled. 40% ABV, unaged.<br><br>The brand began when founder John Rexer, a New York expat running a bar in Guatemala, started bringing mezcal in informally. He made it legitimate in 2006. Certified Artesanal by Mexico's regulatory council: no artificial colors, yeasts or flavors.<br><br><b>Tastes:</b> charred citrus peel, tropical fruit, green apple, white pepper."),
          sec("Rosaluna",
            "From Santiago Matatlán, Oaxaca, made by the Méndez family, sixth-generation farmers. It's single-estate: they grow, harvest, cook, ferment and distill on their own land. 100% organic capón espadín. Capón agave is deliberately over-ripened for extra natural sweetness. It's built to be less smoky than most mezcal. 40% ABV, unaged.<br><br><b>Tastes:</b> roasted agave, citrus, baking spice, gentle smoke.")
        ]
      }
    ],
    test: [
      q("What is mezcal made from?",
        ["Agave", "Grain", "Sugarcane", "Grapes"], 0),
      q("What gives mezcal its smoke?",
        ["Roasting the agave in an earthen pit", "Smoked barrels", "Added smoke flavor", "Smoked water"], 0),
      q("What are the roasted agave hearts called?",
        ["Piñas", "Tahonas", "Capones", "Jovenes"], 0),
      q("Which of our mezcals is built to be less smoky?",
        ["Rosaluna", "Ilegal Joven", "They're the same", "Neither"], 0),
      q("What does “joven” mean?",
        ["Unaged", "Smoky", "Aged 10 years", "Organic"], 0),
      q("Which agave is tequila made from?",
        ["Blue Weber", "Espadín", "Capón", "Any agave"], 0),
      q("Which state of Mexico makes most mezcal?",
        ["Oaxaca", "Jalisco", "Veracruz", "Sonora"], 0),
      q("What is the stone wheel used to crush cooked agave called?",
        ["A tahona", "A piña", "A mola", "A jimador"], 0)
    ]
  };

  /* COCKTAILS · Negroni Bianco */
  const negroniBianco = {
    id: "tc-2026-12-w3-cocktail",
    title: "Negroni Bianco: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Negroni Bianco",
        sections: [
          sec("The Build",
            "1 oz Bombay Dry Gin<br>1 oz Italicus<br>1 oz Cinzano Bianco vermouth<br><br>Stirred and strained over one large ice cube. Garnished with a lemon peel and a rosemary sprig.<br><br>Equal parts. Italicus is a bergamot liqueur launched in 2016. It takes the place of Campari, so the drink is pale, floral and gently bitter instead of red and sharp."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale gold, clear, crisp<br><b>Aroma:</b> bergamot, lemon oil, rosemary<br><b>Texture:</b> light, silky, clean<br><b>Taste:</b> floral, herbal, bittersweet, citrus<br><b>Finish:</b> dry, aromatic, gently bitter"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a white Negroni.”<br><br><b>Painted:</b> “It's a Negroni in lighter clothes. Gin, a floral bergamot liqueur and a bianco vermouth, stirred cold over one big cube, with lemon oil and rosemary on top. Floral, herbal and just bitter enough.”",
            "A Negroni drinker who wants something lighter and more floral than the classic red one.", "Best for"),
          sec("The Negroni Story",
            "The classic Negroni is equal parts gin, Campari and sweet vermouth. The famous story: around 1919 in Florence, Count Camillo Negroni asked for his Americano to be made stronger, and the bartender swapped the soda water for gin. Bianco keeps the equal-parts structure and changes the other two bottles.")
        ]
      }
    ],
    test: [
      q("What replaces Campari in the Negroni Bianco?",
        ["Italicus", "Aperol", "Cynar", "Chambord"], 0),
      q("What is Italicus flavored with?",
        ["Bergamot", "Coffee", "Hazelnut", "Cherry"], 0),
      q("How is the Negroni Bianco served?",
        ["Over one large ice cube", "Straight up in a coupe", "Over crushed ice", "Frozen"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's a lighter Negroni.”", "“It's a classic.”", "“Gin, floral bergamot liqueur and bianco vermouth, stirred cold, with lemon oil and rosemary. Floral and just bitter enough.”", "“It's my favorite.”"], 2)
    ]
  };

  /* APPETIZERS · Yellowtail Carpaccio */
  const carpaccio = {
    id: "tc-2026-12-w3-carpaccio",
    title: "Yellowtail Carpaccio: A Venetian Name, a Japanese Fish",
    category: "Food",
    chapters: [
      {
        title: "A Name From a Painter",
        sections: [
          sec("Carpaccio",
            "Carpaccio was invented in 1950 at Harry's Bar in Venice by Giuseppe Cipriani, who made thin slices of raw beef for a countess whose doctor had told her to eat no cooked meat. He named it after Vittore Carpaccio, a Venetian painter famous for his reds and whites, because the dish looked like his paintings. Today “carpaccio” means anything sliced paper-thin and served raw, which is what we do with fish.",
            "“Carpaccio is named after a painter. It just means sliced paper-thin.”", "Say it")
        ]
      },
      {
        title: "Our Version",
        sections: [
          sec("The Fish",
            "Hamachi is the Japanese name for yellowtail. It's rich, buttery and mild. Five thin slices on a cold plate."),
          sec("The Sauce and the Plate",
            "The ponzu is a house wakamomo ponzu. Wakamomo is a young Japanese peach, so it's a sweet-tart citrus ponzu built with orange juice, sesame oil, champagne vinegar and togarashi. On top: orange segments, sliced shishito peppers, ichimi togarashi (a Japanese chili powder), cracker arare (crisp rice) and micro cilantro.<br><br>Sweet, sour, a little heat, with a crunch. Contains fish, sesame, soy and chili.",
            "Ladoucette Pouilly-Fumé, Pol Roger Rosé.", "Pairs with"),
          sec("Say It at the Table",
            "“It's thinly sliced yellowtail, which is rich and buttery, in a sweet-tart sauce made with young Japanese peach and orange. It has crispy rice on top and a little shishito for heat.”")
        ]
      }
    ],
    test: [
      q("What is hamachi?",
        ["Yellowtail", "Tuna", "Salmon", "Snapper"], 0),
      q("How many slices come on the plate?",
        ["Five", "Two", "Eight", "Twelve"], 0),
      q("What is wakamomo?",
        ["A young Japanese peach", "A seaweed", "A pepper", "A rice cracker"], 0),
      q("What is carpaccio named after?",
        ["A Venetian painter", "A chef", "A city", "A fish"], 0),
      q("What gives the plate its crunch?",
        ["Crisp rice (arare)", "Croutons", "Nuts", "Fried onions"], 0),
      q("Who invented carpaccio at Harry's Bar in Venice?",
        ["Giuseppe Cipriani", "Escoffier", "Vittore Carpaccio", "Nobu Matsuhisa"], 0)
    ]
  };

  /* ENTRÉES · Grilled Bone-in Short Rib */
  const shortRib = {
    id: "tc-2026-12-w3-shortrib",
    title: "Bone-in Short Rib: Patience on a Plate",
    category: "Food",
    chapters: [
      {
        title: "A Hard-Working Cut",
        sections: [
          sec("Why Slow Works",
            "Short rib comes from the rib area of the cow. It's a hard-working part, full of connective tissue called collagen. Cooked fast, it's tough. Cooked slowly in moist heat, collagen turns into gelatin, which makes the meat tender and gives the sauce a silky body. That's why it's braised, and why the bone stays in: it adds flavor and richness.",
            "“It's a hard-working cut, so we cook it slowly for hours until it falls off the bone.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("Seared, Braised, Then Grilled",
            "The ribs are seasoned with salt and pepper and seared hard. Then comes the braise: carrots, celery, onion, shallot, garlic, thyme, bay, tomato paste, red wine and red wine vinegar. Covered with foil and braised for 3 hours, until soft.<br><br>The last step is the fire: the ribs are grilled until caramelized, glazed with the reduced braising liquid, and finished with chimichurri and garlic breadcrumbs. You get two cooks in one: soft from the braise, smoky and caramelized from the grill."),
          sec("The Chimichurri",
            "Chimichurri is the Argentine herb sauce served with grilled beef. It's green, sharp and herby, and it cuts through the richness of the rib. Garlic breadcrumbs add crunch.",
            "Heitz “Lot C-91”, Caymus.", "Pairs with"),
          sec("Say It at the Table",
            "“It's a bone-in short rib braised for three hours in red wine, then grilled until it's caramelized. It's tender, smoky, and finished with a bright chimichurri and crunchy garlic breadcrumbs.”")
        ]
      }
    ],
    test: [
      q("How long is the short rib braised?",
        ["3 hours", "30 minutes", "10 minutes", "24 hours"], 0),
      q("What turns into gelatin during slow cooking?",
        ["Collagen", "Salt", "Sugar", "Starch"], 0),
      q("What is the last step before serving?",
        ["Grilled until caramelized and glazed", "Deep fried", "Poached", "Steamed"], 0),
      q("What is chimichurri?",
        ["An Argentine herb sauce", "A French butter", "A Japanese sauce", "A cream sauce"], 0),
      q("What braises with the beef besides red wine?",
        ["Vegetables, tomato paste and herbs", "Only water", "Coconut milk", "Beer"], 0),
      q("What gives the plate its crunch?",
        ["Garlic breadcrumbs", "Fried onions", "Crushed nuts", "Chips"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Black Forest */
  const blackForest = {
    id: "tc-2026-12-w3-blackforest",
    title: "Black Forest: A Cake Named for a Brandy",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("It's Not Named for the Trees",
            "Black Forest cake is the German Schwarzwälder Kirschtorte. The Black Forest is a mountainous region in southwest Germany, famous for its cherries and the cherry brandy distilled from them, called <b>kirsch</b>. The cake is named for the kirsch, not the forest.<br><br>Kirsch is clear and dry, not sweet. It's distilled from cherries, so it adds a sharp, fruity, almond-like edge. The classic cake layers chocolate sponge, whipped cream and cherries, with kirsch soaked into the sponge.",
            "“It's named for the cherry brandy from Germany's Black Forest region. The brandy is what makes it the cake.”", "Say it")
        ]
      },
      {
        title: "Our Version",
        sections: [
          sec("How It's Built",
            "Cocoa cake soaked in kirsch syrup, layered with cherry vanilla chantilly and amarena cherries, frozen and cut into blocks, then wrapped around a white chocolate mousse core. Frozen again, coated in a chocolate shell, and garnished with fresh cherries, chocolate corals and powdered sugar.<br><br>Contains dairy, eggs, gluten and alcohol (the kirsch)."),
          sec("Say It at the Table",
            "“It's our version of the German classic. Chocolate cake soaked in cherry brandy, layered with cherry cream, around a white chocolate mousse, all wrapped in a chocolate shell.”")
        ]
      }
    ],
    test: [
      q("What is Black Forest cake named for?",
        ["Kirsch, the cherry brandy from the Black Forest region", "A dark chocolate", "Black cherries only", "A German chef"], 0),
      q("What is kirsch?",
        ["A clear cherry brandy", "A chocolate liqueur", "A red wine", "A syrup"], 0),
      q("What is at the center of our Black Forest?",
        ["White chocolate mousse", "Caramel", "Ice cream", "Nutella"], 0),
      q("Which allergen does it contain beyond dairy, eggs and gluten?",
        ["Alcohol", "Peanuts", "Shellfish", "Fish"], 0),
      q("What kind of cherries are in it?",
        ["Amarena", "Maraschino only", "Sour pie cherries", "Dried cherries"], 0),
      q("Which country is the Black Forest in?",
        ["Germany", "France", "Switzerland", "Austria"], 0)
    ]
  };

  return [wine, mezcal, negroniBianco, carpaccio, shortRib, blackForest];
})();
