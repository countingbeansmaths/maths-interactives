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
    manipulative: { label: "Manipulatives",      single: "Manipulative",  icon: "✋" },
    game:         { label: "Games & Activities", single: "Game",          icon: "🎮" },
    notes:        { label: "Short Notes",        single: "Notes",         icon: "📝" }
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
        { num: "4.3", title: "Gradient and y-intercept of a linear function" },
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
      blurb: "Find x against the clock. Solo or Red vs Blue.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/angle-blitz.html",
      minutes: 10
    },
    {
      id: "s2g1-notes-1-1",
      level: "sec2", course: "g1", chapter: 1, section: "1.1",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Properties of Triangles",
      blurb: "Angle sum, types of triangles and the reasons to write.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-1.html",
      minutes: 5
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
      id: "s2g1-balance-scale",
      level: "sec2", course: "g1", chapter: 3, section: "3.1",
      type: "manipulative", stages: ["Teach", "We do"],
      title: "Balance Scale",
      blurb: "Keep the scale balanced while you get the variable on its own.",
      path: "sec2/g1/ch03-linear-equations/balance-scale.html"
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
      level: "sec2", course: "g1", chapter: 1, section: "1.2–1.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Constructions and Quadrilaterals",
      blurb: "Constructing triangles, special quadrilaterals, bisectors.",
      path: "sec2/g1/ch01-triangles-quadrilaterals/notes-1-2-to-1-5.html"
    },
    {
      id: "s2g1-notes-2",
      level: "sec2", course: "g1", chapter: 2, section: "2.1–2.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Linear Algebraic Expressions",
      blurb: "Like terms, expanding brackets, algebraic fractions.",
      path: "sec2/g1/ch02-algebraic-expressions/notes-2.html"
    },
    {
      id: "s2g1-notes-3",
      level: "sec2", course: "g1", chapter: 3, section: "3.1–3.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Linear Equations",
      blurb: "Balance method, brackets and word problems.",
      path: "sec2/g1/ch03-linear-equations/notes-3.html"
    },
    {
      id: "s2g1-notes-4",
      level: "sec2", course: "g1", chapter: 4, section: "4.1–4.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Functions and Graphs",
      blurb: "Coordinates, straight-line graphs, gradient and y-intercept.",
      path: "sec2/g1/ch04-functions-graphs/notes-4.html"
    },
    {
      id: "s2g1-notes-5",
      level: "sec2", course: "g1", chapter: 5, section: "5.1–5.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Proportion",
      blurb: "Direct and inverse proportion with the unitary method.",
      path: "sec2/g1/ch05-proportion/notes-5.html"
    },
    {
      id: "s2g1-notes-6",
      level: "sec2", course: "g1", chapter: 6, section: "6.1–6.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Rate and Speed",
      blurb: "Average rate, average speed and converting units.",
      path: "sec2/g1/ch06-rate-speed/notes-6.html"
    },
    {
      id: "s2g1-notes-7",
      level: "sec2", course: "g1", chapter: 7, section: "7.1–7.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Maths in Practical Situations",
      blurb: "Exchange, interest, instalments, tax and bills.",
      path: "sec2/g1/ch07-practical-situations/notes-7.html"
    },
    {
      id: "s2g1-notes-8",
      level: "sec2", course: "g1", chapter: 8, section: "8.1–8.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Congruence and Similarity",
      blurb: "Same shape and size, or same shape and scaled.",
      path: "sec2/g1/ch08-congruence-similarity/notes-8.html"
    },
    {
      id: "s2g1-notes-9",
      level: "sec2", course: "g1", chapter: 9, section: "9.1–9.2",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Pythagoras' Theorem",
      blurb: "Finding sides and testing for a right angle.",
      path: "sec2/g1/ch09-pythagoras/notes-9.html"
    },
    {
      id: "s2g1-notes-10",
      level: "sec2", course: "g1", chapter: 10, section: "10.1–10.3",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Data Analysis",
      blurb: "Dot diagrams, histograms, mode, mean and median.",
      path: "sec2/g1/ch10-data-analysis/notes-10.html"
    },
    {
      id: "s2g1-notes-11",
      level: "sec2", course: "g1", chapter: 11, section: "11.1–11.5",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Probability",
      blurb: "Outcomes, the 0 to 1 scale and probability from data.",
      path: "sec2/g1/ch11-probability/notes-11.html"
    },
    {
      id: "s2g1-notes-12",
      level: "sec2", course: "g1", chapter: 12, section: "12.1–12.4",
      type: "notes", stages: ["Teach", "Reinforce"],
      title: "Notes: Prisms and Cylinders",
      blurb: "Surface area and volume, including composite solids.",
      path: "sec2/g1/ch12-prisms-cylinders/notes-12.html"
    }
  ]
};
