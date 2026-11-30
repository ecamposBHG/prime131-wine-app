// Prime 131 — Training Calendar: December 2026, Week 5 lessons.
// Loaded before training-2026-12.js, which links these to the calendar.

const TC_2026_12_W5 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Dom Pérignon / Pol Roger Rosé */
  const wine = {
    id: "tc-2026-12-w5-wine",
    title: "Dom Pérignon & Pol Roger Rosé: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Dom Pérignon",
        sections: [
          sec("Only in Years Worth It",
            "Dom Pérignon is named for Dom Pierre Pérignon, a 17th-century Benedictine monk in Champagne whose cellar techniques helped shape modern Champagne. He didn't invent bubbles, but he helped refine how the wine was made.<br><br>The brand only ever makes it as a vintage Champagne, and only in years the winemaking team judges exceptional. In lesser years there is no Dom Pérignon at all. Chardonnay and Pinot Noir. Winemaker: Vincent Chaperon. White flowers, citrus, toasted brioche.<br><br><b>Say it:</b> “It's named for a monk who helped shape Champagne. They only make it in years they think are exceptional. In a weak year, there simply isn't any.”",
            "East Coast Oysters, Whole Roasted Lobster, Hotate.", "Pairs with")
        ]
      },
      {
        title: "Pol Roger Rosé",
        sections: [
          sec("Churchill's House",
            "Pol Roger was founded in Épernay in 1849 and is still family-owned, now in its sixth generation. Winston Churchill loved the house for over 40 years, so much that the house's prestige cuvée bears his name, and he named a racehorse after the house.<br><br>Pol Roger ages its wines for a long time in deep, cool Épernay cellars, which builds richness and keeps them elegant instead of heavy. This rosé is Pinot Noir and Chardonnay. Winemaker: Dominique Petit. Red berry, cherry, brioche.<br><br><b>Say it:</b> “This is Churchill's favorite Champagne house. Still family-owned since 1849. It's rosé: red berries and cherry, elegant, not heavy.”",
            "Yellowtail Carpaccio, Tuna Tartare, Crab Cakes.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Who was Dom Pierre Pérignon?",
        ["A 17th-century Benedictine monk in Champagne", "A French king", "A winemaker in Burgundy", "A modern CEO"], 0),
      q("When is Dom Pérignon made?",
        ["Only in years deemed exceptional", "Every year", "Only on request", "Only in rosé years"], 0),
      q("Which famous statesman loved Pol Roger?",
        ["Winston Churchill", "Napoleon", "Charles de Gaulle", "Abraham Lincoln"], 0),
      q("In what year was Pol Roger founded?",
        ["1849", "1749", "1949", "1649"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Liqueurs & Cordials */
  const liqueurs = {
    id: "tc-2026-12-w5-liqueurs",
    title: "Liqueurs & Cordials: How Each One Is Made and Tastes",
    category: "Bar",
    chapters: [
      {
        title: "What Is a Liqueur",
        sections: [
          sec("Spirit, Sugar, Flavor",
            "A liqueur is a spirit that has been sweetened and flavored, with fruit, herbs, spices, nuts, flowers or coffee. The flavor can be steeped in the spirit, or distilled with it. Liqueurs are lower in alcohol than straight spirits and much sweeter. Cordial is another word for the same family.<br><br>Use them two ways: in cocktails as the flavor and sweetener, or sipped after dinner.")
        ]
      },
      {
        title: "Orange and Fruit",
        sections: [
          sec("Cointreau & Grand Marnier",
            "<b>Cointreau:</b> Édouard Cointreau's 1875 recipe, clear and clean, from sweet and bitter orange peels, triple distilled. 40% ABV. <b>Tastes:</b> crisp orange peel, light sweetness.<br><br><b>Grand Marnier:</b> real Cognac blended with bitter orange essence, so it's warmer and deeper. 40% ABV. <b>Tastes:</b> candied orange, cognac warmth, vanilla, toffee."),
          sec("Chambord, Midori, St-Germain, Italicus",
            "<b>Chambord:</b> a black raspberry liqueur built on an XO cognac base, with Madagascar vanilla, citrus peel and honey, in a round bottle. 16.5% ABV. <b>Tastes:</b> black raspberry, vanilla, honey.<br><br><b>Midori:</b> a melon liqueur made from Yubari King and muskmelon, launched at Studio 54 in 1978. 20% ABV. <b>Tastes:</b> honeydew, green apple.<br><br><b>St-Germain:</b> the first elderflower liqueur, launched in 2007, from hand-picked blossoms from the French Alps. 20% ABV. <b>Tastes:</b> elderflower, pear, honeysuckle.<br><br><b>Italicus:</b> a bergamot liqueur created in 2016 as a revival of rosolio, a 15th-century Italian style. 20% ABV. <b>Tastes:</b> bergamot, chamomile, lavender.")
        ]
      },
      {
        title: "Nut, Coffee and Sweet",
        sections: [
          sec("Disaronno, Frangelico, Kahlúa, Licor 43",
            "<b>Disaronno:</b> an amaretto with no almonds. The almond flavor comes from apricot kernel oil, with burnt sugar and herbs. 28% ABV. <b>Tastes:</b> marzipan, toasted almond.<br><br><b>Frangelico:</b> toasted Tonda Gentile hazelnuts from Piedmont, infused with cocoa, vanilla and coffee, in a monk-shaped bottle with a rope belt. 20% ABV. <b>Tastes:</b> hazelnut, cocoa.<br><br><b>Kahlúa:</b> built on rum, with arabica coffee and vanilla, from Veracruz, Mexico, 1936. 20% ABV. <b>Tastes:</b> roasted coffee, caramel.<br><br><b>Licor 43:</b> a Spanish liqueur made from 43 ingredients. 31% ABV. <b>Tastes:</b> vanilla, citrus, warm spice.")
        ]
      },
      {
        title: "Herbal and Anise",
        sections: [
          sec("Bénédictine, Drambuie, Galliano",
            "<b>DOM Bénédictine:</b> 27 plants, spices and flowers, honey, from Normandy. The recipe was rediscovered in 1863. 40% ABV. <b>Tastes:</b> honey, saffron, spice.<br><br><b>Drambuie:</b> aged Scotch whisky, heather honey, herbs and spices. Legend ties it to Bonnie Prince Charlie after Culloden in 1746. 40% ABV. <b>Tastes:</b> heather honey, whisky warmth, clove.<br><br><b>Galliano:</b> 30+ botanicals, vanilla and star anise, in a tall bottle. 42.3% ABV. <b>Tastes:</b> vanilla, anise, mint."),
          sec("Herbsaint & Sambuca",
            "<b>Herbsaint:</b> created in New Orleans in 1934 as a legal stand-in for absinthe. 50% ABV. <b>Tastes:</b> black licorice, herbal.<br><br><b>Sambuca:</b> Italian anise liqueur, served “con la mosca,” with three coffee beans floating in it. 38% ABV. <b>Tastes:</b> star anise, sweet licorice.")
        ]
      }
    ],
    test: [
      q("What is a liqueur?",
        ["A sweetened and flavored spirit", "An unflavored spirit", "A fortified wine", "A beer"], 0),
      q("Which orange liqueur is built on Cognac?",
        ["Grand Marnier", "Cointreau", "Triple sec", "Midori"], 0),
      q("Which liqueur is made with no almonds?",
        ["Disaronno", "Frangelico", "Kahlúa", "Licor 43"], 0),
      q("What is Kahlúa built on?",
        ["Rum", "Vodka", "Brandy", "Whiskey"], 0),
      q("Which liqueur was the first elderflower liqueur?",
        ["St-Germain", "Chambord", "Midori", "Italicus"], 0),
      q("What are the three coffee beans in Sambuca called?",
        ["Con la mosca", "Aperitivo", "Digestivo", "Rosolio"], 0),
      q("Which liqueur was created in New Orleans in 1934 as an absinthe substitute?",
        ["Herbsaint", "Galliano", "Bénédictine", "Sambuca"], 0),
      q("Which liqueur is made from Scotch whisky, heather honey and herbs?",
        ["Drambuie", "Frangelico", "Galliano", "Licor 43"], 0)
    ]
  };

  /* COCKTAILS · Yuzu Basil Martini */
  const yuzuBasil = {
    id: "tc-2026-12-w5-cocktail",
    title: "Yuzu Basil Martini: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Yuzu Basil Martini",
        sections: [
          sec("The Build",
            "2 oz Ketel One vodka<br>0.5 oz lemon juice<br>0.5 oz lime juice<br>0.75 oz yuzu and ginger purée (house prep)<br>4 basil leaves, torn in half<br><br>Shaken with ice and strained into a martini glass. Garnished with a basil leaf and a lemon wheel.<br><br>Yuzu is a Japanese citrus, prized more for its fragrance than for its tartness. Tearing the basil releases its oils, so the aroma is fresh."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale, cloudy, vibrant<br><b>Aroma:</b> fresh basil, yuzu, ginger<br><b>Texture:</b> crisp, lively, silky<br><b>Taste:</b> bright, tart, herbal, a little spicy<br><b>Finish:</b> clean, zesty, ginger warmth"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a citrus vodka martini.”<br><br><b>Painted:</b> “It's a martini that tastes like a garden. Vodka shaken with Japanese yuzu, lemon, lime and ginger, with fresh basil torn into the shaker. Bright, aromatic and a little spicy.”",
            "A guest who finds a classic martini too austere and wants something more aromatic.", "Best for"),
          sec("The Yuzu Story",
            "Yuzu is a Japanese citrus, a tart citrus with a very floral aroma. It shows up as often in high-end cocktails as it does in Japanese kitchens. We use it here and in the spicy mayo on our crab cakes.")
        ]
      }
    ],
    test: [
      q("Which vodka is in the Yuzu Basil Martini?",
        ["Ketel One", "Grey Goose", "Tito's", "Belvedere"], 0),
      q("What is yuzu?",
        ["A Japanese citrus", "A Japanese herb", "A Thai pepper", "A liqueur"], 0),
      q("What is done to the basil leaves?",
        ["Torn in half", "Muddled into paste", "Pureed", "Left whole"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's got vodka and basil.”", "“It's a citrus martini.”", "“Vodka shaken with Japanese yuzu, lemon, lime and ginger, with fresh basil torn into the shaker. Bright, aromatic and a little spicy.”", "“It's refreshing.”"], 2)
    ]
  };

  /* APPETIZERS · Smoked Clam Chowder */
  const chowder = {
    id: "tc-2026-12-w5-chowder",
    title: "Smoked Clam Chowder: A Bowl With a History",
    category: "Food",
    chapters: [
      {
        title: "What Chowder Is",
        sections: [
          sec("A Pot Name",
            "“Chowder” is commonly traced to the French word <i>chaudière</i>, a large cooking pot. Fishing communities in the North Atlantic cooked their catch in big shared pots, and chowder is what came out. It's cream-based in New England, tomato-based in other regions. Ours is the creamy kind.",
            "“It's named for the big pot fishermen cooked it in.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("The Base",
            "Leeks, celery, onion and garlic are cooked slowly in olive oil until soft. Butter and flour make a roux, which thickens it. Then white wine, bay leaf, aleppo pepper, heavy cream, clam juice, clams and a smoked pork hock. The pork hock is where the smoke comes from."),
          sec("The Garnish",
            "Crispy potato, bacon bits, celery leaves and a drizzle of chili oil. Creamy, smoky, with crunch and a little heat.<br><br>Contains shellfish, dairy, gluten, pork, alcohol, garlic and onion. One bowl per guest: do not split the soup when taking the order."),
          sec("Say It at the Table",
            "“It's a creamy clam chowder made with a smoked pork hock, so it has a deep, smoky flavor. It's topped with crispy potatoes, bacon and a little chili oil.”")
        ]
      }
    ],
    test: [
      q("Where does the smoke in the chowder come from?",
        ["A smoked pork hock", "Liquid smoke", "Smoked clams", "A smoker"], 0),
      q("What garnishes the chowder?",
        ["Crispy potato, bacon, celery leaves and chili oil", "Oyster crackers only", "Croutons", "Parmesan"], 0),
      q("What thickens the chowder?",
        ["A roux of butter and flour", "Cornstarch", "Potato starch", "Egg yolks"], 0),
      q("Can the chowder be split between two guests?",
        ["No: do not split the soup", "Yes, always", "Only on request", "Only at lunch"], 0),
      q("What kind of chowder is ours?",
        ["Cream-based", "Tomato-based", "Clear broth", "Coconut-based"], 0),
      q("Which allergen is NOT in the dish?",
        ["Peanuts", "Shellfish", "Dairy", "Gluten"], 0)
    ]
  };

  /* ENTRÉES · Prime 131 Burger */
  const burger = {
    id: "tc-2026-12-w5-burger",
    title: "The Prime 131 Burger: Built Piece by Piece",
    category: "Food",
    chapters: [
      {
        title: "A Debated Origin",
        sections: [
          sec("Who Made the First One?",
            "The name comes from Hamburg, Germany, and the “Hamburg steak,” a patty of ground beef. Who first put it in a bun is argued. Louis' Lunch in New Haven, Connecticut, claims 1900. Athens, Texas, honors a man it says sold them in the 1880s. Nobody can prove it.<br><br>What's certain is that the burger became the American dish.",
            "“Everybody claims to have invented it. Nobody can prove it.”", "Say it")
        ]
      },
      {
        title: "How We Build It",
        sections: [
          sec("The Pieces",
            "A grilled house-blend prime beef patty, cooked over a wood fire, on a grilled brioche bun with bib lettuce, tomato, American cheese and veal bacon. French fries on the side.<br><br><b>American cheese</b> melts smoothly and evenly over the patty.<br><b>Veal bacon</b> is bacon made from veal instead of pork, grilled."),
          sec("The Special Sauce",
            "Pickles, chili flakes, olive oil, ketchup, Dijon mustard and mayo. Tangy, a little spicy, a little sweet.<br><br>Contains gluten, dairy, eggs and mustard."),
          sec("Say It at the Table",
            "“It's a wood-fire grilled burger made from our prime beef blend, on a brioche bun, with melted American cheese, veal bacon and a house special sauce. It comes with fries.”")
        ]
      }
    ],
    test: [
      q("What bun is the burger on?",
        ["Brioche", "Sesame seed", "Pretzel", "Potato roll"], 0),
      q("What kind of bacon is on the burger?",
        ["Veal bacon", "Pork bacon", "Turkey bacon", "No bacon"], 0),
      q("How is the patty cooked?",
        ["Grilled over wood fire", "Fried on a flat top", "Boiled", "Baked"], 0),
      q("What's in the special sauce?",
        ["Pickles, chili flakes, ketchup, Dijon and mayo", "Only ketchup and mustard", "Cheese and cream", "Teriyaki"], 0),
      q("What cheese is on the burger?",
        ["American", "Cheddar", "Swiss", "Gruyère"], 0),
      q("What does the burger come with?",
        ["French fries", "Salad", "Rice", "Onion rings"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Truffle Butter */
  const truffleButter = {
    id: "tc-2026-12-w5-truffle",
    title: "Truffle Butter: The Hidden Fungus",
    category: "Food",
    chapters: [
      {
        title: "What a Truffle Is",
        sections: [
          sec("Underground",
            "A truffle is a fungus that grows underground, attached to tree roots. It can't be seen from above, so hunters use trained dogs, and traditionally pigs, to smell them out. Truffles are hard to cultivate, which is why they're rare and expensive.<br><br>Their aroma is made of volatile compounds that fade quickly. That's why fresh truffle is so prized, and why it's best used soon after it's dug.",
            "“It's a fungus that grows underground. Dogs find it by smell.”", "Say it")
        ]
      },
      {
        title: "Ours",
        sections: [
          sec("How We Make It",
            "Room-temperature butter is whipped until airy. Salt, freshly microplaned black truffles and a little white truffle oil are folded in. The butter is rolled into a log in a cloth (a torchon) and kept cold for service.<br><br>Fresh black truffle gives earthy, nutty depth. The oil boosts the aroma. Butter carries both: fat holds and spreads aroma, so a spoonful over a hot steak melts into a sauce.<br><br>Contains dairy.",
            "Any of our steaks.", "Pairs with"),
          sec("Say It at the Table",
            "“It's whipped butter made in house with real fresh black truffle, rolled and kept cold. It melts over a hot steak into a rich, earthy sauce.”")
        ]
      }
    ],
    test: [
      q("Where does a truffle grow?",
        ["Underground, attached to tree roots", "On tree branches", "In water", "In caves"], 0),
      q("What kind of truffle is in our butter?",
        ["Fresh black truffle", "White truffle only", "Truffle paste", "Dried truffle"], 0),
      q("How is the butter prepared?",
        ["Whipped until airy, then rolled and chilled", "Melted and strained", "Baked", "Frozen solid"], 0),
      q("What is added to boost the aroma?",
        ["White truffle oil", "Garlic", "Lemon", "Wine"], 0),
      q("How are truffles traditionally found?",
        ["With trained dogs and pigs", "By drones", "By digging randomly", "By sonar"], 0),
      q("Which allergen is in the butter?",
        ["Dairy", "Shellfish", "Nuts", "Fish"], 0)
    ]
  };

  return [wine, liqueurs, yuzuBasil, chowder, burger, truffleButter];
})();
