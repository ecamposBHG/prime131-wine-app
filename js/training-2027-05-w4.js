// Prime 131 — Training Calendar: May 2027, Week 4 lessons.
// Loaded before training-2027-05.js, which links these to the calendar.

const TC_2027_05_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Robert Mondavi / Simi */
  const wine = {
    id: "tc-2027-05-w4-wine",
    title: "Robert Mondavi & Simi: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Robert Mondavi",
        sections: [
          sec("The Man Who Built Napa's Reputation",
            "Robert Mondavi founded his winery in 1966, and he's widely seen as the most influential figure in building Napa Valley's modern reputation. He later partnered with Baron Philippe de Rothschild of Château Mouton Rothschild to create Opus One, one of the first major Napa-Bordeaux collaborations, also on our list.<br><br>This Cabernet is sourced across Napa's established growing regions and made in the house style Mondavi pioneered: Napa fruit with a French sense of structure. Black cherry, cassis, vanilla.<br><br><b>Say it:</b> “Robert Mondavi is the man most responsible for Napa's reputation. He also made Opus One with the Rothschilds. This is his house Cabernet: black cherry, cassis and vanilla.”",
            "18oz American Ribeye, Short Rib, Ricotta Stuffed Mac & Cheese.", "Pairs with")
        ]
      },
      {
        title: "Simi",
        sections: [
          sec("Eighteen Years Old, Running a Winery",
            "Simi was founded in 1876 by two Tuscan immigrant brothers, Giuseppe and Pietro Simi, and it's one of California's longest continuously operating wineries. In 1904, both brothers died suddenly, and Giuseppe's 18-year-old daughter Isabelle took over and ran the winery for the next 66 years. It survived Prohibition by legally selling wine for sacramental and medicinal purposes.<br><br>The Sauvignon Blanc is from Sonoma County fruit across several appellations, in a clean, classic style that uses the grape's grassy, citrus character, with no oak or heavy lees work. Fresh-cut grass, citrus, green apple.<br><br><b>Say it:</b> “The founders died in 1904, and the founder's 18-year-old daughter Isabelle took over and ran it for 66 years. It's a crisp Sauvignon Blanc: fresh-cut grass, citrus and green apple.”",
            "East Coast Oysters, Prime 131 Chopped Salad, Fire-Roasted Beets.", "Pairs with")
        ]
      }
    ],
    test: [
      q("Which famous Napa-Bordeaux collaboration did Robert Mondavi help create?",
        ["Opus One", "Insignia", "Screaming Eagle", "Caymus"], 0),
      q("Who was Mondavi's partner in that project?",
        ["Baron Philippe de Rothschild", "Angelo Gaja", "Marcel Guigal", "Jean Trimbach"], 0),
      q("How old was Isabelle Simi when she took over?",
        ["18", "40", "25", "60"], 0),
      q("How did Simi survive Prohibition?",
        ["By selling wine for sacramental and medicinal purposes", "By making grape juice", "By closing", "By exporting to Canada"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · WhistlePig */
  const whistlepig = {
    id: "tc-2027-05-w4-whistlepig",
    title: "WhistlePig: One Farm, Four Bottles",
    category: "Bar",
    chapters: [
      {
        title: "The Brand",
        sections: [
          sec("How It Started",
            "WhistlePig is based on a farm in Shoreham, Vermont. Founder Raj Bhakta and the late master distiller Dave Pickerell built it around one discovery: a stock of exceptional 10-year-old rye in Alberta, Canada, which Pickerell tracked down and rescued from being used as blending stock. The 10-Year Rye launched the brand in 2010. WhistlePig has distilled some of its own whiskey in Vermont since 2015. The name came from a Frenchman who called a groundhog a “whistle pig.”")
        ]
      },
      {
        title: "The Four on Our List",
        sections: [
          sec("Piggyback 6yr Bourbon",
            "A corn-forward bourbon, 97% corn, 2% rye, 1% malted barley, aged 6 years in Char #3 new American oak, bottled at 50% ABV. <b>Tastes:</b> caramel, vanilla, roasted nuts, cinnamon."),
          sec("Piggyback 6yr Rye",
            "The bartender's rye: a true 100% rye mash with a real 6-year age statement, priced to compete. Distilled in pot stills across Vermont and Alberta sourcing, aged in charred American oak, small batch. Bottled at 96.56 proof (48.28%), a tribute to Dave Pickerell, who was born in 1956. <b>Tastes:</b> rye spice, pepper, citrus, vanilla."),
          sec("Small Batch Rye 10yr",
            "The flagship. 100% rye sourced from Alberta Distillers in Calgary, then aged, blended and bottled at 100 proof (50%) on the Vermont farm. <b>Tastes:</b> honey, vanilla, dried orchard fruit, dark chocolate."),
          sec("Snout to Tail 10yr Bourbon",
            "Distilled in Kentucky, then finished in Vermont with the “Two-Headed Toast” barrel: one head medium-toasted and one toasted with smoked maple, rotated 180 degrees during aging. 80% corn, 20% rye and malted barley, 88 proof (44%), a nod to the roughly 880 miles between the Vermont farm and the Kentucky outpost. <b>Tastes:</b> toasted oak, caramel, roasted almond, toffee."),
          sec("Which One?",
            "<b>Sweet and easy:</b> Piggyback Bourbon. <b>Spicy for cocktails:</b> Piggyback Rye. <b>Sipping rye:</b> Small Batch 10yr. <b>Sipping bourbon:</b> Snout to Tail.")
        ]
      }
    ],
    test: [
      q("Where is WhistlePig based?",
        ["Shoreham, Vermont", "Louisville, Kentucky", "Austin, Texas", "Park City, Utah"], 0),
      q("Where was the original 10-year rye found?",
        ["Alberta, Canada", "Kentucky", "Scotland", "Ohio"], 0),
      q("Who found it?",
        ["Dave Pickerell", "Raj Bhakta", "Tom Bulleit", "Jim McEwan"], 0),
      q("Which bottle is the bartender's rye?",
        ["Piggyback 6yr Rye", "Snout to Tail", "Piggyback Bourbon", "Small Batch 10yr"], 0),
      q("Why is the Piggyback Rye 96.56 proof?",
        ["A tribute to Dave Pickerell, born in 1956", "The legal minimum", "A random number", "The distillery's address"], 0),
      q("What is Snout to Tail's finish?",
        ["Two-Headed Toast barrels", "Sherry casks", "Port pipes", "Rum casks"], 0),
      q("Which bourbon is nearly all corn?",
        ["Piggyback 6yr Bourbon (97%)", "Snout to Tail", "Neither", "Both"], 0),
      q("What proof is the Small Batch Rye 10yr?",
        ["100 proof", "88 proof", "96.56 proof", "80 proof"], 0)
    ]
  };

  /* COCKTAILS · Mai Tai */
  const maitai = {
    id: "tc-2027-05-w4-cocktail",
    title: "Mai Tai: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Mai Tai",
        sections: [
          sec("The Build",
            "1 oz aged rum<br>1 oz overproof rum<br>½ oz orange curaçao<br>¼ oz orgeat<br>¾ oz fresh lime juice<br><br>Shaken with ice and strained over fresh ice in a rocks glass. Mint sprig and a spent lime shell. Orgeat is an almond syrup."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> amber, lush, garnished<br><b>Aroma:</b> mint, lime, almond<br><b>Texture:</b> rich, layered<br><b>Taste:</b> rum, nutty almond, citrus, balanced<br><b>Finish:</b> long, warm, tropical"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a rum drink with fruit juice.”<br><br><b>Painted:</b> “It's a real tiki classic: two kinds of rum, lime, orange liqueur and almond syrup. It's rich and layered, not sugary, and it tastes of rum and citrus.”",
            "A guest who wants a real tiki classic, rich and layered, not artificially sweet.", "Best for"),
          sec("The Story",
            "Created by Trader Vic in 1944. The name comes from the Tahitian exclamation “Maita'i roa a'e!”, meaning “out of this world, the best,” reportedly said by a guest tasting the first one.")
        ]
      }
    ],
    test: [
      q("What two kinds of rum are in a Mai Tai?",
        ["Aged and overproof", "White and spiced", "Dark and coconut", "Gold and flavored"], 0),
      q("What is orgeat?",
        ["An almond syrup", "A citrus liqueur", "A bitters", "A fruit juice"], 0),
      q("Who created the Mai Tai?",
        ["Trader Vic", "Don the Beachcomber", "Ernest Hemingway", "Harry Craddock"], 0),
      q("What does “Maita'i roa a'e” mean?",
        ["Out of this world, the best", "Cheers", "To the sea", "Sweet and strong"], 0)
    ]
  };

  /* APPETIZERS · Shellfish Tower: Pairing It */
  const tower = {
    id: "tc-2027-05-w4-tower",
    title: "Fire Grilled Shellfish Tower: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Tower",
        sections: [
          sec("Everything From the Fire",
            "A 1.5 lb whole Maine lobster, a pound of stone crab claw, 12 roasted oysters and 6 grilled head-on shrimp, all grilled and served hot, with a lemon wedge. Guests should eat it right away, so the butter doesn't solidify.",
            "“It's a tower of grilled shellfish: a whole Maine lobster, stone crab claws, a dozen roasted oysters and six head-on shrimp, all served hot.”", "Say it"),
          sec("Allergens",
            "Contains shellfish, dairy, citrus and gluten. The oysters aren't gluten free as served, but can be made gluten free.")
        ]
      },
      {
        title: "What Wine Works",
        sections: [
          sec("The Principle",
            "The shellfish are sweet, salty and buttery, so look for bubbles or crisp, mineral whites that handle butter and refresh the palate."),
          sec("By the Glass",
            "Telmont “Réserve Brut” Champagne: lemon cream, marzipan, apple galette. The list pairs the tower with it."),
          sec("By the Bottle",
            "Louis Michel & Fils Chablis “Vaillons,” a bone-dry, unoaked Chablis, and Diatom “Bar-M” Chardonnay, with Meyer lemon, citrus pith and wet sand.",
            "“I'd go with the Champagne by the glass. If you want a bottle, the Chablis or the Diatom are both crisp and mineral, which is what shellfish like.”", "Say it")
        ]
      }
    ],
    test: [
      q("What's in the tower?",
        ["Lobster, stone crab, 12 roasted oysters and 6 shrimp", "Only oysters", "Crab and shrimp", "Lobster and clams"], 0),
      q("How big is the lobster?",
        ["1.5 lbs", "5 lbs", "8 oz", "3 lbs"], 0),
      q("Why should guests eat it right away?",
        ["So the butter doesn't solidify", "It gets cold", "The shells soften", "The lemon fades"], 0),
      q("Which glass pour is listed?",
        ["Telmont “Réserve Brut”", "Stag's Leap", "Emmolo", "Caymus"], 0),
      q("What does Diatom “Bar-M” taste like?",
        ["Meyer lemon, citrus pith, wet sand", "Vanilla and oak", "Tropical fruit", "Red berries"], 0),
      q("Which wine style suits shellfish?",
        ["Bubbles or crisp mineral whites", "Big tannic reds", "Sweet wines", "Oaky Chardonnay"], 0)
    ]
  };

  /* ENTRÉES · Short Rib: Pairing It */
  const shortRib = {
    id: "tc-2027-05-w4-shortrib",
    title: "Grilled Bone-In Short Rib: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Dish",
        sections: [
          sec("Braised, Then Grilled",
            "The short rib is seasoned with salt and pepper and seared hard. Then vegetables and tomato paste go in, and it's braised covered for 3 hours until it falls apart. Then it's grilled until caramelized, glazed with the braising glaze, and served with chimichurri and garlic breadcrumbs.<br><br>The glaze is shallots, garlic, bay, thyme, red wine, red wine vinegar, carrots, celery, onion and tomato paste.",
            "“It's a bone-in short rib braised for three hours, then grilled until caramelized, with chimichurri and garlic breadcrumbs.”", "Say it")
        ]
      },
      {
        title: "What Wine Works",
        sections: [
          sec("The Principle",
            "Slow-cooked, rich and glazed with red wine, so it wants a red with ripe fruit, some structure and a little spice. Ours has chimichurri, so a wine with fresh fruit works."),
          sec("By the Glass",
            "Six pairings: Flowers Pinot Noir, Corazon del Sol, Markham, Austin Hope, Madame de Beaucaillou and Trefethen “Eshcol.”"),
          sec("By the Bottle",
            "The list pairs it with many Napa and Sonoma Cabernets, including Silver Oak, Joseph Phelps, Chimney Rock, Robert Mondavi, Caymus, Jordan, Faust and Opus One “Overture,” plus Bordeaux (Château de Pez), Piedmont (Gaja “Sito Moresco,” Enrico VI), Masi “Costasera” Amarone, Spain (Marqués de Riscal “Barón de Chirel,” Numanthia “Termes”), the Rhône (Jasmin Côte-Rôtie), Ridge “Geyserville,” and Chile's Domus Aurea."),
          sec("Allergens",
            "Contains garlic, onion, vinegar, alcohol and chili.")
        ]
      }
    ],
    test: [
      q("How long is the short rib braised?",
        ["3 hours", "30 minutes", "12 hours", "1 hour"], 0),
      q("What happens after braising?",
        ["It's grilled until caramelized and glazed", "It's fried", "It's smoked", "It's served as is"], 0),
      q("What comes with it?",
        ["Chimichurri and garlic breadcrumbs", "Béarnaise", "Truffle butter", "Mashed potato"], 0),
      q("How many by-the-glass pairings are listed?",
        ["Six", "One", "Three", "Ten"], 0),
      q("Which kind of wine suits it?",
        ["A red with ripe fruit, structure and spice", "A sweet white", "A sparkling rosé", "A light white"], 0),
      q("What is in the glaze besides vegetables?",
        ["Red wine, red wine vinegar and tomato paste", "Soy and mirin", "Cream and butter", "Honey and mustard"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Chef's Selection of Nigiri */
  const chefs = {
    id: "tc-2027-05-w4-chefsnigiri",
    title: "Chef's Selection of Nigiri: Letting the Chef Choose",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Whatever Is Best Today",
            "The Chef's Selection is the sushi chef's choice of the freshest nigiri of the day, each piece hand-pressed over seasoned rice and served with fresh grated wasabi. There's no menu inside the menu: the fish depends on what's best that day. This is the same idea as <b>omakase</b>, which means “I leave it to you.”",
            "“It's the chef's choice of the freshest nigiri today. You trust the chef, and each piece is hand-pressed and comes with fresh wasabi.”", "Say it")
        ]
      },
      {
        title: "At the Table",
        sections: [
          sec("What to Know",
            "The menu lists it with several piece counts, so confirm the current sizes with your manager before quoting one. Fish is the main allergen, and the dish can also include shellfish. The rice has vinegar, and the wasabi may contain mustard.",
            "Benton-Lane by the glass, Yoshi No Gawa “Winter Warrior” sake.", "Pairs with"),
          sec("Selling It",
            "It's ideal for a guest who doesn't know where to start, or who wants to try several fish. Mention the specific fish you know are on that day.")
        ]
      }
    ],
    test: [
      q("What is in the Chef's Selection?",
        ["The chef's choice of the freshest nigiri that day", "A fixed list of rolls", "Only salmon", "Only tuna"], 0),
      q("What comes with it?",
        ["Fresh grated wasabi", "Spicy mayo", "Eel sauce", "Caviar"], 0),
      q("What does omakase mean?",
        ["I leave it to you", "Chef's special", "Fresh fish", "Tasting menu"], 0),
      q("How is each piece made?",
        ["Hand-pressed over seasoned rice", "Rolled", "Fried", "Torched"], 0),
      q("Which allergen is the main one?",
        ["Fish", "Dairy", "Nuts", "Gluten"], 0),
      q("Which glass pours are paired?",
        ["Benton-Lane and Yoshi No Gawa “Winter Warrior”", "Caymus and Oberon", "Stag's Leap and Miraval", "Flowers and Markham"], 0)
    ]
  };

  return [wine, whistlepig, maitai, tower, shortRib, chefs];
})();
