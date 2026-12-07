// Prime 131 — Training Calendar: March 2027 (4 weeks).
// Lessons live in training-2027-03-w1..w4.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-03",
    title: "March 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-02-28", items: {
        wine:       { label: "Grace Family \u201cReliquus\u201d / Mason", moduleId: "tc-2027-03-w1-wine" },
        spirits:    { label: "Scotch Blends", moduleId: "tc-2027-03-w1-blends" },
        cocktails:  { label: "Margarita", moduleId: "tc-2027-03-w1-cocktail" },
        appetizers: { label: "Yellowtail Serrano Roll", moduleId: "tc-2027-03-w1-serrano" },
        entrees:    { label: "Ricotta Stuffed Mac &amp; Cheese", moduleId: "tc-2027-03-w1-mac" },
        other:      { label: "Madai", moduleId: "tc-2027-03-w1-madai" }
      } },
      { n: 2, unlocksOn: "2027-03-07", items: {
        wine:       { label: "Haut-Brion / Girardin Meursault", moduleId: "tc-2027-03-w2-wine" },
        spirits:    { label: "Irish, Canadian &amp; Japanese Whisky", moduleId: "tc-2027-03-w2-worldwhisky" },
        cocktails:  { label: "Paloma", moduleId: "tc-2027-03-w2-cocktail" },
        appetizers: { label: "Prime 131 Chopped Salad", moduleId: "tc-2027-03-w2-chopped" },
        entrees:    { label: "American Ribeye: The Cut", moduleId: "tc-2027-03-w2-ribeye" },
        other:      { label: "Ikura", moduleId: "tc-2027-03-w2-ikura" }
      } },
      { n: 3, unlocksOn: "2027-03-14", items: {
        wine:       { label: "Joseph Phelps / Duckhorn Sauvignon Blanc", moduleId: "tc-2027-03-w3-wine" },
        spirits:    { label: "Tequila: Blanco", moduleId: "tc-2027-03-w3-blanco" },
        cocktails:  { label: "Whiskey Sour", moduleId: "tc-2027-03-w3-cocktail" },
        appetizers: { label: "Tuna Tartare: Selling It", moduleId: "tc-2027-03-w3-tartare" },
        entrees:    { label: "Spinach Gratin", moduleId: "tc-2027-03-w3-gratin" },
        other:      { label: "Basque Cheesecake: Pairing It", moduleId: "tc-2027-03-w3-basque" }
      } },
      { n: 4, unlocksOn: "2027-03-21", items: {
        wine:       { label: "Duckhorn Howell Mountain / Emmolo", moduleId: "tc-2027-03-w4-wine" },
        spirits:    { label: "Tequila: Reposado &amp; A\u00f1ejo", moduleId: "tc-2027-03-w4-aged" },
        cocktails:  { label: "Sidecar", moduleId: "tc-2027-03-w4-cocktail" },
        appetizers: { label: "Seared Spicy Salmon Tartare Roll", moduleId: "tc-2027-03-w4-salmonroll" },
        entrees:    { label: "Whole Roasted Lobster: Pairing It", moduleId: "tc-2027-03-w4-lobster" },
        other:      { label: "Kanpachi", moduleId: "tc-2027-03-w4-kanpachi" }
      } }
    ]
  }, [].concat(TC_2027_03_W1, TC_2027_03_W2, TC_2027_03_W3, TC_2027_03_W4));
})();
