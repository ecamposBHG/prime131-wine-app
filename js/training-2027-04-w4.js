// Prime 131 — Training Calendar: April 2027, Week 4 lessons.
// Loaded before training-2027-04.js, which links these to the calendar.

const TC_2027_04_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Masi Costasera / Gambino Il Masso */
  const wine = {
    id: "tc-2027-04-w4-wine",
    title: "Masi “Costasera” & Gambino “Il Masso”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Masi “Costasera” Amarone",
        sections: [
          sec("Grapes Dried on Bamboo",
            "The Boscaini family bought their first Valpolicella plot, “Vaio dei Masi,” in 1772, and they've farmed the same hills for over 250 years. Masi is considered a benchmark producer of Amarone.<br><br>Amarone is made by <b>appassimento</b>: after harvest, the grapes dry on bamboo racks for two to three months, which concentrates sugar, flavor and intensity before fermentation even starts. It's 70% Corvina, 25% Rondinella and 5% Molinara. Masi also developed its own yeast strain, found through a seven-year research partnership with the University of Verona. Plum pudding, cherry, toasted coffee.<br><br><b>Say it:</b> “It's made from grapes dried on bamboo racks for a few months, which is what makes Amarone so rich. The family has farmed here since 1772. Plum pudding, cherry and coffee.”",
            "Short Rib, Dinosaur Bone Marrow, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Gambino “Il Masso” Pinot Grigio",
        sections: [
          sec("Simple on Purpose",
            "Friuli-Venezia Giulia is in northeast Italy, bordering both Slovenia and Austria, which gives its whites an Alpine freshness. This Pinot Grigio is made in clean stainless steel with no oak, to keep the fruit fresh. Pinot Grigio is the most imported white wine variety in the United States. White flowers, pear, golden apple.<br><br><b>Say it:</b> “It's a crisp, clean Pinot Grigio from northeast Italy. Light and fresh, with pear and white flowers.”",
            "Edamame, Prime 131 Chopped Salad, Tobiko.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is appassimento?",
        ["Drying grapes on racks before fermentation", "Freezing grapes", "Aging in sherry casks", "Adding sugar"], 0),
      q("How long are the grapes dried?",
        ["Two to three months", "Two days", "One year", "One week"], 0),
      q("Which grape is the base of Costasera?",
        ["Corvina", "Sangiovese", "Nebbiolo", "Barbera"], 0),
      q("How is Gambino made?",
        ["In stainless steel, no oak", "In new oak", "In clay", "In concrete only"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Champagne & Sparkling */
  const bubbles = {
    id: "tc-2027-04-w4-sparkling",
    title: "Champagne & Sparkling",
    category: "Bar",
    chapters: [
      {
        title: "A Few Terms",
        sections: [
          sec("What to Know",
            "<b>Champagne</b> only comes from the Champagne region of France. <b>Blanc de Blancs</b> is white from white grapes, Chardonnay only. <b>Rosé</b> gets its pink color from red grapes. <b>Brut</b> means dry. A <b>chef de cave</b> is the cellar master who blends the wine each year. Our list shows how different houses can taste.")
        ]
      },
      {
        title: "By the Glass",
        sections: [
          sec("Telmont “Réserve Brut”",
            "Damery, Épernay. Fourth-generation cellar master Bertrand Lhôpital began converting the vineyards to organic farming as early as 1999. Leonardo DiCaprio is a minority investor, after learning about the house's sustainability plans. Pinot Meunier, Chardonnay and Pinot Noir. <b>Tastes:</b> lemon cream, marzipan, apple galette."),
          sec("Ruffino Prosecco",
            "Italian, 100% Glera, from Veneto. Light and crisp, with green apple, pear and white flower. It's a different style from Champagne and an easy opener.")
        ]
      },
      {
        title: "By the Bottle",
        sections: [
          sec("Charles Heidsieck “Brut Réserve”",
            "Reims. Charles-Camille Heidsieck was nicknamed “Champagne Charlie” after touring the U.S. in the 1850s. During the Civil War, he was imprisoned on suspicion of spying for the Confederacy. 40% Chardonnay, 40% Pinot Noir, 20% Pinot Meunier. <b>Tastes:</b> brioche, toasted nuts, mango."),
          sec("Piper-Heidsieck “Rare”",
            "Reims. Founder Florens-Louis Heidsieck presented a bottle to Marie Antoinette in the 1780s. Marilyn Monroe famously said she woke up each morning to a glass of Piper-Heidsieck. Chardonnay and Pinot Noir. <b>Tastes:</b> white flowers, citrus, brioche."),
          sec("Delamotte",
            "Le Mesnil-sur-Oger, considered the finest Grand Cru village for Chardonnay, and home to Salon. Founded in 1760 by François Delamotte. 55% Chardonnay, 35% Pinot Noir, 10% Pinot Meunier. <b>Tastes:</b> apple, citrus, hazelnut."),
          sec("Henriot “Blanc de Blancs”",
            "Founded in 1808 by Apolline Henriot, who started it herself after her husband died, an early woman leading a major Champagne house. 100% Chardonnay, with vineyards in the Côte des Blancs. <b>Tastes:</b> ripe lemon peel, mirabelle plum, chalk."),
          sec("André Clouet “Grande Réserve”",
            "Bouzy, a Grand Cru village. 100% Pinot Noir from just 8 hectares on the middle slopes of Bouzy and Ambonnay. The Clouet family were once official printers to Louis XV's court at Versailles. <b>Tastes:</b> red apple, marzipan, orange peel."),
          sec("Dom Pérignon",
            "Named for Dom Pierre Pérignon, a Benedictine monk who managed the cellars at Hautvillers Abbey in the late 1600s. The first vintage, from 1921, was released in 1936, and Moët & Chandon acquired the name in 1937. Chardonnay and Pinot Noir. <b>Tastes:</b> white flowers, citrus, toasted brioche."),
          sec("Pol Roger “Rosé”",
            "Épernay. Winston Churchill first ordered Pol Roger in 1908, and by some estimates drank as many as 42,000 bottles. After his death in 1965, the label was edged in black as a tribute. <b>Tastes:</b> red berry, cherry, brioche."),
          sec("Graham Beck “Brut Rosé”",
            "South Africa. Graham Beck Brut was poured at Nelson Mandela's 1994 inauguration and at Barack Obama's 2009 inauguration. Pinot Noir and Chardonnay. <b>Tastes:</b> red fruit, apple, raspberry.")
        ]
      }
    ],
    test: [
      q("What does Blanc de Blancs mean?",
        ["White wine from white grapes (Chardonnay)", "White wine from red grapes", "Sweet Champagne", "Rosé"], 0),
      q("What does Brut mean?",
        ["Dry", "Sweet", "Pink", "Aged"], 0),
      q("Which house is nicknamed “Champagne Charlie”?",
        ["Charles Heidsieck", "Piper-Heidsieck", "Pol Roger", "Delamotte"], 0),
      q("Which house is tied to Marie Antoinette?",
        ["Piper-Heidsieck", "Henriot", "Telmont", "Delamotte"], 0),
      q("Who started Henriot?",
        ["Apolline Henriot", "Winston Churchill", "Dom Pérignon", "René Lallier"], 0),
      q("Which house is tied to Winston Churchill?",
        ["Pol Roger", "Telmont", "Delamotte", "André Clouet"], 0),
      q("Where was Graham Beck Brut poured?",
        ["Mandela's and Obama's inaugurations", "The Olympics", "A royal wedding", "The Oscars"], 0),
      q("Which Champagne is 100% Pinot Noir?",
        ["André Clouet “Grande Réserve”", "Henriot Blanc de Blancs", "Delamotte", "Charles Heidsieck"], 0)
    ]
  };

  /* COCKTAILS · Last Word */
  const lastword = {
    id: "tc-2027-04-w4-cocktail",
    title: "Last Word: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Last Word",
        sections: [
          sec("The Build",
            "¾ oz gin<br>¾ oz green Chartreuse<br>¾ oz maraschino liqueur<br>¾ oz fresh lime juice<br><br>Equal parts, shaken with ice and strained into a coupe. No garnish, or a brandied cherry."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale green, glowing<br><b>Aroma:</b> herbal, alpine, citrus<br><b>Texture:</b> silky, sharp, cold<br><b>Taste:</b> herbal, tart, cherry-sweet<br><b>Finish:</b> long, herbal, complex"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's an herbal gin drink.”<br><br><b>Painted:</b> “It's a classic with four equal parts: gin, green Chartreuse, a cherry liqueur and lime. It's herbal, tart and a little sweet, and it hits all at once.”",
            "A guest who wants something herbal and complex, not another straightforward martini.", "Best for"),
          sec("The Comeback",
            "Created at the Detroit Athletic Club in the 1910s or '20s, then forgotten for decades until a Seattle bartender rediscovered and popularized it in the mid-2000s.")
        ]
      }
    ],
    test: [
      q("What is the ratio of the Last Word?",
        ["Equal parts", "Two to one", "Three to one", "A splash of each"], 0),
      q("Which liqueur is the herbal one?",
        ["Green Chartreuse", "Campari", "Aperol", "Amaretto"], 0),
      q("Where was it created?",
        ["Detroit Athletic Club", "A New Orleans hotel", "A Paris bar", "A London club"], 0),
      q("Who revived it in the 2000s?",
        ["A Seattle bartender", "A Chicago chef", "A Kentucky distiller", "A Havana bartender"], 0)
    ]
  };

  /* APPETIZERS · Grilled Naan */
  const naan = {
    id: "tc-2027-04-w4-naan",
    title: "Grilled Naan: Three Dips, One Choice",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Bread for Sharing",
            "Grilled naan comes with a choice of dip: baba ganoush, labneh or whipped ricotta. It's a good starter to share while guests decide.",
            "“It's grilled naan with your choice of dip: smoky eggplant, tangy yogurt cheese, or whipped ricotta.”", "Say it")
        ]
      },
      {
        title: "The Dips",
        sections: [
          sec("Baba Ganoush",
            "Eggplant charred over an open flame, the flesh separated from the skin, chopped, cooled, and mixed the next day with tahini (ground sesame paste), lemon juice, garlic and cumin. Garnished with sumac, parsley, capers and olive oil. Smoky and creamy."),
          sec("Labneh",
            "Strained yogurt mixed with garlic, lemon juice and olive oil. Garnished with sheep's milk feta, za'atar, parsley, Moroccan dry-cured olives and olive oil. Tangy and cool."),
          sec("Whipped Ricotta",
            "Ricotta whipped with heavy cream until fluffy. Garnished with honey, chives, olive oil and grilled pita. Light, sweet and creamy."),
          sec("Allergens",
            "Contains sesame, citrus, garlic, gluten, dairy and onion. The baba ganoush has sesame from the tahini, so ask about the dip before ordering.",
            "Miraval rosé, Domaine de Cabasse “Cuvée Marguerite” by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many dips are offered?",
        ["Three, choose one", "One", "Two", "Five"], 0),
      q("What is in baba ganoush?",
        ["Charred eggplant and tahini", "Chickpeas", "Yogurt", "Avocado"], 0),
      q("What is tahini?",
        ["Ground sesame paste", "Chickpea paste", "A yogurt", "A herb"], 0),
      q("What is labneh?",
        ["Strained yogurt", "Hard cheese", "Cream cheese", "Butter"], 0),
      q("What is the ricotta whipped with?",
        ["Heavy cream", "Olive oil", "Honey", "Butter"], 0),
      q("What is the spice on the baba ganoush?",
        ["Sumac", "Paprika", "Cumin only", "Saffron"], 0)
    ]
  };

  /* ENTRÉES · Miso Cod: Guest Questions */
  const cod = {
    id: "tc-2027-04-w4-miso",
    title: "Miso Marinated Cod: Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("What Guests Are Ordering",
            "Alaskan wild black cod, cut into 8 oz portions and marinated in miso for at least 24 hours. It's cooked until caramelized, the bones are taken out, and it's served without skin. It comes with grilled bok choy and a coconut lemongrass espuma, a light foam, garnished with dried chive powder.",
            "“It's Alaskan black cod marinated in miso for a day, cooked until caramelized, with grilled bok choy and a light coconut lemongrass foam.”", "Say it")
        ]
      },
      {
        title: "Guest Questions",
        sections: [
          sec("“What is miso?”",
            "Miso is a fermented soybean paste. The marinade here is sake, mirin, sugar and white miso. It makes the fish sweet, savory and caramelized."),
          sec("“Are there bones or skin?”",
            "No. The bones are removed and it's served without skin."),
          sec("“Is it gluten free?”",
            "There is a gluten-free miso marinade: sake, mirin, sugar and white miso. The regular black cod marinade adds soy sauce, garlic, ginger and corn starch. Always confirm with the kitchen which one is being used."),
          sec("“What is the foam?”",
            "A coconut lemongrass espuma: coconut milk, lime juice and zest, kaffir lime leaf, ginger, lemongrass, cilantro, bay leaf, Thai chili, basil, mint and agar agar. It's light and fragrant. It has a little chili."),
          sec("“What wine goes with it?”",
            "By the glass: Cambria “Katherine's Vineyard” and Benton-Lane. By the bottle, the list suggests Duckhorn North Coast Sauvignon Blanc, Summer Dreams “Walking on Venice Beach,” Domäne Wachau Grüner Veltliner Federspiel, Dr. Loosen Urziger Würzgarten Riesling Spätlese, and Gérard Bertrand “Orange Gold.”"),
          sec("Allergens",
            "Contains fish, alcohol, chili, citrus, soy and garlic.")
        ]
      }
    ],
    test: [
      q("What fish is it?",
        ["Alaskan wild black cod", "Atlantic cod", "Halibut", "Sea bass"], 0),
      q("How long is the fish marinated?",
        ["At least 24 hours", "An hour", "10 minutes", "A week"], 0),
      q("What is miso?",
        ["A fermented soybean paste", "A seaweed", "A rice wine", "A fish sauce"], 0),
      q("Are there bones or skin?",
        ["Neither: the bones are removed and the skin is off", "Bones in, skin on", "Skin on, no bones", "Bones in, no skin"], 0),
      q("What is an espuma?",
        ["A light foam", "A broth", "A powder", "A crisp"], 0),
      q("Which glass pours pair with it?",
        ["Cambria “Katherine's Vineyard” and Benton-Lane", "Caymus and Oberon", "Emmolo and Ruffino", "Flowers and Markham"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Tamagoyaki */
  const tamago = {
    id: "tc-2027-04-w4-tamago",
    title: "Tamagoyaki: The Apprentice's Test",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("An Omelet That Takes Years",
            "Tamagoyaki (tah-MAH-goh-yah-kee) is a Japanese rolled omelet, sweet and savory. Mastering it has historically been considered the ultimate test of a sushi apprentice. The layers are paper-thin and cooked without a burn, which takes precise heat control built up over years.",
            "“It's a sweet rolled omelet. In Japan, a sushi apprentice has to master it before they're trusted with more.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("Layer by Layer",
            "The mix is dashi (water, bonito flakes and konbu), mirin, sake, soy sauce, salt, sugar, oil and eggs. It's strained through a fine strainer, cooked in a Japanese omelet pan layer by layer, and cooled completely before serving. The nigiri has fresh wasabi and a strip of nori.",
            "A guest who wants a gentle, sweet, cooked piece of sushi.", "Best for"),
          sec("Allergens",
            "Contains fish (dashi), alcohol, soy, gluten, eggs and mustard.")
        ]
      }
    ],
    test: [
      q("What is tamagoyaki?",
        ["A Japanese rolled omelet", "A fish cake", "A rice ball", "A tofu dish"], 0),
      q("Why is it a test for apprentices?",
        ["It takes precise heat control to make thin, unburned layers", "It's raw", "It uses rare eggs", "It's very spicy"], 0),
      q("What is dashi made from?",
        ["Water, bonito flakes and konbu", "Miso and rice", "Soy and mirin", "Eggs and sugar"], 0),
      q("How is it cooked?",
        ["Layer by layer in a Japanese omelet pan", "Baked", "Poached", "Fried in tempura"], 0),
      q("Is it served hot or cooled?",
        ["Cooled completely", "Piping hot", "Frozen", "Warm"], 0),
      q("Which allergen is in it?",
        ["Eggs", "Shellfish", "Nuts", "Dairy"], 0)
    ]
  };

  return [wine, bubbles, lastword, naan, cod, tamago];
})();
