// Prime 131 — Training Calendar: June 2027, Week 4 lessons.
// Loaded before training-2027-06.js, which links these to the calendar.

const TC_2027_06_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Miraval / Entourage */
  const wine = {
    id: "tc-2027-06-w4-wine",
    title: "Miraval & Entourage: Two Provence Rosés",
    category: "Wine",
    chapters: [
      {
        title: "Château Miraval",
        sections: [
          sec("The Perrin Family in Provence",
            "Miraval is in Correns, in the Côtes de Provence, the first officially organic village in France. The estate is farmed biodynamically and hand-harvested. Winemaking is led entirely by Famille Perrin, the fifth-generation family behind Château de Beaucastel in Châteauneuf-du-Pape, with Marc Perrin as winemaker. The estate's celebrity ownership has no hand in the cellar.<br><br>The blend is Cinsault, Grenache, Syrah and Rolle (Vermentino). Wild strawberry, white flowers, citrus. It's consistently rated among the best rosés in the world by Wine Spectator and other major critics.<br><br><b>Say it:</b> “It's made by the Perrin family, who also make Château de Beaucastel. It's a polished, mineral Provence rosé: wild strawberry, white flowers and citrus.”",
            "Jumbo Lump Mini Crab Cakes, Tuna Tartare, Yellowtail Carpaccio.", "Pairs with")
        ]
      },
      {
        title: "Entourage",
        sections: [
          sec("A Rosé Made by Friends",
            "Entourage was started by an international group of friends who spent their summers together in Saint-Tropez and decided to bottle their own rosé. The name comes from the road that connects Saint-Tropez to the Pampelonne beaches, where the group first started drinking rosé together.<br><br>It's 75% Grenache and 25% Cinsault, from sustainably grown fruit on the French Riviera, in the Côtes de Provence. It's built for easy, immediate drinking. Red berry, strawberry, citrus.<br><br><b>Say it:</b> “It's an easy Provence rosé started by a group of friends from Saint-Tropez: red berry, strawberry and citrus.”",
            "Edamame, Fried Shishitos, Prime 131 Chopped Salad.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Which family makes Miraval?",
        ["Famille Perrin", "The Vincent family", "The Saget family", "The Mondavi family"], 0),
      q("Which famous château do they also make?",
        ["Château de Beaucastel", "Château Mouton Rothschild", "Château Margaux", "Château Fuissé"], 0),
      q("What is Entourage's blend?",
        ["75% Grenache, 25% Cinsault", "100% Syrah", "50% Pinot Noir, 50% Gamay", "100% Mourvèdre"], 0),
      q("What is Entourage named after?",
        ["The road between Saint-Tropez and the Pampelonne beaches", "A film", "A family name", "A grape"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Diplomático */
  const diplo = {
    id: "tc-2027-06-w4-diplomatico",
    title: "Diplomático: One Distillery, Three Rum Styles",
    category: "Bar",
    chapters: [
      {
        title: "How Diplomático Is Built",
        sections: [
          sec("Three Rums, One Facility",
            "Diplomático is made by Destilerías Unidas in La Miel, in Lara, Venezuela, and it's owned by Brown-Forman. One distillery makes three very different rum styles: <b>heavy pot-still</b>, <b>light column-still</b> and <b>creamy batch-kettle</b>. They're blended from more than 60 components to build the full range.<br><br>The name honors the 18th-century distiller Don Juancho Nieto Meléndez, known as “El Ambassador.”")
        ]
      },
      {
        title: "Ambassador",
        sections: [
          sec("The Heaviest Component Only",
            "Master Blender Tito Cordero's Ambassador uses only the heaviest component, 100% pot-still rum, with no lighter column-still rum blended in. It's aged at least 12 years in ex-bourbon casks, then finished 2 years in Pedro Ximénez sherry casks. The sherry casks are 600 liters, much larger than the standard 180-liter American oak barrels used earlier in aging.<br><br>It has no added sweeteners, caramel or other additives, and it's bottled at 47% ABV, strong enough to skip chill filtration, which keeps the mouthfeel. <b>Tastes:</b> dark chocolate, dried fig, Christmas spice, sherry sweetness.")
        ]
      },
      {
        title: "Planas",
        sections: [
          sec("The Cocktail White Rum",
            "Planas replaced Diplomático's earlier Blanco. It's rum aged up to 6 years, then passed through a final column distillation to remove the color while keeping more body than an unaged white rum. 47% ABV. <b>Tastes:</b> tropical fruit, creamy vanilla, coconut, with a clean finish."),
          sec("Telling Them Apart",
            "<b>Cocktails:</b> Planas. <b>Sipping:</b> Ambassador.<br>Both are 47% ABV, from the same blending system. Planas is lighter and aged up to 6 years. Ambassador is all pot still and aged 12+ years.")
        ]
      }
    ],
    test: [
      q("Where is Diplomático made?",
        ["La Miel, Lara, Venezuela", "Jamaica", "Barbados", "Puerto Rico"], 0),
      q("Which three rum styles does it make?",
        ["Heavy pot-still, light column-still and creamy batch-kettle", "Dark, white and spiced", "Pot-still only", "Column-still only"], 0),
      q("How is Ambassador distilled?",
        ["100% pot still", "Column still only", "A blend of pot and column", "Vacuum distilled"], 0),
      q("How long is Ambassador aged at minimum before its sherry finish?",
        ["12 years", "3 years", "6 years", "25 years"], 0),
      q("What is Ambassador finished in?",
        ["Pedro Ximénez sherry casks", "Port pipes", "Cognac casks", "New oak"], 0),
      q("How big are the sherry casks?",
        ["600 liters", "180 liters", "50 liters", "1,000 liters"], 0),
      q("Why does Ambassador skip chill filtration?",
        ["Its strength is high enough, and it keeps mouthfeel", "It's too cold", "It's cheaper", "It's required"], 0),
      q("Which Diplomático is aged up to 6 years, then column distilled again for clarity?",
        ["Planas", "Ambassador", "Reserva Exclusiva", "Mantuano"], 0)
    ]
  };

  /* COCKTAILS · White Russian */
  const whiteRussian = {
    id: "tc-2027-06-w4-cocktail",
    title: "White Russian: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the White Russian",
        sections: [
          sec("The Build",
            "2 oz vodka<br>1 oz coffee liqueur<br>1 oz heavy cream, floated<br><br>Built in a rocks glass over ice: vodka and coffee liqueur first, then the cream poured gently over the back of a spoon so it floats. Served without stirring. No garnish."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> layered, creamy<br><b>Aroma:</b> coffee<br><b>Texture:</b> rich, creamy<br><b>Taste:</b> coffee, cream, sweet<br><b>Finish:</b> smooth, lingering sweetness"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's vodka, Kahlúa and cream.”<br><br><b>Painted:</b> “It's vodka and coffee liqueur with a float of heavy cream on top, served over ice. It's rich, creamy and sweet, like a dessert.”",
            "A dessert-course drinker, with similar energy to the Opulent Espresso Martini on our house list.", "Best for"),
          sec("The Story",
            "It gained lasting pop-culture fame decades after its creation thanks to The Big Lebowski, where The Dude drinks one in nearly every scene.")
        ]
      }
    ],
    test: [
      q("What are the three ingredients?",
        ["Vodka, coffee liqueur, heavy cream", "Gin, vermouth, bitters", "Rum, lime, sugar", "Bourbon, sugar, bitters"], 0),
      q("How is the cream added?",
        ["Floated over the back of a spoon", "Shaken in", "Blended", "Stirred in"], 0),
      q("Is it stirred before serving?",
        ["No, it's served without stirring", "Yes, 30 seconds", "It's shaken", "It's blended"], 0),
      q("Which film made it famous?",
        ["The Big Lebowski", "Casablanca", "Top Gun", "Cocktail"], 0)
    ]
  };

  /* APPETIZERS · East Coast Oysters: Guest Questions */
  const oysters = {
    id: "tc-2027-06-w4-oysters",
    title: "East Coast Oysters: Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "Questions You'll Get",
        sections: [
          sec("“How do you serve them?”",
            "Two ways. <b>Chilled:</b> six freshly shucked East Coast oysters on the half shell, with house shallot ponzu, fresh grated wasabi root and a lemon wedge. <b>Roasted:</b> dressed with a charred fresno and coconut vinaigrette, topped with toasted panko, and roasted in the oven. Menu description for roasted: coconut, chili, cilantro, lime."),
          sec("“Is the wasabi real?”",
            "Yes. It's fresh grated wasabi root."),
          sec("“What's in the ponzu?”",
            "House made: gluten-free soy sauce, mirin, rice vinegar, sake, konbu, bonito flakes, minced shallots, orange peel and orange juice."),
          sec("“Any allergens?”",
            "Shellfish, fish (bonito and fish sauce), soy, vinegar, citrus, chili, onion and alcohol. Onion can be removed. Check with the kitchen about the roasted version, since it has toasted panko."),
          sec("“What wine?”",
            "By the glass: Ruffino Prosecco or Emmolo Sauvignon Blanc.",
            "Ladoucette Pouilly-Fumé, Louis Michel Chablis “Vaillons,” Dom Pérignon.", "By the bottle")
        ]
      }
    ],
    test: [
      q("How many oysters come in an order?",
        ["Six", "Three", "Twelve", "Eight"], 0),
      q("What comes with the chilled oysters?",
        ["Shallot ponzu, fresh wasabi and lemon", "Cocktail sauce and horseradish", "Mignonette only", "Hot sauce"], 0),
      q("What's on the roasted oysters?",
        ["Charred fresno and coconut vinaigrette with toasted panko", "Parmesan and breadcrumbs", "Butter and garlic", "Cream and spinach"], 0),
      q("Which allergen can be removed?",
        ["Onion", "Shellfish", "Fish", "Soy"], 0),
      q("Which glass pours are paired?",
        ["Ruffino Prosecco and Emmolo", "Caymus and Flowers", "Miraval and Entourage", "Stag's Leap and Markham"], 0),
      q("What is the ponzu's soy sauce?",
        ["Gluten free", "Dark soy", "Sweet soy", "Low sodium"], 0)
    ]
  };

  /* ENTRÉES · Porterhouse for Two: The Cut */
  const porterhouse = {
    id: "tc-2027-06-w4-porterhouse",
    title: "USDA Prime Porterhouse for Two: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("40 Ounces, Two Steaks in One",
            "The Porterhouse for Two is a 40 oz USDA Prime cut that includes both the strip and the tenderloin. It's seasoned with salt and pepper, cooked on a wood-fire grill to the guest's temperature over their choice of live post oak, pecan or bourbon wood, brushed with rendered A5 wagyu fat right before serving, and served with garlic confit on the side.",
            "“It's a 40-ounce USDA Prime porterhouse for two, with both the strip and the tenderloin, cooked over live wood.”", "Say it")
        ]
      },
      {
        title: "Porterhouse or Tomahawk?",
        sections: [
          sec("Telling Them Apart",
            "<b>Porterhouse for Two:</b> 40 oz, USDA Prime, strip and tenderloin on one bone.<br><b>Australian Tomahawk:</b> 32 oz, Sher Wagyu graded 9+, bone-in rib steak with the full rib bone.<br><br>Both are cooked over the guest's choice of wood and finished with rendered A5 wagyu fat and garlic confit. Both contain garlic, which can be removed."),
          sec("What Wine?",
            "Caymus by the glass is listed with the Porterhouse, and with the Tomahawk.")
        ]
      }
    ],
    test: [
      q("How large is the Porterhouse for Two?",
        ["40 oz", "16 oz", "24 oz", "32 oz"], 0),
      q("Which two steaks does a porterhouse include?",
        ["The strip and the tenderloin", "Ribeye and filet", "Sirloin and flank", "Strip and ribeye"], 0),
      q("What grade is it?",
        ["USDA Prime", "Wagyu 9+", "A5", "Choice"], 0),
      q("What's brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Béarnaise", "Soy glaze"], 0),
      q("How is the garlic confit served?",
        ["On the side", "On top", "Mixed in", "Not served"], 0),
      q("Which glass pour is listed with it?",
        ["Caymus", "Flowers", "Emmolo", "Telmont"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Dragon Roll: Guest Questions */
  const dragon = {
    id: "tc-2027-06-w4-dragon",
    title: "Dragon Roll: Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "Questions You'll Get",
        sections: [
          sec("“What's in it?”",
            "Seasoned sushi rice and nori, filled with hot shrimp tempura, jumbo lump Maryland blue crab salad, mango and rolled, then topped with avocado and cut into 8 equal pieces. It's garnished with spicy mayo and sriracha.",
            "“It's a roll with hot shrimp tempura, blue crab salad and mango, topped with avocado.”", "Say it"),
          sec("“Is there raw fish?”",
            "No raw fish is listed in the ingredients. The shrimp is tempura, served hot."),
          sec("“Is it spicy?”",
            "It has spicy mayo and sriracha on top. It contains chili."),
          sec("“Any allergens?”",
            "Shellfish, eggs, gluten, sesame, chili, citrus, soy and alcohol. None can be removed, so for any of these allergies, suggest another roll.")
        ]
      }
    ],
    test: [
      q("What's in the Dragon Roll?",
        ["Shrimp tempura, blue crab salad, mango, avocado", "Raw tuna and avocado", "Salmon and cucumber", "Eel and avocado"], 0),
      q("What type of crab is in the salad?",
        ["Maryland blue crab", "King crab", "Snow crab", "Dungeness"], 0),
      q("What's on top of the roll?",
        ["Avocado", "Tuna", "Salmon", "Eel"], 0),
      q("How many pieces is it cut into?",
        ["8", "4", "6", "12"], 0),
      q("Can its allergens be removed?",
        ["No, none can be removed", "Yes, all of them", "Only the sesame", "Only the egg"], 0),
      q("What garnishes it?",
        ["Spicy mayo and sriracha", "Eel sauce and tobiko", "Ponzu and arare", "Wasabi mayo"], 0)
    ]
  };

  return [wine, diplo, whiteRussian, oysters, porterhouse, dragon];
})();
