// Prime 131 — Training Calendar: June 2027, Week 3 lessons.
// Loaded before training-2027-06.js, which links these to the calendar.

const TC_2027_06_W3 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Numanthia "Termes" / Saget "La Petite Perrière" */
  const wine = {
    id: "tc-2027-06-w3-wine",
    title: "Numanthia “Termes” & Saget “La Petite Perrière”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Numanthia “Termes”",
        sections: [
          sec("A City That Wouldn't Surrender",
            "Numanthia is named for the ancient Celtiberian city of Numancia, whose residents resisted a 20-year Roman siege before choosing death over surrender, in 134 BC. The winery is in Toro, Spain, owned by LVMH.<br><br>Termes is 100% Tinta de Toro, a local, more powerful expression of Tempranillo, from vines more than 30 years old, with some on the estate well past a century. Many are ungrafted, on their own original rootstock, a rarity after the phylloxera epidemic. Toro's harsh winters, scorching summers and sandy, rocky soils force roots down as deep as five meters. Cherries in alcohol, fresh fig, raspberry.<br><br><b>Say it:</b> “It's a powerful Spanish red from ancient, ungrafted vines: cherries in alcohol, fresh fig and raspberry. The winery is named for a city that fought Rome for 20 years.”",
            "18oz American Ribeye, Grilled Bone-in Short Rib, Australian Tomahawk.", "Pairs with")
        ]
      },
      {
        title: "Saget “La Petite Perrière”",
        sections: [
          sec("Nine Generations in the Loire",
            "The Saget family has made wine in the Loire Valley since 1790, nine generations, starting in Pouilly-sur-Loire. Brothers Arnaud and Laurent Saget lead it today: Arnaud runs the business side and Laurent oversees the winemaking. It's the best-selling imported French Sauvignon Blanc in the United States.<br><br>It's released as Vin de France, which let the family blend Loire fruit with fruit from the south of France, balancing the north's freshness against the south's ripeness. Ripe melon, citrus, tropical fruit.<br><br><b>Say it:</b> “It's an easy French Sauvignon Blanc from a family that's been making wine in the Loire since 1790: ripe melon, citrus and a little tropical fruit.”",
            "Edamame, Fried Shishitos, Prime 131 Chopped Salad.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What is Numanthia named after?",
        ["An ancient city that resisted Rome", "A Spanish king", "A river in Toro", "A grape"], 0),
      q("What grape is Termes?",
        ["Tinta de Toro (Tempranillo)", "Garnacha", "Mencía", "Monastrell"], 0),
      q("Since when has the Saget family made wine in the Loire?",
        ["1790", "1890", "1950", "1990"], 0),
      q("Why is La Petite Perrière released as Vin de France?",
        ["It lets the family blend Loire fruit with fruit from the south", "It's from Burgundy", "It's a sparkling wine", "It's from Bordeaux"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Rémy Martin 1738 vs XO */
  const remy = {
    id: "tc-2027-06-w3-remy",
    title: "Rémy Martin 1738 vs. XO: Choosing Between Them",
    category: "Bar",
    chapters: [
      {
        title: "Side by Side",
        sections: [
          sec("1738 Accord Royal",
            "First blended in 1997 by cellar master Georges Clot. A blend of over 240 eaux-de-vie aged 4 to 20 years, for an average tasting age around 12 years. Fine Champagne: 65% Grande Champagne, 35% Petite Champagne. Long, gentle barrel toasting gives it extra smoothness and a toasted-bread character. It sits between VSOP and XO in the Rémy Martin range. <b>Tastes:</b> ripe apricot, toasted bread, butterscotch, baking spice."),
          sec("XO",
            "Rémy Martin's signature Cellar Master blend. Over 400 eaux-de-vie, some aged more than 37 years, roughly 85% Grande Champagne and 15% Petite Champagne. It has the distinctive rancio character and a long finish, and it's the bottle just under the ultra-prestige Louis XIII. It's an allocated bottle. <b>Tastes:</b> ripe plum, candied orange, roasted cocoa, hazelnut."),
          sec("Telling Them Apart",
            "<b>More eaux-de-vie, older:</b> XO (400+, some over 37 years) vs. 1738 (240+, 4 to 20 years).<br><b>More Grande Champagne:</b> XO (about 85%) vs. 1738 (65%).<br><b>Fruit and toast:</b> 1738, apricot and butterscotch.<br><b>Dark, rich and long:</b> XO, plum and cocoa.")
        ]
      },
      {
        title: "Offering Them",
        sections: [
          sec("How to Sell It",
            "1738 is the step up from VSOP without reaching XO. XO is the statement pour for a guest who wants the signature blend of the house. Both are 40% ABV. The 1738 is named for the royal warrant King Louis XV gave Rémy Martin to plant new vineyards.")
        ]
      }
    ],
    test: [
      q("How many eaux-de-vie are in Rémy Martin XO?",
        ["Over 400", "Over 240", "About 50", "Exactly 100"], 0),
      q("How many are in 1738?",
        ["Over 240", "Over 400", "About 100", "Exactly 12"], 0),
      q("Which has more Grande Champagne?",
        ["XO (about 85%)", "1738 (65%)", "They're equal", "Neither uses it"], 0),
      q("What does “Fine Champagne” mean on these labels?",
        ["A blend of Grande and Petite Champagne crus", "Sparkling cognac", "A 15-year age", "A grape variety"], 0),
      q("Who first blended 1738 in 1997?",
        ["Cellar master Georges Clot", "Maurice Fillioux", "Colin Scott", "Dave Pickerell"], 0),
      q("What is the age range of eaux-de-vie in 1738?",
        ["4 to 20 years", "2 to 4 years", "30 to 40 years", "10 years only"], 0),
      q("Which tastes of ripe apricot, toasted bread and butterscotch?",
        ["1738", "XO", "Both equally", "Neither"], 0),
      q("Which sits directly below Louis XIII?",
        ["XO", "1738", "VSOP", "VS"], 0)
    ]
  };

  /* COCKTAILS · Between the Sheets */
  const sheets = {
    id: "tc-2027-06-w3-cocktail",
    title: "Between the Sheets: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling Between the Sheets",
        sections: [
          sec("The Build",
            "¾ oz cognac<br>¾ oz white rum<br>¾ oz orange liqueur<br>¾ oz fresh lemon juice<br><br>Shaken with ice and strained into a chilled coupe. Garnished with a lemon twist."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> coupe, lemon twist<br><b>Aroma:</b> citrus, orange<br><b>Texture:</b> crisp, smooth<br><b>Taste:</b> bright, citrusy, oaky, rum and cognac<br><b>Finish:</b> clean, citrus"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's cognac and rum with lemon.”<br><br><b>Painted:</b> “It's cognac and white rum with orange liqueur and fresh lemon, shaken cold. It's bright, citrusy and a little playful.”",
            "A Sidecar fan who wants something a little lighter and more playful.", "Best for"),
          sec("The Story",
            "A close cousin of the Sidecar, essentially splitting the base spirit between cognac and rum. Its suggestive name dates back to the 1930s.")
        ]
      }
    ],
    test: [
      q("Which two spirits are in a Between the Sheets?",
        ["Cognac and white rum", "Gin and vodka", "Bourbon and rye", "Tequila and mezcal"], 0),
      q("Which classic is it a cousin of?",
        ["The Sidecar", "The Manhattan", "The Negroni", "The Mojito"], 0),
      q("When does its name date to?",
        ["The 1930s", "The 1990s", "The 1800s", "2008"], 0),
      q("Which guest would you suggest it to?",
        ["A Sidecar fan who wants something lighter and more playful", "Someone who wants a smoky drink", "Someone who wants a creamy drink", "Someone who wants a beer"], 0)
    ]
  };

  /* APPETIZERS · Smoked Clam Chowder: Pairing It */
  const chowder = {
    id: "tc-2027-06-w3-chowder",
    title: "Smoked Clam Chowder: Pairing It",
    category: "Food",
    chapters: [
      {
        title: "The Soup",
        sections: [
          sec("What's In It",
            "A cream-based chowder built on leeks, celery, onion and garlic cooked in olive oil and butter, then flour, white wine, heavy cream, clam juice, clams and smoked pork hock, with bay leaf and aleppo pepper. It's garnished with bacon bits, crispy potato, celery leaves and chili oil.<br><br>Service note: don't split the soup when taking the order.",
            "“It's a creamy clam chowder with smoked pork hock, topped with bacon, crispy potato and chili oil.”", "Say it")
        ]
      },
      {
        title: "What Wine Works",
        sections: [
          sec("Cream and Smoke",
            "The soup is creamy and smoky, so choose a wine with enough freshness to cut through the cream."),
          sec("By the Glass",
            "Domaine de la Chezatte Sancerre."),
          sec("By the Bottle",
            "Hartford Court Chardonnay, listed with the chowder. It's a fruit-forward Russian River Chardonnay with white flowers, citrus oil and nectarine, barrel-fermented in French oak with weekly lees stirring, from fruit harvested entirely at night."),
          sec("Allergens",
            "Contains shellfish, dairy, gluten, pork, onion, garlic and alcohol, plus chili (removable).")
        ]
      }
    ],
    test: [
      q("What gives the chowder its smoky flavor?",
        ["Smoked pork hock", "Liquid smoke", "Smoked paprika", "Smoked salmon"], 0),
      q("Which of these is a garnish?",
        ["Crispy potato", "Croutons", "Cheddar", "Oyster crackers"], 0),
      q("What's the service note?",
        ["Don't split the soup when taking the order", "Serve it cold", "Serve in a cup", "Serve with bread"], 0),
      q("Which glass pour is listed with it?",
        ["Domaine de la Chezatte Sancerre", "Caymus", "Telmont", "Flowers"], 0),
      q("Which bottle is listed with it?",
        ["Hartford Court Chardonnay", "Opus One", "Ridge Geyserville", "Numanthia Termes"], 0),
      q("Which allergen can be removed?",
        ["Chili", "Dairy", "Shellfish", "Gluten"], 0)
    ]
  };

  /* ENTRÉES · Kagawa A5 Tenderloin: The Cut */
  const kagawa = {
    id: "tc-2027-06-w3-kagawa",
    title: "4oz Japanese A5 Wagyu Kagawa Olive Beef Tenderloin: The Cut",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Tenderloin, A5, Olive-Fed",
            "A 4 oz tenderloin of Japanese A5 Wagyu from Kagawa Prefecture, cooked over the guest's choice of live post oak, pecan or bourbon wood. It's seasoned with salt, pepper, rendered A5 wagyu fat and garlic confit.",
            "“It's a four-ounce Japanese A5 Wagyu tenderloin from cattle fed olives, cooked over live wood.”", "Say it")
        ]
      },
      {
        title: "The Olive Beef",
        sections: [
          sec("Why Olives?",
            "The Sanuki beef comes from Shodoshima Island in Kagawa, which produces 99% of Japan's olive oil. Cattle raising for meat there started in 1882. Local cattle rancher Masaki Ishii was tired of seeing the pressed olive waste thrown out, so he began feeding it to his black wagyu cattle. The result, in 2011, was the first olive-fed Wagyu.<br><br>Only 1,700 Sanuki cattle are raised on the island, all fed a mulch of dehydrated, roasted olives. The beef has higher levels of oleic acid and yellowed fat, which gives a rich, tender texture and a slightly nutty taste."),
          sec("Selling It",
            "It's a small, rich cut from a very small herd. Contains garlic, which can be removed.")
        ]
      }
    ],
    test: [
      q("How large is the Kagawa tenderloin?",
        ["4 oz", "8 oz", "16 oz", "32 oz"], 0),
      q("Which island does it come from?",
        ["Shodoshima", "Okinawa", "Hokkaido", "Kyushu"], 0),
      q("What are the cattle fed?",
        ["A mulch of dehydrated, roasted olives", "Grain only", "Seaweed", "Corn silage"], 0),
      q("Who first fed olive pulp to his Wagyu?",
        ["Masaki Ishii", "Nick Sher", "Dan Garrison", "Jayson Woodbridge"], 0),
      q("How many Sanuki cattle are on the island?",
        ["1,700", "17,000", "170", "170,000"], 0),
      q("What does the olive diet give the beef?",
        ["Higher oleic acid, yellowed fat and a slightly nutty taste", "A smoky taste", "A leaner cut", "A sweeter taste"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Omakase Platter: Selling It */
  const omakase = {
    id: "tc-2027-06-w3-omakase",
    title: "Omakase Platter: Selling It",
    category: "Food",
    chapters: [
      {
        title: "What They Get",
        sections: [
          sec("The Platter",
            "<b>14 pieces of sashimi, 14 pieces of nigiri</b> and <b>3 specialty rolls of the guest's choice</b>, the chef's highest-end selection.<br><br>The fish can include shima aji (striped jack), uni (sea urchin roe), botan ebi (sweet shrimp), hotate (scallop), ebi (tiger prawn), hamachi (yellowtail), unagi (freshwater eel), tobiko (flying fish roe), tamago (egg) and uzura (quail egg).",
            "“It's the chef's top selection: 14 pieces of sashimi, 14 pieces of nigiri and three rolls you pick.”", "Say it")
        ]
      },
      {
        title: "Selling It",
        sections: [
          sec("The Guest Question",
            "Say plainly that the guest chooses the rolls, but the chef chooses the fish. For a guest who wants to try many things without choosing, this is the one to suggest. Ask about allergies first: it contains fish, shellfish, eggs, soy, gluten and sesame. The kitchen can remove eggs, gluten, sesame, soy and shellfish."),
          sec("What to Drink",
            "Yoshi No Gawa “Winter Warrior” sake by the glass, a junmai ginjo with melon and honeydew, clean and light.")
        ]
      }
    ],
    test: [
      q("How many pieces of sashimi on the Omakase Platter?",
        ["14", "5", "9", "12"], 0),
      q("How many pieces of nigiri?",
        ["14", "6", "8", "20"], 0),
      q("Who chooses the rolls?",
        ["The guest", "The chef", "The server", "The manager"], 0),
      q("Who chooses the fish?",
        ["The chef", "The guest", "The server", "It's fixed"], 0),
      q("Which allergen cannot be removed?",
        ["Fish", "Shellfish", "Eggs", "Soy"], 0),
      q("Which sake is paired?",
        ["Yoshi No Gawa “Winter Warrior”", "Dassai 23", "Tozai", "Hakkaisan"], 0)
    ]
  };

  return [wine, remy, sheets, chowder, kagawa, omakase];
})();
