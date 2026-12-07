// Prime 131 — Training Calendar: February 2027, Week 3 lessons.
// Loaded before training-2027-02.js, which links these to the calendar.

const TC_2027_02_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Silver Oak / Hudson Estate */
  const wine = {
    id: "tc-2027-02-w3-wine",
    title: "Silver Oak & Hudson “Estate”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Silver Oak, Alexander Valley",
        sections: [
          sec("One Grape, One Kind of Oak",
            "Ray Duncan and Justin Meyer, a former Christian Brother winemaker, started Silver Oak on a handshake in 1972 in a converted Napa dairy barn, with 1,000 cases in the first vintage. The idea: make only Cabernet Sauvignon and age it only in American oak, which is rare. American oak gives the signature vanilla, dill and coconut notes.<br><br>The Oakville winery was the first commercial winery in the world to earn LEED Platinum certification. Winemaker: Laura Oskwarek. Black cherry, vanilla, mocha.<br><br><b>Say it:</b> “Silver Oak only makes Cabernet and only ages it in American oak, which almost nobody does. That's the vanilla and mocha.”",
            "18oz American Ribeye, Short Rib, Australian Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Hudson “Estate”",
        sections: [
          sec("The Vineyard Behind the Famous Names",
            "Lee and Cristina Hudson bought the Carneros property in 1981. Lee trained at Burgundy's Domaine Dujac before planting his first vines. Hudson Ranch is a working 2,000-acre farm that also raises heritage livestock, grows olives and runs its own grocery store. Its Chardonnay grapes supplied Kistler, Kongsgaard and others, and Cakebread, also on our list.<br><br>The grapes are picked by hand at night to keep them fresh, fermented in barrel with native yeast, and aged on the lees for 22 months, unfiltered and unfined. Winemaker: Clayton Kirchhoff. Stone fruit, citrus, minerality, with a brioche-like richness.<br><br><b>Say it:</b> “This is the vineyard that supplies a lot of famous Chardonnays. This is their own bottle: stone fruit and citrus, with a rich, brioche texture from 22 months on the lees.”",
            "Lobster, Scottish Salmon, Chicken Fried Lobster.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What does Silver Oak make?",
        ["Only Cabernet Sauvignon", "Only Chardonnay", "Many varietals", "Only blends"], 0),
      q("What oak does Silver Oak use?",
        ["American oak only", "French oak only", "Hungarian oak", "No oak"], 0),
      q("Where did Lee Hudson train before planting vines?",
        ["Domaine Dujac in Burgundy", "Château Margaux", "Opus One", "Robert Mondavi"], 0),
      q("How long does Hudson age its Chardonnay on the lees?",
        ["22 months", "6 months", "12 months", "5 years"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Scotch: Highlands & Islands */
  const highlands = {
    id: "tc-2027-02-w3-highlands",
    title: "Scotch: Highlands & Islands",
    category: "Bar",
    chapters: [
      {
        title: "What Changes by Region",
        sections: [
          sec("Highland and Island",
            "The Highlands cover a big part of Scotland, so the style varies. The Islands are the whiskies from the Scottish islands, such as Skye and Orkney. They're more varied again: some are lightly smoked, and some carry a salty sea character. We'll cover Islay separately next week.")
        ]
      },
      {
        title: "Highland",
        sections: [
          sec("Aberfeldy 12yr",
            "Distilling in the Highlands since 1898. Owned by the same company as Dewar's, and most of its single malt goes into the Dewar's blend, so bottling it as a single malt is almost a side project. Matured in sherry, bourbon, refill and re-charred casks. 40% ABV. <b>Tastes:</b> heather honey, stewed fruit, vanilla, butterscotch."),
          sec("Dalmore 15yr",
            "The first 12 years in American white oak ex-bourbon casks. Then the whisky is split into three types of sherry cask, Amoroso, Apostoles and Matusalem, for three more years each, and blended together in a sherry butt before bottling. These are all historical Jerez sherry styles, and each adds a layer. 40% ABV. <b>Tastes:</b> Christmas cake, old leather, orange zest, ginger.")
        ]
      },
      {
        title: "Islands",
        sections: [
          sec("Talisker 10yr",
            "Isle of Skye, on the shore of Loch Harport, founded in 1830. Roughly 75% peated malt and 25% unpeated, an unusual still setup with two wash stills and three spirit stills, and worm-tub condensers that limit copper contact for an oilier, fuller spirit. The 19th-century lease with Clan MacLeod included a ten-gallon cask of the distillery's whisky as part of the annual rent. 45.8% ABV. <b>Tastes:</b> peat smoke, sea salt, black pepper, orchard fruit."),
          sec("Highland Park 18yr",
            "Kirkwall, Orkney, the most northerly distillery on the map. Orkney has almost no trees, so the local Hobbister Moor peat is mostly heather root. That gives a floral, heathery smoke instead of a medicinal one. Mostly first-fill sherry-seasoned European and American oak. 43% ABV. <b>Tastes:</b> heather honey, dried fruit, gentle smoke, toffee.")
        ]
      }
    ],
    test: [
      q("Which Highland malt mostly goes into a blend?",
        ["Aberfeldy (Dewar's)", "Dalmore", "Talisker", "Highland Park"], 0),
      q("How is Dalmore 15 finished?",
        ["Three types of sherry cask, then married in a sherry butt", "In rum casks", "In wine barrels", "In new oak"], 0),
      q("Where is Talisker?",
        ["Isle of Skye", "Islay", "Orkney", "Speyside"], 0),
      q("What was part of the Talisker lease rent?",
        ["A ten-gallon cask of whisky", "A sheep", "Gold", "Barley"], 0),
      q("What is the most northerly distillery on our list?",
        ["Highland Park", "Talisker", "Aberfeldy", "Dalmore"], 0),
      q("What is Orkney peat mostly made of?",
        ["Heather root", "Seaweed", "Trees", "Moss only"], 0),
      q("Which has the highest ABV?",
        ["Talisker 10 (45.8%)", "Aberfeldy 12", "Dalmore 15", "Highland Park 18"], 0),
      q("How does Highland Park's smoke compare to Islay's?",
        ["Heathery and floral, not medicinal", "More medicinal", "Stronger", "The same"], 0)
    ]
  };

  /* COCKTAILS · Cosmopolitan */
  const cosmo = {
    id: "tc-2027-02-w3-cocktail",
    title: "Cosmopolitan: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Cosmopolitan",
        sections: [
          sec("The Build",
            "1½ oz citrus vodka<br>½ oz orange liqueur<br>½ oz fresh lime juice<br>¼ oz cranberry juice<br><br>Shaken with ice and strained into a chilled coupe. Lime wheel or orange twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pink, clear, glossy<br><b>Aroma:</b> citrus, orange<br><b>Texture:</b> light, crisp, cold<br><b>Taste:</b> tart, citrusy, cranberry<br><b>Finish:</b> clean, bright"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a pink vodka drink.”<br><br><b>Painted:</b> “It's a classic: citrus vodka, orange liqueur and fresh lime with a splash of cranberry. It's tart, crisp and bright, and not overly sweet.”",
            "A guest who wants something classic, pink and nostalgic.", "Best for"),
          sec("The Pop-Culture Story",
            "It became a defining cocktail of the late 1990s largely through Sex and the City, though earlier versions of the drink existed at least a decade before.")
        ]
      }
    ],
    test: [
      q("What spirit is in a Cosmopolitan?",
        ["Citrus vodka", "Gin", "Tequila", "Rum"], 0),
      q("What glass does it come in?",
        ["Coupe", "Rocks", "Highball", "Flute"], 0),
      q("Which juice gives it its pink color?",
        ["Cranberry", "Grapefruit", "Pomegranate", "Raspberry"], 0),
      q("Which TV show made it famous?",
        ["Sex and the City", "Friends", "Mad Men", "Cheers"], 0)
    ]
  };

  /* APPETIZERS · Grilled Romaine Salad */
  const romaine = {
    id: "tc-2027-02-w3-romaine",
    title: "Grilled Romaine Salad: A Caesar, Reimagined",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("From Caesar to Our Kitchen",
            "A Caesar salad has romaine, parmesan, a garlicky anchovy dressing and crunchy bread. Ours keeps all of that and changes three things: the lettuce is grilled, the garlic is black garlic, and the lemon is candied.<br><br>The romaine is split in half and grilled, which adds a little char. <b>Black garlic</b> is garlic aged until it turns black, sweet and mellow.",
            "“It's a Caesar with a twist: grilled romaine, black garlic dressing, parmesan breadcrumbs and candied lemon.”", "Say it")
        ]
      },
      {
        title: "What's on the Plate",
        sections: [
          sec("The Pieces",
            "Grilled romaine halves, anchovies, herbes de Provence breadcrumbs (sourdough with thyme, basil, rosemary, tarragon, marjoram, oregano and bay), black garlic Caesar dressing, candied lemon peel, parmesan, chervil and fresh lemon juice."),
          sec("The Dressing",
            "Garlic, anchovies, Dijon, eggs, lemon zest, black garlic, canola oil, white vinegar, salt, pepper and parmesan."),
          sec("Allergens",
            "Contains gluten, garlic, fish, mustard, eggs and citrus. Gluten can be removed by leaving off the breadcrumbs.")
        ]
      }
    ],
    test: [
      q("What is different about the romaine?",
        ["It's grilled", "It's fried", "It's pickled", "It's shredded"], 0),
      q("What is black garlic?",
        ["Garlic aged until black, sweet and mellow", "Burnt garlic", "A kind of onion", "Garlic powder"], 0),
      q("What is on the breadcrumbs?",
        ["Herbes de Provence", "Chili", "Truffle", "Furikake"], 0),
      q("What gives the salad a sweet-tart finish?",
        ["Candied lemon peel", "Honey", "Balsamic", "Dried cranberries"], 0),
      q("Which allergen can be removed?",
        ["Gluten", "Fish", "Eggs", "Mustard"], 0),
      q("Which fish is in the dressing?",
        ["Anchovy", "Salmon", "Tuna", "Sardine"], 0)
    ]
  };

  /* ENTRÉES · Exotic Wild Mushrooms */
  const mushrooms = {
    id: "tc-2027-02-w3-mushrooms",
    title: "Exotic Wild Mushrooms: Selling a Side",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Earthy Side, Steak's Best Friend",
            "Exotic Wild Mushrooms is one of our sides, served with pickled shallot, herbs and breadcrumbs. Mushrooms bring an earthy, savory flavor that goes naturally with grilled beef, and the pickled shallot adds a sharp, bright contrast.<br><br>The mushroom varieties can change, so ask the kitchen what's in the dish that day before you describe it.",
            "“It's a side of mixed wild mushrooms, with pickled shallot for brightness and crunchy breadcrumbs. Earthy and savory with any steak.”", "Say it")
        ]
      },
      {
        title: "Wine Pairings",
        sections: [
          sec("What the Wine List Pairs With It",
            "Earthy dishes go with earthy wines. By the glass: Domaine de Cabasse “Cuvée Marguerite.” By the bottle, the list pairs it with Pinot Noirs and Burgundy-style reds such as Louis Jadot Gevrey-Chambertin, Siduri and Calera, with Italian reds like Gaja “Sito Moresco,” Masi “Costasera” and Cordero di Montezemolo “Enrico VI,” and with Château La Nerthe Châteauneuf-du-Pape and Sadie “Columella.” It also lists whites such as Pieropan Soave and Capensis."),
          sec("Say It at the Table",
            "“They're earthy and savory, so I'd try a Pinot Noir or something from Burgundy or Piedmont with them.”")
        ]
      }
    ],
    test: [
      q("What comes with the wild mushrooms?",
        ["Pickled shallot, herbs and breadcrumbs", "Cream and parmesan", "Bacon and onion", "Truffle and egg"], 0),
      q("Where does the dish sit on the menu?",
        ["Sides", "Starters", "Desserts", "Raw Bar"], 0),
      q("What does the pickled shallot add?",
        ["A sharp, bright contrast", "Sweetness", "Smoke", "Cream"], 0),
      q("What should you do before describing the mushroom varieties?",
        ["Ask the kitchen what's in the dish that day", "Guess", "Say it's always the same", "Skip it"], 0),
      q("Which glass pour is on the pairing list?",
        ["Domaine de Cabasse “Cuvée Marguerite”", "Ruffino Prosecco", "Emmolo", "Stag's Leap"], 0),
      q("Which wine style does earthiness suggest?",
        ["Pinot Noir and Burgundy-style reds", "Sweet whites", "Sparkling rosé", "Late harvest wines"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Tobiko */
  const tobiko = {
    id: "tc-2027-02-w3-tobiko",
    title: "Tobiko: The Crunch of Flying Fish Roe",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Tiny Eggs, Big Crunch",
            "Tobiko (toh-BEE-koh) is flying fish roe. The eggs are tiny and vibrant, with a very crunchy pop and a light, savory-sweet flavor. Naturally the roe is pale yellow. The colors come from traditional ingredients: squid ink for black, wasabi for green, citrus for bright red.",
            "“Tobiko is flying fish roe, tiny eggs that pop and crunch. The colors come from natural ingredients like squid ink and wasabi.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Nigiri and Garnish",
            "Cured and served cold. Spooned over pressed nigiri rice, or used as a garnish for crunch and color on rolls. Contains fish.",
            "A guest who wants a crunchy, salty bite, or who is new to roe.", "Best for")
        ]
      }
    ],
    test: [
      q("What is tobiko?",
        ["Flying fish roe", "Salmon roe", "Sea urchin", "Trout roe"], 0),
      q("What color is it naturally?",
        ["Pale yellow", "Bright red", "Black", "Green"], 0),
      q("What gives tobiko its black color?",
        ["Squid ink", "Charcoal", "Soy", "Seaweed"], 0),
      q("What gives it a green color?",
        ["Wasabi", "Matcha", "Spinach", "Shiso"], 0),
      q("How does it feel in the mouth?",
        ["A crunchy pop", "Soft and creamy", "Chewy", "Dry"], 0),
      q("How is it served?",
        ["Over pressed nigiri rice or as a garnish", "Fried", "Warm", "In soup"], 0)
    ]
  };

  return [wine, highlands, cosmo, romaine, mushrooms, tobiko];
})();
