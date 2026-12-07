// Prime 131 — Training Calendar: January 2027, Week 3 lessons.
// Loaded before training-2027-01.js, which links these to the calendar.

const TC_2027_01_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Chimney Rock / Stag's Leap Karia */
  const wine = {
    id: "tc-2027-01-w3-wine",
    title: "Chimney Rock & Stag's Leap “Karia”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Chimney Rock",
        sections: [
          sec("Bordeaux Dream, Napa Home",
            "Hack Wilson, a Pepsi executive, wanted to buy property in Bordeaux. He was advised that the Stags Leap District in Napa had similar qualities, so he and his wife Stella bought an estate there in 1980. It had an 18-hole golf course, half of which was turned into vineyard. The winery's Cape Dutch architecture came from buildings Hack saw while working in South Africa.<br><br>The Terlato family became partners in 2004, and winemaker Elizabeth Vianna has led the cellar since 2005. Stags Leap District is the area that beat top Bordeaux at the 1976 Judgment of Paris. This is 100% Cabernet Sauvignon: black cherry, cocoa powder, vanilla, toffee.<br><br><b>Say it:</b> “A Pepsi executive wanted a Bordeaux estate and ended up in Stags Leap, in a vineyard that used to be a golf course. It's from the district that beat Bordeaux in 1976. Black cherry and cocoa, supple tannins.”",
            "Ribeye, Short Rib, Ricotta Stuffed Mac & Cheese.", "Pairs with")
        ]
      },
      {
        title: "Stag's Leap Wine Cellars “Karia”",
        sections: [
          sec("Graceful in Greek",
            "Stag's Leap Wine Cellars was founded in 1970 on 40 acres in the Stags Leap District. Its 1973 Cabernet beat top Bordeaux in the 1976 Judgment of Paris, and it's widely considered one of Napa's first growths. Winemaker: Nicki Pruss.<br><br>KARIA is a Greek word for graceful, and that's the goal: Chardonnay from four cool, southern Napa vineyards, picked in the early morning, whole-cluster pressed, and aged partly in new French oak and partly in neutral barrels so it's textured but not oaky. White peach, orange blossom, a touch of crème brûlée, honeydew.<br><br><b>Say it:</b> “This winery's Cabernet beat the French in 1976. KARIA means ‘graceful’ in Greek, and the Chardonnay is exactly that: white peach, orange blossom, a hint of crème brûlée.”",
            "Jumbo Lump Mini Crab Cakes, Marinated Chicken, Grilled Asparagus.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What did Hack Wilson originally want to buy?",
        ["A property in Bordeaux", "A golf course", "A Napa hotel", "A winery in Italy"], 0),
      q("What was Chimney Rock's estate partly before it was a vineyard?",
        ["A golf course", "A farm", "A quarry", "A pasture"], 0),
      q("What does KARIA mean in Greek?",
        ["Graceful", "Golden", "Stone", "Stag"], 0),
      q("What happened at the 1976 Judgment of Paris?",
        ["Stags Leap District Cabernet beat top Bordeaux", "Napa lost to Burgundy", "Champagne won", "No Napa wines entered"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Bourbon: Allocated & Rare */
  const rare = {
    id: "tc-2027-01-w3-bourbon",
    title: "Bourbon: Allocated & Rare",
    category: "Bar",
    chapters: [
      {
        title: "Why These Are Hard to Find",
        sections: [
          sec("Allocation",
            "<b>Allocated</b> means the distillery sends a limited number of bottles to each market, so supply is small and demand is huge. Several of these bourbons are made at Buffalo Trace, and they come in two families.<br><br><b>Wheated</b> bourbons replace rye with wheat: soft, sweet, rounded. The Weller and Van Winkle family. <b>Antique Collection</b> bourbons are released once a year, uncut and unfiltered, often at barrel proof, meaning no water is added."),
        ]
      },
      {
        title: "The Wheated Family",
        sections: [
          sec("Weller Special Reserve",
            "The entry point to the Weller line. It uses the same wheated mash bill as Pappy Van Winkle, at a fraction of the price. No age statement. 45% ABV. <b>Tastes:</b> vanilla, caramel, floral, cinnamon. Soft."),
          sec("Weller C.Y.P.B.",
            "C.Y.P.B. stands for “Craft Your Perfect Bourbon.” In 2015, Buffalo Trace let more than 100,000 people vote online on the mash bill, warehouse location and proof. The winner: wheated, aged about 8 years on the top floors of the rickhouse, 95 proof. It was first released in 2018. <b>Tastes:</b> crème brûlée, toasted coconut, cooked berry, vanilla."),
          sec("Van Winkle 10yr & 12yr",
            "Every Van Winkle barrel starts as Buffalo Trace's wheated mash bill, the same base as Weller. The Van Winkle family's tasters pick which barrels earn the name. Strictly, “Pappy” means the 15, 20 and 23 year bottles. The 10 is called Old Rip Van Winkle, bottled at 107 proof (53.5% ABV): caramel-nut fudge, toasted pecan, dried fruit. The 12, sometimes labeled “Lot B,” is two years older, at a gentler 90.4 proof (45.2% ABV): vanilla, dried cherry, toasted oak."),
          sec("William Larue Weller",
            "The barrel-proof, uncut and unfiltered member of the Antique Collection, on the wheated recipe. Named for a 19th-century pioneer of wheated bourbon, who was one of the first to make whiskey without any rye. Aged well over a decade. <b>Tastes:</b> vanilla, ripe fruit, oak, with serious intensity.")
        ]
      },
      {
        title: "The Antique Collection",
        sections: [
          sec("George T. Stagg",
            "Created in 2002 because a fan asked for a well-aged, barrel-strength bourbon. Buffalo Trace's low-rye Mash Bill #1 (about 75% corn, 17% barley, 8% rye), aged around 15 years or more. Uncut and unfiltered, often above 130 proof, so the strength changes every year. Named for a real 19th-century whiskey salesman who rose to run the distillery that became Buffalo Trace. <b>Tastes:</b> dark chocolate, leather, baking spice."),
          sec("Eagle Rare 17yr",
            "The same mash bill as Stagg, aged 17 years, but the only Antique Collection bourbon that is not barrel proof. It's bottled at a fixed, moderate proof, so it's about age and balance, not raw power. 45% ABV. <b>Tastes:</b> tobacco, chocolate-covered cherry, cinnamon, toffee.")
        ]
      }
    ],
    test: [
      q("What does allocated mean?",
        ["The distillery sends a limited number of bottles to each market", "It's sold only in one state", "It's aged on a ship", "It's bottled at 80 proof"], 0),
      q("What does a wheated bourbon use in place of rye?",
        ["Wheat", "Barley only", "Oats", "Rice"], 0),
      q("What does C.Y.P.B. stand for?",
        ["Craft Your Perfect Bourbon", "Charred Young Premium Bourbon", "Casked Yearly Pure Barrel", "Classic Yellow Pot Batch"], 0),
      q("What do Weller Special Reserve and Pappy Van Winkle have in common?",
        ["The same wheated mash bill", "The same age", "The same proof", "The same barrel"], 0),
      q("What bottles are properly called “Pappy”?",
        ["The 15, 20 and 23 year", "The 10 year only", "The 12 year only", "All of them"], 0),
      q("Which Antique Collection bourbon was created in 2002 at a fan's request?",
        ["George T. Stagg", "Eagle Rare 17", "William Larue Weller", "Blanton's"], 0),
      q("Which Antique Collection bourbon is NOT barrel proof?",
        ["Eagle Rare 17yr", "George T. Stagg", "William Larue Weller", "All of them are"], 0),
      q("What does barrel proof mean?",
        ["No water is added before bottling", "It is aged in a proof house", "It is filtered twice", "It is 80 proof"], 0)
    ]
  };

  /* COCKTAILS · Jade in the Shade */
  const jade = {
    id: "tc-2027-01-w3-cocktail",
    title: "Jade in the Shade: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Jade in the Shade",
        sections: [
          sec("The Build",
            "2 oz Roku gin<br>1.5 oz mint matcha syrup (house prep)<br>1 oz lime juice<br><br>Shaken with ice and strained into a coupe. Garnished with a mint leaf and matcha chocolate shavings.<br><br>The syrup is made in house by whisking mint syrup with high-grade matcha powder. Matcha is powdered green tea, central to the Japanese tea ceremony for centuries. Roku is a Japanese gin made with six Japanese botanicals, including cherry blossom and yuzu."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> vivid green, silky, frosted<br><b>Aroma:</b> fresh mint, green tea, lime<br><b>Texture:</b> velvety, smooth, cool<br><b>Taste:</b> grassy, minty, tart, subtly sweet<br><b>Finish:</b> clean, herbal, lingering green tea"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a green gin drink.”<br><br><b>Painted:</b> “It's a gimlet with a Japanese accent: Roku gin, lime and a house mint-matcha syrup, shaken cold and served in a coupe with matcha chocolate on top. It's fresh, minty and grassy, and it's not too sweet.”",
            "A guest who wants something visually striking and less sweet than a typical shaken cocktail.", "Best for"),
          sec("The Gimlet",
            "Gin, lime and a sweetener is a gimlet, a classic that's been around for over a century. Jade in the Shade swaps the plain sweetener for mint and matcha, and uses a Japanese gin.")
        ]
      }
    ],
    test: [
      q("Which gin is in the Jade in the Shade?",
        ["Roku", "Hendrick's", "Bombay Sapphire", "Tanqueray"], 0),
      q("What is matcha?",
        ["Powdered green tea", "A type of mint", "A Japanese citrus", "A rice liqueur"], 0),
      q("What glass does it come in?",
        ["Coupe", "Martini", "Highball", "Rocks"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's green.”", "“It's a gin drink.”", "“Roku gin, lime and a house mint-matcha syrup, shaken cold. Fresh, minty, grassy and not too sweet.”", "“It's popular.”"], 2)
    ]
  };

  /* APPETIZERS · Prime 131 Roll */
  const roll = {
    id: "tc-2027-01-w3-roll",
    title: "The Prime 131 Roll: Our Signature on a Plate",
    category: "Food",
    chapters: [
      {
        title: "What's in It",
        sections: [
          sec("The Signature Roll",
            "The Prime 131 Roll is our namesake roll. Inside: shrimp tempura, seared foie gras, avocado and shiso. On top: sliced A5 Japanese wagyu, seared to medium rare. Finished with yuzu aioli and eel sauce.<br><br><b>Shiso</b> is a Japanese herb, a bit like mint. <b>Foie gras</b> is duck or goose liver, seared here for richness. <b>A5 wagyu</b> is the highest grade of Japanese beef, with the finest marbling.",
            "“It's our signature roll: tempura shrimp and seared foie gras inside, topped with A5 Japanese wagyu.”", "Say it")
        ]
      },
      {
        title: "How We Make It",
        sections: [
          sec("The Build",
            "Seasoned sushi rice is spread on nori and filled with shrimp tempura, seared foie gras, avocado and shiso, then rolled. The sliced A5 wagyu goes on top, and the roll is cut into 8 equal pieces. The wagyu is seared to medium rare."),
          sec("The Sauces",
            "<b>Yuzu aioli:</b> mayo, ponzu, rice vinegar, salt, lemon juice, yuzu kosho and garlic confit. Yuzu kosho is a Japanese paste of yuzu zest, chili and salt. <b>Eel sauce:</b> a sweet, glossy, soy-based glaze.<br><br>Crunchy, rich, sweet and a little citrusy.<br><br>Contains shellfish, fish, eggs, gluten and soy, plus garlic, citrus, vinegar and alcohol. Confirm any allergy with the kitchen."),
          sec("Say It at the Table",
            "“It's our signature roll: crispy shrimp tempura, seared foie gras, avocado and shiso inside, topped with A5 Japanese wagyu, with a yuzu aioli and sweet eel sauce.”")
        ]
      }
    ],
    test: [
      q("What is on top of the Prime 131 Roll?",
        ["Sliced A5 wagyu", "Salmon", "Tuna", "Crab"], 0),
      q("What is inside besides shrimp tempura and avocado?",
        ["Seared foie gras and shiso", "Cream cheese", "Cucumber and crab", "Mango"], 0),
      q("How many pieces is the roll cut into?",
        ["8", "4", "12", "6"], 0),
      q("What is yuzu kosho?",
        ["A paste of yuzu zest, chili and salt", "A soy glaze", "A kind of rice", "A seaweed"], 0),
      q("How is the wagyu cooked?",
        ["Seared to medium rare", "Fried", "Raw", "Boiled"], 0),
      q("What is shiso?",
        ["A Japanese herb", "A fish", "A pepper", "A sauce"], 0)
    ]
  };

  /* ENTRÉES · 8oz Filet */
  const filet = {
    id: "tc-2027-01-w3-filet",
    title: "The 8oz Filet: The Most Tender Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Tenderloin",
            "The filet is the tenderloin, a long muscle that sits along the backbone and does very little work. Because it's barely used, it's the most tender cut on the cow. It's also lean, with a mild, delicate flavor. That's why we finish it with rich, flavorful toppings.<br><br>It's on the Classics side of our steak list.",
            "“The filet is the most tender cut. It's a muscle that barely does any work, so it's mild and buttery.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Live Wood Fire",
            "The 8 oz filet is seasoned with salt and pepper and cooked over a live wood fire to the guest's temperature. The guest picks the wood: <b>post oak, pecan or bourbon wood</b>. Each gives a different kind of smoke."),
          sec("The Finish",
            "Right before serving, it's brushed with rendered A5 wagyu fat and served with garlic confit on the side. Garlic confit is garlic slowly cooked in oil until soft, sweet and spreadable.<br><br>Lean steak, rich fat, soft garlic.",
            "Oberon.", "Pairs with"),
          sec("Say It at the Table",
            "“The filet is the most tender cut we have. We cook it over live wood, your choice of post oak, pecan or bourbon wood, then brush it with A5 wagyu fat for richness. It comes with soft roasted garlic.”")
        ]
      }
    ],
    test: [
      q("Which muscle is the filet?",
        ["The tenderloin", "The rib", "The shoulder", "The flank"], 0),
      q("Why is the filet so tender?",
        ["The muscle does very little work", "It's marbled like Wagyu", "It's aged for a year", "It's pounded"], 0),
      q("Which woods can the guest choose?",
        ["Post oak, pecan or bourbon wood", "Mesquite or hickory", "Oak or cherry", "Charcoal only"], 0),
      q("What is brushed on right before serving?",
        ["Rendered A5 wagyu fat", "Butter and herbs", "Soy glaze", "Olive oil"], 0),
      q("What is garlic confit?",
        ["Garlic slowly cooked in oil until soft", "Raw garlic paste", "Fried garlic chips", "Pickled garlic"], 0),
      q("What size is this filet?",
        ["8 oz", "12 oz", "16 oz", "4 oz"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Hotate */
  const hotate = {
    id: "tc-2027-01-w3-hotate",
    title: "Hotate: The Scallop That Raises a Sail",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Name From the Sea",
            "Hotate is sea scallop, pronounced hoh-TAH-teh. The name comes from Japanese words meaning “raise a sail.” An old belief held that scallops sailed across the ocean floor with one shell open like a sail.<br><br>The part we eat is the adductor muscle, the strong muscle that opens and closes the shell.",
            "“Hotate means ‘raise a sail.’ People used to believe scallops sailed across the sea floor with one shell open.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("Tender and Sweet",
            "Sea scallop is plump and ultra-soft, with a clean ocean sweetness. Sliced to order and served raw as sashimi or pressed nigiri-style over rice, sometimes finished with a light sear.<br><br>Contains shellfish."),
          sec("Say It at the Table",
            "“Hotate is sea scallop: soft, plump and naturally sweet. We slice it raw, as sashimi or nigiri, and sometimes give it a light sear.”")
        ]
      }
    ],
    test: [
      q("What is hotate?",
        ["Sea scallop", "Sea urchin", "Octopus", "Squid"], 0),
      q("What does the name mean?",
        ["Raise a sail", "Pearl of the sea", "Soft shell", "Golden coin"], 0),
      q("What part of the scallop is eaten?",
        ["The adductor muscle", "The shell", "The roe sac", "The tail"], 0),
      q("How is it served?",
        ["Raw as sashimi or nigiri, sometimes lightly seared", "Deep fried", "Boiled", "Braised"], 0),
      q("What does it taste like?",
        ["Clean and sweet", "Smoky", "Sour", "Fishy and strong"], 0),
      q("Which allergen is in the dish?",
        ["Shellfish", "Nuts", "Dairy", "Gluten"], 0)
    ]
  };

  return [wine, rare, jade, roll, filet, hotate];
})();
