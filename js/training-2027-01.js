// Prime 131 — Training Calendar: January 2027 (Steaks, Chardonnay, Vodka, Cocktails).
// A calendar first: each week's content is read on the week page. A lesson with a
// test exists only where staff have to perform something (pocket wines,
// descriptive language, selling). Ingredient topics get practice games.

(function () {
  const sec = tcSec, q = tcQ;

  const p = (t) => `<p class="slide-text">${t}</p>`;
  const list = (rows) => `<ul class="tc-list">${rows.map(r => `<li>${r}</li>`).join("")}</ul>`;
  const table = (head, rows) => `<div class="tc-table-wrap"><table class="tc-table"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  // Recipes are read from the app's own cocktail data, so they can't drift.
  const drink = (id) => COCKTAILS.concat(NA_COCKTAILS).find(c => c.id === id);
  const cocktail = (id, price, say, upsell) => {
    const c = drink(id);
    return list([
      `<b>Build:</b> ${c.ingredients.join(", ")}`,
      `<b>Garnish:</b> ${c.garnish}`,
      `<b>Price:</b> $${price}`,
      `<b>Say it:</b> &ldquo;${say}&rdquo;`,
      `<b>Upsell:</b> ${upsell}`
    ]);
  };
  const build = (title, right, wrong) => ({ type: "build", title, right, wrong });

  /* ---------- Practice games ---------- */
  const families = ["American Wagyu", "Australian Wagyu", "Japanese A5", "USDA Prime"];
  const cuts = [
    ["Tenderloin", "American Wagyu", "8oz"], ["NY strip", "American Wagyu", "12oz"], ["Ribeye", "American Wagyu", "18oz"],
    ["NY strip", "Australian Wagyu", "14oz"], ["Tomahawk", "Australian Wagyu", "32oz"],
    ["Tenderloin", "Japanese A5", "4oz"],
    ["Filet", "USDA Prime", "8oz"], ["Bone-in filet", "USDA Prime", "12oz"], ["NY strip", "USDA Prime", "16oz"], ["Porterhouse", "USDA Prime", "40oz"]
  ];
  const sortGame = { type: "pick", title: "Sort the board", ask: "Which family is this cut from?",
    rounds: cuts.map(c => ({ prompt: `${c[2]} ${c[0].charAt(0).toLowerCase() === "n" ? c[0] : c[0].toLowerCase()}`, answer: c[1], options: families })) };
  const weightGame = { type: "pick", title: "Call the weight", ask: "What size is it?",
    rounds: cuts.map((c, i) => {
      const others = [...new Set(cuts.map(x => x[2]))].filter(w => w !== c[2]);
      // Nearest board weights make the hardest wrong answers.
      others.sort((a, b) => Math.abs(parseInt(a, 10) - parseInt(c[2], 10)) - Math.abs(parseInt(b, 10) - parseInt(c[2], 10)));
      return { prompt: `${c[1]} ${c[0] === "NY strip" ? c[0] : c[0].toLowerCase()}`, answer: c[2],
        options: [c[2], ...others.slice(0, 3)].sort((a, b) => parseInt(a, 10) - parseInt(b, 10)) };
    }) };
  const sauceGames = [
    build("Prime 131 Steak Sauce",
      ["Ketchup", "Sherry vinegar", "Saba vinegar", "Worcestershire", "Molasses", "Ancho", "Black garlic", "Yuzu juice"],
      ["Capers", "Parsley", "Soy sauce", "Honey"]),
    build("Chimichurri",
      ["Parsley", "Cilantro", "Capers", "Red wine vinegar", "Chili flakes", "Sunflower oil"],
      ["Olive oil", "Lemon juice", "Oregano", "Sherry vinegar"]),
    build("Truffle Butter",
      ["Butter", "Fresh black truffle", "White truffle oil"],
      ["Garlic confit", "Black truffle oil", "Parsley", "A5 fat"])
  ];
  const vodkaGame = { type: "match", title: "Vodka bases", ask: "Tap a vodka, then what it's made from.",
    pairs: [["Haku", "Rice"], ["Tito&rsquo;s", "Corn"], ["Belvedere", "Rye"], ["Reyka", "Wheat and barley"], ["Grey Goose", "Wheat"]] };

  /* ---------- Lessons (only where staff have to perform) ---------- */
  const lesson = (id, title, category, sections, test) => ({ id, title, category, chapters: [{ title, sections }], test });

  const pockets = lesson("tc27-01-pockets", "Picking Your 3 Pocket Wines", "Wine", [
    sec("Three You Can Recommend Without The List",
      "Pocket wines are three bottles you can recommend without opening the list." +
      table(["Pocket", "Options"], [
        ["<b>Easy yes</b><br>$60 to $76", "Cambria $60, Diatom $68, Karia $72, Hartford Court $72, Saint-V&eacute;ran $76"],
        ["<b>Step up</b><br>$85 to $135", "Sonoma-Cutrer $85, Patz &amp; Hall $92, Rully $110, Cakebread $115, Far Niente $135"],
        ["<b>Splurge</b><br>$140 and up", "Pouilly-Fuiss&eacute; $140, Capensis $148, Vaillons Chablis $155, Meursault $225"]
      ])),
    sec("Best Practices",
      list(["Pick three different styles, not just three prices. Include one crisp or French option.",
        "Choose bottles you have tasted or can describe honestly.",
        "Know one reason for each, in one sentence.",
        "Check they&rsquo;re in stock before your shift."]))
  ], [
    q("What should differ between your three besides price?", ["Style", "Bottle size", "Vintage only", "Label color"], 0),
    q("What do you check before your shift?", ["That they're in stock", "The dessert menu", "The reservation count", "The music"], 0)
  ]);

  const describeSteak = lesson("tc27-01-describe", "Describing The Steaks", "Steaks", [
    sec("Texture, Flavor, Finish",
      "Use three parts: texture, flavor, finish." +
      table(["Steak", "Say it"], [
        ["American Wagyu", "&ldquo;Richly marbled and tender, with a buttery finish.&rdquo;"],
        ["Australian Wagyu", "&ldquo;Deep, beefy and heavily marbled from long grain feeding.&rdquo;"],
        ["Japanese A5 olive beef", "&ldquo;Silky, melting and slightly nutty. A little goes a long way.&rdquo;"],
        ["Classics", "&ldquo;Clean, classic beef flavor with a wood-fired crust.&rdquo;"]
      ]),
      "Describe one cut to a teammate in two sentences.", "Out loud")
  ], [
    q("Which beef do we describe as slightly nutty?", ["Japanese A5 olive beef", "Australian Wagyu", "American Wagyu", "The Classics"], 0),
    q("What are the three parts of a description?", ["Texture, flavor, finish", "Price, size, sauce", "Farm, grade, weight", "Wood, heat, time"], 0)
  ]);

  const sellGlass = lesson("tc27-01-glass", "Selling The Chardonnay By The Glass", "Wine", [
    sec("Match The Glass To The Guest",
      list(["<b>Guest wants rich:</b> &ldquo;The Cambria is buttery, with tropical fruit and vanilla.&rdquo;",
        "<b>Guest wants an occasion pour:</b> &ldquo;Stag&rsquo;s Leap has baked pear and brioche, and stays fresh.&rdquo;",
        "<b>Pairing:</b> Cambria with mac and cheese or miso cod. Stag&rsquo;s Leap with lobster or branzino."]))
  ], [
    q("A guest loves buttery whites. What do you pour?", ["Cambria", "Stag's Leap", "A sparkling", "A rosé"], 0),
    q("Which glass do you suggest with lobster?", ["Stag's Leap", "Cambria", "A red", "A dessert wine"], 0)
  ]);

  const value = lesson("tc27-01-value", "Steaks: Value And Story", "Steaks", [
    sec("Ask First",
      "&ldquo;Do you like it lean and tender, or rich and marbled?&rdquo; Then recommend one cut and say why." +
      table(["Guest", "Recommend", "Value line"], [
        ["Wants tender", "Filet or American tenderloin", "&ldquo;Our most tender cut, finished with A5 fat.&rdquo;"],
        ["Table sharing", "Porterhouse or tomahawk", "&ldquo;Enough for the table, and it makes an entrance.&rdquo;"],
        ["Wants something rare", "A5 olive beef", "&ldquo;Japanese A5 from Kagawa, raised on an olive feed.&rdquo;"]
      ])),
    sec("The Story",
      "Olive beef began when farmer Masaki Ishii started feeding leftover olive pulp to his cattle instead of letting it go to waste.")
  ], [
    q("What do you ask before recommending?", ["Lean and tender, or rich and marbled", "How much would you like to spend", "Have you dined with us", "Red or white wine"], 0),
    q("What are the olive beef cattle fed?", ["Olive pulp", "Sake lees", "Rice straw only", "Corn only"], 0)
  ]);

  const sellPockets = lesson("tc27-01-sellpockets", "Selling Your Pocket Wines", "Wine", [
    sec("Four Steps",
      list(["Ask what they usually like.", "Offer two of your pocket bottles, with one reason each.",
        "Point to the price on the list.", "Stop talking and let them choose."]),
      "Present your three to a manager in pre-shift.", "Out loud")
  ], [
    q("How many bottles do you offer first?", ["Two", "One", "Three", "Five"], 0),
    q("How do you show the price?", ["Point to it on the list", "Say it loudly", "Leave it for the check", "Write it on a napkin"], 0)
  ]);

  const sellVodka = lesson("tc27-01-sellvodka", "Selling The Vodka", "Spirits", [
    sec("Ask Which, Then Name Two",
      "When a guest says &ldquo;vodka soda&rdquo; or &ldquo;vodka martini&rdquo;, ask which vodka, then name two." +
      table(["Guest", "Offer"], [
        ["Wants local", "Tito&rsquo;s"],
        ["Wants something different", "Haku, soft and silky from rice"],
        ["Wants a classic premium", "Grey Goose or Belvedere"]
      ]))
  ], [
    q("A guest asks for something local. What do you offer?", ["Tito's", "Haku", "Reyka", "Belvedere"], 0),
    q("A guest orders a vodka soda. What do you do?", ["Ask which vodka and name two", "Pour the well vodka", "Suggest a beer", "Ring it in as is"], 0)
  ]);

  /* ---------- The calendar ---------- */
  const item = (label, read, extra) => Object.assign({ label, read, moduleId: null }, extra || {});

  defineTrainingMonth({
    id: "2027-01",
    title: "January 2027",
    columns: [
      { id: "food",     title: "Food",      subject: "Steaks" },
      { id: "wine",     title: "Wine",      subject: "Chardonnay" },
      { id: "spirits",  title: "Liquor",    subject: "Vodka" },
      { id: "cocktail", title: "Cocktails" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-01-03", items: {
        food: item("Ingredients",
          table(["Family", "Cuts", "What it is"], [
            ["American Wagyu", "8oz tenderloin, 12oz NY strip, 18oz ribeye", "Snake River Farms Gold Grade, a Japanese Wagyu cross, BMS 9+"],
            ["Australian Wagyu", "14oz NY strip, 32oz tomahawk", "Sher Wagyu fullblood, marbling 9+, grain fed 400+ days"],
            ["Japanese A5", "4oz tenderloin", "Kagawa olive beef, from cattle fed toasted olive pulp"],
            ["Classics (USDA Prime)", "8oz filet, 12oz bone-in filet, 16oz NY strip, 40oz porterhouse", "USDA&rsquo;s top grade"]
          ]) +
          p("Every steak gets salt, pepper, rendered A5 fat and garlic confit.") +
          list(["<b>Prime 131 Steak Sauce:</b> ketchup, sherry and saba vinegars, Worcestershire (contains anchovy), molasses, ancho, black garlic, yuzu.",
            "<b>Chimichurri:</b> parsley, cilantro, capers, red wine vinegar, chili flakes, sunflower oil.",
            "<b>Truffle Butter:</b> butter, fresh black truffle, white truffle oil, salt."]),
          { practice: [sortGame, weightGame].concat(sauceGames) }),
        wine: item("By the glass",
          table(["Wine", "Region", "Glass"], [
            ["Cambria &ldquo;Katherine&rsquo;s Vineyard&rdquo;", "Santa Maria Valley", "$16"],
            ["Stag&rsquo;s Leap", "Napa Valley", "$18"]
          ]) +
          p("Cambria is rich and buttery: tropical fruit, toasted oak, vanilla. Stag&rsquo;s Leap is the step up: baked pear, honeysuckle, brioche, with more lift.")),
        spirits: item("What we carry",
          table(["Vodka", "Price"], [["Haku", "$15"], ["Grey Goose", "$14"], ["Tito&rsquo;s", "$14"], ["Belvedere", "$14"],
            ["Ketel One", "$13"], ["Absolut", "$12"], ["Absolut Citron", "$12"], ["Reyka", "$12"]])),
        cocktail: item("Gilded Goose",
          cocktail("c8", 20, "Crisp, briny and dry, our take on a dirty martini with Grey Goose.",
            "when a guest orders a vodka martini dirty, offer this by name, and suggest it salted with french fries for $5 more."),
          { practice: [build("Gilded Goose", ["Grey Goose", "Dry vermouth", "Olive brine"], ["Tito&rsquo;s", "Sweet vermouth", "Lemon juice", "Angostura bitters"])] })
      } },
      { n: 2, unlocksOn: "2027-01-10", items: {
        food: item("Preparation",
          list(["Season with salt and pepper.",
            "Grill over wood fire to the guest&rsquo;s temperature. The guest chooses post oak, pecan or bourbon wood.",
            "Brush with rendered A5 fat right before serving.",
            "Serve with garlic confit on the side."]) +
          p("Steak sauce and chimichurri are served at room temperature. Truffle butter is whipped, rolled into a log and kept cold.")),
        wine: item("Picking 3 pocket wines", "", { moduleId: pockets.id }),
        spirits: item("What it&rsquo;s made of",
          table(["Base", "Vodkas"], [["Rice", "Haku"], ["Wheat", "Grey Goose, Absolut, Ketel One"],
            ["Wheat with natural lemon and lime", "Absolut Citron"], ["Wheat and barley", "Reyka"], ["Rye", "Belvedere"], ["Corn", "Tito&rsquo;s"]]),
          { practice: [vodkaGame] }),
        cocktail: item("Gold Fashioned",
          cocktail("c10", 18, "Smooth Irish whiskey, a little rye spice and a touch of Cabernet.",
            "offer it to Old Fashioned drinkers, and alongside steak."),
          { practice: [build("Gold Fashioned", ["Jameson", "WhistlePig rye", "Cabernet syrup", "Angostura bitters"], ["Maker&rsquo;s Mark", "Honeycomb syrup", "Lemon juice", "Sweet vermouth"])] })
      } },
      { n: 3, unlocksOn: "2027-01-17", items: {
        food: item("Descriptive language", "", { moduleId: describeSteak.id }),
        wine: item("Sell the glass", "", { moduleId: sellGlass.id }),
        spirits: item("Where it&rsquo;s from",
          table(["Vodka", "From"], [["Haku", "Japan"], ["Grey Goose", "France"], ["Absolut and Citron", "&Aring;hus, Sweden"],
            ["Belvedere", "&#379;yrard&oacute;w, Poland"], ["Ketel One", "Schiedam, Netherlands"], ["Reyka", "Borgarnes, Iceland"], ["Tito&rsquo;s", "Austin, Texas"]])),
        cocktail: item("Yuzu Basil Martini",
          cocktail("c3", 16, "Bright yuzu citrus with fresh basil and a little ginger.",
            "offer it with the raw bar, or to a guest who finds a classic martini too strong."),
          { practice: [build("Yuzu Basil Martini", ["Ketel One", "Lemon juice", "Lime juice", "Yuzu ginger puree", "Basil"], ["Haku", "Simple syrup", "Mint", "Grapefruit juice"])] })
      } },
      { n: 4, unlocksOn: "2027-01-24", items: {
        food: item("Value and story", "", { moduleId: value.id }),
        wine: item("Sell your pocket wines", "", { moduleId: sellPockets.id }),
        spirits: item("Sell it", "", { moduleId: sellVodka.id }),
        cocktail: item("Not At All Spritz (mocktail)",
          cocktail("nb4", 14, "A bright, lightly bitter spritz with lemon and dragon fruit, no alcohol.",
            "offer it by name when a guest isn&rsquo;t drinking, before they settle for water."),
          { practice: [build("Not At All Spritz", ["Ritual Aperitif Alternative", "Lemon juice", "Dragon fruit &amp; papaya syrup", "Peychaud&rsquo;s bitters", "Club soda"], ["Sparkling wine", "Angostura bitters", "Honeycomb syrup", "Ritual Rum Alternative"])] })
      } }
    ]
  }, [pockets, describeSteak, sellGlass, value, sellPockets, sellVodka]);
})();
