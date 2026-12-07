// Prime 131 — Training Calendar: April 2027, Week 2 lessons.
// Loaded before training-2027-04.js, which links these to the calendar.

const TC_2027_04_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Hundred Acre Ark / Calera */
  const wine = {
    id: "tc-2027-04-w2-wine",
    title: "Hundred Acre “Ark Vineyard” & Calera: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Hundred Acre “Ark Vineyard”",
        sections: [
          sec("A Pooh Forest and a Volcanic Arc",
            "Jayson Woodbridge named Hundred Acre after the Hundred Acre Wood from the Winnie-the-Pooh books, which his children associated with a beloved play forest. Ark Vineyard is a 13-acre site on Howell Mountain, at the foot of Glass Mountain, named for the black obsidian, volcanic glass, scattered through the soil. The vines form a 180-degree arc, which gives “Ark,” along with a nod to Woodbridge's son Noah.<br><br>Since its first release in 2005, Ark has averaged 97.7 points from a leading critic, and the 2021 vintage earned a perfect 100. 100% Cabernet Sauvignon: blackberry liqueur, graphite, violet.<br><br><b>Say it:</b> “It's named for Winnie-the-Pooh's Hundred Acre Wood. The vineyard is a 180-degree arc on volcanic soil with black obsidian. Blackberry liqueur, graphite and violet.”",
            "Australian Tomahawk, USDA Prime Porterhouse for Two, Chicken Fried Lobster.", "Pairs with")
        ]
      },
      {
        title: "Calera",
        sections: [
          sec("The Man Who Searched for Limestone",
            "Josh Jensen trained at Burgundy's Domaine Dujac and Château-Grillet, then spent two years searching California for limestone soil, which is rare in the state but essential to the Burgundian wines he wanted to make. He found it on Mt. Harlan in San Benito County. The Mt. Harlan AVA was created essentially around his winery.<br><br>He named the winery Calera, Spanish for “limekiln,” after a limestone kiln from the late 1800s still standing on the property. The winemaker is Mike Waller. Citrus, stone fruit, mineral.<br><br><b>Say it:</b> “He spent two years looking for limestone in California because he wanted to make Burgundy-style wine. Calera is Spanish for limekiln, and there's an old one on the property. Citrus, stone fruit and minerality.”",
            "Scottish Salmon, Salt-Grilled Branzino, Exotic Wild Mushrooms.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is Hundred Acre named after?",
        ["The Hundred Acre Wood from Winnie-the-Pooh", "A 100-acre farm", "A Napa road", "A Bordeaux château"], 0),
      q("What is scattered in Ark Vineyard's soil?",
        ["Black obsidian", "Limestone", "Sea shells", "Red clay"], 0),
      q("What does Calera mean?",
        ["Limekiln", "Limestone", "Hillside", "Valley"], 0),
      q("What did Josh Jensen search California for?",
        ["Limestone soil", "Old vines", "Cool coastline", "A château"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Premium Tequila */
  const premium = {
    id: "tc-2027-04-w2-premium",
    title: "Premium Tequila: Don Julio 1942, Clase Azul, Código",
    category: "Bar",
    chapters: [
      {
        title: "What Premium Means",
        sections: [
          sec("The Differences",
            "These three are all 100% Blue Weber agave, but they get there differently: how long the agave grows, how it's cooked, and what barrels it's aged in. Each one is a story the guest can hear.")
        ]
      },
      {
        title: "The Three Houses",
        sections: [
          sec("Don Julio 1942",
            "Highland Blue Weber from Atotonilco el Alto, cooked, fermented and double distilled in stainless pot stills with copper coils. Aged at least 2.5 years in American white oak ex-bourbon barrels, much longer than the 1-year minimum for an añejo. Don Julio González began making tequila in 1942 at age 17. The 2002 launch marked his 60th year in the trade. 40% ABV. <b>Tastes:</b> caramel, dark chocolate, roasted agave, toasted oak."),
          sec("Clase Azul Reposado",
            "Blue Weber from the Los Altos highlands, slow-cooked in stone clay ovens and double distilled in copper pot stills. Rested 8 months across three kinds of barrel: American whiskey, Cognac and sherry. Each ceramic decanter is hand-painted by an individual artisan, so no two are exactly alike. 40% ABV. <b>Tastes:</b> vanilla, roasted agave, toasted hazelnut, candied orange."),
          sec("Código 1530 Blanco",
            "Made at a private distillery in Amatitán, Jalisco, from agave matured at least 6 years, with filtered volcanic water and a proprietary yeast, and no added sweeteners or colors. The blanco is cooked in stainless steel ovens, twice distilled in handmade stills, and finished over a 15-day process with no oak. <b>Tastes:</b> fresh agave, citrus, white pepper, herbal."),
          sec("Código 1530 Añejo",
            "The same private recipe, rested 18 months in French oak barrels that previously held Napa Valley Cabernet. The wine barrels are the signature. The brand was co-founded in part by country music legend George Strait, who has hand-selected barrels for limited single-barrel releases. <b>Tastes:</b> dried fruit, toasted oak, baking spice, caramel.")
        ]
      }
    ],
    test: [
      q("How long is Don Julio 1942 aged at minimum?",
        ["2.5 years", "8 months", "30 days", "10 years"], 0),
      q("What does 1942 refer to?",
        ["The year Don Julio González began making tequila", "A bottle count", "A battle", "The agave age"], 0),
      q("How old was he in 1942?",
        ["17", "30", "50", "9"], 0),
      q("What are Clase Azul's three barrel types?",
        ["American whiskey, Cognac and sherry", "Bourbon, rum and port", "Wine, whiskey and rum", "French oak only"], 0),
      q("What is special about each Clase Azul decanter?",
        ["Hand-painted by an individual artisan", "Made of crystal", "Signed by the founder", "Made from agave"], 0),
      q("What are the Código Añejo barrels?",
        ["French oak that held Napa Cabernet", "Bourbon barrels", "Port pipes", "New oak"], 0),
      q("Who co-founded Código 1530 in part?",
        ["George Strait", "Willie Nelson", "Dolly Parton", "Johnny Cash"], 0),
      q("How long is the Código agave matured at minimum?",
        ["6 years", "1 year", "3 years", "12 years"], 0)
    ]
  };

  /* COCKTAILS · Tom Collins */
  const collins = {
    id: "tc-2027-04-w2-cocktail",
    title: "Tom Collins: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Tom Collins",
        sections: [
          sec("The Build",
            "2 oz gin<br>¾ oz fresh lemon juice<br>½ oz simple syrup<br>Soda water to top<br><br>Gin, lemon and syrup are shaken with ice and strained into a tall Collins glass over fresh ice, then topped with soda. Lemon wheel and cherry."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale, fizzy, tall<br><b>Aroma:</b> lemon, juniper<br><b>Texture:</b> bubbly, light<br><b>Taste:</b> tart, citrusy, gentle gin<br><b>Finish:</b> clean, refreshing"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's gin, lemon and soda.”<br><br><b>Painted:</b> “It's a tall, fizzy gin cooler: fresh lemon, a little sugar and soda. It's light, tart and very refreshing, and it's easy to sip.”",
            "A guest who wants something tall, easy and low-intensity.", "Best for"),
          sec("The Hoax",
            "It's named after the “Tom Collins hoax,” a bar prank that swept America in 1874. People were told that a man named Tom Collins was badmouthing them at a nearby bar.")
        ]
      }
    ],
    test: [
      q("What tops a Tom Collins?",
        ["Soda water", "Tonic", "Ginger beer", "Champagne"], 0),
      q("What glass is it served in?",
        ["Collins", "Coupe", "Rocks", "Martini"], 0),
      q("What was the Tom Collins hoax?",
        ["A prank where people were told a man was badmouthing them", "A cocktail contest", "A fake bar", "A lost recipe"], 0),
      q("Which is the best match?",
        ["A guest who wants something tall and easy", "A guest who wants a boozy stirred drink", "A guest who wants dessert", "A guest who wants a shot"], 0)
    ]
  };

  /* APPETIZERS · Dinosaur Bone Marrow: Pairing It */
  const marrow = {
    id: "tc-2027-04-w2-marrow",
    title: "Dinosaur Bone Marrow: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("Rich on Rich",
            "A big bone, split, with the marrow roasted in a hot oven. The marrow is brined overnight in salt and water to draw out the blood. It comes with a shallot jam, braised short rib in a fermented black garlic sauce, and grilled sourdough.<br><br>The black garlic sauce is onion, garlic, pasilla chili powder, cumin, coriander, bay leaf, sherry vinegar, sugar and black garlic, blended smooth. The shallot jam is cooked soft with sugar and blended.",
            "“It's roasted bone marrow with braised short rib in a black garlic sauce, shallot jam, and grilled sourdough to spread it on.”", "Say it")
        ]
      },
      {
        title: "What Wine Works",
        sections: [
          sec("The Principle",
            "Marrow is pure fat, and the sauce is sweet and savory. A wine needs tannin or acidity to cut through it, and enough fruit to handle the sweetness. So: structured reds."),
          sec("By the Glass",
            "Austin Hope and Caymus."),
          sec("By the Bottle",
            "Burgundy and Pinot Noir: Henri Gouges “Clos des Porrets,” Louis Jadot Gevrey-Chambertin, Louis Latour Corton Grancey. Bordeaux: Château Ducru-Beaucaillou, Château de Pez, Château Les Trois Croix. California: Duckhorn, Ghost Pines. Elsewhere: Downes “Mt Bullet,” Masi “Costasera” Amarone, Fontanafredda, E. Guigal Hermitage."),
          sec("Allergens",
            "Contains chili, garlic, onion, vinegar, gluten and dairy.")
        ]
      }
    ],
    test: [
      q("Why is the marrow brined overnight?",
        ["To draw out the blood", "To add flavor", "To make it crisp", "To smoke it"], 0),
      q("What comes with the marrow?",
        ["Shallot jam, braised short rib and grilled sourdough", "Caviar and blinis", "Pickles and mustard", "Truffle fries"], 0),
      q("What is in the black garlic sauce?",
        ["Black garlic, pasilla chili powder, cumin and sherry vinegar", "Soy and mirin", "Cream and mushrooms", "Tomato and basil"], 0),
      q("What does fat need in a wine?",
        ["Tannin or acidity", "Sweetness", "Bubbles only", "Oak only"], 0),
      q("Which glass pours are listed?",
        ["Austin Hope and Caymus", "Oberon and Markham", "Stag's Leap and Cambria", "Flowers and Benton-Lane"], 0),
      q("Which Italian wine is on the list for it?",
        ["Masi “Costasera” Amarone", "Santa Margherita", "Ruffino", "Gambino"], 0)
    ]
  };

  /* ENTRÉES · Australian NY Strip: The Cut */
  const aus = {
    id: "tc-2027-04-w2-ausstrip",
    title: "14oz Australian NY Strip: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Sher Wagyu and the Marbling Scale",
            "Our 14 oz NY strip is Australian Wagyu from Sher, graded 9+. Marbling is scored on a 0 to 9 scale in the Ausmeat grading system, while the Japanese system goes up to 12. Sher cattle with marbling well above 9 are graded 9+.<br><br>Sher Wagyu Fullblood cattle are based on the three main Japanese bloodlines: Tajima, Fujiyoshi and Kedaka. The Tajima line comes from the Yasumi doi and Kikunori doi lines.",
            "“It's Australian Wagyu from Sher, the highest marbling grade in their system. It's a strip, so it has a firm bite, with the richness of Wagyu.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire",
            "Seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side."),
          sec("Say It at the Table",
            "“It's a 14-ounce Australian Wagyu strip from Sher, cooked over live wood and finished with A5 wagyu fat.”",
            "Austin Hope.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How big is the Australian strip?",
        ["14 oz", "12 oz", "16 oz", "8 oz"], 0),
      q("Which farm supplies the beef?",
        ["Sher", "Snake River Farms", "Creekstone", "Kagawa"], 0),
      q("What is the Ausmeat marbling scale?",
        ["0 to 9", "0 to 12", "1 to 5", "A to F"], 0),
      q("How high does the Japanese scale go?",
        ["12", "9", "5", "100"], 0),
      q("Which are the three main Japanese bloodlines?",
        ["Tajima, Fujiyoshi and Kedaka", "Kobe, Matsusaka and Ohmi", "Angus, Hereford and Brahman", "Wagyu, Akaushi and Kuroge"], 0),
      q("What is brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Herb oil", "Chimichurri"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Unagi */
  const unagi = {
    id: "tc-2027-04-w2-unagi",
    title: "Unagi: The Eel Eaten for Stamina",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Never Raw, Always Grilled",
            "Unagi (oo-NAH-gee) is freshwater eel. It's never served raw, because natural toxins in eel blood are completely neutralized by cooking. In Japan, it's traditionally eaten in the summer for stamina.",
            "“Unagi is grilled freshwater eel with a sweet soy glaze. In Japan people eat it in summer for energy.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("The Glaze",
            "The eel is roasted with eel sauce (soy sauce, mirin and sugar) until fully cooked and caramelized. For nigiri, it's heated until warm and placed on the rice with fresh wasabi, wrapped with a strip of nori and finished with more eel sauce. Contains fish, soy, gluten, alcohol and mustard.",
            "A guest who wants a warm, sweet, cooked piece of sushi.", "Best for")
        ]
      }
    ],
    test: [
      q("What is unagi?",
        ["Freshwater eel", "Sea eel", "Octopus", "Squid"], 0),
      q("Why is it never served raw?",
        ["Natural toxins in the blood are neutralized by cooking", "It's too fatty", "It's too tough", "It's tradition only"], 0),
      q("When is it traditionally eaten in Japan?",
        ["Summer, for stamina", "Winter", "New Year only", "Spring"], 0),
      q("What is eel sauce made of?",
        ["Soy sauce, mirin and sugar", "Ponzu and yuzu", "Miso and sake", "Vinegar and honey"], 0),
      q("How is the nigiri served?",
        ["Warm, with fresh wasabi and a strip of nori", "Cold with caviar", "Raw", "Fried"], 0),
      q("Which allergen is in it?",
        ["Fish", "Shellfish", "Nuts", "Dairy"], 0)
    ]
  };

  return [wine, premium, collins, marrow, aus, unagi];
})();
