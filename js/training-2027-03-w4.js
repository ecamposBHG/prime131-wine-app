// Prime 131 — Training Calendar: March 2027, Week 4 lessons.
// Loaded before training-2027-03.js, which links these to the calendar.

const TC_2027_03_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Duckhorn Howell Mountain / Emmolo */
  const wine = {
    id: "tc-2027-03-w4-wine",
    title: "Duckhorn Howell Mountain & Emmolo: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Duckhorn, Howell Mountain",
        sections: [
          sec("Above the Fog",
            "Dan and Margaret Duckhorn founded the winery in 1976, and it remains one of Napa's defining family names. This Cabernet comes from Howell Mountain, which sits above the valley fog line. The vineyards get more consistent sun and have thinner, rockier soils than the valley floor, and both build extra structure and tannin. Howell Mountain was one of the first two mountain appellations in California to get its own AVA, in 1984.<br><br>Black cherry, cassis, mocha. It's from the same producer as the Duckhorn Sauvignon Blanc on our list.<br><br><b>Say it:</b> “It's grown above the fog on Howell Mountain, in rocky soil, so it's structured and intense. Black cherry, cassis and mocha.”",
            "Australian Tomahawk, 18oz American Ribeye, Dinosaur Bone Marrow.", "Pairs with")
        ]
      },
      {
        title: "Emmolo Sauvignon Blanc",
        sections: [
          sec("A Name From Sicily",
            "Winemaker Jenny Wagner is the daughter of Chuck Wagner, who founded Caymus with his parents. Emmolo is her mother's family name: Sicilian immigrants from Palermo who came in 1923 and ran a grapevine rootstock nursery in St. Helena for decades.<br><br>The wine is made in a hands-off, “less is more” style that favors bright acidity and balance over the riper, tropical style many California Sauvignon Blancs lean into. From Rutherford. White peach, guava, honeydew.<br><br><b>Say it:</b> “It's made by Jenny Wagner of the Caymus family, and it's named for her mother's Sicilian family. It's bright and balanced: white peach, guava and honeydew.”",
            "Salt-Grilled Branzino, Grilled Asparagus, Tuna Tartare.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is special about Howell Mountain's location?",
        ["It sits above the valley fog line", "It's on the coast", "It's below sea level", "It's on an island"], 0),
      q("What did Howell Mountain get in 1984?",
        ["Its own AVA", "A Michelin star", "A 100 point score", "A classification"], 0),
      q("Who is Emmolo's winemaker?",
        ["Jenny Wagner", "Heidi Barrett", "Helen Keplinger", "Laura Oskwarek"], 0),
      q("What is Emmolo named for?",
        ["Her mother's Sicilian family", "A Napa street", "A vineyard", "A grape"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Tequila: Reposado & Añejo */
  const aged = {
    id: "tc-2027-03-w4-aged",
    title: "Tequila: Reposado & Añejo",
    category: "Bar",
    chapters: [
      {
        title: "What the Words Mean",
        sections: [
          sec("Time in Oak",
            "Reposado means “rested.” It's blanco tequila rested in oak, which adds vanilla and caramel while keeping the agave. Añejo means “aged,” a longer stay in oak, which gives a deeper, smoother, more whiskey-like profile. <b>Extra añejo</b> is aged three years or more. The barrel type matters too: most use ex-bourbon American oak.")
        ]
      },
      {
        title: "Reposados",
        sections: [
          sec("Don Julio Reposado",
            "The same highland Blue Weber agave as the Blanco, rested 8 months in American white oak. Long enough for vanilla and caramel, short enough to keep the fresh agave and citrus. 40% ABV. <b>Tastes:</b> vanilla, caramel, agave, citrus."),
          sec("Casamigos Reposado",
            "The same agave, 72-hour brick-oven roast and 80-hour slow fermentation as the Blanco, rested 7 months in reconditioned American whiskey barrels. Clooney and Gerber held blind tastings with their master distiller for years before the 2013 launch. 40% ABV. <b>Tastes:</b> caramel, cocoa, dried fruit, oaky spice."),
          sec("Pantalones Reposado",
            "From 100% organic Blue Weber agave at a certified organic, family-owned distillery in Amatitán, Jalisco. Rested 9 months in American oak whisky barrels, longer than the typical reposado. Co-founded by actors Matthew McConaughey and Camila Alves, launched in October 2023. 40% ABV. <b>Tastes:</b> cooked agave, vanilla, caramel, toasted oak.")
        ]
      },
      {
        title: "Añejo and Extra Añejo",
        sections: [
          sec("El Tesoro Añejo",
            "From La Alteña Distillery in Arandas, founded in 1937 by Don Felipe Camarena. It's one of the last houses to use a tahona, a volcanic-stone wheel, as the main way to crush agave. Slower and more labor-intensive, it keeps more of the agave's natural fiber character. Aged 2 to 3 years in American ex-bourbon barrels. 40% ABV. <b>Tastes:</b> cooked agave, vanilla, caramel, warm spice."),
          sec("José Cuervo Reserva de la Familia",
            "Launched in 1995 for Cuervo's 200th anniversary, as the world's first extra añejo tequila, a category that wasn't a formal classification until later. Agave harvested at 10 to 12 years, using only the inner part of the heart, brick-oven cooked, double distilled in copper pot stills. Aged at least 3 years in French and American oak. <b>Tastes:</b> toasted almond, vanilla, dark chocolate, roasted agave.")
        ]
      }
    ],
    test: [
      q("What does reposado mean?",
        ["Rested", "Aged", "Young", "Smoked"], 0),
      q("What is extra añejo?",
        ["Aged three years or more", "Aged six months", "Unaged", "Aged one year"], 0),
      q("How long is Don Julio Reposado rested?",
        ["8 months", "7 months", "9 months", "2 years"], 0),
      q("Which reposado is rested the longest of the three?",
        ["Pantalones (9 months)", "Don Julio (8 months)", "Casamigos (7 months)", "They are equal"], 0),
      q("Who co-founded Pantalones?",
        ["Matthew McConaughey and Camila Alves", "George Clooney and Rande Gerber", "Dwayne Johnson", "Kendall Jenner"], 0),
      q("What is a tahona?",
        ["A volcanic stone wheel for crushing agave", "A copper still", "A brick oven", "A barrel"], 0),
      q("Which tequila is the first extra añejo?",
        ["José Cuervo Reserva de la Familia", "El Tesoro Añejo", "Don Julio 1942", "Casamigos"], 0),
      q("What barrels does El Tesoro Añejo use?",
        ["American ex-bourbon oak", "French oak only", "Sherry casks", "New oak"], 0)
    ]
  };

  /* COCKTAILS · Sidecar */
  const sidecar = {
    id: "tc-2027-03-w4-cocktail",
    title: "Sidecar: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Sidecar",
        sections: [
          sec("The Build",
            "2 oz cognac<br>¾ oz orange liqueur<br>¾ oz fresh lemon juice<br><br>Shaken with ice and strained into a chilled coupe, optionally with a sugar rim. Orange twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> amber, glossy<br><b>Aroma:</b> orange, grape, oak<br><b>Texture:</b> silky, cold<br><b>Taste:</b> tart, orange, brandy warmth<br><b>Finish:</b> smooth, citrusy, warm"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a brandy and lemon drink.”<br><br><b>Painted:</b> “It's a classic: cognac, orange liqueur and fresh lemon, shaken cold. It's tart, smooth and warm, and the sugar rim softens it if you want it sweeter.”",
            "A guest who wants a classic, brandy-forward sour.", "Best for"),
          sec("The Name",
            "Believed to have been created around World War I, possibly named after the motorcycle sidecar a regular customer arrived in. It's a cousin of the Margarita: same structure, with cognac instead of tequila.")
        ]
      }
    ],
    test: [
      q("What is the base spirit of a Sidecar?",
        ["Cognac", "Gin", "Tequila", "Bourbon"], 0),
      q("What glass does it come in?",
        ["Coupe", "Highball", "Rocks", "Flute"], 0),
      q("What might the name refer to?",
        ["A motorcycle sidecar", "A side table", "A side dish", "A boat"], 0),
      q("Which cocktail has the same structure?",
        ["Margarita", "Old Fashioned", "Martini", "Negroni"], 0)
    ]
  };

  /* APPETIZERS · Seared Spicy Salmon Tartare Roll */
  const salmonRoll = {
    id: "tc-2027-03-w4-salmonroll",
    title: "Seared Spicy Salmon Tartare Roll: Raw and Seared in One Bite",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Two Textures of Salmon",
            "This roll puts salmon two ways. A spiced salmon tartare mix, finely chopped raw salmon with heat, and seared salmon on top, with a warm, lightly cooked edge. It's finished with spicy aioli, ponzu and arare, small crunchy rice crackers for texture.",
            "“It's a roll with spicy salmon tartare inside and seared salmon on top, finished with spicy aioli, ponzu and crunchy rice pearls.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "The menu lists it as: spiced salmon mix, seared salmon, spicy aioli, ponzu and arare. It's on the Sushi Rolls list. For allergens, confirm the recipe with the kitchen: it contains fish, and the aioli and ponzu add eggs and soy.",
            "Nicolas Feuillatte Rosé Brut by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How is salmon used in the roll?",
        ["Spiced raw tartare mix and seared salmon", "Smoked only", "Fried only", "Cured only"], 0),
      q("What is on top?",
        ["Seared salmon", "Eel", "Tuna", "Avocado"], 0),
      q("What are arare?",
        ["Small crunchy rice crackers", "Fish eggs", "Seaweed flakes", "Sesame seeds"], 0),
      q("What sauce is in the roll?",
        ["Spicy aioli and ponzu", "Eel sauce only", "Wasabi mayo", "Teriyaki"], 0),
      q("Which glass pour is paired with it?",
        ["Nicolas Feuillatte Rosé Brut", "Oberon", "Caymus", "Cambria"], 0)
    ]
  };

  /* ENTRÉES · Whole Roasted Lobster: Pairing It */
  const lobster = {
    id: "tc-2027-03-w4-lobster",
    title: "Whole Roasted Lobster: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("Back in the Shell",
            "We use live Maine lobsters, about 1.5 lbs. They're lightly poached and cooled in ice water so the meat comes out of the shell. The meat is diced, put back into the shell, topped with garlic ponzu butter and roasted in a high-heat oven until medium well. It comes with a grilled lemon.<br><br>The butter is the character: jalapeño, garlic, togarashi (Japanese seven spice), salt, shiso (Japanese mint) and our house ponzu.",
            "“It's a whole Maine lobster, with the meat chopped and put back in the shell, roasted with a garlic ponzu butter and served with grilled lemon.”", "Say it")
        ]
      },
      {
        title: "What Wine Works",
        sections: [
          sec("The Principle",
            "Rich, buttery lobster with a little heat, so look for a full white with good acidity: Chardonnay with some texture, or Champagne. The lemon and ponzu in the butter need a wine with freshness."),
          sec("By the Glass",
            "Stag's Leap Chardonnay: baked pear, honeysuckle, toasted brioche. The wine list says it's great with the lobster."),
          sec("By the Bottle",
            "Chardonnay: Patz & Hall, Hudson “Estate,” Vincent Girardin Meursault, Joseph Drouhin “Les Folatières,” Capensis, Summer Dreams “Walking on Venice Beach.” Sparkling: Dom Pérignon and Piper-Heidsieck “Rare” Brut. Sake: Fukucho “Moon on the Water” Junmai Ginjo, Iwa 5 Junmai Daiginjo Genshu, Yoshi no Gawa “Golden Gourd” Daiginjo."),
          sec("Allergens",
            "Contains shellfish, garlic, chili, soy, alcohol and dairy.")
        ]
      }
    ],
    test: [
      q("How big are our lobsters?",
        ["About 1.5 lbs", "About 5 lbs", "About 8 oz", "About 3 lbs"], 0),
      q("How is the meat handled?",
        ["Poached, diced, and put back in the shell", "Fried", "Left whole", "Pulled and minced"], 0),
      q("What is on top before roasting?",
        ["Garlic ponzu butter", "Béarnaise", "Chimichurri", "Mayo"], 0),
      q("What is shiso?",
        ["A Japanese mint", "A pepper", "A seaweed", "A citrus"], 0),
      q("Which glass pour does the list recommend with it?",
        ["Stag's Leap Chardonnay", "Caymus", "Oberon", "Santa Margherita"], 0),
      q("What is togarashi?",
        ["Japanese seven spice", "A hot sauce", "A pickled pepper", "A tea"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Kanpachi */
  const kanpachi = {
    id: "tc-2027-03-w4-kanpachi",
    title: "Kanpachi: The “8-Mark” Fish",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Eight Marks",
            "Kanpachi (kahn-PAH-chee) is greater amberjack. The name means “8-mark” in Japanese, because the dark stripes over its eyes look like the Japanese character for the number eight.<br><br>It's a leaner, crisper cousin of yellowtail, with a firm bite and a clean, subtle flavor.",
            "“Kanpachi means ‘eight mark’ because of the stripes over its eyes. It's like a leaner, crisper yellowtail.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Sashimi or Nigiri",
            "Sliced to order and served raw, as sashimi or pressed nigiri-style over seasoned rice with a touch of wasabi. Contains fish.",
            "A guest who likes yellowtail but wants something lighter.", "Best for")
        ]
      }
    ],
    test: [
      q("What is kanpachi?",
        ["Greater amberjack", "Red snapper", "Mackerel", "Bonito"], 0),
      q("What does the name mean?",
        ["8-mark", "Golden fish", "Strong tail", "Sea bass"], 0),
      q("Why is it called that?",
        ["Stripes over its eyes look like the character for eight", "It swims in groups of eight", "It has eight fins", "It's caught in August"], 0),
      q("How does it compare to yellowtail?",
        ["Leaner and crisper", "Fattier", "Smokier", "Sweeter"], 0),
      q("How is it served?",
        ["Raw, as sashimi or nigiri", "Fried", "Grilled", "Cured"], 0),
      q("What goes on the nigiri?",
        ["A touch of wasabi", "Spicy mayo", "Eel sauce", "Caviar"], 0)
    ]
  };

  return [wine, aged, sidecar, salmonRoll, lobster, kanpachi];
})();
