// Prime 131 — Training Calendar: March 2027, Week 2 lessons.
// Loaded before training-2027-03.js, which links these to the calendar.

const TC_2027_03_W2 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Haut-Brion / Girardin Meursault */
  const wine = {
    id: "tc-2027-03-w2-wine",
    title: "Château Haut-Brion & Girardin Meursault: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Château Haut-Brion",
        sections: [
          sec("The First Growth Thomas Jefferson Bought",
            "Haut-Brion is one of only five First Growths in the 1855 Bordeaux Classification, and the oldest wine estate in Bordeaux, with winegrowing recorded since 1426. Thomas Jefferson bought six cases after visiting in the 1780s and called it “the very best Bordeaux wine.” It was the first Bordeaux wine imported to the United States by name.<br><br>In 1935, at the height of the Great Depression, American banker Clarence Dillon bought it, making it the first First Growth owned by someone outside France. The family still owns it, now led by Prince Robert of Luxembourg. Winemaker: Jean-Philippe Delmas.<br><br>The gravel soils here have more sand and clay than most, so the blend has more Merlot than most Médoc First Growths, which makes it a little softer and earlier-drinking. Blackcurrant, tobacco, gravel.<br><br><b>Say it:</b> “Thomas Jefferson bought this wine in the 1780s. It's been owned by an American family since 1935. Blackcurrant, tobacco and gravel, softer than its neighbors.”",
            "Australian Tomahawk, USDA Prime Porterhouse for Two, Chicken Fried Lobster.", "Pairs with")
        ]
      },
      {
        title: "Vincent Girardin “Vieilles Vignes” Meursault",
        sections: [
          sec("Nineteen Years Old and Five Acres",
            "Vincent Girardin started his house in 1980 at just 19, with five acres of vines inherited from a family that had grown grapes in Santenay since the 17th century. He pioneered a then-unusual approach in Burgundy: buying grapes from outside growers who shared his philosophy, not just estate fruit. The winemaker is Eric Germain.<br><br>The old vines average 50 years across five Meursault climats. The wine is fermented naturally with indigenous yeast and aged 15 months on its fine lees in French oak, which builds Meursault's rich, nutty texture. White peach, pineapple, hazelnut.<br><br><b>Say it:</b> “He started this house at 19 with five inherited acres. These are 50-year-old vines in Meursault, which is the richest white wine village in Burgundy. White peach and hazelnut.”",
            "Whole Roasted Lobster, Chicken Fried Lobster, Exotic Wild Mushrooms.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Who bought Haut-Brion in 1935?",
        ["American banker Clarence Dillon", "Thomas Jefferson", "A Rothschild", "A Chinese investor"], 0),
      q("Which U.S. founding father bought Haut-Brion in the 1780s?",
        ["Thomas Jefferson", "Benjamin Franklin", "George Washington", "John Adams"], 0),
      q("How old was Vincent Girardin when he started his house?",
        ["19", "35", "50", "25"], 0),
      q("How long is the Meursault aged on its lees?",
        ["15 months", "3 months", "5 years", "1 month"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Irish, Canadian & Japanese Whisky */
  const world = {
    id: "tc-2027-03-w2-worldwhisky",
    title: "Irish, Canadian & Japanese Whisky",
    category: "Bar",
    chapters: [
      {
        title: "Irish",
        sections: [
          sec("What Makes Irish Different",
            "Irish whiskey is typically triple distilled, which makes it smoother and lighter. A signature style is <b>single pot still</b>, made from both malted and unmalted barley. Three on our list:"),
          sec("Jameson",
            "Made entirely at the New Midleton Distillery in County Cork. It blends pot still whiskey, from malted and unmalted barley grown within about 50 miles, with lighter grain whiskey. Triple distilled, aged at least 4 years. John Jameson founded the original Dublin distillery in 1780. 40% ABV. <b>Tastes:</b> butterscotch, vanilla, sherry, toasted wood."),
          sec("Redbreast 12yr",
            "Single pot still: malted and unmalted barley, which was historically a workaround for a British malt tax. Triple distilled in copper pot stills and aged in ex-bourbon and oloroso sherry casks. Spicier, oilier and creamier than a blend. The name goes back to 1903, when the merchant W&A Gilbey's chairman, an avid birdwatcher, is credited with naming it. 40% ABV. <b>Tastes:</b> spicy fruit, toasted wood, sherry, creamy."),
          sec("Tullamore D.E.W.",
            "Blends all three Irish styles: grain for sweetness, malt for fruit and pot still for spice. Triple distilled and triple-cask matured in refill, ex-bourbon and ex-sherry barrels. D.E.W. stands for Daniel E. Williams, an early general manager. 40% ABV. <b>Tastes:</b> malt sweetness, fruit, spice, charred wood.")
        ]
      },
      {
        title: "Canadian",
        sections: [
          sec("Crown Royal",
            "Blends more than 50 whiskies, each distilled separately from corn, rye and wheat, at the Gimli, Manitoba distillery. The purple bag and crown-shaped bottle were designed in 1939 as a gift for King George VI and Queen Elizabeth on their Canadian tour. 40% ABV. <b>Tastes:</b> vanilla, stone fruit, caramel, light oak."),
          sec("Crown Royal 18yr",
            "The same multi-component blending, aged for 18 years. More velvety, with concentrated caramel and spice. 40% ABV. <b>Tastes:</b> vanilla, stone fruit, caramel spice, nougat.")
        ]
      },
      {
        title: "Japanese",
        sections: [
          sec("Suntory Toki",
            "Created by Suntory's fourth Chief Blender, Shinji Fukuyo. It blends Hakushu malt (fresh, green and herbal) and Yamazaki malt with Chita grain whisky, with grain and malt as equal partners. “Toki” means “time” in Japanese. Suntory dates to 1923. 43% ABV. <b>Tastes:</b> green apple, honeydew, basil, white pepper.")
        ]
      }
    ],
    test: [
      q("What is typical of Irish whiskey distillation?",
        ["Triple distilled", "Single distilled", "Quadruple distilled", "Column only"], 0),
      q("What makes single pot still special?",
        ["Both malted and unmalted barley", "Only corn", "Only rye", "Only wheat"], 0),
      q("Where is Jameson made?",
        ["New Midleton, County Cork", "Dublin", "Belfast", "Bushmills"], 0),
      q("What does D.E.W. in Tullamore stand for?",
        ["Daniel E. Williams", "Distilled Every Week", "Dublin Estate Whiskey", "Double Extra Wood"], 0),
      q("Why was the Crown Royal bottle designed in 1939?",
        ["As a gift for King George VI and Queen Elizabeth", "For a World's Fair", "For a tavern", "For a ship"], 0),
      q("What grains is Crown Royal made from?",
        ["Corn, rye and wheat", "Only rye", "Only barley", "Corn only"], 0),
      q("What does Toki mean?",
        ["Time", "Sun", "Mountain", "Wind"], 0),
      q("Which Suntory malts are in Toki?",
        ["Hakushu and Yamazaki, with Chita grain", "Only Yamazaki", "Only grain", "Hibiki and Yoichi"], 0)
    ]
  };

  /* COCKTAILS · Paloma */
  const paloma = {
    id: "tc-2027-03-w2-cocktail",
    title: "Paloma: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Paloma",
        sections: [
          sec("The Build",
            "2 oz blanco tequila<br>½ oz fresh lime juice<br>Grapefruit soda to top<br><br>Half the rim of a highball glass is salted. Ice, tequila and lime go in, topped with grapefruit soda and stirred gently. Grapefruit wedge."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> pale pink, fizzy<br><b>Aroma:</b> grapefruit, lime<br><b>Texture:</b> bubbly, light<br><b>Taste:</b> grapefruity, tart, a little salty<br><b>Finish:</b> refreshing, crisp"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's tequila and grapefruit soda.”<br><br><b>Painted:</b> “It's a tall, fizzy tequila drink with fresh lime and grapefruit, and a salted rim. It's light, crisp and very refreshing.”",
            "A guest who wants a refreshing, lower-intensity tequila drink, not a full Margarita.", "Best for"),
          sec("The Fun Fact",
            "In Mexico, the Paloma is more popular by volume than the Margarita, but it's far less famous internationally. “Paloma” is Spanish for dove.")
        ]
      }
    ],
    test: [
      q("What tops a Paloma?",
        ["Grapefruit soda", "Tonic", "Ginger beer", "Club soda only"], 0),
      q("What glass does it come in?",
        ["Highball", "Coupe", "Rocks", "Flute"], 0),
      q("Which is more popular in Mexico by volume?",
        ["The Paloma", "The Margarita", "The Mojito", "The Martini"], 0),
      q("What is the rim?",
        ["Half salted", "Sugared", "Chili", "None"], 0)
    ]
  };

  /* APPETIZERS · Prime 131 Chopped Salad */
  const chopped = {
    id: "tc-2027-03-w2-chopped",
    title: "Prime 131 Chopped Salad: What the Plum Vinaigrette Is",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Steakhouse Salad With a Japanese Accent",
            "A chopped salad is every ingredient cut small, so you get a bit of everything in each bite. Ours is crisp greens, cucumber and watermelon radish, with tomato, red onion and feta, and a creamy plum vinaigrette that gives it a Japanese touch.<br><br>The dressing is the story. It's made with <b>wakamomo</b>, young peach in syrup, plus plum syrup, which makes it sweet-tart.",
            "“It's a chopped salad with feta and a creamy plum vinaigrette, sweet and tart. It's a light start before steak.”", "Say it")
        ]
      },
      {
        title: "What's in It",
        sections: [
          sec("The Salad",
            "House mixed baby greens, romaine, frisée, cherry tomatoes, shaved red onion, watermelon radish, cucumber and feta."),
          sec("The Dressing",
            "Olive oil, wakamomo, apple cider vinegar, plum syrup, champagne vinegar, Dijon, mayo and honey."),
          sec("Allergens",
            "Contains dairy (feta), eggs, mustard, onion and vinegar.",
            "Miraval rosé by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is wakamomo?",
        ["Young peach in syrup", "A plum wine", "A seaweed", "A pickled radish"], 0),
      q("Which cheese is in the salad?",
        ["Feta", "Parmesan", "Goat cheese", "Blue cheese"], 0),
      q("What is the dressing?",
        ["A creamy plum vinaigrette", "Caesar", "Ranch", "Balsamic"], 0),
      q("What is a chopped salad?",
        ["Every ingredient cut small", "A salad with only lettuce", "A warm salad", "A fruit salad"], 0),
      q("Which radish is in it?",
        ["Watermelon radish", "Daikon", "French breakfast", "Black radish"], 0),
      q("Which allergen is in the dressing?",
        ["Mustard", "Peanuts", "Shellfish", "Sesame"], 0)
    ]
  };

  /* ENTRÉES · American Ribeye: The Cut */
  const ribeye = {
    id: "tc-2027-03-w2-ribeye",
    title: "18oz American Ribeye: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("The Richest Cut",
            "The ribeye comes from the rib section and is known for its generous marbling, the flecks of fat inside the meat that carry flavor. That's why it's the cut for guests who want a rich, beefy steak. It's the opposite of the tenderloin: more flavor and more fat, less delicate.<br><br>Ours is American Wagyu from Snake River Farms, gold grade, and it's on the Wagyu side of the steak list.",
            "“It's the richest cut we have: American Wagyu ribeye with a lot of marbling. If you want big beef flavor, this is the one.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Fire",
            "Seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses post oak, pecan or bourbon wood. It's brushed with rendered A5 wagyu fat right before serving and comes with garlic confit on the side."),
          sec("Say It at the Table",
            "“It's our American Wagyu ribeye, 18 ounces, cooked over live wood of your choice and finished with A5 wagyu fat.”",
            "Silver Oak, Austin Hope, Duckhorn Howell Mountain.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Where is the ribeye from?",
        ["The rib section", "The tenderloin", "The flank", "The leg"], 0),
      q("What is known about its marbling?",
        ["It has generous marbling", "It's very lean", "It has none", "It's all bone"], 0),
      q("Which farm supplies it?",
        ["Snake River Farms", "Kagawa", "Creekstone", "Greater Omaha"], 0),
      q("Which section of the steak list is it on?",
        ["Wagyu", "Classics", "Sides", "Raw Bar"], 0),
      q("What is brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter", "Herb oil", "Chimichurri"], 0),
      q("What size is it?",
        ["18 oz", "12 oz", "8 oz", "32 oz"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Ikura */
  const ikura = {
    id: "tc-2027-03-w2-ikura",
    title: "Ikura: A Russian Word on a Japanese Plate",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("From “Ikra”",
            "Ikura (ee-KOO-rah) is salmon roe. The word comes from the Russian “ikra,” which simply means caviar or fish eggs. The eggs are large, glossy and orange, and they burst with a salty, savory pop.",
            "“Ikura is salmon roe. The word is actually Russian for fish eggs. They're big, orange pearls that burst in your mouth.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("The Marinade",
            "The roe is salted, then washed well in cold water and marinated, so the fishy, salty flavor mellows. The marinade is sake and mirin with the alcohol burned off, plus soy sauce, cooled down."),
          sec("Served Right Away",
            "Served as nigiri with freshly grated wasabi, seasoned sushi rice and a strip of nori. It must be eaten right away, for the warm rice and crisp nori. Contains fish, soy, gluten, mustard and alcohol.",
            "Yoshi No Gawa “Winter Warrior” sake by the glass.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is ikura?",
        ["Salmon roe", "Flying fish roe", "Sea urchin", "Cod roe"], 0),
      q("What language does the word come from?",
        ["Russian", "Spanish", "French", "Chinese"], 0),
      q("What does “ikra” mean?",
        ["Caviar or fish eggs", "Salt", "Orange", "Pearl"], 0),
      q("What is the marinade made from?",
        ["Sake, mirin and soy sauce", "Vinegar and sugar", "Lemon and oil", "Ponzu and chili"], 0),
      q("Why must the nigiri be eaten right away?",
        ["For warm rice and crisp nori", "It spoils in a minute", "It melts", "It gets too cold"], 0),
      q("What goes on the rice?",
        ["Freshly grated wasabi", "Sriracha", "Mayo", "Yuzu kosho"], 0)
    ]
  };

  return [wine, world, paloma, chopped, ribeye, ikura];
})();
