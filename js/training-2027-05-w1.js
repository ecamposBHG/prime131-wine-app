// Prime 131 — Training Calendar: May 2027, Week 1 lessons.
// Loaded before training-2027-05.js, which links these to the calendar.

const TC_2027_05_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Château La Nerthe / Gérard Bertrand Orange Gold */
  const wine = {
    id: "tc-2027-05-w1-wine",
    title: "Château La Nerthe & Gérard Bertrand “Orange Gold”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Château La Nerthe",
        sections: [
          sec("Thirteen Grapes Since 1560",
            "La Nerthe is one of the oldest documented estates in Châteauneuf-du-Pape, with records back to 1560. It was among the first in the region to bottle and export its own wine, starting in 1784. It grows all 13 grape varieties allowed in the appellation, which few estates attempt.<br><br>The vineyard has sandy and clay-limestone soils covered in rounded <b>galet</b> stones, which absorb heat in the day and release it overnight to ripen the late grapes. Winemaker: Christian Vœux. Grenache, Mourvèdre, Syrah and Cinsault: dark cherry, garrigue (wild Provençal herbs), leather.<br><br><b>Say it:</b> “It's one of the oldest estates in Châteauneuf, with records back to 1560. They grow all 13 permitted grapes, in vineyards covered in big round stones. Dark cherry, wild herbs and leather.”",
            "Australian Tomahawk, 18oz American Ribeye, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Gérard Bertrand “Orange Gold”",
        sections: [
          sec("A White Wine Made Like a Red",
            "Gérard Bertrand was a professional rugby player before becoming one of the most decorated winemakers in the south of France, named Master Winemaker of the Year by The Drinks Business in 2023. His estates are certified biodynamic.<br><br>Orange Gold is a tribute to the 4,500-year-old orange wine tradition of Georgia. White grapes (Chardonnay, Grenache Blanc, Viognier, Muscat and others) are fermented as whole bunches, in contact with skins and stalks the way red wine is made. That gives the golden-orange color and a slightly tannic texture. Apricot, white pepper, candied fruit.<br><br><b>Say it:</b> “It's a white wine made like a red, with the skins and stems, so it's orange and has a little grip. The winemaker used to be a pro rugby player. Apricot and white pepper.”",
            "Fried Shishitos, Miso Cod, Seared Spicy Salmon Tartare Roll.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many grape varieties does La Nerthe grow?",
        ["All 13 permitted in the appellation", "Three", "Five", "Eight"], 0),
      q("What are galets?",
        ["Rounded stones that hold heat in the vineyard", "A grape variety", "A type of barrel", "A cellar tool"], 0),
      q("What did Gérard Bertrand do before wine?",
        ["Played professional rugby", "Was a chef", "Raced cars", "Was a banker"], 0),
      q("Why is Orange Gold orange?",
        ["White grapes are fermented with their skins and stalks", "Orange juice is added", "It's aged in orange barrels", "It's blended with red"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Zero Proof: Missing Thorn */
  const zero = {
    id: "tc-2027-05-w1-zeroproof",
    title: "Zero Proof: Missing Thorn",
    category: "Bar",
    chapters: [
      {
        title: "What It Is",
        sections: [
          sec("Wine With the Alcohol Taken Out",
            "Missing Thorn is real wine that's made, then dealcoholized. The wines ferment in stainless steel, then the alcohol is removed by low-temperature vacuum distillation, which gets it under 0.5% ABV. The winemaker is Aaron Pott, working with Napa vintner Stephanie Honig. All are from California. Serve them as you would the regular style: sparkling and rosé chilled, the red slightly chilled, around 65°F.")
        ]
      },
      {
        title: "The Three Wines",
        sections: [
          sec("Sparkling White",
            "Riesling, pressed as whole clusters, fermented in stainless steel with no malolactic fermentation, then dealcoholized. 15 calories per 5 oz. Our list doesn't have tasting notes or pairings for it yet, so describe it simply: a crisp, sparkling Riesling."),
          sec("Rosé",
            "Zinfandel. <b>Tastes:</b> red berries, pomegranate, blood orange, minerality, herbal spice. <b>Pairs with:</b> grilled fish, cheese boards, spicy food."),
          sec("Red Blend",
            "A Bordeaux-style red blend (the exact grapes aren't confirmed). Full-bodied and structured, with ripe tannins. <b>Tastes:</b> blackberry, black cherry, cassis, cedar, vanilla, mocha. <b>Pairs with:</b> duck confit, beef stew, pork."),
          sec("Selling It",
            "Don't apologize for it. Offer it to the guest who isn't drinking alcohol and wants a real wine glass at the table. Say what it is: “It's California wine with the alcohol gently removed, so it keeps the flavor.”")
        ]
      }
    ],
    test: [
      q("How is the alcohol removed?",
        ["Low-temperature vacuum distillation", "Boiling", "Filtering", "Freezing"], 0),
      q("What is the ABV?",
        ["Under 0.5%", "Zero exactly", "2%", "5%"], 0),
      q("Which grape is the sparkling white?",
        ["Riesling", "Chardonnay", "Pinot Noir", "Prosecco"], 0),
      q("Which grape is the rosé?",
        ["Zinfandel", "Pinot Noir", "Grenache", "Syrah"], 0),
      q("What does the rosé pair with?",
        ["Grilled fish, cheese boards and spicy food", "Steak", "Dessert", "Oysters only"], 0),
      q("What does the red blend pair with?",
        ["Duck confit, beef stew and pork", "Sushi", "Salad", "Fruit"], 0),
      q("At what temperature should the red be served?",
        ["Slightly chilled, around 65°F", "Frozen", "Hot", "Room temperature at 80°F"], 0),
      q("Who is the winemaker?",
        ["Aaron Pott, with Stephanie Honig", "Randy Mason", "Eben Sadie", "Josh Jensen"], 0)
    ]
  };

  /* COCKTAILS · Daiquiri */
  const daiquiri = {
    id: "tc-2027-05-w1-cocktail",
    title: "Daiquiri: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Daiquiri",
        sections: [
          sec("The Build",
            "2 oz white rum<br>1 oz fresh lime juice<br>¾ oz simple syrup<br><br>Shaken with ice and strained into a chilled coupe. Lime wheel, optional."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale, clear, frosty<br><b>Aroma:</b> lime, sugarcane<br><b>Texture:</b> crisp, cold<br><b>Taste:</b> tart, clean, lightly sweet<br><b>Finish:</b> bright, short, refreshing"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's rum and lime.”<br><br><b>Painted:</b> “It's the simplest classic: white rum, fresh lime and sugar, shaken ice cold. It's tart, crisp and clean, with nothing hiding.”",
            "A guest who wants the simplest, most classic sour with no frills.", "Best for"),
          sec("The Name",
            "Named after a Cuban mining town. It became famous in the U.S. partly because Ernest Hemingway was known to drink them by the pitcher at El Floridita in Havana. It's one of the sour family: a spirit, something sour and something sweet.")
        ]
      }
    ],
    test: [
      q("What is the base spirit?",
        ["White rum", "Dark rum", "Tequila", "Gin"], 0),
      q("What glass does it come in?",
        ["Coupe", "Highball", "Rocks", "Mug"], 0),
      q("What is the Daiquiri named for?",
        ["A Cuban mining town", "A cocktail bar", "A ship", "A rum brand"], 0),
      q("Who famously drank them in Havana?",
        ["Ernest Hemingway", "Mark Twain", "Winston Churchill", "Frank Sinatra"], 0)
    ]
  };

  /* APPETIZERS · 131 California Roll */
  const calroll = {
    id: "tc-2027-05-w1-calroll",
    title: "131 California Roll: Our Take on a Classic",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Roll That Made Sushi Friendly",
            "The California roll was created in North America to make sushi approachable for people new to it: cooked crab, creamy avocado and cucumber, with no raw fish. It's a gateway roll, and a good one to suggest to a nervous first-timer.<br><br>Ours is the premium version: crab, avocado, cucumber and spicy mayo, topped with orange tobiko and finished with fresh lemon juice.",
            "“It's our version of the California roll, with crab, avocado and cucumber, topped with tobiko. There's no raw fish in it.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Roll",
            "Seasoned sushi rice on nori, filled with avocado, king crab, cucumber and spicy mayo. Rolled and cut into 8 pieces, garnished with orange tobiko (flying fish roe) and lemon juice."),
          sec("Allergens",
            "Contains shellfish, eggs, citrus, fish (the tobiko), chili and soy.",
            "Emmolo by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Does it contain raw fish?",
        ["No, the crab is cooked", "Yes, tuna", "Yes, salmon", "Yes, yellowtail"], 0),
      q("What is on top?",
        ["Orange tobiko", "Eel sauce", "Seared salmon", "Wasabi"], 0),
      q("What is inside besides crab?",
        ["Avocado, cucumber and spicy mayo", "Mango", "Cream cheese", "Tempura shrimp"], 0),
      q("How many pieces is the roll?",
        ["8", "4", "6", "12"], 0),
      q("What is tobiko?",
        ["Flying fish roe", "Salmon roe", "Seaweed", "Radish"], 0),
      q("Who is the roll good to suggest to?",
        ["A guest nervous about raw fish", "A guest who wants only beef", "A guest who wants dessert", "A guest avoiding shellfish"], 0)
    ]
  };

  /* ENTRÉES · 12oz American NY Strip: The Cut */
  const strip = {
    id: "tc-2027-05-w1-nystrip",
    title: "12oz American NY Strip: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("American Wagyu, Explained",
            "Snake River Farms American Wagyu is a cross between purebred Japanese Wagyu and high-quality American cattle. SRF grades its beef by marbling on the BMS scale (Beef Marbling Score):<br><br><b>Silver Label:</b> BMS 4 to 5, similar marbling to USDA Prime.<br><b>Black Label:</b> BMS 6 to 8, significantly more marbling than Prime.<br><b>Gold Label:</b> BMS 9 or higher, the most marbling they offer.<br><br>Ours is Gold Label.",
            "“It's American Wagyu from Snake River Farms, Gold Label, their highest marbling. A strip has a firm bite, with extra richness.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire",
            "Seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side."),
          sec("Compare the Strips",
            "<b>12 oz American Wagyu strip</b> (Gold Label, Snake River Farms) · <b>14 oz Australian Wagyu strip</b> (Sher, 9+) · <b>16 oz USDA Prime strip</b> (Classics).")
        ]
      }
    ],
    test: [
      q("What is Snake River Farms American Wagyu?",
        ["A cross of Japanese Wagyu and American cattle", "Purebred Japanese", "Australian", "Grass-fed Angus"], 0),
      q("What does BMS stand for?",
        ["Beef Marbling Score", "Beef Market System", "Best Meat Standard", "Butcher's Meat Scale"], 0),
      q("Which SRF label do we serve?",
        ["Gold Label", "Silver Label", "Black Label", "Blue Label"], 0),
      q("What BMS is Gold Label?",
        ["9 or higher", "4 to 5", "6 to 8", "1 to 3"], 0),
      q("How big is this strip?",
        ["12 oz", "14 oz", "16 oz", "8 oz"], 0),
      q("What is brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Herb oil", "Soy"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Otoro */
  const otoro = {
    id: "tc-2027-05-w1-otoro",
    title: "Otoro: The Fish Chefs Used to Throw Away",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("From Discarded to Prized",
            "Otoro (oh-TOH-roh) is the grand fatty tuna. It's cut only from the lowest part of the belly, near the head. Before refrigeration made fatty fish popular, traditional Japanese chefs often discarded it. Today it's the most prized cut.<br><br>It's extremely rich and heavily marbled, and it melts on contact. It's the most intensely buttery cut of the fish.",
            "“Otoro is the fattiest part of the tuna. Chefs used to throw it away before refrigeration. Now it's the most prized cut, and it melts in your mouth.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Sashimi, Nigiri, Aburi",
            "Sliced to order and served raw as sashimi or pressed nigiri-style. Occasionally finished with a light sear, called <b>aburi</b>, to render some fat and add a smoky edge. It's also the fish in our Negi Toro Roll. Contains fish.",
            "A guest who wants the richest bite on the menu.", "Best for")
        ]
      }
    ],
    test: [
      q("What does otoro mean?",
        ["Grand fatty tuna", "Lean tuna", "Medium fatty tuna", "Tuna roe"], 0),
      q("Where on the fish is it from?",
        ["The lowest part of the belly near the head", "The back", "The tail", "The upper spine"], 0),
      q("Why was it once discarded?",
        ["Before refrigeration, fatty fish wasn't popular", "It was toxic", "It was too tough", "It was too dark"], 0),
      q("What is aburi?",
        ["A light sear", "A marinade", "A cure", "A fry"], 0),
      q("How does it taste?",
        ["Extremely rich and buttery", "Lean and iron-rich", "Smoky", "Sour"], 0),
      q("Which of our rolls uses otoro?",
        ["Negi Toro Roll", "California Roll", "Dragon Roll", "Miso Salmon Roll"], 0)
    ]
  };

  return [wine, zero, daiquiri, calroll, strip, otoro];
})();
