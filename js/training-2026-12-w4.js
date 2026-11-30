// Prime 131 — Training Calendar: December 2026, Week 4 lessons.
// Loaded before training-2026-12.js, which links these to the calendar.

const TC_2026_12_W4 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Ducru-Beaucaillou / Drouhin Les Folatières */
  const wine = {
    id: "tc-2026-12-w4-wine",
    title: "Ducru-Beaucaillou & Drouhin “Les Folatières”: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Château Ducru-Beaucaillou",
        sections: [
          sec("The Beautiful Pebbles",
            "“Beaucaillou” means beautiful pebbles. The estate in Saint-Julien, Bordeaux, sits on 50 hectares of well-drained gravel, with stones up to 2.5 inches across. The pebbles force the vines to dig deep and concentrate their fruit.<br><br>It's a Second Growth in the 1855 Bordeaux Classification, and often called a “Super Second”: good enough to compete with the First Growths. The Borie family has owned it since 1941, and Bruno Borie, third generation, runs it today. Cabernet Sauvignon, Merlot, Cabernet Franc, Petit Verdot. Cassis, cedar, graphite.<br><br><b>Say it:</b> “The name means ‘beautiful pebbles’, and the vineyard really is large stones. It's a Second Growth from 1855, owned by the Borie family since 1941, and many people say it drinks like a First Growth.”",
            "Tomahawk, Porterhouse, Dinosaur Bone Marrow.", "Pairs with")
        ]
      },
      {
        title: "Joseph Drouhin “Les Folatières”",
        sections: [
          sec("One Village, Many Sites",
            "Les Folatières is a premier cru vineyard in Puligny-Montrachet, in Burgundy's Côte de Beaune. It's made by Maison Joseph Drouhin, which farms its Burgundy vineyards organically and biodynamically. Winemaker: Véronique Boss-Drouhin.<br><br>Drouhin also makes the Clos de la Garenne, a different premier cru from the same village, on a different slope and soil. Tasting the two side by side shows how much one Burgundy village can change from plot to plot. 100% Chardonnay. White peach, honeysuckle, a nutty, almond-like richness.<br><br><b>Say it:</b> “Drouhin farms organically and biodynamically in Burgundy. This is one premier cru vineyard in Puligny-Montrachet: white peach, honeysuckle, a nutty richness.”",
            "Scottish Salmon, Whole Roasted Lobster, Hotate.", "Pairs with")
        ]
      }
    ],
    test: [
      q("What does “Beaucaillou” mean?",
        ["Beautiful pebbles", "Great mountain", "Golden slope", "Old stone"], 0),
      q("What classification is Ducru-Beaucaillou?",
        ["Second Growth, 1855", "First Growth", "Fifth Growth", "Grand Cru Burgundy"], 0),
      q("Who runs Maison Joseph Drouhin's winemaking today?",
        ["Véronique Boss-Drouhin", "Bruno Borie", "Niki Williams", "Guillaume Michel"], 0),
      q("Which grape is Les Folatières?",
        ["Chardonnay", "Pinot Noir", "Sauvignon Blanc", "Riesling"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Amari & Aperitifs */
  const amari = {
    id: "tc-2026-12-w4-amari",
    title: "Amari & Aperitifs: How Each One Is Made and Tastes",
    category: "Bar",
    chapters: [
      {
        title: "What They Are",
        sections: [
          sec("Bitter on Purpose",
            "Amaro means “bitter” in Italian. An amaro is made by steeping herbs, roots, bark and citrus peel in alcohol, then sweetening it. Each house keeps its recipe secret. The bitterness comes from botanicals such as gentian root and cinchona bark.<br><br>Two jobs: <b>aperitivo</b>, a lighter, brighter bitter drunk before a meal to wake up the appetite, and <b>digestivo</b>, a richer, sweeter bitter drunk after a meal. Everything on our list does one or the other, and some do both in cocktails.")
        ]
      },
      {
        title: "Before Dinner",
        sections: [
          sec("Aperol",
            "Created in 1919 by the Barbieri brothers in Padua as a deliberately low-alcohol aperitivo, just 11% ABV, an unusual idea at the time. A 16-ingredient infusion of bitter orange, gentian, rhubarb and cinchona, unchanged since. Popular in Italy for decades before the Aperol Spritz went global. <b>Tastes:</b> bitter orange, rhubarb, light vanilla. Sweeter and lighter than Campari."),
          sec("Campari",
            "The bitter heart of the Negroni. Vivid red, 24% ABV, more than double Aperol's. A secret infusion recipe. <b>Tastes:</b> bitter orange, herbal bitterness, rhubarb, red fruit. Drier and more bitter than Aperol.")
        ]
      },
      {
        title: "After Dinner",
        sections: [
          sec("Amaro Averna",
            "Sicily. The recipe was reportedly gifted to the Averna family by a Benedictine monk in 1868. 29% ABV. Thick, rich and not too bitter, so it's a common gateway amaro. <b>Tastes:</b> bitter orange, caramel, herbs, a cola-like depth."),
          sec("Amaro Nonino",
            "Friuli. Built on the Nonino family's own grappa, a grape distillate, instead of neutral spirit, with bitter orange peel, gentian, cinchona and rhubarb root. Aged 5 years in French oak and ex-sherry barrels. 35% ABV. Lighter and more elegant than most. <b>Tastes:</b> orange zest, apricot, gentian, delicate spice."),
          sec("Braulio",
            "The Alps, from the Valtellina near Stelvio National Park. 13 mountain herbs, berries and roots, aged at least two years in Slavonian oak. 21% ABV. <b>Tastes:</b> Alpine pine, gentian, wormwood, mint. Piney and earthy, unlike the citrus amari of the south."),
          sec("Cynar 70",
            "Italy. Cynar is the artichoke amaro: the same 13 herbs and plants, including artichoke leaves. The 70 is a higher-strength version at 35% ABV, more than double the original's 16.5%, so it holds up in a cocktail. <b>Tastes:</b> roasted artichoke, dark chocolate, licorice root, toasted spice.")
        ]
      }
    ],
    test: [
      q("What does “amaro” mean?",
        ["Bitter", "Sweet", "Herbal", "Golden"], 0),
      q("What is an aperitivo?",
        ["A lighter bitter drunk before a meal", "A dessert wine", "A coffee", "An aged brandy"], 0),
      q("Which is lower in alcohol, Aperol or Campari?",
        ["Aperol, at 11%", "Campari, at 24%", "They're the same", "Neither is alcoholic"], 0),
      q("Which amaro uses grappa as its base?",
        ["Amaro Nonino", "Amaro Averna", "Braulio", "Campari"], 0),
      q("Which amaro is piney and Alpine?",
        ["Braulio", "Averna", "Aperol", "Cynar 70"], 0),
      q("Which amaro includes artichoke?",
        ["Cynar 70", "Averna", "Nonino", "Braulio"], 0),
      q("Which amaro is a Sicilian recipe reportedly given by a monk?",
        ["Averna", "Nonino", "Braulio", "Campari"], 0),
      q("Which is the heart of a classic Negroni?",
        ["Campari", "Aperol", "Cynar", "Braulio"], 0)
    ]
  };

  /* COCKTAILS · Gilded Goose */
  const gildedGoose = {
    id: "tc-2026-12-w4-cocktail",
    title: "Gilded Goose: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Gilded Goose",
        sections: [
          sec("The Build",
            "2.5 oz Grey Goose vodka<br>0.5 oz Martini &amp; Rossi dry vermouth<br>0.5 oz olive brine<br><br>Shaken with ice and double-strained into a chilled martini glass. Garnished with three skewered olives, and fries on the side if the guest wants them.<br><br>It's a dirty martini, finished with care. The brine adds salt and savory depth, the vermouth adds a dry herbal edge."),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> icy, clear, shimmering<br><b>Aroma:</b> olive, brine, a hint of herb<br><b>Texture:</b> crisp, silky, cold<br><b>Taste:</b> briny, savory, dry, clean<br><b>Finish:</b> long, salty, crisp"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a dirty martini.”<br><br><b>Painted:</b> “It's a dirty martini done right: ice-cold Grey Goose, a splash of dry vermouth and olive brine, shaken hard and strained twice, so it's crisp and savory. It comes with three olives, and you can add fries.”",
            "A savory-forward guest who finds sweeter cocktails uninteresting.", "Best for"),
          sec("The Martini Story",
            "The martini's exact origin is debated. What's clear is the idea: spirit plus dry vermouth, served ice cold. A dirty martini adds olive brine. It has been around for generations, and the brine does a useful job: it cuts through vodka's blank, neutral character with salt.")
        ]
      }
    ],
    test: [
      q("Which vodka is in the Gilded Goose?",
        ["Grey Goose", "Belvedere", "Tito's", "Absolut"], 0),
      q("What gives it its savory, salty edge?",
        ["Olive brine", "Salt rim", "Pickle juice", "Soy sauce"], 0),
      q("How is it prepared?",
        ["Shaken and double-strained", "Stirred", "Built over ice", "Blended"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's a dirty martini.”", "“It's vodka.”", "“Ice-cold Grey Goose with dry vermouth and olive brine, shaken hard and strained twice. Crisp, savory and clean.”", "“It's strong.”"], 2)
    ]
  };

  /* APPETIZERS · Fire Grilled Shellfish Tower */
  const tower = {
    id: "tc-2026-12-w4-tower",
    title: "Fire Grilled Shellfish Tower: Four Shellfish, One Fire",
    category: "Food",
    chapters: [
      {
        title: "What's in It",
        sections: [
          sec("The Tower",
            "Most seafood towers are served cold. Ours is cooked over the open flame and served hot.<br><br><b>1 whole Maine lobster</b> (1.5 lbs)<br><b>1 lb stone crab claw</b><br><b>12 roasted oysters</b><br><b>6 head-on grilled shrimp</b><br>A lemon wedge for the table, with butter.<br><br>Everything is grilled and served hot, so the table should dig in right away. The butter will start to solidify as it cools.",
            "“It's a seafood tower, but it's grilled over fire and served hot.”", "Say it")
        ]
      },
      {
        title: "Stories in the Stack",
        sections: [
          sec("Stone Crab",
            "Stone crab is unusual because the crab isn't killed for the claw. Fishermen take one or both claws and return the live crab to the water, where it can regrow them. Florida's season runs roughly mid-October to early May. The meat is sweet, dense and firm."),
          sec("Shrimp, Oysters, Lobster",
            "Head-on shrimp are cooked whole because the head holds rich flavor, and the shell protects the meat on the grill. The oysters are East Coast oysters, roasted. The lobster is the same live Maine lobster as our whole roasted lobster. Fire adds smoke and char to all of it.<br><br>Contains shellfish, dairy, citrus and gluten (oysters; gluten-free on request).",
            "Dom Pérignon, Louis Michel Chablis Vaillons.", "Pairs with"),
          sec("Say It at the Table",
            "“It's a whole Maine lobster, a pound of stone crab claws, a dozen roasted oysters and six head-on shrimp, all grilled over fire and served hot. It's best eaten right away, while the butter is still melted.”")
        ]
      }
    ],
    test: [
      q("How many roasted oysters are in the tower?",
        ["12", "6", "24", "3"], 0),
      q("How is the tower different from a classic seafood tower?",
        ["It is grilled and served hot", "It is served frozen", "It is fried", "It's all raw"], 0),
      q("How many head-on shrimp are in the tower?",
        ["6", "12", "2", "20"], 0),
      q("What happens to the stone crab when the claw is taken?",
        ["The live crab is returned to the water and regrows it", "The crab is cooked whole", "It dies", "It's replaced by farmed crab"], 0),
      q("Why should the table eat it right away?",
        ["The butter solidifies as it cools", "The shellfish goes bad", "It's served frozen", "It's very small"], 0),
      q("What size is the whole lobster in the tower?",
        ["1.5 lbs", "5 lbs", "8 oz", "10 oz"], 0)
    ]
  };

  /* ENTRÉES · Salt-Grilled Branzino */
  const branzino = {
    id: "tc-2026-12-w4-branzino",
    title: "Salt-Grilled Branzino: A Mediterranean Classic",
    category: "Food",
    chapters: [
      {
        title: "The Fish",
        sections: [
          sec("Branzino",
            "Branzino is the Italian name for European sea bass, a Mediterranean fish. It's mild, lean and delicate, with white, flaky flesh. It's cooked whole in the Mediterranean, because the bones and skin protect the flesh and add flavor.<br><br>Cooking fish whole with salt is an old Mediterranean tradition: salt seasons the fish and keeps the flesh moist.",
            "“It's the Mediterranean sea bass: mild, delicate, white and flaky.”", "Say it")
        ]
      },
      {
        title: "How We Cook It",
        sections: [
          sec("Crisp Skin, Moist Flesh",
            "The whole fish is fully deboned in the kitchen, seasoned with salt and pepper, and grilled until the skin is crackling crisp and the flesh stays moist. It's served with a grilled lemon, which caramelizes the juice."),
          sec("The Herb Salad",
            "A fresh herb salad of chives, parsley, basil, black radish and red radish, dressed with lemon agrumato olive oil (olive oil pressed together with lemons) and salt and pepper. Peppery radish, bright herbs and lemon cut through the fish.<br><br>Contains fish and citrus. Simple, with nothing hiding the fish."),
          sec("Say It at the Table",
            "“It's Mediterranean sea bass, boned in our kitchen so you don't have to, grilled until the skin crackles. It comes with a fresh herb and radish salad dressed with lemon olive oil.”")
        ]
      }
    ],
    test: [
      q("What is branzino?",
        ["European sea bass", "Red snapper", "Halibut", "Tilapia"], 0),
      q("What does the guest get with the fish?",
        ["A herb and radish salad and a grilled lemon", "A cream sauce", "Rice", "Fries"], 0),
      q("What is done to the fish before grilling?",
        ["It's fully deboned", "It's smoked", "It's breaded", "It's frozen"], 0),
      q("What is agrumato olive oil?",
        ["Olive oil pressed together with lemons", "Olive oil with garlic", "A butter", "A vinegar"], 0),
      q("What texture do we aim for on the skin?",
        ["Crackling crisp", "Soft", "Chewy", "Raw"], 0),
      q("Which allergens are in the dish?",
        ["Fish and citrus", "Dairy and gluten", "Peanuts", "Shellfish"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Skillet Fudge */
  const skillet = {
    id: "tc-2026-12-w4-skillet",
    title: "Skillet Fudge: Brownie, Cookie and Brown Butter",
    category: "Food",
    chapters: [
      {
        title: "The Story",
        sections: [
          sec("A Brownie and a Cookie in One Pan",
            "A skillet dessert is baked in the pan it's served in, so it arrives hot and bubbling. Ours puts two classics in one skillet: a fudge brownie and cookie dough. It's served warm, topped with ice cream.<br><br>Brownies have a legend: that they were created in 1893 for Chicago's World's Columbian Exposition, by the Palmer House hotel, for a boxed dessert Bertha Palmer asked for. The Palmer House still makes a brownie from that recipe.",
            "“It's a brownie and a cookie baked together in one skillet and served warm.”", "Say it")
        ]
      },
      {
        title: "What's on Top",
        sections: [
          sec("Brown Butter Ice Cream",
            "Brown butter is butter cooked until the milk solids toast. That gives it a nutty, caramel aroma, and the same flavor is built into the ice cream. Cold, nutty cream against a hot, chocolatey base."),
          sec("Frosted Pecans and Caramel",
            "Frosted pecans are candied: sweet, crunchy and glossy. The pecan is native to North America, and it's the Texas state tree. A soft caramel is drizzled on last.<br><br>Contains gluten, dairy, eggs and nuts."),
          sec("Say It at the Table",
            "“It's a warm fudge brownie and cookie dough baked together in a skillet, topped with brown butter ice cream, candied pecans and caramel. Hot, cold, chocolatey and nutty, all together.”")
        ]
      }
    ],
    test: [
      q("What two desserts are baked together in the skillet?",
        ["Brownie and cookie dough", "Cake and pie", "Brownie and cheesecake", "Cookie and flan"], 0),
      q("What flavor is the ice cream?",
        ["Brown butter", "Vanilla bean", "Pistachio", "Coffee"], 0),
      q("What is brown butter?",
        ["Butter cooked until the milk solids toast", "Butter mixed with chocolate", "Peanut butter", "Salted butter"], 0),
      q("Which nut is on top?",
        ["Pecans", "Almonds", "Walnuts", "Hazelnuts"], 0),
      q("Which allergen is in the dish?",
        ["Nuts", "Shellfish", "Fish", "Soy only"], 0),
      q("What tree is the pecan to Texas?",
        ["The state tree", "The state flower", "Nothing special", "A rare import"], 0)
    ]
  };

  return [wine, amari, gildedGoose, tower, branzino, skillet];
})();
