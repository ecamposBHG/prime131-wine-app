// Prime 131 — Training Calendar: May 2027, Week 2 lessons.
// Loaded before training-2027-05.js, which links these to the calendar.

const TC_2027_05_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Siduri / Diatom "Bar-M" */
  const wine = {
    id: "tc-2027-05-w2-wine",
    title: "Siduri & Diatom “Bar-M”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Siduri",
        sections: [
          sec("107 Cases of Pinot Noir",
            "Adam Lee has focused on Pinot Noir since his very first vintage in 1994, and still calls it his true love. Siduri grew from just 107 cases in its first year to roughly 35,000 cases by 2015, when Lee sold the brand to Jackson Family Wines. The winemaker is Dana Sweet.<br><br>The grapes come from the Santa Lucia Highlands in Monterey County, where cool afternoon winds off Monterey Bay slow ripening. That stretches hang time to about 130 days, far more than Burgundy's typical 100, and builds concentration. 100% Pinot Noir: black cherry, blackberry, baking spice.<br><br><b>Say it:</b> “Adam Lee has made only Pinot Noir since 1994. It started with 107 cases. Cool bay winds give the grapes a long season, so it's concentrated: black cherry, blackberry and baking spice.”",
            "Marinated Chicken, Scottish Salmon, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Diatom “Bar-M”",
        sections: [
          sec("Fossil Plankton and a Stripped-Down Cellar",
            "Greg Brewer was named 2020 Winemaker of the Year by Wine Enthusiast. He's spent his career focused on the Sta. Rita Hills area, which he helped define as an appellation in 1997. Diatom is built on one idea: total purity of site.<br><br>“Diatom” comes from diatomaceous earth, fossilized plankton found in the ancient seabed soils. Bar-M is a single old-vine block planted in 1996 in the Los Alamos Valley. It's fermented at very low temperatures in small stainless tanks with little or no malolactic fermentation, moving through the cellar as fast as possible to remove “noise.” Meyer lemon, citrus pith, wet sand.<br><br><b>Say it:</b> “It's named for fossilized plankton in the soil. Greg Brewer makes it with no oak and nothing added, so it tastes like the vineyard: Meyer lemon and wet sand. It's a great oyster wine.”",
            "East Coast Oysters, Hotate, Fire Grilled Shellfish Tower.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many cases was Siduri's first vintage?",
        ["107", "1,000", "10,000", "35,000"], 0),
      q("What makes the Santa Lucia Highlands special?",
        ["Cool bay winds slow ripening and lengthen hang time", "Hot, dry days", "Volcanic soils", "Altitude"], 0),
      q("What is a diatom?",
        ["Fossilized plankton found in soil", "A grape", "A yeast", "A barrel type"], 0),
      q("How is Diatom Bar-M made?",
        ["In stainless steel, with little or no malolactic fermentation", "In new oak", "In concrete eggs", "With skin contact"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Macallan */
  const macallan = {
    id: "tc-2027-05-w2-macallan",
    title: "The Macallan: Sherry Oak and Small Stills",
    category: "Bar",
    chapters: [
      {
        title: "How Macallan Is Different",
        sections: [
          sec("Two Things to Know",
            "<b>Small stills:</b> The Macallan's “Curiously Small Stills” are built smaller than the industry standard, which is credited with a richer, fruitier new-make spirit.<br><br><b>Sherry oak:</b> Across the Sherry Oak range, the casks are seasoned with sherry in Jerez, Spain, and hand-selected for The Macallan's 485-acre Speyside estate. This is where the dried fruit, ginger and spice come from. (Noble Oak's sherry staves come from Edrington, Macallan's owner.)")
        ]
      },
      {
        title: "Our Three Macallans",
        sections: [
          sec("12yr Sherry Oak",
            "Matured its entire 12 years mostly in sherry-seasoned European oak casks. 40% ABV. <b>Tastes:</b> dried fruit, ginger, candied citrus peel, cinnamon."),
          sec("18yr",
            "The same sherry-oak approach, a full 18 years on the estate. Fuller-bodied and more concentrated than the 12. 43% ABV. <b>Tastes:</b> mature oak, ginger, raisin, Christmas cake."),
          sec("Rare Cask",
            "Built only from casks personally picked by the Master Whisky Maker for their scarcity and quality, with an unusually high share of first-fill casks. First-fill means the cask's first use after holding sherry, one of the most prized and expensive categories in Scotch. No age statement. <b>Tastes:</b> rich dried fruit, spice, resonant oak, deep sherry."),
          sec("Say It at the Table",
            "“Macallan ages in sherry-seasoned oak from Spain, so it's rich with dried fruit and spice. The 12 is the introduction, the 18 is deeper and more concentrated, and the Rare Cask is made from the most precious casks.”")
        ]
      }
    ],
    test: [
      q("What are the Macallan stills known as?",
        ["Curiously Small Stills", "Giant Stills", "Copper Pots", "Swan Stills"], 0),
      q("What do the stills' small size contribute?",
        ["A richer, fruitier new-make spirit", "More smoke", "Less flavor", "Clearer color"], 0),
      q("Where are the sherry-seasoned casks sourced?",
        ["Jerez, Spain", "Porto, Portugal", "Kentucky", "Bordeaux"], 0),
      q("How old is the Sherry Oak 12?",
        ["12 years", "18 years", "No age statement", "15 years"], 0),
      q("What does the Macallan 18 offer compared with the 12?",
        ["Fuller-bodied and more concentrated", "Lighter", "Smokier", "Sweeter"], 0),
      q("What defines Rare Cask?",
        ["Scarce, hand-picked casks with a high first-fill share", "Peated barley", "Rum barrels", "Young whisky"], 0),
      q("What does first-fill mean?",
        ["The cask's first use after holding sherry", "A cask filled to the top", "A new barrel", "A cask for beer"], 0),
      q("What size is the Macallan estate?",
        ["485 acres", "50 acres", "5,000 acres", "1 acre"], 0)
    ]
  };

  /* COCKTAILS · Mojito */
  const mojito = {
    id: "tc-2027-05-w2-cocktail",
    title: "Mojito: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Mojito",
        sections: [
          sec("The Build",
            "2 oz white rum<br>¾ oz fresh lime juice<br>¾ oz simple syrup<br>8 to 10 fresh mint leaves<br>Soda water to top<br><br>Mint, lime and syrup are gently muddled, then rum, ice and soda are built in a highball. Mint sprig and lime wheel."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> green-flecked, bubbly<br><b>Aroma:</b> fresh mint, lime<br><b>Texture:</b> fizzy, light<br><b>Taste:</b> minty, tart, lightly sweet<br><b>Finish:</b> cool, clean, refreshing"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's rum, mint and lime.”<br><br><b>Painted:</b> “It's a tall Cuban classic: white rum, fresh muddled mint and lime, topped with soda. It's cool, minty and refreshing, not heavy.”",
            "A warm-weather, low-intensity refresher.", "Best for"),
          sec("The History",
            "It's believed to trace back to 16th-century Cuba, evolving from an earlier drink called “El Draque,” reputedly linked to Sir Francis Drake.")
        ]
      }
    ],
    test: [
      q("What spirit is in a Mojito?",
        ["White rum", "Dark rum", "Gin", "Vodka"], 0),
      q("What glass does it come in?",
        ["Highball", "Coupe", "Rocks", "Martini"], 0),
      q("What do you do to the mint?",
        ["Gently muddle it", "Shake it hard", "Burn it", "Leave it whole"], 0),
      q("What was the earlier drink called?",
        ["El Draque", "El Dorado", "La Floridita", "El Capitán"], 0)
    ]
  };

  /* APPETIZERS · Chicken Fried Lobster: Guest Questions */
  const cfl = {
    id: "tc-2027-05-w2-cfl",
    title: "Chicken Fried Lobster: Guest Questions",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("A Southern Idea, Our Lobster",
            "Chicken fried means breaded and fried like Southern fried chicken. Here, it's live Maine lobster. The lobster is poached for 30 seconds to take the meat out of the shell, then cut into medallions, breaded, and fried. It comes with a brown butter aioli, a preserved lemon gel and micro greens.",
            "“It's lobster fried the way Southern fried chicken is, in a crispy coating, with brown butter aioli and a preserved lemon gel.”", "Say it")
        ]
      },
      {
        title: "Guest Questions",
        sections: [
          sec("“Is it gluten free?”",
            "The breading is gluten free: gluten-free flour, rice flour, corn starch, xanthan gum, baking powder, egg and half & half. The recipe's allergens don't include gluten, but always confirm with the kitchen for cross-contact."),
          sec("“What's the sauce?”",
            "Brown butter aioli: Dijon mustard, egg, salt, brown butter and garlic confit, blended with the brown butter added slowly until it emulsifies."),
          sec("“What's preserved lemon?”",
            "Lemons cured in salt, so they become soft, savory and floral. Ours is a gel of lemon and Meyer lemon with water, sugar, agar, salt and spices: black peppercorn, coriander, bay leaf, star anise and cinnamon."),
          sec("“What allergens?”",
            "Contains mustard, eggs, dairy, garlic, citrus and shellfish."),
          sec("“What wine goes with it?”",
            "By the glass: Stag's Leap Chardonnay. By the bottle, the list pairs it with rich whites such as Patz & Hall, Hudson “Estate” and Vincent Girardin Meursault, and with Champagne and bubbles.")
        ]
      }
    ],
    test: [
      q("What does chicken fried mean?",
        ["Breaded and fried like Southern fried chicken", "Cooked with chicken", "Fried in chicken fat", "Smoked"], 0),
      q("How is the lobster prepared?",
        ["Poached 30 seconds, cut into medallions, breaded and fried", "Grilled whole", "Steamed", "Baked in the shell"], 0),
      q("Is the breading gluten free?",
        ["Yes", "No", "Only some of it", "It's a flour tortilla"], 0),
      q("What is in the brown butter aioli?",
        ["Dijon, egg, brown butter and garlic confit", "Mayo and ketchup", "Cream and chives", "Soy and wasabi"], 0),
      q("What is preserved lemon?",
        ["Lemon cured in salt, soft and savory", "Lemon candy", "Frozen lemon", "Lemon zest"], 0),
      q("Which glass pour does the list suggest?",
        ["Stag's Leap Chardonnay", "Caymus", "Oberon", "Flowers"], 0)
    ]
  };

  /* ENTRÉES · Grilled Broccolini */
  const broccolini = {
    id: "tc-2027-05-w2-broccolini",
    title: "Grilled Broccolini: A Green Side With Heat",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Fire, Acid, Crunch",
            "Broccolini is a tender green related to broccoli, with long stems and small florets. Ours is blanched, seasoned with olive oil, salt and pepper, and grilled on the wood fire. It's dressed with a chili lemon vinaigrette and topped with crispy rice puffs for crunch.<br><br>The vinaigrette is Japanese chili flakes, shallots, lemon and lime juice and zest, olive oil, sugar, salt and apple cider vinegar.",
            "“It's wood-grilled broccolini with a chili-lemon vinaigrette and crispy rice puffs. It's a bright, lightly spicy side to cut through steak.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "It's a good contrast to rich steaks because of the lemon and chili. Contains chili, citrus, onion and vinegar.",
            "Any steak, especially Wagyu.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How is the broccolini cooked?",
        ["Blanched, then grilled on the wood fire", "Fried", "Steamed only", "Roasted in oil"], 0),
      q("What gives it crunch?",
        ["Crispy rice puffs", "Breadcrumbs", "Nuts", "Fried onions"], 0),
      q("What is in the vinaigrette?",
        ["Japanese chili flakes, shallots, lemon and lime", "Balsamic and honey", "Mayo and lemon", "Soy and sesame"], 0),
      q("What does the vinaigrette add?",
        ["Brightness and mild heat", "Creaminess", "Smoke", "Sweetness only"], 0),
      q("Which allergen is in it?",
        ["Chili", "Dairy", "Shellfish", "Nuts"], 0),
      q("Why does it work with steak?",
        ["The acid and chili cut through richness", "It's heavy", "It's sweet", "It's creamy"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Sashimi & Nigiri: Ordering Basics */
  const basics = {
    id: "tc-2027-05-w2-sushibasics",
    title: "Sashimi & Nigiri: Ordering Basics",
    category: "Food",
    chapters: [
      {
        title: "Two Words to Know",
        sections: [
          sec("Sashimi vs. Nigiri",
            "<b>Sashimi</b> is sliced raw fish served by itself, with no rice. <b>Nigiri</b> is a slice of fish pressed over a small bed of seasoned rice, usually with a touch of wasabi. Most items on our list come either way, so the guest decides.",
            "“Sashimi is just the fish, and nigiri is the fish on a little rice. You can have most of them either way.”", "Say it")
        ]
      },
      {
        title: "How to Guide the Order",
        sections: [
          sec("Lean to Rich",
            "Start with lighter fish and move to richer ones: Madai, Kanpachi, Hamachi, Scottish Salmon, then Akami, Chutoro and Otoro. Finish with Unagi or Tamagoyaki."),
          sec("What's on the List",
            "Hamachi, Maguro, Akami, Chutoro, Otoro, Tobiko, Uni (U.S.A. and Japan), Botan Ebi, Ebi, Hotate, Madai, Kanpachi, Scottish Salmon, Ikura, Tamagoyaki and Unagi. Only Ebi, Unagi and Tamagoyaki are cooked. Ebi is nigiri only."),
          sec("Sets and Platters",
            "<b>Chef's Selection of Nigiri:</b> chef's choice of the freshest fish of the day, with fresh grated wasabi. <b>Premium Sashimi Platter:</b> chef's choice variations. <b>Prime 131 Omakase Platter:</b> 14 pieces of sashimi, 14 pieces of nigiri and a choice of 3 specialty rolls. “Omakase” means “I leave it to you,” so the chef chooses."),
          sec("What to Drink",
            "Yoshi No Gawa “Winter Warrior” Junmai Ginjo is our by-the-glass sake and is paired with the whole sushi program.")
        ]
      }
    ],
    test: [
      q("What is sashimi?",
        ["Sliced raw fish without rice", "Fish on rice", "A roll", "Fried fish"], 0),
      q("What is nigiri?",
        ["A slice of fish pressed over seasoned rice", "A rolled sushi", "A raw fish bowl", "A tempura"], 0),
      q("Which of these is nigiri only?",
        ["Ebi", "Hamachi", "Madai", "Hotate"], 0),
      q("Which items are cooked?",
        ["Ebi, Unagi and Tamagoyaki", "Madai and Hotate", "Akami and Otoro", "Uni and Ikura"], 0),
      q("What does omakase mean?",
        ["I leave it to you", "Chef's special", "Raw fish", "Fresh from the sea"], 0),
      q("What is in the Omakase Platter?",
        ["14 pieces sashimi, 14 pieces nigiri and 3 specialty rolls", "Only sashimi", "Only rolls", "6 pieces of nigiri"], 0)
    ]
  };

  return [wine, macallan, mojito, cfl, broccolini, basics];
})();
