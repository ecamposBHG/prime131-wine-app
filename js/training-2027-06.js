// Prime 131 — Training Calendar: June 2027 (4 weeks).
// Lessons live in training-2027-06-w1..w4.js (loaded first); this file links
// them to the calendar and sets each week's unlock date.

(function () {
  defineTrainingMonth({
    id: "2027-06",
    title: "June 2027",
    columns: [
      { id: "wine",       title: "Wine",      lens: "By The Bottle" },
      { id: "spirits",    title: "Other",     lens: "Basic Knowledge" },
      { id: "cocktails",  title: "Cocktails", lens: "Descriptive Language" },
      { id: "appetizers", title: "Appetizers", lens: "Storytelling" },
      { id: "entrees",    title: "Entrées",   lens: "Storytelling" },
      { id: "other",      title: "Other",     lens: "Storytelling" }
    ],
    weeks: [
      { n: 1, unlocksOn: "2027-05-30", items: {
        wine:       { label: "Sokol Blosser / Ch\u00e2teau Fuiss\u00e9", moduleId: "tc-2027-06-w1-wine" },
        spirits:    { label: "Johnnie Walker &amp; Chivas Regal", moduleId: "tc-2027-06-w1-blends" },
        cocktails:  { label: "Paper Plane", moduleId: "tc-2027-06-w1-cocktail" },
        appetizers: { label: "Sushi Rolls: Explaining the Menu", moduleId: "tc-2027-06-w1-rolls" },
        entrees:    { label: "Australian Tomahawk: The Cut", moduleId: "tc-2027-06-w1-tomahawk" },
        other:      { label: "Premium Sashimi Platter", moduleId: "tc-2027-06-w1-sashimi" }
      } },
      { n: 2, unlocksOn: "2027-06-06", items: {
        wine:       { label: "Ridge \u201cGeyserville\u201d / Summer Dreams", moduleId: "tc-2027-06-w2-wine" },
        spirits:    { label: "Garrison Brothers", moduleId: "tc-2027-06-w2-garrison" },
        cocktails:  { label: "Closing Argument", moduleId: "tc-2027-06-w2-cocktail" },
        appetizers: { label: "Yellowtail Carpaccio: Guest Questions", moduleId: "tc-2027-06-w2-carpaccio" },
        entrees:    { label: "Salt-Grilled Branzino: Selling It", moduleId: "tc-2027-06-w2-branzino" },
        other:      { label: "Truffle Butter: Selling It", moduleId: "tc-2027-06-w2-butter" }
      } },
      { n: 3, unlocksOn: "2027-06-13", items: {
        wine:       { label: "Numanthia \u201cTermes\u201d / Saget", moduleId: "tc-2027-06-w3-wine" },
        spirits:    { label: "R\u00e9my Martin 1738 vs. XO", moduleId: "tc-2027-06-w3-remy" },
        cocktails:  { label: "Between the Sheets", moduleId: "tc-2027-06-w3-cocktail" },
        appetizers: { label: "Smoked Clam Chowder: Pairing It", moduleId: "tc-2027-06-w3-chowder" },
        entrees:    { label: "Kagawa A5 Tenderloin: The Cut", moduleId: "tc-2027-06-w3-kagawa" },
        other:      { label: "Omakase Platter: Selling It", moduleId: "tc-2027-06-w3-omakase" }
      } },
      { n: 4, unlocksOn: "2027-06-20", items: {
        wine:       { label: "Miraval / Entourage", moduleId: "tc-2027-06-w4-wine" },
        spirits:    { label: "Diplom\u00e1tico", moduleId: "tc-2027-06-w4-diplomatico" },
        cocktails:  { label: "White Russian", moduleId: "tc-2027-06-w4-cocktail" },
        appetizers: { label: "East Coast Oysters: Guest Questions", moduleId: "tc-2027-06-w4-oysters" },
        entrees:    { label: "Porterhouse for Two: The Cut", moduleId: "tc-2027-06-w4-porterhouse" },
        other:      { label: "Dragon Roll: Guest Questions", moduleId: "tc-2027-06-w4-dragon" }
      } }
    ]
  }, [].concat(TC_2027_06_W1, TC_2027_06_W2, TC_2027_06_W3, TC_2027_06_W4));
})();
