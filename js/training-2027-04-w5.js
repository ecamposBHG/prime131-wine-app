// Prime 131 — Training Calendar: April 2027, Week 5 lessons.
// Loaded before training-2027-04.js, which links these to the calendar.

const TC_2027_04_W5 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Enrico VI / Rieslingfreak */
  const wine = {
    id: "tc-2027-04-w5-wine",
    title: "Cordero di Montezemolo “Enrico VI” & Rieslingfreak: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Cordero di Montezemolo “Enrico VI”",
        sections: [
          sec("A Name That Counts Children",
            "The Cordero di Montezemolo family's winemaking roots in Piedmont go back to 1340, one of the oldest documented wine families in the region. In the early 1970s they coined the name “Enrico VI” to honor the birth of their sixth child, Enrico, and the 1965 purchase of the Villero vineyard at the same time.<br><br>It's 100% Nebbiolo from a single 2.2-hectare, iron-rich parcel in the Villero cru of Castiglione Falletto, outside the family's main La Morra holdings. That gives a cooler, more “masculine” Barolo than their others. Liqueur-soaked cherry, blackberry, violet.<br><br><b>Say it:</b> “The family has made wine in Piedmont since 1340. The name honors their sixth child, Enrico, and the vineyard they bought. It's a single-vineyard Barolo: cherry, blackberry and violet.”",
            "18oz American Ribeye, Short Rib, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Rieslingfreak “No. 2 – Polish Hill”",
        sections: [
          sec("A Producer Obsessed With One Grape",
            "John Hughes makes only Riesling. Polish Hill River, in Clare Valley, South Australia, has vines first planted in 1981 by Max Schubert, the creator of Penfolds Grange.<br><br>Hughes numbers every wine to encode its region and style, and only releases a wine in vintages he thinks are worthy. He uses a gentle “spin and drain” method instead of pressing, with no skin contact, a technique he studied from German Riesling producers. The style is precise and dry. Lime, green apple, jasmine.<br><br><b>Say it:</b> “It's from a producer who only makes Riesling, in a vineyard first planted by the man who created Penfolds Grange. It's dry and precise: lime, green apple and jasmine.”",
            "East Coast Oysters, Yellowtail Carpaccio, Hamachi.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How did “Enrico VI” get its name?",
        ["The sixth child, Enrico, and the vineyard purchase", "A medieval king", "A Roman emperor", "A winery in Rome"], 0),
      q("Which grape is Enrico VI?",
        ["Nebbiolo", "Sangiovese", "Barbera", "Corvina"], 0),
      q("Who first planted the Polish Hill vineyard?",
        ["Max Schubert, creator of Penfolds Grange", "John Hughes", "Eben Sadie", "Josh Jensen"], 0),
      q("What does Rieslingfreak make?",
        ["Only Riesling", "Only Shiraz", "Red blends", "Sparkling"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Port & Dessert Wines */
  const port = {
    id: "tc-2027-04-w5-port",
    title: "Port & Dessert Wines",
    category: "Bar",
    chapters: [
      {
        title: "Two Ways to Be Sweet",
        sections: [
          sec("Fortified: Port",
            "Port comes from the Douro Valley in Portugal. A grape spirit is added to the fermenting wine, which stops the fermentation and leaves natural sugar behind, while raising the alcohol. Two styles on our list: <b>Tawny</b>, aged in barrel for years until nutty and caramel-like, and <b>Ruby</b>, a fruitier style."),
          sec("Noble Rot",
            "Some dessert wines are sweet because of <i>Botrytis</i>, called noble rot, a mold that dries the grapes on the vine and concentrates the sugar. Kracher's wines come from Burgenland, Austria, where fog from Lake Neusiedl encourages it. This is the same effect that makes Sauternes in France.")
        ]
      },
      {
        title: "On Our List",
        sections: [
          sec("Kracher “Beerenauslese Cuvée”",
            "Chardonnay and Welschriesling, from Weinlaubenhof Kracher in Burgenland, Austria. Many guests' first taste of a sweet wine style they've only heard of through Sauternes. <b>Tastes:</b> dried apricot, honey, orange peel, botrytis spice."),
          sec("Sandeman 20-Year-Old Tawny",
            "Douro Valley, Vila Nova de Gaia. Founded in 1790. A blend of Tawny Ports aged between 15 and 40 years, balanced to a consistent 20-year-old character. Touriga Nacional, Touriga Franca, Tinta Roriz and Tinta Barroca. <b>Tastes:</b> dried fig, toasted almond, caramel, toffee."),
          sec("Warre's “Warrior Reserve”",
            "Douro Valley. Generally considered the oldest Port house still operating, with trade back to the 1670s. “Warrior” has marked its finest reserve casks since the 1750s. A Reserve Ruby style: bigger and more fruit-forward than the Tawny. <b>Tastes:</b> blackberry, plum, dark chocolate, baking spice."),
          sec("Selling Dessert Wine",
            "Offer it as the last course, in a small pour. Lead with the flavor, not the sweetness: “dried fig and toasted almond,” “blackberry and dark chocolate,” “apricot and honey.”")
        ]
      }
    ],
    test: [
      q("What happens when spirit is added to fermenting Port?",
        ["Fermentation stops and sugar remains", "It turns to vinegar", "It becomes dry", "It becomes sparkling"], 0),
      q("Where does Port come from?",
        ["The Douro Valley, Portugal", "Jerez, Spain", "Sicily", "Bordeaux"], 0),
      q("What is noble rot?",
        ["A mold that concentrates sugar in grapes", "A wine fault", "A barrel disease", "A frost"], 0),
      q("Where is Kracher?",
        ["Burgenland, Austria", "Sauternes, France", "Tokaj, Hungary", "Mosel, Germany"], 0),
      q("How old are the Ports in the Sandeman 20?",
        ["Between 15 and 40 years", "20 years exactly", "5 years", "50 years"], 0),
      q("Which port house is the oldest still operating?",
        ["Warre's", "Sandeman", "Taylor's", "Graham's"], 0),
      q("Which Port is more fruit-forward?",
        ["Warre's Warrior Reserve", "Sandeman 20 Tawny", "Both the same", "Neither"], 0),
      q("How should you describe a dessert wine?",
        ["Lead with flavor, such as dried fig and almond", "Say it's very sweet", "Say it's strong", "Say it's expensive"], 0)
    ]
  };

  /* COCKTAILS · Mint Julep */
  const julep = {
    id: "tc-2027-04-w5-cocktail",
    title: "Mint Julep: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Mint Julep",
        sections: [
          sec("The Build",
            "2½ oz bourbon<br>½ oz simple syrup<br>8 to 10 fresh mint leaves<br><br>The mint is gently muddled with the syrup, then bourbon and crushed ice are built in a julep tin. Garnished with a mint bouquet, with powdered sugar if you like."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> frosty, green, silver cup<br><b>Aroma:</b> fresh mint, bourbon, vanilla<br><b>Texture:</b> icy, crushed<br><b>Taste:</b> minty, sweet, oaky<br><b>Finish:</b> cool, clean, warm bourbon"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a bourbon and mint drink.”<br><br><b>Painted:</b> “It's the Kentucky Derby classic: bourbon, fresh mint and sugar over crushed ice in a frosty silver cup. It's cool, minty and sweet, with the warmth of whiskey underneath.”",
            "Warm-weather sipping for a guest who wants something refreshing but still whiskey-forward.", "Best for"),
          sec("The Derby",
            "It's the official drink of the Kentucky Derby. Over 120,000 are served at Churchill Downs across Derby weekend alone.")
        ]
      }
    ],
    test: [
      q("What is the base spirit?",
        ["Bourbon", "Rum", "Gin", "Vodka"], 0),
      q("What is it served in?",
        ["A julep tin", "A coupe", "A copper mug", "A flute"], 0),
      q("What is the ice?",
        ["Crushed", "A single large cube", "None", "Spheres"], 0),
      q("Which event is it tied to?",
        ["The Kentucky Derby", "The Super Bowl", "The Masters", "The Preakness only"], 0)
    ]
  };

  /* APPETIZERS · Crab Cakes: Selling It */
  const crab = {
    id: "tc-2027-04-w5-crab",
    title: "Jumbo Lump Mini Crab Cakes: Selling It",
    category: "Food",
    chapters: [
      {
        title: "What to Say",
        sections: [
          sec("The Pitch",
            "Five mini crab cakes, 4 oz total, fried golden, on spicy mayo with a frisée salad dressed in honey-lime. They're made with Maryland crab, and the classic Maryland spice is Old Bay, a seasoning blend created in Baltimore in 1939 by Gustav Brunn.<br><br>The spicy mayo is the twist: Japanese mayo with shichimi togarashi (seven spice), sesame oil, chili oil, ponzu and yuzu juice.",
            "“Five little crab cakes made with Maryland crab and Old Bay, fried golden, with a Japanese spicy mayo and a crisp honey-lime salad.”", "Say it")
        ]
      },
      {
        title: "On the Plate",
        sections: [
          sec("The Pieces",
            "<b>Crab cake mix:</b> Maryland crab, mayo, Old Bay, lemon juice and zest, egg, panko and chives. <b>Frisée salad:</b> lime-honey dressing and chives. <b>Dressing:</b> lime juice, honey, salt and oil."),
          sec("Allergens",
            "Contains shellfish, eggs, citrus, gluten, onion and chili.")
        ]
      },
      {
        title: "Pairing It",
        sections: [
          sec("Whites and Bubbles",
            "Fried and rich, with a bright salad: look for acidity and bubbles. By the bottle, the list pairs it with Champagne: Charles Heidsieck, Lallier Série R, Nicolas Feuillatte Rosé, Pol Roger Rosé and Telmont; with Graham Beck Brut Rosé; and with whites such as Duckhorn North Coast Sauvignon Blanc, Cambria “Katherine's Vineyard,” Stag's Leap “Karia,” Cakebread, Hartford Court, Sonoma-Cutrer “Les Pierres,” Girardin Rully, Billaud-Simon Vaillons, Mount Fishtail, M. Chapoutier “Belleruche” and Miraval.")
        ]
      }
    ],
    test: [
      q("How many crab cakes come on the plate?",
        ["Five", "Two", "Three", "Eight"], 0),
      q("What crab is used?",
        ["Maryland crab", "Alaskan king", "Dungeness", "Blue crab from Texas"], 0),
      q("Which spice blend is in the mix?",
        ["Old Bay", "Cajun", "Togarashi", "Jerk"], 0),
      q("What makes the spicy mayo Japanese?",
        ["Shichimi togarashi, ponzu and yuzu", "Sriracha only", "Wasabi", "Miso"], 0),
      q("What is the salad?",
        ["Frisée with honey-lime dressing", "Arugula", "Caesar", "Cucumber"], 0),
      q("What kind of wine works best?",
        ["High acidity and bubbles", "Heavy oaked red", "Sweet dessert wine", "Tannic red"], 0)
    ]
  };

  /* ENTRÉES · Prime Board (Monday Steak Night) */
  const board = {
    id: "tc-2027-04-w5-primeboard",
    title: "The Prime Board: Monday Steak Night",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Steak Night, Shared",
            "Steak Night is our Monday menu. The star is the Prime Board, built to share. It's a 32 oz Australian Tomahawk and a 16 oz Prime NY Strip, served together and shared by up to four people. That's two different steaks: the Tomahawk is Australian Wagyu, and the strip is USDA Prime.",
            "“It's our Monday sharing steak: a 32-ounce Wagyu Tomahawk and a 16-ounce Prime NY Strip, for up to four people.”", "Say it")
        ]
      },
      {
        title: "What Comes With It",
        sections: [
          sec("The Whole Table",
            "The board comes with 4 house salads (our chopped salad), grilled sourdough bread, and 4 sides, chosen from French fries with spicy aioli, ricotta stuffed mac and cheese, or grilled asparagus."),
          sec("The Two Steaks",
            "<b>The Tomahawk:</b> 9+ Australian Wagyu from Sher. The cattle are pasture fed until 18 months, then grain fed for 400+ days. Sher Wagyu is all natural, hormone and antibiotic free. Nick and Vicki Sher calved the first purebred Wagyu embryo calf in Australia on February 11, 1992. The herd is based in Ballan, central Victoria.<br><b>The NY strip:</b> 16 oz USDA Prime, the highest grade."),
          sec("How They're Cooked",
            "Both are seasoned with salt and pepper and cooked on the wood-fire grill to the guest's temperature. The guest chooses post oak, pecan or bourbon wood. Both are brushed with rendered A5 wagyu fat and come with garlic confit."),
          sec("Other Steak Night Items",
            "The Monday menu also has steak dinners (skirt, filet, strip, Wagyu filet, ribeye), the Prime 131 Burger, Salt Grilled Branzino and Marinated Baby Chicken, plus the dessert choices Skillet Fudge and Basque Cheesecake.")
        ]
      }
    ],
    test: [
      q("Which two steaks are on the Prime Board?",
        ["32 oz Australian Tomahawk and 16 oz Prime NY Strip", "Two filets", "Ribeye and skirt", "Porterhouse and filet"], 0),
      q("How many people does it serve?",
        ["Up to four", "Two", "Six", "Eight"], 0),
      q("What comes with the board?",
        ["4 house salads, grilled sourdough and 4 sides", "Only fries", "Only salad", "Caviar"], 0),
      q("Which side choices are offered?",
        ["Fries, ricotta mac and cheese, or grilled asparagus", "Creamed spinach only", "Mashed potato only", "Mushrooms only"], 0),
      q("How are the Sher cattle fed?",
        ["Pasture to 18 months, then grain for 400+ days", "Only grass", "Only grain", "Only corn silage"], 0),
      q("Which night is Steak Night?",
        ["Monday", "Friday", "Sunday", "Wednesday"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Chutoro */
  const chutoro = {
    id: "tc-2027-04-w5-chutoro",
    title: "Chutoro: The Best of Both Worlds",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("Between Lean and Fatty",
            "Chutoro (choo-TOH-roh) means medium fatty tuna. It's cut from the side of the fish, between the lean back (akami) and the ultra-fatty belly (otoro). So it balances richness and leanness: velvety, slightly buttery, with a subtle acidity.<br><br>It's the middle step in our tuna ladder: akami, chutoro, otoro.",
            "“Chutoro is the middle cut of bluefin: not as lean as akami, not as rich as otoro. It's velvety and buttery.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Sashimi or Nigiri",
            "Sliced to order and served raw, as sashimi or pressed nigiri-style over seasoned rice with a touch of wasabi. Contains fish.",
            "A guest who can't choose between lean and fatty tuna.", "Best for")
        ]
      }
    ],
    test: [
      q("What does chutoro mean?",
        ["Medium fatty tuna", "Lean tuna", "Fatty tuna", "Tuna belly"], 0),
      q("Where does it come from on the fish?",
        ["Between the lean back and the fatty belly", "The tail", "The head", "The cheek"], 0),
      q("How does it compare to akami?",
        ["Richer and fattier", "Leaner", "The same", "Smokier"], 0),
      q("How does it compare to otoro?",
        ["Less fatty", "Fattier", "The same", "Sweeter"], 0),
      q("How is it served?",
        ["Raw, as sashimi or nigiri", "Seared", "Fried", "Cured"], 0),
      q("How would you describe the texture?",
        ["Velvety and slightly buttery", "Crunchy", "Chewy", "Dry"], 0)
    ]
  };

  return [wine, port, julep, crab, board, chutoro];
})();
