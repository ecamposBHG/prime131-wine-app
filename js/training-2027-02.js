// Prime 131 — Training Calendar: February 2027 (four weeks).
// Lessons live in training-2027-02-w1..w4.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-02",
    title: "February 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-01-31", items: {
        wine:       { label: "Quintessa / Patz &amp; Hall", moduleId: "tc-2027-02-w1-wine" },
        spirits:    { label: "American Whiskey Beyond Kentucky", moduleId: "tc-2027-02-w1-whiskey" },
        cocktails:  { label: "Vieux Carr&eacute;", moduleId: "tc-2027-02-w1-cocktail" },
        appetizers: { label: "Edamame", moduleId: "tc-2027-02-w1-edamame" },
        entrees:    { label: "Loaded Mashed Potato", moduleId: "tc-2027-02-w1-mash" },
        other:      { label: "Botan Ebi", moduleId: "tc-2027-02-w1-botanebi" }
      } },
      { n: 2, unlocksOn: "2027-02-07", items: {
        wine:       { label: "Nicolas Feuillatte Ros&eacute; / Lallier &ldquo;S&eacute;rie R&rdquo;", moduleId: "tc-2027-02-w2-wine" },
        spirits:    { label: "Scotch: Speyside", moduleId: "tc-2027-02-w2-speyside" },
        cocktails:  { label: "French 75", moduleId: "tc-2027-02-w2-cocktail" },
        appetizers: { label: "Crunchy Spicy Tuna Roll", moduleId: "tc-2027-02-w2-tunaroll" },
        entrees:    { label: "American Tenderloin: The Cut", moduleId: "tc-2027-02-w2-tenderloin" },
        other:      { label: "Chimichurri", moduleId: "tc-2027-02-w2-chimichurri" }
      } },
      { n: 3, unlocksOn: "2027-02-14", items: {
        wine:       { label: "Silver Oak / Hudson &ldquo;Estate&rdquo;", moduleId: "tc-2027-02-w3-wine" },
        spirits:    { label: "Scotch: Highlands &amp; Islands", moduleId: "tc-2027-02-w3-highlands" },
        cocktails:  { label: "Cosmopolitan", moduleId: "tc-2027-02-w3-cocktail" },
        appetizers: { label: "Grilled Romaine Salad", moduleId: "tc-2027-02-w3-romaine" },
        entrees:    { label: "Exotic Wild Mushrooms", moduleId: "tc-2027-02-w3-mushrooms" },
        other:      { label: "Tobiko", moduleId: "tc-2027-02-w3-tobiko" }
      } },
      { n: 4, unlocksOn: "2027-02-21", items: {
        wine:       { label: "Guigal Hermitage / Trimbach Riesling", moduleId: "tc-2027-02-w4-wine" },
        spirits:    { label: "Scotch: Islay", moduleId: "tc-2027-02-w4-islay" },
        cocktails:  { label: "Oaxacan Old Fashioned", moduleId: "tc-2027-02-w4-cocktail" },
        appetizers: { label: "Caviar: Serving &amp; Guest Questions", moduleId: "tc-2027-02-w4-caviar" },
        entrees:    { label: "USDA Prime NY Strip: The Cut", moduleId: "tc-2027-02-w4-nystrip" },
        other:      { label: "Lemon and Lime", moduleId: "tc-2027-02-w4-lemonlime" }
      } }
    ]
  }, [].concat(TC_2027_02_W1, TC_2027_02_W2, TC_2027_02_W3, TC_2027_02_W4));
})();
