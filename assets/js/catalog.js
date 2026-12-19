/* =====================================================================
   SITE CATALOGUE — the one file to edit when adding new material.

   How it fits together:
     LEVELS  → Sec 1 … Sec 4, each with the courses offered at that level
     CHAPTERS → belong to one level + course, and list their sections
     ITEMS   → the actual pages (manipulatives, games, notes), each tied
               to a level + course + chapter + section

   To add a new interactive:
     1. Put its HTML page in  site/<level>/<course>/<chapter folder>/
     2. Add one entry to ITEMS below (copy an existing one).
   It then appears automatically on its Manipulatives / Games / Notes page,
   under its chapter. Keep "blurb" to one short line.
   ===================================================================== */

window.SITE = {
  title: "Maths Interactives",

  /* The three kinds of material on the site. */
  types: {
    manipulative: { label: "Manipulatives",      single: "Manipulative",  icon: "" },
    game:         { label: "Games & Activities", single: "Game",          icon: "" },
    notes:        { label: "Short Notes",        single: "Notes",         icon: "" }
  },

  /* Where in the lesson an item is meant to be used. */
  stages: ["Teach", "We do", "You do", "Reinforce", "Quiz"],

  levels: [
    { id: "sec1", name: "Secondary 1", courses: ["g1", "g2", "g3"] },
    { id: "sec2", name: "Secondary 2", courses: ["g1", "g2", "g3"] },
    { id: "sec3", name: "Secondary 3", courses: ["g1", "g2", "g3-em", "g3-am"] },
    { id: "sec4", name: "Secondary 4", courses: ["g1", "g2", "g3-em", "g3-am"] }
  ],

  courses: {
    "g1":    { name: "G1",    long: "G1 Mathematics" },
    "g2":    { name: "G2",    long: "G2 Mathematics" },
    "g3":    { name: "G3",    long: "G3 Mathematics" },
    "g3-em": { name: "G3 EM", long: "G3 Elementary Mathematics" },
    "g3-am": { name: "G3 AM", long: "G3 Additional Mathematics" }
  },

  chapters: [
    /* ---------- Secondary 1 G1 (sections to be added) ---------- */
    { level: "sec1", course: "g1", num: 1,  title: "Numbers", sections: [] },
    { level: "sec1", course: "g1", num: 2,  title: "Four Operations", sections: [] },
    { level: "sec1", course: "g1", num: 3,  title: "Ratio", sections: [] },
    { level: "sec1", course: "g1", num: 4,  title: "Percentage", sections: [] },
    { level: "sec1", course: "g1", num: 5,  title: "Algebra", sections: [] },
    { level: "sec1", course: "g1", num: 6,  title: "Angles", sections: [] },
    { level: "sec1", course: "g1", num: 7,  title: "Statistics", sections: [] },
    { level: "sec1", course: "g1", num: 8,  title: "Symmetry", sections: [] },
    { level: "sec1", course: "g1", num: 9,  title: "Area and Perimeter", sections: [] },
    { level: "sec1", course: "g1", num: 10, title: "Volume and Surface Area", sections: [] },

    /* ---------- Secondary 2 G1 ---------- */
    { level: "sec2", course: "g1", num: 1, title: "Triangles and Quadrilaterals", folder: "ch01-triangles-quadrilaterals",
      sections: [
        { num: "1.1", title: "Properties of triangles" },
        { num: "1.2", title: "Constructing triangles" },
        { num: "1.3", title: "Properties of special quadrilaterals" },
        { num: "1.4", title: "Perpendicular bisectors of line segments and angle bisectors" },
        { num: "1.5", title: "Constructing quadrilaterals" }
      ] },
    { level: "sec2", course: "g1", num: 2, title: "Linear Algebraic Expressions",
      sections: [
        { num: "2.1", title: "Addition and subtraction of linear algebraic expressions" },
        { num: "2.2", title: "Simplification of linear algebraic expressions involving brackets" },
        { num: "2.3", title: "Simplification of linear algebraic fractions" }
      ] },
    { level: "sec2", course: "g1", num: 3, title: "Linear Equations in One Variable",
      sections: [
        { num: "3.1", title: "Solving linear equations in one variable" },
        { num: "3.2", title: "Solving linear equations involving brackets" },
        { num: "3.3", title: "Solving problems by formulating a linear equation" }
      ] },
    { level: "sec2", course: "g1", num: 4, title: "Functions and Graphs",
      sections: [
        { num: "4.1", title: "Introduction to Cartesian coordinates" },
        { num: "4.2", title: "Graphs of linear functions" },
        { num: "4.3", title: "Gradient and {y}-intercept of a linear function" },
        { num: "4.4", title: "Graphs in practical situations" }
      ] },
    { level: "sec2", course: "g1", num: 5, title: "Proportion",
      sections: [
        { num: "5.1", title: "Direct proportion" },
        { num: "5.2", title: "Inverse proportion" }
      ] },
    { level: "sec2", course: "g1", num: 6, title: "Rate and Speed",
      sections: [
        { num: "6.1", title: "Rate and average rate" },
        { num: "6.2", title: "Speed and average speed" },
        { num: "6.3", title: "Conversion of rates" }
      ] },
    { level: "sec2", course: "g1", num: 7, title: "Maths in Practical Situations",
      sections: [
        { num: "7.1", title: "Money exchange" },
        { num: "7.2", title: "Simple interest" },
        { num: "7.3", title: "Instalments" },
        { num: "7.4", title: "Taxation" },
        { num: "7.5", title: "Utilities bills" }
      ] },
    { level: "sec2", course: "g1", num: 8, title: "Congruence and Similarity",
      sections: [
        { num: "8.1", title: "Congruent figures" },
        { num: "8.2", title: "Similar figures" }
      ] },
    { level: "sec2", course: "g1", num: 9, title: "Pythagoras' Theorem",
      sections: [
        { num: "9.1", title: "Pythagoras' Theorem" },
        { num: "9.2", title: "Determining whether a triangle is right-angled" }
      ] },
    { level: "sec2", course: "g1", num: 10, title: "Data Analysis",
      sections: [
        { num: "10.1", title: "Dot diagrams" },
        { num: "10.2", title: "Histograms" },
        { num: "10.3", title: "Mode, mean and median" }
      ] },
    { level: "sec2", course: "g1", num: 11, title: "Probability",
      sections: [
        { num: "11.1", title: "Listing possible outcomes" },
        { num: "11.2", title: "Probability as a measure of chance" },
        { num: "11.3", title: "Sure events and impossible events" },
        { num: "11.4", title: "Probability of an event not occurring" },
        { num: "11.5", title: "Probability from data" }
      ] },
    { level: "sec2", course: "g1", num: 12, title: "Prisms and Cylinders",
      sections: [
        { num: "12.1", title: "Prisms and cylinders" },
        { num: "12.2", title: "Surface area of prisms and cylinders" },
        { num: "12.3", title: "Volume of prisms and cylinders" },
        { num: "12.4", title: "Surface area and volume of composite solids" }
      ] },
    /* ---------- Secondary 3 G1 ---------- */
    { level: "sec3", course: "g1", num: 1, title: "Indices and Standard Form",
      sections: [
        { num: "1.1", title: "Index notation" },
        { num: "1.2", title: "Zero index and negative index" },
        { num: "1.3", title: "Standard form" },
        { num: "1.4", title: "Compound interest" }
      ] },
    { level: "sec3", course: "g1", num: 2, title: "Map Scales",
      sections: [
        { num: "2.1", title: "Using map scales to find actual distance" },
        { num: "2.2", title: "Using map scales to find actual area" }
      ] },
    { level: "sec3", course: "g1", num: 3, title: "Algebraic Expansion, Fractions and the {n}th Term",
      sections: [
        { num: "3.1", title: "Expansion of the product of two linear expressions" },
        { num: "3.2", title: "Multiplication of simple algebraic fractions" },
        { num: "3.3", title: "Division of simple algebraic fractions" },
        { num: "3.4", title: "Finding the {n}th term of a number sequence" }
      ] },
    { level: "sec3", course: "g1", num: 4, title: "Factorisation and Formulas",
      sections: [
        { num: "4.1", title: "Factorisation of linear algebraic expressions" },
        { num: "4.2", title: "Factorisation of quadratic expressions" },
        { num: "4.3", title: "Changing the subject of a simple formula" }
      ] },
    { level: "sec3", course: "g1", num: 5, title: "Arc Lengths and Sector Areas",
      sections: [
        { num: "5.1", title: "Sectors and arcs" },
        { num: "5.2", title: "Arc lengths" },
        { num: "5.3", title: "Sector areas" }
      ] },
    { level: "sec3", course: "g1", num: 6, title: "Pyramids, Cones and Spheres",
      sections: [
        { num: "6.1", title: "Surface area and volume of pyramids" },
        { num: "6.2", title: "Surface area and volume of cones" },
        { num: "6.3", title: "Surface area and volume of spheres" },
        { num: "6.4", title: "Surface area and volume of composite solids" }
      ] },
    { level: "sec3", course: "g1", num: 7, title: "Cumulative Frequency",
      sections: [
        { num: "7.1", title: "Range" },
        { num: "7.2", title: "Cumulative frequency tables and diagrams" },
        { num: "7.3", title: "Percentiles, quartiles and interquartile range" }
      ] },
    { level: "sec3", course: "g1", num: 8, title: "Graphs of Linear Equations",
      sections: [
        { num: "8.1", title: "Graphs of linear equations in the form {A}{x} + {B}{y} = {C}" }
      ] },
    { level: "sec3", course: "g1", num: 9, title: "Simultaneous Linear Equations",
      sections: [
        { num: "9.1", title: "Formulating a pair of simultaneous linear equations" },
        { num: "9.2", title: "Solving by elimination" },
        { num: "9.3", title: "Solving by substitution" },
        { num: "9.4", title: "Solving by the graphical method" }
      ] }
  ],

  items: [
    {
      id: "s2g1-triangle-explorer",
      level: "sec2", course: "g1", chapter: 1, section: "1.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Triangle Explorer",
      blurb: "Drag a triangle and tear off its corners to see why they make 180°.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/triangle-explorer.html",
      minutes: 10
    },
    {
      id: "s2g1-angle-blitz",
      level: "sec2", course: "g1", chapter: 1, section: "1.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Missing Angle Blitz",
      blurb: "Find {x} against the clock. Solo or Red vs Blue.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/angle-blitz.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-1-1",
      level: "sec2", course: "g1", chapter: 1, section: "1.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Properties of Triangles",
      blurb: "Angle sum, types of triangles and the reasons to write.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-1.html",
      minutes: 5
    },
    {
      id: "s2g1-shape-impostor",
      level: "sec2", course: "g1", chapter: 1, section: "1.3",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Shape Impostor",
      blurb: "Four shapes, one crew rule, one impostor. Catch it using angles and properties.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/shape-impostor.html",
      minutes: 10
    },
    {
      id: "s2g1-quad-explorer",
      level: "sec2", course: "g1", chapter: 1, section: "1.3",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Quadrilateral Explorer",
      blurb: "Drag a quadrilateral, name its type, and cut it into 2 triangles to see why the angles make 360°.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/quad-explorer.html"
    },
    {
      id: "s2g1-algebra-discs",
      level: "sec2", course: "g1", chapter: 2, section: "2.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Algebra Discs",
      blurb: "Build expressions with discs and expand brackets on the multiplication frame.",
      path: "sec2/g1/ch02-algebraic-expressions/algebra-discs.html"
    },
    {
      id: "s2g1-term-trail",
      level: "sec2", course: "g1", chapter: 2, section: "2.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Term Trail",
      blurb: "Run the trail and steer into the lane with the right answer. Like terms and brackets.",
      path: "sec2/g1/ch02-algebraic-expressions/term-trail.html",
      minutes: 10
    },
    {
      id: "s2g1-algebra-racers",
      level: "sec2", course: "g1", chapter: 2, section: "2.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Algebra Racers",
      blurb: "A 3D kart race. Quick algebra questions at each checkpoint win power-ups to overtake.",
      path: "sec2/g1/ch02-algebraic-expressions/algebra-racers.html",
      minutes: 12
    },
    {
      id: "s2g1-algebra-racers-eq",
      level: "sec2", course: "g1", chapter: 3, section: "3.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Algebra Racers",
      blurb: "Pick the Equation Express race: solve quick linear equations to win power-ups.",
      path: "sec2/g1/ch02-algebraic-expressions/algebra-racers.html",
      minutes: 12
    },
    {
      id: "s2g1-balance-scale",
      level: "sec2", course: "g1", chapter: 3, section: "3.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Balance Scale",
      blurb: "Keep the scale balanced while you get the variable on its own.",
      path: "sec2/g1/ch03-linear-equations/balance-scale.html"
    },
    {
      id: "s2g1-escape-the-lab",
      level: "sec2", course: "g1", chapter: 3, section: "3.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Escape the Lab",
      blurb: "Escape room: find clues, solve the equations and dial the codes to get out.",
      path: "sec2/g1/ch03-linear-equations/escape-the-lab.html",
      minutes: 15
    },
    {
      id: "s2g1-coordinate-artist",
      level: "sec2", course: "g1", chapter: 4, section: "4.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Coordinate Artist",
      blurb: "Plot points to draw a picture, then read back the coordinates.",
      path: "sec2/g1/ch04-functions-graphs/coordinate-artist.html"
    },
    {
      id: "s2g1-line-explorer",
      level: "sec2", course: "g1", chapter: 4, section: "4.3",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Line Explorer",
      blurb: "Change the gradient and intercept, and watch the line move.",
      path: "sec2/g1/ch04-functions-graphs/line-explorer.html"
    },
    {
      id: "s2g1-star-beam",
      level: "sec2", course: "g1", chapter: 4, section: "4.3",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Star Beam",
      blurb: "Read coordinates, test points on a line and aim a beam to light up a row of stars.",
      path: "sec2/g1/ch04-functions-graphs/star-beam.html",
      minutes: 15
    },
    {
      id: "s2g1-proportion-lab",
      level: "sec2", course: "g1", chapter: 5, section: "5.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Proportion Lab",
      blurb: "Build a table and a graph, double one quantity and see if it is direct, inverse or neither.",
      path: "sec2/g1/ch05-proportion/proportion-lab.html"
    },
    {
      id: "s2g1-typing-rate",
      level: "sec2", course: "g1", chapter: 6, section: "6.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Typing Rate Challenge",
      blurb: "Time yourself typing two sentences and work out your average rate.",
      path: "sec2/g1/ch06-rate-speed/typing-rate.html"
    },
    {
      id: "s2g1-currency-converter",
      level: "sec2", course: "g1", chapter: 7, section: "7.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Currency Spreadsheet",
      blurb: "A mini spreadsheet that converts money with a formula, both ways.",
      path: "sec2/g1/ch07-practical-situations/currency-converter.html"
    },
    {
      id: "s2g1-map-it-onto",
      level: "sec2", course: "g1", chapter: 8, section: "8.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Map It Onto",
      blurb: "Slide, turn and flip a shape onto its twin to show it is congruent.",
      path: "sec2/g1/ch08-congruence-similarity/map-it-onto.html"
    },
    {
      id: "s2g1-similar-shape-hunt",
      level: "sec2", course: "g1", chapter: 8, section: "8.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Similar Shape Hunt",
      blurb: "Measure sides and angles, compare the ratios and find the pairs of similar shapes.",
      path: "sec2/g1/ch08-congruence-similarity/similar-shape-hunt.html"
    },
    {
      id: "s2g1-pythagoras-explorer",
      level: "sec2", course: "g1", chapter: 9, section: "9.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Pythagoras Explorer",
      blurb: "Drag a triangle with squares on its sides. What do you notice?",
      path: "sec2/g1/ch09-pythagoras/pythagoras-explorer.html"
    },
    {
      id: "s2g1-data-builder",
      level: "sec2", course: "g1", chapter: 10, section: "10.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Class Data Builder",
      blurb: "Collect class data and watch the dot diagram, histogram and averages build up.",
      path: "sec2/g1/ch10-data-analysis/data-builder.html"
    },
    {
      id: "s2g1-chance-builder",
      level: "sec2", course: "g1", chapter: 11, section: "11.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Chance Builder",
      blurb: "Build a spinner or a bag of balls, predict how likely an event is, then test it.",
      path: "sec2/g1/ch11-probability/chance-builder.html"
    },
    {
      id: "s2g1-coin-lab",
      level: "sec2", course: "g1", chapter: 11, section: "11.5",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Coin Toss Lab",
      blurb: "Toss a coin 10, 100 or 1000 times and watch the probability settle.",
      path: "sec2/g1/ch11-probability/coin-lab.html"
    },
    {
      id: "s2g1-net-folder",
      level: "sec2", course: "g1", chapter: 12, section: "12.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Net Folder",
      blurb: "Fold and unfold nets of prisms and cylinders, and find the surface area.",
      path: "sec2/g1/ch12-prisms-cylinders/net-folder.html"
    },
    {
      id: "s2g1-notes-1-2",
      level: "sec2", course: "g1", chapter: 1, section: "1.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Constructing triangles",
      blurb: "Three facts you need, and how to use ruler, protractor and compasses.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-2.html"
    },
    {
      id: "s2g1-notes-1-3",
      level: "sec2", course: "g1", chapter: 1, section: "1.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Properties of special quadrilaterals",
      blurb: "The 360° angle sum and the properties of each special quadrilateral.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-3.html"
    },
    {
      id: "s2g1-notes-1-4",
      level: "sec2", course: "g1", chapter: 1, section: "1.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Perpendicular bisectors and angle bisectors",
      blurb: "Constructing bisectors, and the equal-distance property.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-4.html"
    },
    {
      id: "s2g1-notes-1-5",
      level: "sec2", course: "g1", chapter: 1, section: "1.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Constructing quadrilaterals",
      blurb: "Step-by-step constructions of rectangles, parallelograms and trapeziums.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-5.html"
    },
    {
      id: "s2g1-notes-2-1",
      level: "sec2", course: "g1", chapter: 2, section: "2.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Adding and subtracting linear expressions",
      blurb: "Like terms, coefficients and constant terms.",
      path: "sec2/g1/ch02-algebraic-expressions/notes-2-1.html"
    },
    {
      id: "s2g1-notes-2-2",
      level: "sec2", course: "g1", chapter: 2, section: "2.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Expanding brackets",
      blurb: "Expanding brackets, including a minus sign in front.",
      path: "sec2/g1/ch02-algebraic-expressions/notes-2-2.html"
    },
    {
      id: "s2g1-notes-2-3",
      level: "sec2", course: "g1", chapter: 2, section: "2.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Simplifying algebraic fractions",
      blurb: "Adding and subtracting fractions using the LCM.",
      path: "sec2/g1/ch02-algebraic-expressions/notes-2-3.html"
    },
    {
      id: "s2g1-notes-3-1",
      level: "sec2", course: "g1", chapter: 3, section: "3.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Solving linear equations",
      blurb: "The balance method: do the same to both sides.",
      path: "sec2/g1/ch03-linear-equations/notes-3-1.html"
    },
    {
      id: "s2g1-notes-3-2",
      level: "sec2", course: "g1", chapter: 3, section: "3.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Equations with brackets",
      blurb: "Expand the brackets first, then solve.",
      path: "sec2/g1/ch03-linear-equations/notes-3-2.html"
    },
    {
      id: "s2g1-notes-3-3",
      level: "sec2", course: "g1", chapter: 3, section: "3.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Solving word problems",
      blurb: "Let, form, solve, answer.",
      path: "sec2/g1/ch03-linear-equations/notes-3-3.html"
    },
    {
      id: "s2g1-notes-4-1",
      level: "sec2", course: "g1", chapter: 4, section: "4.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Cartesian coordinates",
      blurb: "Plotting and reading points on the Cartesian plane.",
      path: "sec2/g1/ch04-functions-graphs/notes-4-1.html"
    },
    {
      id: "s2g1-notes-4-2",
      level: "sec2", course: "g1", chapter: 4, section: "4.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Graphs of linear functions",
      blurb: "Tables of values and drawing straight-line graphs.",
      path: "sec2/g1/ch04-functions-graphs/notes-4-2.html"
    },
    {
      id: "s2g1-notes-4-3",
      level: "sec2", course: "g1", chapter: 4, section: "4.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Gradient and Intercept",
      blurb: "How steep a line is and where it cuts the vertical axis.",
      path: "sec2/g1/ch04-functions-graphs/notes-4-3.html"
    },
    {
      id: "s2g1-notes-4-4",
      level: "sec2", course: "g1", chapter: 4, section: "4.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Graphs in practical situations",
      blurb: "Reading cost graphs and other real-life graphs.",
      path: "sec2/g1/ch04-functions-graphs/notes-4-4.html"
    },
    {
      id: "s2g1-mochi-flight",
      level: "sec2", course: "g1", chapter: 5, section: "5.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Mochi Flight",
      blurb: "Flap through the cloud gate with the right answer: direct and inverse proportion.",
      path: "sec2/g1/ch05-proportion/mochi-flight.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-5-1",
      level: "sec2", course: "g1", chapter: 5, section: "5.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Direct proportion",
      blurb: "The unitary method and value for money.",
      path: "sec2/g1/ch05-proportion/notes-5-1.html"
    },
    {
      id: "s2g1-notes-5-2",
      level: "sec2", course: "g1", chapter: 5, section: "5.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Inverse proportion",
      blurb: "More workers, less time: the product stays the same.",
      path: "sec2/g1/ch05-proportion/notes-5-2.html"
    },
    {
      id: "s2g1-notes-6-1",
      level: "sec2", course: "g1", chapter: 6, section: "6.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Rate and average rate",
      blurb: "Rates, and why average rate is total ÷ total.",
      path: "sec2/g1/ch06-rate-speed/notes-6-1.html"
    },
    {
      id: "s2g1-notes-6-2",
      level: "sec2", course: "g1", chapter: 6, section: "6.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Speed and average speed",
      blurb: "Distance, speed and time, including rest stops.",
      path: "sec2/g1/ch06-rate-speed/notes-6-2.html"
    },
    {
      id: "s2g1-notes-6-3",
      level: "sec2", course: "g1", chapter: 6, section: "6.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Converting rates",
      blurb: "Switching between km/h and m/s.",
      path: "sec2/g1/ch06-rate-speed/notes-6-3.html"
    },
    {
      id: "s2g1-budget-voyage",
      level: "sec2", course: "g1", chapter: 7, section: "7.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Budget Voyage",
      blurb: "Travel from the bank to the money changer, shops and restaurants. Earn a passport stamp for each money question.",
      path: "sec2/g1/ch07-practical-situations/budget-voyage.html",
      minutes: 15
    },
    {
      id: "s2g1-notes-7-1",
      level: "sec2", course: "g1", chapter: 7, section: "7.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Money exchange",
      blurb: "Converting currencies through 1 unit.",
      path: "sec2/g1/ch07-practical-situations/notes-7-1.html"
    },
    {
      id: "s2g1-notes-7-2",
      level: "sec2", course: "g1", chapter: 7, section: "7.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Simple interest",
      blurb: "Interest that is the same every year.",
      path: "sec2/g1/ch07-practical-situations/notes-7-2.html"
    },
    {
      id: "s2g1-notes-7-3",
      level: "sec2", course: "g1", chapter: 7, section: "7.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Instalments",
      blurb: "Deposit plus instalments versus the cash price.",
      path: "sec2/g1/ch07-practical-situations/notes-7-3.html"
    },
    {
      id: "s2g1-notes-7-4",
      level: "sec2", course: "g1", chapter: 7, section: "7.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Taxation",
      blurb: "GST, service charge and income tax bands.",
      path: "sec2/g1/ch07-practical-situations/notes-7-4.html"
    },
    {
      id: "s2g1-notes-7-5",
      level: "sec2", course: "g1", chapter: 7, section: "7.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Utilities bills",
      blurb: "Water, electricity and gas bills with GST.",
      path: "sec2/g1/ch07-practical-situations/notes-7-5.html"
    },
    {
      id: "s2g1-copy-cat-studio",
      level: "sec2", course: "g1", chapter: 8, section: "8.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Copy Cat Studio",
      blurb: "Turn and flip pieces to fit their frames, match corresponding corners, and use scale factors to find missing lengths.",
      path: "sec2/g1/ch08-congruence-similarity/copy-cat-studio.html",
      minutes: 15
    },
    {
      id: "s2g1-notes-8-1",
      level: "sec2", course: "g1", chapter: 8, section: "8.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Congruent figures",
      blurb: "Same shape and size, named in the right order.",
      path: "sec2/g1/ch08-congruence-similarity/notes-8-1.html"
    },
    {
      id: "s2g1-notes-8-2",
      level: "sec2", course: "g1", chapter: 8, section: "8.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Similar figures",
      blurb: "Equal angles, sides in the same ratio.",
      path: "sec2/g1/ch08-congruence-similarity/notes-8-2.html"
    },
    {
      id: "s2g1-drone-drop",
      level: "sec2", course: "g1", chapter: 9, section: "9.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Drone Drop",
      blurb: "Work out straight-line distances with Pythagoras' Theorem, then fly the parcel drone across the city.",
      path: "sec2/g1/ch09-pythagoras/drone-drop.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-9-1",
      level: "sec2", course: "g1", chapter: 9, section: "9.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Pythagoras' Theorem",
      blurb: "Finding the hypotenuse or a shorter side.",
      path: "sec2/g1/ch09-pythagoras/notes-9-1.html"
    },
    {
      id: "s2g1-notes-9-2",
      level: "sec2", course: "g1", chapter: 9, section: "9.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Is it a right-angled triangle?",
      blurb: "Testing whether a triangle has a right angle.",
      path: "sec2/g1/ch09-pythagoras/notes-9-2.html"
    },
    {
      id: "s2g1-weather-watch",
      level: "sec2", course: "g1", chapter: 10, section: "10.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Weather Watch",
      blurb: "Read dot diagrams and histograms and find averages to launch the school's weather balloon.",
      path: "sec2/g1/ch10-data-analysis/weather-watch.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-10-1",
      level: "sec2", course: "g1", chapter: 10, section: "10.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Dot diagrams",
      blurb: "One dot per value, and spotting outliers.",
      path: "sec2/g1/ch10-data-analysis/notes-10-1.html"
    },
    {
      id: "s2g1-notes-10-2",
      level: "sec2", course: "g1", chapter: 10, section: "10.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Histograms",
      blurb: "Grouped data in equal class intervals, with no gaps.",
      path: "sec2/g1/ch10-data-analysis/notes-10-2.html"
    },
    {
      id: "s2g1-notes-10-3",
      level: "sec2", course: "g1", chapter: 10, section: "10.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Mode, mean and median",
      blurb: "Three averages, and what an outlier does to them.",
      path: "sec2/g1/ch10-data-analysis/notes-10-3.html"
    },
    {
      id: "s2g1-colour-catcher",
      level: "sec2", course: "g1", chapter: 11, section: "11.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Colour Catcher",
      blurb: "Find probabilities, then catch the target colour as the Colour Machine drops balls at random.",
      path: "sec2/g1/ch11-probability/colour-catcher.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-11-1",
      level: "sec2", course: "g1", chapter: 11, section: "11.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Listing possible outcomes",
      blurb: "Outcomes and events.",
      path: "sec2/g1/ch11-probability/notes-11-1.html"
    },
    {
      id: "s2g1-notes-11-2",
      level: "sec2", course: "g1", chapter: 11, section: "11.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Probability as a measure of chance",
      blurb: "Favourable outcomes over total outcomes, from 0 to 1.",
      path: "sec2/g1/ch11-probability/notes-11-2.html"
    },
    {
      id: "s2g1-notes-11-3",
      level: "sec2", course: "g1", chapter: 11, section: "11.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Sure and impossible events",
      blurb: "Probabilities of 1 and 0.",
      path: "sec2/g1/ch11-probability/notes-11-3.html"
    },
    {
      id: "s2g1-notes-11-4",
      level: "sec2", course: "g1", chapter: 11, section: "11.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Probability of an event not happening",
      blurb: "One minus the probability that it happens.",
      path: "sec2/g1/ch11-probability/notes-11-4.html"
    },
    {
      id: "s2g1-notes-11-5",
      level: "sec2", course: "g1", chapter: 11, section: "11.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Probability from data",
      blurb: "Estimating probability from experiments.",
      path: "sec2/g1/ch11-probability/notes-11-5.html"
    },
    {
      id: "s2g1-gift-wrap-factory",
      level: "sec2", course: "g1", chapter: 12, section: "12.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Gift Wrap Factory",
      blurb: "Turn 3D gifts to read their measurements, then find the surface area to wrap them or the volume to fill them.",
      path: "sec2/g1/ch12-prisms-cylinders/gift-wrap-factory.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-12-1",
      level: "sec2", course: "g1", chapter: 12, section: "12.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Prisms and cylinders",
      blurb: "What makes a solid a prism or a cylinder.",
      path: "sec2/g1/ch12-prisms-cylinders/notes-12-1.html"
    },
    {
      id: "s2g1-notes-12-2",
      level: "sec2", course: "g1", chapter: 12, section: "12.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Surface area",
      blurb: "The total area of the net.",
      path: "sec2/g1/ch12-prisms-cylinders/notes-12-2.html"
    },
    {
      id: "s2g1-notes-12-3",
      level: "sec2", course: "g1", chapter: 12, section: "12.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Volume",
      blurb: "Base area × height, and converting to litres.",
      path: "sec2/g1/ch12-prisms-cylinders/notes-12-3.html"
    },
    {
      id: "s2g1-notes-12-4",
      level: "sec2", course: "g1", chapter: 12, section: "12.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Composite solids",
      blurb: "Splitting solids, and leaving out hidden faces.",
      path: "sec2/g1/ch12-prisms-cylinders/notes-12-4.html"
    },
    {
      id: "s3g1-index-ladder",
      level: "sec3", course: "g1", chapter: 1, section: "1.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Index Ladder",
      blurb: "Step down a ladder of powers to see why {a}^(0) = 1 and {a}^(−{n}) = 1/{a}^({n}).",
      path: "sec3/g1/ch01-indices-standard-form/index-ladder.html"
    },
    {
      id: "s3g1-standard-form-slider",
      level: "sec3", course: "g1", chapter: 1, section: "1.3",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Standard Form Slider",
      blurb: "Slide the decimal point to write big and small numbers in standard form.",
      path: "sec3/g1/ch01-indices-standard-form/standard-form-slider.html"
    },
    {
      id: "s3g1-map-scale-explorer",
      level: "sec3", course: "g1", chapter: 2, section: "2.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Map Scale Explorer",
      blurb: "Measure routes and count squares on an island map, then scale up.",
      path: "sec3/g1/ch02-map-scales/map-scale-explorer.html"
    },
    {
      id: "s3g1-quadratic-frame",
      level: "sec3", course: "g1", chapter: 3, section: "3.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Multiplication Frame: Expand",
      blurb: "Expand two brackets with algebra discs on the multiplication frame.",
      path: "sec3/g1/ch03-algebraic-expressions/quadratic-frame.html"
    },
    {
      id: "s3g1-quadratic-frame-factorise",
      level: "sec3", course: "g1", chapter: 4, section: "4.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Multiplication Frame: Factorise",
      blurb: "Try factor pairs until the diagonals add up to the middle term.",
      path: "sec3/g1/ch03-algebraic-expressions/quadratic-frame.html#factorise"
    },
    {
      id: "s3g1-formula-solver",
      level: "sec3", course: "g1", chapter: 4, section: "4.3",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Formula Solver",
      blurb: "Make any letter the subject, step by step, then substitute.",
      path: "sec3/g1/ch04-factorisation-formulas/formula-solver.html"
    },
    {
      id: "s3g1-sector-explorer",
      level: "sec3", course: "g1", chapter: 5, section: "5.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Sector Explorer",
      blurb: "Drag a sector open and compare its arc and area with the whole circle.",
      path: "sec3/g1/ch05-arcs-sectors/sector-explorer.html"
    },
    {
      id: "s3g1-fill-it-up",
      level: "sec3", course: "g1", chapter: 6, section: "6.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Fill It Up",
      blurb: "Pour beans from a pyramid, cone or sphere to find their volume formulas.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/fill-it-up.html"
    },
    {
      id: "s3g1-cf-builder",
      level: "sec3", course: "g1", chapter: 7, section: "7.2",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Cumulative Frequency Builder",
      blurb: "Build a cumulative frequency curve and read off the median and quartiles.",
      path: "sec3/g1/ch07-cumulative-frequency/cf-builder.html"
    },
    {
      id: "s3g1-two-lines",
      level: "sec3", course: "g1", chapter: 9, section: "9.4",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Where Lines Meet",
      blurb: "Draw two linear equations and find the point that fits both.",
      path: "sec3/g1/ch09-simultaneous-equations/two-lines.html"
    },
    {
      id: "s3g1-tiny-to-titanic",
      level: "sec3", course: "g1", chapter: 1, section: "1.3",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Tiny to Titanic",
      blurb: "Put numbers in standard form in order, from tiny to titanic.",
      path: "sec3/g1/ch01-indices-standard-form/tiny-to-titanic.html",
      minutes: 10
    },
    {
      id: "s3g1-map-quest",
      level: "sec3", course: "g1", chapter: 2, section: "2.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Map Quest",
      blurb: "Measure on an island map, use the scale and find real distances and areas.",
      path: "sec3/g1/ch02-map-scales/map-quest.html",
      minutes: 10
    },
    {
      id: "s3g1-pattern-garden",
      level: "sec3", course: "g1", chapter: 3, section: "3.4",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Pattern Garden",
      blurb: "Find the {n}th term of growing patterns and use it to see far ahead.",
      path: "sec3/g1/ch03-algebraic-expressions/pattern-garden.html",
      minutes: 10
    },
    {
      id: "s3g1-factor-cafe",
      level: "sec3", course: "g1", chapter: 4, section: "4.2",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Factor Café",
      blurb: "Serve each quadratic order factorised by picking the right pair of numbers.",
      path: "sec3/g1/ch04-factorisation-formulas/factor-cafe.html",
      minutes: 10
    },
    {
      id: "s3g1-slice-right",
      level: "sec3", course: "g1", chapter: 5, section: "5.2",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Slice Right",
      blurb: "Cut pizza slices with exactly the right arc length or area.",
      path: "sec3/g1/ch05-arcs-sectors/slice-right.html",
      minutes: 10
    },
    {
      id: "s3g1-scoop-showdown",
      level: "sec3", course: "g1", chapter: 6, section: "6.3",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Scoop Showdown",
      blurb: "Rank ice cream tubs of different shapes by volume or surface area.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/scoop-showdown.html",
      minutes: 10
    },
    {
      id: "s3g1-curve-detective",
      level: "sec3", course: "g1", chapter: 7, section: "7.3",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Curve Detective",
      blurb: "Read medians, quartiles and counts off cumulative frequency curves.",
      path: "sec3/g1/ch07-cumulative-frequency/curve-detective.html",
      minutes: 10
    },
    {
      id: "s3g1-firefly-lines",
      level: "sec3", course: "g1", chapter: 8, section: "8.1",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Firefly Lines",
      blurb: "Draw and name lines like 3{x} + 2{y} = 12 to light up the fireflies.",
      path: "sec3/g1/ch08-graphs-linear-equations/firefly-lines.html",
      minutes: 10
    },
    {
      id: "s3g1-hawker-hunt",
      level: "sec3", course: "g1", chapter: 9, section: "9.2",
      type: "game", stages: ["You do", "Reinforce"],
      title: "Hawker Hunt",
      blurb: "Work out hawker prices from two receipts using elimination.",
      path: "sec3/g1/ch09-simultaneous-equations/hawker-hunt.html",
      minutes: 10
    },
    {
      id: "s3g1-notes-1-1",
      level: "sec3", course: "g1", chapter: 1, section: "1.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Index notation",
      blurb: "Bases, indices and evaluating powers.",
      path: "sec3/g1/ch01-indices-standard-form/notes-1-1.html"
    },
    {
      id: "s3g1-notes-1-2",
      level: "sec3", course: "g1", chapter: 1, section: "1.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Zero and negative indices",
      blurb: "Why {a}^(0) = 1 and {a}^(−{n}) = 1/{a}^({n}).",
      path: "sec3/g1/ch01-indices-standard-form/notes-1-2.html"
    },
    {
      id: "s3g1-notes-1-3",
      level: "sec3", course: "g1", chapter: 1, section: "1.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Standard form",
      blurb: "Writing and calculating with {A} × 10^({n}).",
      path: "sec3/g1/ch01-indices-standard-form/notes-1-3.html"
    },
    {
      id: "s3g1-notes-1-4",
      level: "sec3", course: "g1", chapter: 1, section: "1.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Compound interest",
      blurb: "Using {T} = {P}(1 + {r}/100)^({n}), yearly or monthly.",
      path: "sec3/g1/ch01-indices-standard-form/notes-1-4.html"
    },
    {
      id: "s3g1-notes-2-1",
      level: "sec3", course: "g1", chapter: 2, section: "2.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Map scales: actual distance",
      blurb: "Scales as 1 : {n}, and converting map and actual lengths.",
      path: "sec3/g1/ch02-map-scales/notes-2-1.html"
    },
    {
      id: "s3g1-notes-2-2",
      level: "sec3", course: "g1", chapter: 2, section: "2.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Map scales: actual area",
      blurb: "Square the length scale to work with areas.",
      path: "sec3/g1/ch02-map-scales/notes-2-2.html"
    },
    {
      id: "s3g1-notes-3-1",
      level: "sec3", course: "g1", chapter: 3, section: "3.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Expanding two brackets",
      blurb: "Expanding ({a} + {b})({c} + {d}) with the multiplication frame.",
      path: "sec3/g1/ch03-algebraic-expressions/notes-3-1.html"
    },
    {
      id: "s3g1-notes-3-2",
      level: "sec3", course: "g1", chapter: 3, section: "3.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Multiplying algebraic fractions",
      blurb: "Cancel common factors, then multiply.",
      path: "sec3/g1/ch03-algebraic-expressions/notes-3-2.html"
    },
    {
      id: "s3g1-notes-3-3",
      level: "sec3", course: "g1", chapter: 3, section: "3.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Dividing algebraic fractions",
      blurb: "Multiply by the reciprocal.",
      path: "sec3/g1/ch03-algebraic-expressions/notes-3-3.html"
    },
    {
      id: "s3g1-notes-3-4",
      level: "sec3", course: "g1", chapter: 3, section: "3.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "The {n}th term",
      blurb: "Finding and using the {n}th term of a sequence.",
      path: "sec3/g1/ch03-algebraic-expressions/notes-3-4.html"
    },
    {
      id: "s3g1-notes-4-1",
      level: "sec3", course: "g1", chapter: 4, section: "4.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Factorising linear expressions",
      blurb: "Taking out the highest common factor.",
      path: "sec3/g1/ch04-factorisation-formulas/notes-4-1.html"
    },
    {
      id: "s3g1-notes-4-2",
      level: "sec3", course: "g1", chapter: 4, section: "4.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Factorising quadratics",
      blurb: "Factorising {x}² + {p}{x} + {q} with the multiplication frame.",
      path: "sec3/g1/ch04-factorisation-formulas/notes-4-2.html"
    },
    {
      id: "s3g1-notes-4-3",
      level: "sec3", course: "g1", chapter: 4, section: "4.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Changing the subject",
      blurb: "Rearranging formulas, then substituting.",
      path: "sec3/g1/ch04-factorisation-formulas/notes-4-3.html"
    },
    {
      id: "s3g1-notes-5-1",
      level: "sec3", course: "g1", chapter: 5, section: "5.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Sectors and arcs",
      blurb: "Minor and major arcs and sectors.",
      path: "sec3/g1/ch05-arcs-sectors/notes-5-1.html"
    },
    {
      id: "s3g1-notes-5-2",
      level: "sec3", course: "g1", chapter: 5, section: "5.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Arc length",
      blurb: "Arc length as a fraction of the circumference.",
      path: "sec3/g1/ch05-arcs-sectors/notes-5-2.html"
    },
    {
      id: "s3g1-notes-5-3",
      level: "sec3", course: "g1", chapter: 5, section: "5.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Sector area",
      blurb: "Sector area as a fraction of the circle's area.",
      path: "sec3/g1/ch05-arcs-sectors/notes-5-3.html"
    },
    {
      id: "s3g1-notes-6-1",
      level: "sec3", course: "g1", chapter: 6, section: "6.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Pyramids",
      blurb: "Volume and surface area of pyramids.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/notes-6-1.html"
    },
    {
      id: "s3g1-notes-6-2",
      level: "sec3", course: "g1", chapter: 6, section: "6.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Cones",
      blurb: "Volume and surface area of cones.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/notes-6-2.html"
    },
    {
      id: "s3g1-notes-6-3",
      level: "sec3", course: "g1", chapter: 6, section: "6.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Spheres",
      blurb: "Volume and surface area of spheres and hemispheres.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/notes-6-3.html"
    },
    {
      id: "s3g1-notes-6-4",
      level: "sec3", course: "g1", chapter: 6, section: "6.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Composite solids",
      blurb: "Adding and removing pyramids, cones and spheres.",
      path: "sec3/g1/ch06-pyramids-cones-spheres/notes-6-4.html"
    },
    {
      id: "s3g1-notes-7-1",
      level: "sec3", course: "g1", chapter: 7, section: "7.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Range",
      blurb: "Range and comparing how spread out data is.",
      path: "sec3/g1/ch07-cumulative-frequency/notes-7-1.html"
    },
    {
      id: "s3g1-notes-7-2",
      level: "sec3", course: "g1", chapter: 7, section: "7.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Cumulative frequency",
      blurb: "Cumulative frequency tables and curves.",
      path: "sec3/g1/ch07-cumulative-frequency/notes-7-2.html"
    },
    {
      id: "s3g1-notes-7-3",
      level: "sec3", course: "g1", chapter: 7, section: "7.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Percentiles and quartiles",
      blurb: "Median, quartiles and interquartile range from a curve.",
      path: "sec3/g1/ch07-cumulative-frequency/notes-7-3.html"
    },
    {
      id: "s3g1-notes-8-1",
      level: "sec3", course: "g1", chapter: 8, section: "8.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Graphs of {A}{x} + {B}{y} = {C}",
      blurb: "Gradient, intercept and drawing the graph.",
      path: "sec3/g1/ch08-graphs-linear-equations/notes-8-1.html"
    },
    {
      id: "s3g1-notes-9-1",
      level: "sec3", course: "g1", chapter: 9, section: "9.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Forming simultaneous equations",
      blurb: "Writing a pair of equations from a word problem.",
      path: "sec3/g1/ch09-simultaneous-equations/notes-9-1.html"
    },
    {
      id: "s3g1-notes-9-2",
      level: "sec3", course: "g1", chapter: 9, section: "9.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Elimination method",
      blurb: "Adding or subtracting equations to remove a variable.",
      path: "sec3/g1/ch09-simultaneous-equations/notes-9-2.html"
    },
    {
      id: "s3g1-notes-9-3",
      level: "sec3", course: "g1", chapter: 9, section: "9.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Substitution method",
      blurb: "Making one variable the subject and substituting.",
      path: "sec3/g1/ch09-simultaneous-equations/notes-9-3.html"
    },
    {
      id: "s3g1-notes-9-4",
      level: "sec3", course: "g1", chapter: 9, section: "9.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Graphical method",
      blurb: "The solution is where the two lines meet.",
      path: "sec3/g1/ch09-simultaneous-equations/notes-9-4.html"
    }
  ]
};

/* Maths markup in titles and blurbs: {x} → italic serif letter, ^(…) → superscript. */
window.SITE.fmt = function (str) {
  return String(str)
    .replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))
    .replace(/\^\(([^)]*)\)/g, "<sup>$1</sup>")
    .replace(/\{([A-Za-z]{1,2})\}/g, '<i class="m">$1</i>');
};

