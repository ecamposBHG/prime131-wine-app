// Prime 131 — Training Calendar: January 2027, Week 1 lessons.
// Loaded before training-2027-01.js, which links these to the calendar.

const TC_2027_01_W1 = (function () {
  const sec = tcSec, q = tcQ;

  /* WINE · Jadot Gevrey-Chambertin / Drouhin Saint-Véran */
  const wine = {
    id: "tc-2027-01-w1-wine",
    title: "Jadot Gevrey-Chambertin & Drouhin Saint-Véran: The Stories Behind the Bottles",
    category: "Wine",
    chapters: [
      {
        title: "Louis Jadot Gevrey-Chambertin",
        sections: [
          sec("The Village With Nine Grand Crus",
            "Gevrey-Chambertin, in Burgundy's Côte de Nuits, has more Grand Cru vineyards than any other village in Burgundy: nine, including Chambertin itself. Napoleon was said to drink Chambertin even on campaign, believing it gave him courage in battle.<br><br>Maison Louis Jadot, one of Burgundy's largest and most respected houses, bought Domaines Clair-Daü in 1985 and gained some of the village's best parcels. This bottle is the village-level wine. It's 100% Pinot Noir, made by Frédéric Barnier, and it's the most muscular style in Burgundy: black cherry, leather, a touch of truffle, dark spice.<br><br><b>Say it:</b> “Gevrey-Chambertin has nine Grand Crus, more than any other village in Burgundy, and Napoleon reportedly drank Chambertin on campaign. Jadot is one of Burgundy's best houses. It's powerful Pinot: black cherry, leather, truffle.”",
            "12oz American NY Strip, Dinosaur Bone Marrow, Exotic Wild Mushrooms.", "Pairs with")
        ]
      },
      {
        title: "Joseph Drouhin Saint-Véran",
        sections: [
          sec("Real Burgundy, Easier Price",
            "Saint-Véran is in the Mâconnais, the southernmost part of Burgundy, and only got its own appellation in 1971. Joseph Drouhin makes it with the same organic and biodynamic farming as its grander premier crus, the Pulignys also on our list. Winemaker: Véronique Boss-Drouhin.<br><br>The style is lighter and fresher than the Pulignys: 100% Chardonnay, green apple, citrus, white blossom, mineral. It's the easiest way into white Burgundy on the list.<br><br><b>Say it:</b> “It's from the same family that makes our Puligny-Montrachet, with the same organic farming, from the southern end of Burgundy. It's fresh and crisp: green apple, citrus, white blossom. It's a great way to try real white Burgundy.”",
            "Fried Shishitos, Edamame, Prime 131 Chopped Salad.", "Pairs with")
        ]
      }
    ],
    test: [
      q("How many Grand Cru vineyards does Gevrey-Chambertin have?",
        ["Nine", "Two", "Four", "Twenty"], 0),
      q("Which grape is Jadot Gevrey-Chambertin?",
        ["Pinot Noir", "Syrah", "Gamay", "Merlot"], 0),
      q("In what part of Burgundy is Saint-Véran?",
        ["The Mâconnais, in the south", "The Côte de Nuits", "Chablis", "The Loire"], 0),
      q("How does Drouhin farm its Burgundy vineyards?",
        ["Organically and biodynamically", "Conventionally", "With no vines of its own", "In greenhouses"], 0)
    ]
  };

  /* OTHER (BASIC KNOWLEDGE) · Bourbon: Small Batch & Everyday */
  const bourbon = {
    id: "tc-2027-01-w1-bourbon",
    title: "Bourbon: Small Batch & Everyday Pours",
    category: "Bar",
    chapters: [
      {
        title: "What Makes It Bourbon",
        sections: [
          sec("The Rules",
            "Bourbon is American whiskey made from a grain mix that is at least 51% corn, aged in <b>new, charred oak barrels</b>. It must be made in the United States. It doesn't have to be made in Kentucky, but most of it is.<br><br>The rest of the grain recipe, called the <b>mash bill</b>, is where bourbons differ. Rye adds spice. Wheat instead of rye makes it softer and rounder (a “wheated” bourbon). Malted barley helps the grain ferment."),
          sec("Why Charred New Oak Matters",
            "The barrel is where bourbon gets its color and its vanilla, caramel and spice. Because the oak is new every time, the flavors are strong, so a few years in a barrel makes a big difference.")
        ]
      },
      {
        title: "Everyday and Small Batch Bourbons on Our List",
        sections: [
          sec("Maker's Mark",
            "A wheated bourbon: 70% corn, 16% red winter wheat, 14% malted barley, with no rye at all. The story goes that Margie Samuels baked loaves of bread from seven different grain recipes and chose the one that tasted best. Barrels are rotated inside the warehouse for even aging. 45% ABV. <b>Tastes:</b> caramel, vanilla, honeyed bread, baking spice."),
          sec("Wild Turkey 101",
            "75% corn, 13% rye, 12% malted barley, bottled at a real 101 proof (50.5% ABV). Jimmy Russell has been Wild Turkey's master distiller for over 60 years. <b>Tastes:</b> caramel, spice, vanilla, oak."),
          sec("Russell's Reserve 10yr",
            "Wild Turkey's tribute to Jimmy Russell and his son Eddie. The same mash bill as the 101, aged at least 10 years, and bottled at a gentler 90 proof. Every bottle carries both signatures. <b>Tastes:</b> vanilla, caramel, aged oak, leather."),
          sec("Four Roses Small Batch",
            "Four Roses uses two mash bills and five yeast strains to make ten different recipes. Small Batch blends four of them, from barrels around 6 to 8 years old. 45% ABV. <b>Tastes:</b> dark cherry, cinnamon, caramel, floral."),
          sec("Elijah Craig Small Batch",
            "From Heaven Hill. 78% corn, 10% rye, 12% malted barley, blended from about 200 barrels aged roughly 8 to 12 years. Elijah Craig was a Baptist preacher credited by legend with aging whiskey in charred oak. 47% ABV. <b>Tastes:</b> caramel, green herb, toasted cereal, apple."),
          sec("Knob Creek",
            "Made by Booker Noe in 1992 to bring back the old, fuller-flavored, higher-proof style. Same mash bill as Jim Beam (75/13/12), but aged at least 9 years and bottled at 100 proof. <b>Tastes:</b> caramel, vanilla, oak, baking spice."),
          sec("Basil Hayden",
            "The lightest in the Beam small batch family: a high-rye mash bill (63% corn, 27% rye, 10% malted barley), but bottled at a gentle 80 proof (40% ABV). A good first bourbon for a guest. <b>Tastes:</b> citrus, black pepper, vanilla, dried fruit."),
          sec("Woodford Reserve",
            "Triple-distilled in copper pot stills, unusual for bourbon, and entered into the barrel at a low proof. 72% corn, 18% rye, 10% malted barley. Made on the site of the oldest standing distillery in the US, which dates to 1812. 45.2% ABV. <b>Tastes:</b> dried fruit, vanilla, cocoa, toasted oak.")
        ]
      }
    ],
    test: [
      q("What is the minimum share of corn in bourbon's grain mix?",
        ["51%", "20%", "75%", "100%"], 0),
      q("What kind of barrels must bourbon be aged in?",
        ["New, charred oak", "Used wine barrels", "Stainless steel", "Used sherry casks"], 0),
      q("Which bourbon uses wheat instead of rye?",
        ["Maker's Mark", "Wild Turkey 101", "Four Roses", "Knob Creek"], 0),
      q("Who is Wild Turkey's longtime master distiller?",
        ["Jimmy Russell", "Booker Noe", "Elijah Craig", "Basil Hayden"], 0),
      q("How many recipes does Four Roses make?",
        ["Ten", "One", "Three", "Fifty"], 0),
      q("Which bourbon is bottled at a gentle 80 proof?",
        ["Basil Hayden", "Wild Turkey 101", "Knob Creek", "Elijah Craig"], 0),
      q("What is unusual about how Woodford Reserve is distilled?",
        ["It is triple-distilled in copper pot stills", "It is distilled once", "It is distilled in steel columns only", "It is aged in the sun"], 0),
      q("Which bourbon is aged at least 10 years and carries two signatures on the bottle?",
        ["Russell's Reserve 10yr", "Knob Creek", "Maker's Mark", "Four Roses"], 0)
    ]
  };

  /* COCKTAILS · Tequila Twilight */
  const twilight = {
    id: "tc-2027-01-w1-cocktail",
    title: "Tequila Twilight: Selling It With Words",
    category: "Bar",
    chapters: [
      {
        title: "Selling the Tequila Twilight",
        sections: [
          sec("The Build",
            "1.5 oz Casamigos Blanco<br>0.5 oz Cointreau<br>1 oz lime juice<br><br>Shaken with ice and strained over fresh ice into a double rocks glass. Garnished with dehydrated dragon fruit and a mint sprig.<br><br>Casamigos was founded in 2013 by George Clooney and two friends. The name means “house of friends.”"),
          sec("Words That Sell",
            "Use the five senses, one word each:<br><br><b>Look:</b> vivid, jewel-toned, garnished with dragon fruit<br><b>Aroma:</b> fresh mint, lime zest<br><b>Texture:</b> crisp, cold, light<br><b>Taste:</b> bright, tropical, tangy, clean tequila<br><b>Finish:</b> fresh, citrusy, a little sweet"),
          sec("Flat vs. Painted",
            "<b>Flat:</b> “It's a tequila cocktail with lime.”<br><br><b>Painted:</b> “It's a margarita-style drink, bright and tropical: smooth blanco tequila, orange liqueur and fresh lime, topped with dragon fruit and mint. Crisp, fresh and a little sweet.”",
            "A tequila drinker who wants something bright and tropical, not smoky or agave-forward.", "Best for"),
          sec("The Margarita Family",
            "Tequila, orange liqueur and lime is the margarita formula. Cocktail historians trace it to the “daisy,” an older family of drinks made from a spirit, citrus and a sweetener. Tequila Twilight keeps that structure, then adds its own tropical garnish.")
        ]
      }
    ],
    test: [
      q("Which tequila is in the Tequila Twilight?",
        ["Casamigos Blanco", "Patrón Silver", "Don Julio 1942", "Espolòn"], 0),
      q("Which orange liqueur goes in it?",
        ["Cointreau", "Grand Marnier", "Triple sec", "Midori"], 0),
      q("What is the garnish?",
        ["Dehydrated dragon fruit and a mint sprig", "A salt rim", "A cherry", "An orange wheel"], 0),
      q("Which answer paints the drink instead of calling it “good”?",
        ["“It's got tequila.”", "“It's a good margarita.”", "“Smooth blanco tequila, orange liqueur and fresh lime with dragon fruit and mint. Crisp, bright and a little tropical.”", "“It's strong.”"], 2)
    ]
  };

  /* APPETIZERS · Fried Shishitos */
  const shishitos = {
    id: "tc-2027-01-w1-shishitos",
    title: "Fried Shishitos: Japan's Gamble Pepper",
    category: "Food",
    chapters: [
      {
        title: "The Pepper",
        sections: [
          sec("A Mild Pepper With a Surprise",
            "Shishito peppers are small, thin-skinned Japanese peppers. Most are mild, sweet and a little grassy. Every so often, one is hot, and you can't tell which. That's why they're a favorite for sharing: a little gamble on every plate.<br><br>The name is said to come from the Japanese words for “lion” and “pepper,” because the tip of the pepper is said to look like a lion's head.",
            "“They're a small Japanese pepper. Most are mild, but once in a while one is spicy, and you never know which.”", "Say it")
        ]
      },
      {
        title: "How We Make Them",
        sections: [
          sec("Fried, Then Seasoned",
            "The Japanese shishito peppers are fried until the skin is slightly cooked, then tossed in a bowl with our house ponzu and furikake. <b>Furikake</b> is a Japanese seasoning blend, traditionally used on rice. They're plated and finished with toasted sesame seeds."),
          sec("The Ponzu",
            "House ponzu: gluten-free soy sauce, mirin, rice vinegar, sake, konbu, bonito flakes, orange peel and orange juice. It's savory, tangy and slightly sweet. The dish is gluten-free.",
            "Ruffino Prosecco, Domaine de la Chezatte Sancerre Rosé, Joseph Drouhin Saint-Véran.", "Pairs with"),
          sec("Say It at the Table",
            "“They're Japanese shishito peppers, fried until blistered, tossed in our house ponzu and a Japanese seasoning called furikake, with sesame seeds. Most are mild, but some are spicy.”")
        ]
      }
    ],
    test: [
      q("What are shishito peppers?",
        ["Small, mild Japanese peppers", "Large Mexican peppers", "Hot Thai chilies", "Italian pickled peppers"], 0),
      q("What is furikake?",
        ["A Japanese seasoning blend", "A fish sauce", "A rice vinegar", "A type of pepper"], 0),
      q("What are the peppers tossed in?",
        ["House ponzu and furikake", "Butter and garlic", "Teriyaki glaze", "Chili oil only"], 0),
      q("Is the dish gluten-free?",
        ["Yes", "No, it has tempura batter", "Only without sesame", "Only without ponzu"], 0),
      q("What is on top?",
        ["Toasted sesame seeds", "Parmesan", "Crushed peanuts", "Fried onions"], 0),
      q("What surprise can come with a shishito?",
        ["An occasional spicy one", "A bitter seed", "A sour center", "Nothing: they are all the same"], 0)
    ]
  };

  /* ENTRÉES · Wagyu Skirt Steak */
  const skirt = {
    id: "tc-2027-01-w1-skirt",
    title: "Wagyu Skirt Steak: Flavor Before Tenderness",
    category: "Food",
    chapters: [
      {
        title: "The Cut",
        sections: [
          sec("Skirt Is About Flavor",
            "Skirt steak comes from the diaphragm muscle of the cow. It's long, thin and coarse-grained, with a deep, beefy flavor that many people prefer to more tender cuts. Because the muscle fibers are long, it's cut across the grain into bite-size pieces, which makes it tender to eat.<br><br>Ours is American Wagyu, so it adds Wagyu's richness to a cut already known for flavor.",
            "“Skirt is the flavor cut. It's long and coarse, so we slice it across the grain, and it eats tender.”", "Say it")
        ]
      },
      {
        title: "How We Build It",
        sections: [
          sec("The Marinade and the Grill",
            "The skirt is marinated in star anise, black pepper, chili flakes, garlic, ginger, rice vinegar, mirin, gluten-free soy sauce and olive oil. It's grilled to the guest's temperature and cut into bite-size pieces."),
          sec("The Plate",
            "A chili pepper vinaigrette goes down first, made with piquillo and guajillo peppers, apple cider vinegar, shallots, garlic and cayenne. Then marinated poblano and red bell peppers, then the sliced steak, crumbled Fourme d'Ambert blue cheese (a French blue from the Auvergne), cilantro, saba vinegar, Maldon salt and olive oil.<br><br>Saba vinegar is made from grapes and red wine vinegar. It adds a sweet-sour finish that balances the chili and the blue cheese.",
            "Flowers Pinot Noir, Trefethen “Eshcol” Meritage.", "Pairs with"),
          sec("Say It at the Table",
            "“It's American Wagyu skirt steak, marinated in Asian spices and grilled, sliced for easy eating. It comes over a smoky chili vinaigrette with roasted peppers, crumbled French blue cheese and a sweet grape vinegar.”")
        ]
      }
    ],
    test: [
      q("Which part of the cow is skirt steak from?",
        ["The diaphragm muscle", "The tenderloin", "The ribs", "The shoulder"], 0),
      q("Why is skirt cut across the grain?",
        ["The fibers are long, so cutting across makes it tender to eat", "To make it look bigger", "To cook faster", "For marbling"], 0),
      q("Which blue cheese goes on the plate?",
        ["Fourme d'Ambert", "Gorgonzola", "Roquefort", "Stilton"], 0),
      q("What is in the marinade?",
        ["Star anise, ginger, garlic, mirin and soy", "Only salt and pepper", "Red wine and rosemary", "Buttermilk"], 0),
      q("What kind of beef is it?",
        ["American Wagyu", "A5 Japanese Wagyu", "USDA Prime", "Australian Wagyu"], 0),
      q("What goes on the plate first, under the steak?",
        ["A chili pepper vinaigrette", "Mashed potato", "Cream sauce", "Rice"], 0)
    ]
  };

  /* OTHER (STORYTELLING) · Hamachi */
  const hamachi = {
    id: "tc-2027-01-w1-hamachi",
    title: "Hamachi: A Fish With Many Names",
    category: "Food",
    chapters: [
      {
        title: "The Fish",
        sections: [
          sec("Young Yellowtail at Its Richest",
            "Hamachi is young, farm-raised Pacific yellowtail at its peak fat content. High in oil, velvety and rich, with a smooth, mild finish. Pronounced hah-MAH-chee.<br><br>In Japan, a fish like this gets a different name at each stage of growth. Hamachi is the younger stage. The same fish has other names as it grows larger.",
            "“Hamachi is young yellowtail, so it's rich and buttery. The Japanese name changes as the fish grows.”", "Say it")
        ]
      },
      {
        title: "How We Serve It",
        sections: [
          sec("The Cut Is the Prep",
            "Sliced to order and served two ways: raw as sashimi, or pressed nigiri-style over seasoned rice with a touch of wasabi. No cooking and no marinade. All the work is in the cut.<br><br>Contains fish. Nigiri also contains vinegar and mustard.",
            "Domaine de la Chezatte Sancerre Rosé, Yoshi No Gawa “Winter Warrior” sake.", "Pairs with"),
          sec("Say It at the Table",
            "“Hamachi is young Pacific yellowtail at its fattiest, so it's silky and rich but mild. It's sliced to order, as sashimi or nigiri.”")
        ]
      }
    ],
    test: [
      q("What is hamachi?",
        ["Young Pacific yellowtail", "Atlantic salmon", "Sea bream", "Bluefin tuna"], 0),
      q("What does hamachi taste like?",
        ["Rich, velvety and mild", "Sharp and metallic", "Sour and dry", "Smoky"], 0),
      q("How is it served?",
        ["Raw as sashimi or nigiri", "Fried", "Smoked", "Braised"], 0),
      q("How is it prepared before serving?",
        ["Sliced to order, with no marinade", "Marinated overnight", "Torched", "Pickled"], 0),
      q("Why is the Japanese name for the fish different at different sizes?",
        ["The name changes as the fish grows", "It depends on the season", "It depends on the chef", "It doesn't change"], 0),
      q("How do you pronounce hamachi?",
        ["hah-MAH-chee", "HAM-uh-chee", "huh-MATCH-ee", "HAY-mah-chee"], 0)
    ]
  };

  return [wine, bourbon, twilight, shishitos, skirt, hamachi];
})();
