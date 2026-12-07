// Prime 131 — Training Calendar: April 2027, Week 3 lessons.
// Loaded before training-2027-04.js, which links these to the calendar.

const TC_2027_04_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Sadie Columella / Capensis */
  const wine = {
    id: "tc-2027-04-w3-wine",
    title: "Sadie “Columella” & Capensis: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Sadie Family “Columella”",
        sections: [
          sec("Seventeen Barrels and a Roman Farmer",
            "Eben Sadie made the first Columella in 2000 with roughly £8,000 and just 17 barrels. He ran out of money, and a wine merchant paid in advance so the wine could be bottled. He's credited with launching the “Swartland Revolution” in South Africa.<br><br>The name honors Lucius Junius Moderatus Columella, a Roman writer whose agricultural treatise is one of the most important surviving texts on Roman viticulture. The wine blends Syrah, Mourvèdre, Grenache, Carignan and Cinsault from old, dry-farmed bush-vine parcels across eight Swartland sites. Sadie sources from scattered parcels, not one vineyard, because he believes it shows the Swartland better. Black cherry, lavender, crushed herbs.<br><br><b>Say it:</b> “It's South Africa's most acclaimed red. The first vintage was 17 barrels, and the name is from a Roman farming writer. Black cherry, lavender and crushed herbs.”",
            "Australian Tomahawk, 18oz American Ribeye, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Capensis",
        sections: [
          sec("California Technique, South African Mountains",
            "Capensis is a joint project between top South African growers and California's Jackson Family Wines, majority owned by Barbara Banke of the Kendall-Jackson family. That makes it a distant relative of Cambria and Hartford Court on our list.<br><br>Winemaker Graham Weerts spent months prospecting remote, high-elevation blocks across Stellenbosch, Overberg and Robertson before picking the sites, applying California's technical Chardonnay know-how. Tim Atkin gave it 98 points, one of the highest scores ever for a South African white. Stone fruit, pear, hay.<br><br><b>Say it:</b> “It's a Chardonnay from the high mountains of South Africa, made with California know-how by the Jackson family. It scored 98 points. Stone fruit, pear and hay.”",
            "Whole Roasted Lobster, Scottish Salmon, Exotic Wild Mushrooms.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many barrels was the first Columella?",
        ["17", "100", "500", "5"], 0),
      q("Who is Columella named for?",
        ["A Roman agricultural writer", "A Dutch settler", "A winemaker's father", "A mountain"], 0),
      q("Who owns Capensis?",
        ["The Jackson family (Barbara Banke)", "The Mondavi family", "The Wagner family", "The Duckhorn family"], 0),
      q("What score did Tim Atkin give Capensis?",
        ["98 points", "88 points", "100 points", "92 points"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Sake */
  const sake = {
    id: "tc-2027-04-w3-sake",
    title: "Sake: Rice, Polish and Our List",
    category: "Bar",
    chapters: [
      {
        title: "The Basics",
        sections: [
          sec("What Sake Is",
            "Sake is a Japanese drink brewed from rice, closer to brewing than distilling. The rice is polished to remove the outer layers, and the more it's polished the more delicate and aromatic the sake. The main grades on our list:<br><br><b>Honjozo:</b> a small amount of distilled alcohol is added for lightness.<br><b>Junmai:</b> pure rice, no added alcohol.<br><b>Ginjo:</b> rice polished to about 60%, fragrant and fruity.<br><b>Daiginjo:</b> polished to about 50% or less, the most refined."),
        ]
      },
      {
        title: "Our Sakes",
        sections: [
          sec("Akitabare “Spring Snow” Honjozo",
            "Akita. Made with Gin no Sei rice. The brewery's motto: “fierce adherence to tradition, skillful adaptation to change.” Its daiginjo is bottle-aged for two years, unusual in an industry that prizes freshness. <b>Tastes:</b> melon, oyster shell, white pepper."),
          sec("Shimizu no Mai “Pure Dawn”",
            "Akita. Komachi and Miyamanishiki rice. Twelve small family breweries, some dating to 1656, joined in 1944 to form the company. The water comes from where three snowmelt mountain rivers meet. <b>Tastes:</b> pear, Fuji apple, steamed rice."),
          sec("Dewazakura “Oka” Ginjo",
            "Yamagata. When it was released in 1980, it triggered the “Ginjo Boom,” inspiring breweries across Japan to make aromatic ginjo sake. Yamagata was the first prefecture to win a Geographical Indication for its sake. <b>Tastes:</b> cherry blossom, rose water, honeysuckle."),
          sec("Fukucho “Moon on the Water” Junmai Ginjo",
            "Hiroshima (Akitsu), where sake brewing goes back about 400 years and is considered the birthplace of ginjo-style. Brewer Miho Imada took over in 2000 and revived an heirloom rice that had been out of use for hundreds of years. Yamada Nishiki rice. <b>Tastes:</b> pineapple, cantaloupe, white pepper."),
          sec("Yoshi no Gawa “Winter Warrior” Junmai Ginjo",
            "Niigata. Founded in 1548, Niigata's oldest sake brewery. The name honors the kurabito, the seasonal brewery workers who work through the coldest months. It's deliberately bolder, more tropical and floral than Niigata's famously light, dry style. Our by-the-glass sake. <b>Tastes:</b> honeydew, lychee, pear."),
          sec("Yoshi no Gawa “Golden Gourd” Daiginjo",
            "The same brewery. The gourd is one of the oldest Japanese vessels for carrying sake, and a symbol of good luck. <b>Tastes:</b> strawberry, melon, banana crème."),
          sec("Iwa 5 Junmai Daiginjo Genshu",
            "Toyama. Made by Richard Geoffroy, who spent 28 years and 23 vintages as chef de cave at Dom Pérignon. He applies the Champagne blending idea (assemblage) to sake: each release blends about 20 junmai daiginjo sakes from three rice varieties and five yeast strains, including two wine yeasts. <b>Tastes:</b> mandarin blossom, lychee, white peach.")
        ]
      }
    ],
    test: [
      q("What is sake brewed from?",
        ["Rice", "Barley", "Grapes", "Potatoes"], 0),
      q("What does junmai mean?",
        ["Pure rice, no added alcohol", "Aged", "Sparkling", "Unfiltered"], 0),
      q("What does more polishing do?",
        ["Makes the sake more delicate and aromatic", "Makes it stronger", "Makes it sweeter", "Makes it cloudy"], 0),
      q("What did Dewazakura's Oka trigger in 1980?",
        ["The “Ginjo Boom”", "A tax change", "A rice shortage", "A war"], 0),
      q("Who revived an heirloom rice at Fukucho?",
        ["Miho Imada", "Richard Geoffroy", "Eben Sadie", "Jayson Woodbridge"], 0),
      q("What is the oldest sake brewery in Niigata?",
        ["Yoshi no Gawa (1548)", "Dewazakura", "Iwa", "Akitabare"], 0),
      q("Who makes Iwa 5?",
        ["Richard Geoffroy, formerly of Dom Pérignon", "A Napa winemaker", "A Scottish distiller", "A Kentucky master blender"], 0),
      q("Which sake do we pour by the glass?",
        ["Yoshi no Gawa “Winter Warrior”", "Iwa 5", "Fukucho", "Dewazakura"], 0)
    ]
  };

  /* COCKTAILS · Moscow Mule */
  const mule = {
    id: "tc-2027-04-w3-cocktail",
    title: "Moscow Mule: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Moscow Mule",
        sections: [
          sec("The Build",
            "2 oz vodka<br>½ oz fresh lime juice<br>Ginger beer to top<br><br>Built over ice in a copper mug and topped with ginger beer. Lime wheel and candied ginger."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> frosty copper, bubbly<br><b>Aroma:</b> ginger, lime<br><b>Texture:</b> fizzy, icy<br><b>Taste:</b> zesty, spicy ginger, tart lime<br><b>Finish:</b> zippy, warming, clean"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's vodka and ginger beer.”<br><br><b>Painted:</b> “It's an ice-cold vodka drink with fresh lime and spicy ginger beer, served in a copper mug. It's zippy, fizzy and refreshing.”",
            "A guest who wants something zippy and easy, especially if they like ginger beer.", "Best for"),
          sec("The Marketing Story",
            "Invented in the 1940s partly as a marketing push to sell surplus ginger beer and the then-unfamiliar vodka in the U.S. The copper mug was part of the original promotion.")
        ]
      }
    ],
    test: [
      q("What is the base spirit?",
        ["Vodka", "Gin", "Rum", "Bourbon"], 0),
      q("What is it topped with?",
        ["Ginger beer", "Ginger ale", "Tonic", "Soda"], 0),
      q("What does it come in?",
        ["A copper mug", "A coupe", "A rocks glass", "A flute"], 0),
      q("Why was it invented?",
        ["Partly to sell surplus ginger beer and vodka", "For a royal wedding", "As a medicine", "For Prohibition"], 0)
    ]
  };

  /* APPETIZERS · Negi Toro Roll */
  const negitoro = {
    id: "tc-2027-04-w3-negitoro",
    title: "Negi Toro Roll: Fatty Tuna and Scallion",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Simplest Roll, the Richest Fish",
            "“Negi” is scallion and “toro” is fatty tuna. This roll is just that: bluefin otoro, the fattiest, most prized cut, with finely diced scallion for a fresh, sharp contrast. Nothing else is needed, because the fish is the point.<br><br>It's rolled with the seaweed outside, in 8 equal pieces. Caviar can be added for an additional charge.",
            "“It's the fattiest bluefin tuna with chopped scallions, rolled simply so you taste the fish. It melts. You can add caviar on top.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Pieces",
            "Bluefin otoro, scallions, sesame seeds, nori and seasoned sushi rice. The rice is seasoned with rice vinegar, salt, sugar and konbu seaweed, using the highest quality short-grain rice."),
          sec("Allergens",
            "Contains fish, onion, sesame and vinegar.",
            "Flowers Pinot Noir by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What does negi mean?",
        ["Scallion", "Tuna", "Ginger", "Rice"], 0),
      q("What does toro mean?",
        ["Fatty tuna", "Lean tuna", "Salmon", "Eel"], 0),
      q("Which cut of tuna is used?",
        ["Bluefin otoro", "Akami", "Albacore", "Yellowfin"], 0),
      q("Where is the seaweed?",
        ["Outside", "Inside", "There is none", "On top only"], 0),
      q("How many pieces is the roll?",
        ["8", "6", "4", "12"], 0),
      q("What can be added for an extra charge?",
        ["Caviar", "Wagyu", "Avocado", "Truffle"], 0)
    ]
  };

  /* ENTRÉES · French Fries */
  const fries = {
    id: "tc-2027-04-w3-fries",
    title: "French Fries: The Steakhouse Classic",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Steak and Fries",
            "Steak and fries is a classic steakhouse pairing. Ours are thick-cut, fried until crispy, and seasoned with salt, pepper and parsley, with a jalapeño aioli on the side.<br><br>On Monday Steak Night, fries with spicy aioli are one of the three side choices that come with a steak dinner.",
            "“They're thick-cut and crispy, with a spicy jalapeño aioli for dipping.”", "Say it")
        ]
      },
      {
        title: "The Aioli",
        sections: [
          sec("Jalapeño Aioli",
            "Mayo, cilantro, jalapeño, garlic, lime juice, cumin and salt. A cool, creamy dip with heat."),
          sec("Allergens",
            "Contains chili, citrus, eggs and garlic.")
        ]
      }
    ],
    test: [
      q("How are the fries cut?",
        ["Thick-cut", "Shoestring", "Waffle", "Crinkle"], 0),
      q("What do we serve with them?",
        ["Jalapeño aioli", "Ketchup", "Béarnaise", "Ranch"], 0),
      q("What is on the fries?",
        ["Parsley, salt and pepper", "Truffle and parmesan", "Chili flakes", "Rosemary"], 0),
      q("What is in the aioli?",
        ["Mayo, cilantro, jalapeño, garlic, lime and cumin", "Mayo and ketchup", "Mustard and honey", "Sour cream and dill"], 0),
      q("Which allergen is in the aioli?",
        ["Eggs", "Shellfish", "Nuts", "Fish"], 0),
      q("On Steak Night, how many side choices come with a steak dinner?",
        ["Three", "One", "Five", "None"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Akami */
  const akami = {
    id: "tc-2027-04-w3-akami",
    title: "Akami: The Red Meat of Tuna",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Hardest-Working Muscle",
            "Akami (ah-KAH-mee) means “red meat.” It's the leanest cut of bluefin tuna, taken from the upper spine, where the muscle works hardest. That's why it's a deep red with a clean, iron-rich flavor and almost no fat.<br><br>It's the opposite of toro. Where toro melts, akami has a clean, subtle sweetness and a firm bite.",
            "“Akami is the lean tuna, from the muscle that works hardest. It's deep red, clean and slightly sweet, with almost no fat.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Sashimi or Nigiri",
            "Sliced to order and served raw, as sashimi or pressed nigiri-style over seasoned rice with a touch of wasabi. Contains fish.",
            "A guest who wants a clean, lean tuna, or wants to compare it with chutoro and otoro.", "Best for")
        ]
      }
    ],
    test: [
      q("What does akami mean?",
        ["Red meat", "Fatty tuna", "Red sea bream", "Sweet fish"], 0),
      q("Where does it come from on the fish?",
        ["The upper spine", "The belly", "The tail", "The cheek"], 0),
      q("Why is it lean?",
        ["The muscle works hardest", "It's trimmed", "It's cured", "It's young"], 0),
      q("How is it served?",
        ["Raw, as sashimi or nigiri", "Seared", "Fried", "Smoked"], 0),
      q("What does it taste like?",
        ["Clean and slightly sweet, very little fat", "Buttery", "Smoky", "Sour"], 0),
      q("Which tuna is it from?",
        ["Bluefin", "Yellowfin", "Albacore", "Skipjack"], 0)
    ]
  };

  return [wine, sake, mule, negitoro, fries, akami];
})();
