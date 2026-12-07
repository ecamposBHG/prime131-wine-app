// Prime 131 — Training Calendar: May 2027 (4 weeks).
// Lessons live in training-2027-05-w1..w4.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-05",
    title: "May 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-05-02", items: {
        wine:       { label: "La Nerthe / Bertrand \u201cOrange Gold\u201d", moduleId: "tc-2027-05-w1-wine" },
        spirits:    { label: "Zero Proof: Missing Thorn", moduleId: "tc-2027-05-w1-zeroproof" },
        cocktails:  { label: "Daiquiri", moduleId: "tc-2027-05-w1-cocktail" },
        appetizers: { label: "131 California Roll", moduleId: "tc-2027-05-w1-calroll" },
        entrees:    { label: "American NY Strip 12oz: The Cut", moduleId: "tc-2027-05-w1-nystrip" },
        other:      { label: "Otoro", moduleId: "tc-2027-05-w1-otoro" }
      } },
      { n: 2, unlocksOn: "2027-05-09", items: {
        wine:       { label: "Siduri / Diatom \u201cBar-M\u201d", moduleId: "tc-2027-05-w2-wine" },
        spirits:    { label: "Macallan", moduleId: "tc-2027-05-w2-macallan" },
        cocktails:  { label: "Mojito", moduleId: "tc-2027-05-w2-cocktail" },
        appetizers: { label: "Chicken Fried Lobster: Guest Questions", moduleId: "tc-2027-05-w2-cfl" },
        entrees:    { label: "Grilled Broccolini", moduleId: "tc-2027-05-w2-broccolini" },
        other:      { label: "Sashimi &amp; Nigiri: Ordering Basics", moduleId: "tc-2027-05-w2-sushibasics" }
      } },
      { n: 3, unlocksOn: "2027-05-16", items: {
        wine:       { label: "Domus Aurea / Freemark Abbey", moduleId: "tc-2027-05-w3-wine" },
        spirits:    { label: "Glenfiddich 12, 15 &amp; 16", moduleId: "tc-2027-05-w3-glenfiddich" },
        cocktails:  { label: "Dark 'n' Stormy", moduleId: "tc-2027-05-w3-cocktail" },
        appetizers: { label: "Miso Salmon Roll", moduleId: "tc-2027-05-w3-misoroll" },
        entrees:    { label: "Burger: Selling It", moduleId: "tc-2027-05-w3-burger" },
        other:      { label: "Black Forest: Pairing It", moduleId: "tc-2027-05-w3-blackforest" }
      } },
      { n: 4, unlocksOn: "2027-05-23", items: {
        wine:       { label: "Robert Mondavi / Simi", moduleId: "tc-2027-05-w4-wine" },
        spirits:    { label: "WhistlePig", moduleId: "tc-2027-05-w4-whistlepig" },
        cocktails:  { label: "Mai Tai", moduleId: "tc-2027-05-w4-cocktail" },
        appetizers: { label: "Shellfish Tower: Pairing It", moduleId: "tc-2027-05-w4-tower" },
        entrees:    { label: "Short Rib: Pairing It", moduleId: "tc-2027-05-w4-shortrib" },
        other:      { label: "Chef's Selection of Nigiri", moduleId: "tc-2027-05-w4-chefsnigiri" }
      } }
    ]
  }, [].concat(TC_2027_05_W1, TC_2027_05_W2, TC_2027_05_W3, TC_2027_05_W4));
})();
