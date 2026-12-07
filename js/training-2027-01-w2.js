// Prime 131 — Training Calendar: January 2027, Week 2 lessons.
// Loaded before training-2027-01.js, which links these to the calendar.

const TC_2027_01_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Flowers Pinot Noir / Sonoma-Cutrer Les Pierres */
  const wine = {
    id: "tc-2027-01-w2-wine",
    title: "Flowers & Sonoma-Cutrer “Les Pierres”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Flowers Pinot Noir",
        sections: [
          sec("A Ridge Reached on Foot",
            "Walt and Joan Flowers owned a plant nursery in Pennsylvania. An ad in the back of <i>Wine Spectator</i> led them to a remote, forested ridge on the Sonoma Coast in 1988. The only way to reach it was on foot. Walt built the estate's road from stone quarried on the property, and they planted the first vines in 1989.<br><br>The vineyards sit up to 1,875 feet high, two miles from the Pacific. They're farmed organically and biodynamically, with native yeast and minimal intervention, and planted to 22 different clones of Pinot Noir. Winemaker: Chantal Forthun. Red berry, violet, smoky flint, white pepper.<br><br><b>Say it:</b> “Walt and Joan Flowers found this ridge from a magazine ad, and the first time he visited he had to walk in. It's two miles from the Pacific and farmed organically. Red berry, violet, a little smoky flint.”",
            "Scottish Salmon, Salt-Grilled Branzino, Marinated Chicken.", "Pairs with")
        ]
      },
      {
        title: "Sonoma-Cutrer “Les Pierres”",
        sections: [
          sec("The Quarry Vineyard",
            "“Les Pierres” means “the stones.” The vineyard sits on an old quarry, where stones make up more than half the soil. They force the vines to dig deep for water, and they hold daytime heat and release it at night.<br><br>Brice Cutrer Jones was a West Point graduate and former fighter pilot who got into wine while still in the Air Force. He planted the first vineyards in 1973 and released his first wine in 1981, splitting his best fruit into three vineyard-designated bottlings, which was rare in California Chardonnay then. Winemaker: Cara Morrison. Lemon zest, wet stone, key lime, toasted oak.<br><br><b>Say it:</b> “The name means ‘the stones,’ and the vineyard is an old quarry. The founder was a fighter pilot who treated Chardonnay as an art form. Lemon zest, wet stone, key lime.”",
            "Scottish Salmon, Crab Cakes, Salt-Grilled Branzino.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How did Walt Flowers first reach the property in 1988?",
        ["On foot", "By helicopter", "By truck", "By boat"], 0),
      q("How many clones of Pinot Noir does Flowers farm?",
        ["22", "2", "8", "50"], 0),
      q("What does “Les Pierres” mean?",
        ["The stones", "The river", "The hills", "The vines"], 0),
      q("What was Brice Cutrer Jones before he made wine?",
        ["A fighter pilot", "A lawyer", "A chef", "A banker"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Bourbon: Finished & Single Barrel */
  const finished = {
    id: "tc-2027-01-w2-bourbon",
    title: "Bourbon: Finished & Single Barrel",
    category: "Bar",
    chapters: [
      {
        title: "Three Ideas",
        sections: [
          sec("What the Words Mean",
            "<b>Finished:</b> the bourbon is aged in new charred oak like any bourbon, then moved for a few months into a second barrel that held something else (or a different wood). That second barrel adds flavor.<br><br><b>Single barrel:</b> every bottle comes from one barrel, not a blend. No two barrels are identical, so each release varies a little.<br><br><b>Bottled-in-Bond:</b> a U.S. rule from 1897. The whiskey must be at least 4 years old, 100 proof, and from one distillery in one season. It's a mark of quality."),
        ]
      },
      {
        title: "Finished Bourbons",
        sections: [
          sec("Angel's Envy",
            "The bourbon that started the modern American finished-whiskey category. Founded by Master Distiller Lincoln Henderson and his son Wes. A bourbon (72% corn, 18% rye, 10% malted barley) aged 4 to 6 years, then finished 3 to 6 months in ruby port barrels imported from Portugal. The distillery opened in a converted 1902 building on Louisville's Whiskey Row in 2016. 43.3% ABV. <b>Tastes:</b> vanilla, ripe cherry, maple syrup, dried fruit."),
          sec("Angel's Envy Triple Oak",
            "Same base bourbon, aged 4 to 6 years, but finished across three oaks: Hungarian, Chinkapin (native to Kentucky) and French. Drier and more oak-forward than the port-finished original. 46% ABV. <b>Tastes:</b> toasted oak, ripe apricot, brown sugar, baking spice."),
          sec("Jefferson's Ocean Voyage",
            "Barrels are loaded onto a working research vessel and aged at sea. The constant rocking pushes the whiskey in and out of the wood more than a still warehouse would. A voyage crosses the equator several times and stops at ports on multiple continents. Each release is a numbered voyage, so the profile varies. 45% ABV. <b>Tastes:</b> butterscotch, vanilla, caramel, a touch of sea-salt minerality.")
        ]
      },
      {
        title: "Single Barrel and Bonded Bourbons",
        sections: [
          sec("Blanton's",
            "The bourbon that invented the modern single-barrel category, launched in 1984 by Buffalo Trace's Elmer T. Lee. Each bottle comes from one hand-dumped barrel from the middle of the warehouse. Buffalo Trace's high-rye Mash Bill #2. 46.5% ABV. The horse-and-jockey stoppers spell B-L-A-N-T-O-N-S across a full case of eight. <b>Tastes:</b> caramel, citrus, vanilla, toasted oak."),
          sec("Blanton's Gold",
            "Same single-barrel method and mash bill, bottled at a higher 103 proof (51.5% ABV). For years it was sold only outside the U.S.; annual domestic releases began in 2020. <b>Tastes:</b> caramel, baking spice, dark fruit, oak. Allocated."),
          sec("Colonel E.H. Taylor Cured Oak",
            "A Bottled-in-Bond bourbon aged 10 years. The barrel staves were air-dried outside for 13 months, more than double Buffalo Trace's usual six, so the wood sheds more harsh tannin before it touches whiskey. Aged in Warehouse C, built by Colonel Taylor in the 1880s. Colonel Taylor helped pass the Bottled-in-Bond Act of 1897. Low-rye Mash Bill #1. 50% ABV. <b>Tastes:</b> tobacco, dried fruit, vanilla, seasoned oak. Allocated.")
        ]
      }
    ],
    test: [
      q("What does “finished” mean?",
        ["Moved to a second barrel for a few months after aging", "Filtered a second time", "Distilled twice", "Aged without wood"], 0),
      q("What is Angel's Envy finished in?",
        ["Ruby port barrels", "Sherry casks", "Rum barrels", "Wine barrels from Napa"], 0),
      q("What are the three oaks in Angel's Envy Triple Oak?",
        ["Hungarian, Chinkapin and French", "American, Irish and Spanish", "Only French", "Japanese, American and Russian"], 0),
      q("Where is Jefferson's Ocean Voyage aged?",
        ["Aboard a ship at sea", "In a cave", "In a desert warehouse", "Under a lake"], 0),
      q("What does single barrel mean?",
        ["Every bottle comes from one barrel", "It's aged in a single year", "It's made from one grain", "It's distilled once"], 0),
      q("Which bourbon started the modern single-barrel category in 1984?",
        ["Blanton's", "Maker's Mark", "Knob Creek", "Woodford Reserve"], 0),
      q("What is the minimum age for Bottled-in-Bond?",
        ["4 years", "1 year", "10 years", "20 years"], 0),
      q("How long were the staves for Colonel E.H. Taylor Cured Oak air-dried?",
        ["13 months", "6 weeks", "3 years", "One day"], 0)
    ]
  };

  /* COCKTAILS · Mystic Garden */
  const mysticGarden = {
    id: "tc-2027-01-w2-cocktail",
    title: "Mystic Garden: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Mystic Garden",
        sections: [
          sec("The Build",
            "1.5 oz The Botanist gin<br>0.5 oz Cointreau<br>0.5 oz lemon juice<br>Topped with Fever-Tree Lime Yuzu soda<br><br>The first three are shaken with ice and strained into a martini glass, then topped with the soda. Garnished with basil and/or mint, dehydrated lavender and a lemon wheel. It's served in a jewelry box with a drawer of flavored smoke, which is opened at the table.<br><br>The Botanist is made on Islay, an island better known for smoky whisky, with hand-foraged local botanicals added to the classic nine."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale, sparkling, theatrical, a drawer of smoke<br><b>Aroma:</b> lavender, basil, mint, lemon<br><b>Texture:</b> light, fizzy, silky<br><b>Taste:</b> herbal, floral, citrusy, honeyed<br><b>Finish:</b> bright, clean, fragrant"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a gin drink with smoke.”<br><br><b>Painted:</b> “It's a gin garden in a glass: herbal gin, orange liqueur and lemon, topped with yuzu-lime soda, with lavender, basil and mint on top. It comes in a jewelry box, and you open the drawer at the table to release the smoke.”",
            "The guest who wants a show: the smoke-filled drawer is a tableside moment.", "Best for"),
          sec("A Cousin of the White Lady",
            "Gin, orange liqueur and lemon is the structure of the White Lady, a classic from the early 20th century. Mystic Garden keeps that backbone, lengthens it with soda, and adds the flowers and herbs.")
        ]
      }
    ],
    test: [
      q("Which gin is in the Mystic Garden?",
        ["The Botanist", "Hendrick's", "Tanqueray", "Bombay Sapphire"], 0),
      q("Where is The Botanist made?",
        ["Islay, Scotland", "London", "Kyoto", "Amsterdam"], 0),
      q("What is the drink topped with?",
        ["Fever-Tree Lime Yuzu soda", "Champagne", "Ginger beer", "Tonic"], 0),
      q("What happens at the table?",
        ["A drawer of flavored smoke is opened", "It's lit on fire", "It's poured from a pitcher", "A rim is sugared"], 0)
    ]
  };

  /* APPETIZERS · Grilled Sourdough Bread */
  const sourdough = {
    id: "tc-2027-01-w2-sourdough",
    title: "Grilled Sourdough: Fire, Butter and Salt",
    category: "Food",
    chapters: [
      {
        title: "Why Sourdough",
        sections: [
          sec("Wild Yeast and a Tang",
            "Sourdough isn't made with packaged yeast. It's made from a <b>starter</b>, a living mix of flour and water that collects wild yeast and bacteria. The yeast makes the bread rise. The bacteria make acid, which gives sourdough its tang and helps it keep. Stories often tie sourdough to the California Gold Rush, when miners prized their starters.",
            "“It's real sourdough: wild yeast makes it rise, and that's where the tang comes from.”", "Say it")
        ]
      },
      {
        title: "Our Bread",
        sections: [
          sec("From the Wood Fire",
            "The sourdough is sliced, brushed with olive oil and grilled on the wood-fire grill until crispy outside and fluffy inside. It's served with butter and salt on the side."),
          sec("The Butter and the Salt",
            "<b>Beurre d'Isigny:</b> cow's-milk butter from France, from Isigny in Normandy. <b>Maldon sea salt:</b> flaky sea salt from Maldon, England, whose crunchy flakes are sprinkled on at the table.<br><br>It's simple, so each part shows: smoke from the fire, tang from the dough, richness from the butter, crunch from the salt."),
          sec("Say It at the Table",
            "“It's wood-fire grilled sourdough, crisp outside and soft inside, with French butter from Normandy and flaky Maldon salt.”")
        ]
      }
    ],
    test: [
      q("What makes sourdough rise?",
        ["Wild yeast from a starter", "Baking soda", "Packaged yeast only", "Steam"], 0),
      q("How do we cook the bread?",
        ["Grilled on the wood-fire grill", "Baked in a pan", "Fried", "Steamed"], 0),
      q("What butter do we serve?",
        ["Beurre d'Isigny from France", "Whipped cream cheese", "Salted American butter", "Clarified butter"], 0),
      q("What kind of salt comes with it?",
        ["Maldon sea salt", "Table salt", "Smoked salt", "Himalayan pink salt"], 0),
      q("What gives sourdough its tang?",
        ["Acid made by bacteria in the starter", "Vinegar", "Lemon", "Yogurt"], 0),
      q("What is brushed on the bread before grilling?",
        ["Olive oil", "Butter", "Egg wash", "Garlic cream"], 0)
    ]
  };

  /* ENTRÉES · Marinated Chicken */
  const chicken = {
    id: "tc-2027-01-w2-chicken",
    title: "Marinated Baby Chicken: Fire and Cedar",
    category: "Food",
    chapters: [
      {
        title: "The Bird",
        sections: [
          sec("Why a Baby Chicken",
            "A baby chicken is small enough to cook whole and fast, which keeps the meat juicy and gives each guest crisp skin. It's marinated first: lemon juice, olive oil, espelette pepper, oregano and garlic.<br><br>Espelette is a mild, slightly sweet and smoky red chili grown in the Basque village of Espelette, in southwest France.",
            "“It's a baby chicken marinated in lemon, olive oil and espelette, a mild chili from the French Basque Country.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Two Fires, One Bird",
            "The chicken is grilled skin side down first, for crisp skin and char. Then it's placed on cedar wood and finished in the Jasper oven until fully cooked and juicy. The cedar adds a gentle, woodsy aroma."),
          sec("The Potatoes and the Mayo",
            "Baby potatoes are cooked in water with thyme, garlic, bay leaf and chili flakes, then smashed and deep fried until crispy, seasoned with salt. The chicken comes with spicy mayo on the side, with chervil and chives.<br><br>Crispy skin, juicy meat, crunchy potatoes and a little heat.",
            "Flowers Pinot Noir, Markham, Corazon del Sol.", "Pairs with"),
          sec("Say It at the Table",
            "“It's a whole baby chicken, marinated in lemon and espelette chili, grilled over fire and finished on cedar. It comes with crispy smashed potatoes and a spicy mayo.”")
        ]
      }
    ],
    test: [
      q("What chili is in the marinade?",
        ["Espelette", "Habanero", "Ghost pepper", "Chipotle"], 0),
      q("How is the chicken started?",
        ["Grilled skin side down", "Boiled", "Deep fried", "Poached"], 0),
      q("What is the chicken finished on?",
        ["Cedar wood in the Jasper oven", "A pan with butter", "A bed of rice", "A sheet of foil"], 0),
      q("What are the potatoes?",
        ["Smashed and fried until crispy", "Mashed", "Boiled only", "Baked whole"], 0),
      q("What comes on the side?",
        ["Spicy mayo", "Gravy", "Cranberry sauce", "Tartar sauce"], 0),
      q("Where is espelette from?",
        ["The Basque Country of France", "Mexico", "Thailand", "Italy"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Sorbet Flight */
  const sorbet = {
    id: "tc-2027-01-w2-sorbet",
    title: "Sorbet Flight: The Dairy-Free Finish",
    category: "Food",
    chapters: [
      {
        title: "What Sorbet Is",
        sections: [
          sec("Fruit, Sugar, No Dairy",
            "Sorbet is a frozen dessert made from fruit or another flavored liquid and sugar, with no milk, cream or eggs. That makes it dairy-free, and it tastes more like the fruit itself than ice cream does, because there's no fat to soften the flavor.<br><br>Sorbet has long been served between courses as a palate cleanser: cold, acidic and clean.",
            "“Sorbet has no dairy, so it tastes like pure fruit. It's a light, refreshing way to end the meal.”", "Say it"),
          sec("Our Flight",
            "A flight is a small tasting of several flavors. Ask your manager or the kitchen for today's flavors before you describe them. The flavors can change, so always say what is actually on the plate.<br><br>Good to know for guests: a sorbet flight is a light finish after a steak dinner, and a good choice for guests who avoid dairy. Always confirm allergens with the kitchen.")
        ]
      }
    ],
    test: [
      q("What is sorbet made from?",
        ["Fruit or another flavored liquid and sugar, with no dairy", "Cream and eggs", "Milk and fruit", "Frozen yogurt"], 0),
      q("Does sorbet contain dairy?",
        ["No", "Yes", "Only in chocolate flavors", "Only in a flight"], 0),
      q("What is a flight?",
        ["A small tasting of several flavors", "A single large scoop", "A shared platter for ten", "A frozen cocktail"], 0),
      q("Before describing today's sorbet flavors, what should you do?",
        ["Check what is actually on the plate", "Guess", "Say they are all fruit", "Describe last month's flavors"], 0)
    ]
  };

  return [wine, finished, mysticGarden, sourdough, chicken, sorbet];
})();
