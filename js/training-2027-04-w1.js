// Prime 131 — Training Calendar: April 2027, Week 1 lessons.
// Loaded before training-2027-04.js, which links these to the calendar.

const TC_2027_04_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Jordan / Cambria Katherine's Vineyard */
  const wine = {
    id: "tc-2027-04-w1-wine",
    title: "Jordan & Cambria “Katherine's Vineyard”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Jordan",
        sections: [
          sec("The Château He Couldn't Buy",
            "Tom Jordan wanted to buy Château Margaux in Bordeaux, but the French government wouldn't sell to a non-citizen. So he built a French-style château in Sonoma County instead. Jordan has made only two wines since 1976: an Alexander Valley Cabernet and a Russian River Chardonnay.<br><br>Founding winemaker Rob Davis worked there for 43 years, until 2019, one of the longest tenures in Sonoma history. He was mentored by André Tchelistcheff, and the style favors elegance and lower alcohol over power. Today the winemaker is Maggie Kruse. A Cabernet-led blend with Merlot, Cabernet Franc, Petit Verdot and Malbec: blackcurrant, cassis, cedar.<br><br><b>Say it:</b> “The owner wanted a Bordeaux château, couldn't buy one, and built his own in Sonoma. They make only two wines. It's elegant, not heavy: blackcurrant, cassis and cedar.”",
            "18oz American Ribeye, Short Rib, Marinated Chicken.", "Pairs with")
        ]
      },
      {
        title: "Cambria “Katherine's Vineyard”",
        sections: [
          sec("Old Vines, Long Hang Time",
            "Katherine's Vineyard is named for Katie Jackson, one of the proprietors of Cambria. Her family also owns Kendall-Jackson, which makes this wine a distant cousin of Capensis and Hartford Court on our list. Her sister Julia's Pinot Noir vineyard is on the list too.<br><br>About 80% of the fruit comes from vines planted in 1971, among the oldest Chardonnay in California. The Santa Maria Valley runs east to west and funnels cool Pacific air into the vineyard, so the grapes hang for about 200 days, ripening slowly without losing acidity. Winemaker: Jill Russell. Tropical fruit, red apple, tangerine.<br><br><b>Say it:</b> “Most of the fruit is from vines planted in 1971. The cool Santa Maria Valley gives it about 200 days of hang time, so it's ripe but bright: tropical fruit, red apple and tangerine.”",
            "Jumbo Lump Mini Crab Cakes, Scottish Salmon, Marinated Chicken.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Why did Tom Jordan build his own château?",
        ["He couldn't buy Château Margaux as a non-citizen", "He inherited the land", "He loved Italian architecture", "He wanted a hotel"], 0),
      q("How many wines does Jordan make?",
        ["Two", "Ten", "One", "Five"], 0),
      q("When were most of Katherine's Vineyard vines planted?",
        ["1971", "2005", "1920", "1990"], 0),
      q("Why is the Cambria fruit so balanced?",
        ["Cool Pacific air gives about 200 days of hang time", "It's grown in a hot valley", "It's picked early", "It's irrigated heavily"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Patrón: The Full Line */
  const patron = {
    id: "tc-2027-04-w1-patron",
    title: "Patrón: The Full Line",
    category: "Bar",
    chapters: [
      {
        title: "One House, Six Bottles",
        sections: [
          sec("The Base",
            "Everything is 100% Blue Weber agave from Hacienda Patrón in Jalisco, and all six are 40% ABV. The 1989 launch positioned Patrón as a premium tequila, the same “taste and sophistication” approach Grey Goose later used in vodka. The differences are the time in oak and what's done afterwards.")
        ]
      },
      {
        title: "The Line, From Young to Old",
        sections: [
          sec("Silver",
            "The original 1989 launch. Small batch, unaged, bottled to show pure agave. <b>Tastes:</b> fresh agave, citrus, white pepper, herbal."),
          sec("El Cielo",
            "Unaged, but distilled four times in Hacienda Patrón's smallest copper pot still, under Master Distiller David Rodriguez. Most silvers, including Patrón Silver, stop at two. It's marketed as a first for a luxury silver. Very light and clean. <b>Tastes:</b> citrus, mint, white pepper, delicate agave."),
          sec("Reposado",
            "Aged at least 4 months in American whiskey barrels. <b>Tastes:</b> vanilla, agave, light oak, citrus."),
          sec("Añejo",
            "Aged at least 12 months in French and Hungarian oak. <b>Tastes:</b> vanilla, caramel, dried fruit, toasted oak."),
          sec("Cristalino",
            "Starts as fully matured Patrón Añejo, then is filtered through wood charcoal to strip out the color the barrel gave it. The result is clear, but it keeps the vanilla, caramel and oak of a real añejo. <b>Tastes:</b> vanilla, caramel, agave, light oak."),
          sec("El Alto",
            "A blend of separately aged Extra Añejo, Añejo and Reposado, matured in 11 different barrel types. The agave comes from the highest elevations of Jalisco, where Patrón finds the sweetest fruit. <b>Tastes:</b> apricot, vanilla, toasted almond, cooked agave.")
        ]
      }
    ],
    test: [
      q("What year did Patrón Silver launch?",
        ["1989", "1942", "2001", "1975"], 0),
      q("How many times is El Cielo distilled?",
        ["Four", "Two", "Three", "Once"], 0),
      q("How long is Patrón Reposado aged at minimum?",
        ["4 months", "12 months", "2 years", "1 month"], 0),
      q("What oak does Patrón Añejo use?",
        ["French and Hungarian", "American only", "Sherry", "Chestnut"], 0),
      q("What is Patrón Cristalino?",
        ["Añejo filtered clear through charcoal", "A blanco with color", "A flavored tequila", "A mezcal"], 0),
      q("How many barrel types are in El Alto?",
        ["11", "2", "5", "20"], 0),
      q("Where does the El Alto agave grow?",
        ["The highest elevations of Jalisco", "The lowlands", "A volcano crater", "Oaxaca"], 0),
      q("What is the ABV of the Patrón line listed?",
        ["40%", "35%", "43%", "50%"], 0)
    ]
  };

  /* COCKTAILS · Gin Martini */
  const martini = {
    id: "tc-2027-04-w1-cocktail",
    title: "Gin Martini: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Martini",
        sections: [
          sec("The Build",
            "2½ oz gin<br>½ oz dry vermouth<br><br>Stirred with ice and strained into a chilled martini glass. Olive or lemon twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> crystal clear, icy<br><b>Aroma:</b> juniper, citrus oil, botanical<br><b>Texture:</b> silky, cold, weighty<br><b>Taste:</b> dry, botanical, crisp<br><b>Finish:</b> clean, cold, lingering juniper"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's gin and vermouth.”<br><br><b>Painted:</b> “It's the classic: gin stirred ice-cold with a whisper of dry vermouth. It's crisp, botanical and silky, and the lemon twist brightens it. The olive makes it salty and savory.”",
            "A purist gin drinker who wants nothing but spirit and a whisper of vermouth.", "Best for"),
          sec("The Story",
            "One of the most iconic cocktails ever made, with an origin disputed for over a century. The modern bone-dry style didn't become the default until well into the 20th century. The vodka martini overtook the gin version in American popularity by the mid-20th century, partly credited to James Bond's “shaken, not stirred.”")
        ]
      }
    ],
    test: [
      q("What are the two ingredients in a Gin Martini?",
        ["Gin and dry vermouth", "Gin and sweet vermouth", "Gin and tonic", "Gin and bitters"], 0),
      q("How is it made?",
        ["Stirred and strained", "Shaken and strained", "Built over ice", "Blended"], 0),
      q("Which garnish is a choice?",
        ["Olive or lemon twist", "Cherry or orange", "Mint or lime", "Celery or pickle"], 0),
      q("Which phrase made the vodka martini famous?",
        ["“Shaken, not stirred”", "“Neat”", "“On the rocks”", "“Dirty”"], 0)
    ]
  };

  /* APPETIZERS · Fire-Roasted Beets */
  const beets = {
    id: "tc-2027-04-w1-beets",
    title: "Fire-Roasted Beets: From the Wood Fire",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Same Fire as the Steaks",
            "The beets go on the same wood fire as our steaks. Gold and red beets are roasted until soft, cooled and peeled, cut into bite-size pieces and marinated right before service. So you get a smoky, sweet beet that's been dressed in a sharp, tangy marinade.<br><br>They're served over labneh, a tangy strained yogurt, with pistachio dukkah and scallions. <b>Dukkah</b> is an Egyptian crunchy blend of nuts, seeds and spices.",
            "“Gold and red beets roasted over the wood fire, on creamy labneh with a crunchy pistachio dukkah.”", "Say it")
        ]
      },
      {
        title: "What's on the Plate",
        sections: [
          sec("The Pieces",
            "<b>Marinade:</b> red wine vinegar, honey, sugar, salt, pepper, thyme and shallots. <b>Dukkah:</b> pistachios, toasted white sesame, salt, pepper, cumin and coriander. <b>Labneh</b> is spread on the plate first, then the beets, dukkah and scallions."),
          sec("Allergens",
            "Contains nuts (pistachio), sesame, dairy, garlic, onion and vinegar.",
            "Santa Margherita by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What colors of beets do we use?",
        ["Gold and red", "Red only", "Golden only", "Purple and white"], 0),
      q("How are the beets cooked?",
        ["Roasted on the wood fire", "Boiled", "Steamed", "Pickled raw"], 0),
      q("What is labneh?",
        ["A tangy strained yogurt", "A hard cheese", "A hummus", "A cream sauce"], 0),
      q("What is dukkah?",
        ["A crunchy blend of nuts, seeds and spices", "A pickled onion", "A tahini", "A dressing"], 0),
      q("Which nut is in the dukkah?",
        ["Pistachio", "Almond", "Walnut", "Cashew"], 0),
      q("Which allergen is NOT in the dish?",
        ["Shellfish", "Dairy", "Sesame", "Nuts"], 0)
    ]
  };

  /* ENTRÉES · Grilled Asparagus */
  const asparagus = {
    id: "tc-2027-04-w1-asparagus",
    title: "Grilled Asparagus: Ricotta and Mojo Rojo",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Side With a Sauce Worth Knowing",
            "Asparagus is grilled on the wood fire until it has a nice color, then plated on whipped ricotta and dressed with <b>mojo rojo</b>, a red pepper sauce from Spain's Canary Islands. Ours is a vinaigrette of bell pepper, fresno pepper, cilantro, red onion, garlic, cumin and caraway, with olive oil and red wine vinegar. It's finished with mint, micro basil and olive oil.<br><br>It's gluten free, and a great sharing item.",
            "“Wood-grilled asparagus on whipped ricotta with a bright red pepper sauce. It's gluten free and great to share.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "The ricotta is whipped with cream. It's also one of the choices for the Monday Steak Night sides. Contains chili, dairy, garlic, onion and vinegar.",
            "Mason Sauvignon Blanc, Emmolo.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How is the asparagus cooked?",
        ["On the wood fire", "Steamed", "Fried", "Boiled"], 0),
      q("What is under the asparagus?",
        ["Whipped ricotta", "Hollandaise", "Labneh", "Béarnaise"], 0),
      q("What is mojo rojo?",
        ["A red pepper sauce", "A hot sauce", "A mushroom sauce", "A cheese"], 0),
      q("Is the dish gluten free?",
        ["Yes", "No", "Only without ricotta", "Only without the sauce"], 0),
      q("What herbs finish the plate?",
        ["Mint and micro basil", "Dill and parsley", "Sage and thyme", "Tarragon and chervil"], 0),
      q("Which peppers are in the mojo rojo?",
        ["Bell pepper and fresno pepper", "Habanero and ghost pepper", "Poblano only", "Jalapeño only"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Ebi */
  const ebi = {
    id: "tc-2027-04-w1-ebi",
    title: "Ebi: The One Cooked Item",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("The Exception",
            "Ebi (EH-bee) is cooked shrimp, and it's one of the few cooked items in the sushi section. It's a great starting point for guests who are nervous about raw fish.<br><br>The shrimp is butterflied and cooked briefly in a light brine, which turns the outside bright red and keeps the meat juicy. Then it's chilled and pressed over seasoned rice.",
            "“Ebi is cooked shrimp, so it's a good first piece of sushi if you're not ready for raw fish. It's sweet, with a snappy bite.”", "Say it")
        ]
      },
      {
        title: "Taste and Allergens",
        sections: [
          sec("What to Know",
            "Butterflied, firm and snappy, with a mild, slightly sweet flavor. Contains shellfish.",
            "A guest who wants a cooked option at the sushi bar.", "Best for")
        ]
      }
    ],
    test: [
      q("What is ebi?",
        ["Cooked shrimp", "Raw shrimp", "Squid", "Crab"], 0),
      q("Why is ebi a good first piece for a guest nervous about raw fish?",
        ["It's cooked", "It's the cheapest", "It's the only roll", "It's vegetarian"], 0),
      q("How is it cooked?",
        ["Butterflied and briefly cooked in a light brine", "Deep fried", "Grilled", "Braised"], 0),
      q("What color does the outside turn?",
        ["Bright red", "Golden", "White", "Black"], 0),
      q("How would you describe the flavor?",
        ["Mild and slightly sweet", "Smoky", "Sour", "Very salty"], 0),
      q("Which allergen is in it?",
        ["Shellfish", "Dairy", "Nuts", "Gluten"], 0)
    ]
  };

  return [wine, patron, martini, beets, asparagus, ebi];
})();
