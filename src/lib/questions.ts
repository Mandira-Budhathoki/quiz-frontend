export type Option = { id: string; text: string; correct: boolean }
export type Question = { id: string; text: string; options: Option[] }
export type CategoryKey = "sports" | "entertainment" | "brainy" | "science" | "funny"

export const QUIZ_CATEGORIES: Record<CategoryKey, Question[]> = {
  sports: [
    { id: "s1", text: "Who won the FIFA World Cup 2022?", options: [
      { id: "a", text: "Argentina", correct: true },
      { id: "b", text: "France", correct: false },
      { id: "c", text: "Brazil", correct: false },
      { id: "d", text: "Germany", correct: false },
    ]},
    { id: "s2", text: "In tennis, what does 'love' mean?", options: [
      { id: "a", text: "Advantage", correct: false },
      { id: "b", text: "Zero", correct: true },
      { id: "c", text: "Deuce", correct: false },
      { id: "d", text: "Let", correct: false },
    ]},
    { id: "s3", text: "How many players on a basketball team on court?", options: [
      { id: "a", text: "4", correct: false },
      { id: "b", text: "5", correct: true },
      { id: "c", text: "6", correct: false },
      { id: "d", text: "7", correct: false },
    ]},
    { id: "s4", text: "The 'Ashes' is contested in which sport?", options: [
      { id: "a", text: "Rugby", correct: false },
      { id: "b", text: "Cricket", correct: true },
      { id: "c", text: "Hockey", correct: false },
      { id: "d", text: "Baseball", correct: false },
    ]},
    { id: "s5", text: "What is a perfect score in bowling?", options: [
      { id: "a", text: "200", correct: false },
      { id: "b", text: "250", correct: false },
      { id: "c", text: "300", correct: true },
      { id: "d", text: "350", correct: false },
    ]},
    { id: "s6", text: "In football, the offside rule stops what?", options: [
      { id: "a", text: "Time wasting", correct: false },
      { id: "b", text: "Goal hanging", correct: true },
      { id: "c", text: "Handball", correct: false },
      { id: "d", text: "Fouls in box", correct: false },
    ]},
    { id: "s7", text: "Olympic host city in 2012?", options: [
      { id: "a", text: "Beijing", correct: false },
      { id: "b", text: "London", correct: true },
      { id: "c", text: "Rio", correct: false },
      { id: "d", text: "Tokyo", correct: false },
    ]},
    { id: "s8", text: "How long is a marathon?", options: [
      { id: "a", text: "26.2 miles", correct: true },
      { id: "b", text: "25 miles", correct: false },
      { id: "c", text: "24 miles", correct: false },
      { id: "d", text: "27.2 miles", correct: false },
    ]},
    { id: "s9", text: "Which country invented sumo wrestling?", options: [
      { id: "a", text: "China", correct: false },
      { id: "b", text: "Japan", correct: true },
      { id: "c", text: "Korea", correct: false },
      { id: "d", text: "Mongolia", correct: false },
    ]},
    { id: "s10", text: "What is the term for three goals by one player?", options: [
      { id: "a", text: "Brace", correct: false },
      { id: "b", text: "Hat-trick", correct: true },
      { id: "c", text: "Triple", correct: false },
      { id: "d", text: "Treble", correct: false },
    ]},
  ],

  entertainment: [
    { id: "e1", text: "Which streaming service released 'Stranger Things'?", options: [
      { id: "a", text: "Netflix", correct: true },
      { id: "b", text: "Hulu", correct: false },
      { id: "c", text: "Prime Video", correct: false },
      { id: "d", text: "Disney+", correct: false },
    ]},
    { id: "e2", text: "Who directed 'Inception'?", options: [
      { id: "a", text: "Christopher Nolan", correct: true },
      { id: "b", text: "James Cameron", correct: false },
      { id: "c", text: "Ridley Scott", correct: false },
      { id: "d", text: "Denis Villeneuve", correct: false },
    ]},
    { id: "e3", text: "Best Picture Oscar is awarded in which event?", options: [
      { id: "a", text: "The Oscars", correct: true },
      { id: "b", text: "The Emmys", correct: false },
      { id: "c", text: "The Grammys", correct: false },
      { id: "d", text: "The Tonys", correct: false },
    ]},
    { id: "e4", text: "What is Pixar’s lamp mascot called?", options: [
      { id: "a", text: "Luxo Jr.", correct: true },
      { id: "b", text: "Pixo", correct: false },
      { id: "c", text: "Luma", correct: false },
      { id: "d", text: "Luxi", correct: false },
    ]},
    { id: "e5", text: "Which singer is known as the 'Queen of Pop'?", options: [
      { id: "a", text: "Beyoncé", correct: false },
      { id: "b", text: "Madonna", correct: true },
      { id: "c", text: "Adele", correct: false },
      { id: "d", text: "Rihanna", correct: false },
    ]},
    { id: "e6", text: "Which franchise features the 'One Ring'?", options: [
      { id: "a", text: "Harry Potter", correct: false },
      { id: "b", text: "The Lord of the Rings", correct: true },
      { id: "c", text: "Narnia", correct: false },
      { id: "d", text: "Star Wars", correct: false },
    ]},
    { id: "e7", text: "First Pokémon game generation released on which platform?", options: [
      { id: "a", text: "Game Boy", correct: true },
      { id: "b", text: "GameCube", correct: false },
      { id: "c", text: "Nintendo 64", correct: false },
      { id: "d", text: "SNES", correct: false },
    ]},
    { id: "e8", text: "Which show popularized 'Winter is Coming'?", options: [
      { id: "a", text: "The Witcher", correct: false },
      { id: "b", text: "Game of Thrones", correct: true },
      { id: "c", text: "Vikings", correct: false },
      { id: "d", text: "The Last Kingdom", correct: false },
    ]},
    { id: "e9", text: "Studio behind 'Spirited Away'?", options: [
      { id: "a", text: "Studio Ghibli", correct: true },
      { id: "b", text: "Toei Animation", correct: false },
      { id: "c", text: "Madhouse", correct: false },
      { id: "d", text: "Bones", correct: false },
    ]},
    { id: "e10", text: "Character who says 'I am your father'?", options: [
      { id: "a", text: "Darth Vader", correct: true },
      { id: "b", text: "Yoda", correct: false },
      { id: "c", text: "Luke", correct: false },
      { id: "d", text: "Obi-Wan", correct: false },
    ]},
  ],

  brainy: [
    { id: "b1", text: "What is the next number: 2, 3, 5, 8, 13, ?", options: [
      { id: "a", text: "18", correct: false },
      { id: "b", text: "21", correct: true },
      { id: "c", text: "20", correct: false },
      { id: "d", text: "22", correct: false },
    ]},
    { id: "b2", text: "If ALL SQUARES are RECTANGLES, then:", options: [
      { id: "a", text: "All rectangles are squares", correct: false },
      { id: "b", text: "Some rectangles are squares", correct: true },
      { id: "c", text: "No rectangles are squares", correct: false },
      { id: "d", text: "Squares are circles", correct: false },
    ]},
    { id: "b3", text: "Which is always true for even integers?", options: [
      { id: "a", text: "Divisible by 3", correct: false },
      { id: "b", text: "Divisible by 2", correct: true },
      { id: "c", text: "Prime", correct: false },
      { id: "d", text: "Odd", correct: false },
    ]},
    { id: "b4", text: "An anagram of 'LISTEN' is:", options: [
      { id: "a", text: "SILENT", correct: true },
      { id: "b", text: "SINGLE", correct: false },
      { id: "c", text: "ISLAND", correct: false },
      { id: "d", text: "LINEST", correct: false },
    ]},
    { id: "b5", text: "What is 12% of 250?", options: [
      { id: "a", text: "20", correct: false },
      { id: "b", text: "30", correct: true },
      { id: "c", text: "35", correct: false },
      { id: "d", text: "28", correct: false },
    ]},
    { id: "b6", text: "If A=1, B=2,... then 'CAT' sums to:", options: [
      { id: "a", text: "22", correct: false },
      { id: "b", text: "24", correct: true }, // C=3, A=1, T=20
      { id: "c", text: "26", correct: false },
      { id: "d", text: "28", correct: false },
    ]},
    { id: "b7", text: "What is the median of [7, 1, 3]?", options: [
      { id: "a", text: "3", correct: false },
      { id: "b", text: "7", correct: false },
      { id: "c", text: "1", correct: false },
      { id: "d", text: "3 after sorting", correct: true },
    ]},
    { id: "b8", text: "LOGIC: If it rains, the ground gets wet. It rains. Therefore?", options: [
      { id: "a", text: "Ground is dry", correct: false },
      { id: "b", text: "Ground gets wet", correct: true },
      { id: "c", text: "Sky clears", correct: false },
      { id: "d", text: "Nothing follows", correct: false },
    ]},
    { id: "b9", text: "Find x: 3x + 5 = 20", options: [
      { id: "a", text: "4", correct: false },
      { id: "b", text: "5", correct: true },
      { id: "c", text: "6", correct: false },
      { id: "d", text: "7", correct: false },
    ]},
    { id: "b10", text: "Binary of decimal 5 is:", options: [
      { id: "a", text: "101", correct: true },
      { id: "b", text: "100", correct: false },
      { id: "c", text: "111", correct: false },
      { id: "d", text: "110", correct: false },
    ]},
  ],

  science: [
    { id: "sc1", text: "Water boils at what temp at sea level?", options: [
      { id: "a", text: "90°C", correct: false },
      { id: "b", text: "100°C", correct: true },
      { id: "c", text: "110°C", correct: false },
      { id: "d", text: "80°C", correct: false },
    ]},
    { id: "sc2", text: "H2O is composed of:", options: [
      { id: "a", text: "2 Hydrogen, 1 Oxygen", correct: true },
      { id: "b", text: "1 Hydrogen, 2 Oxygen", correct: false },
      { id: "c", text: "2 Helium, 1 Oxygen", correct: false },
      { id: "d", text: "2 Oxygen, 1 Nitrogen", correct: false },
    ]},
    { id: "sc3", text: "What particle carries a negative charge?", options: [
      { id: "a", text: "Proton", correct: false },
      { id: "b", text: "Neutron", correct: false },
      { id: "c", text: "Electron", correct: true },
      { id: "d", text: "Positron", correct: false },
    ]},
    { id: "sc4", text: "Newton’s 3rd law says:", options: [
      { id: "a", text: "F=ma", correct: false },
      { id: "b", text: "Energy conserved", correct: false },
      { id: "c", text: "Action = Reaction", correct: true },
      { id: "d", text: "Entropy increases", correct: false },
    ]},
    { id: "sc5", text: "pH less than 7 indicates:", options: [
      { id: "a", text: "Neutral", correct: false },
      { id: "b", text: "Acidic", correct: true },
      { id: "c", text: "Basic", correct: false },
      { id: "d", text: "Salty", correct: false },
    ]},
    { id: "sc6", text: "Which vitamin is synthesized by sunlight exposure?", options: [
      { id: "a", text: "Vitamin D", correct: true },
      { id: "b", text: "Vitamin C", correct: false },
      { id: "c", text: "Vitamin B12", correct: false },
      { id: "d", text: "Vitamin K", correct: false },
    ]},
    { id: "sc7", text: "Light year measures:", options: [
      { id: "a", text: "Time", correct: false },
      { id: "b", text: "Distance", correct: true },
      { id: "c", text: "Mass", correct: false },
      { id: "d", text: "Speed", correct: false },
    ]},
    { id: "sc8", text: "Main gas in Earth’s atmosphere:", options: [
      { id: "a", text: "Oxygen", correct: false },
      { id: "b", text: "Nitrogen", correct: true },
      { id: "c", text: "Carbon dioxide", correct: false },
      { id: "d", text: "Argon", correct: false },
    ]},
    { id: "sc9", text: "DNA stands for:", options: [
      { id: "a", text: "Deoxyribonucleic Acid", correct: true },
      { id: "b", text: "Dioxyribonucleic Acid", correct: false },
      { id: "c", text: "Deoxyribosomal Acid", correct: false },
      { id: "d", text: "Ribonucleic Acid", correct: false },
    ]},
    { id: "sc10", text: "Earth’s gravitational acceleration ~?", options: [
      { id: "a", text: "9.8 m/s²", correct: true },
      { id: "b", text: "8.9 m/s²", correct: false },
      { id: "c", text: "10.8 m/s²", correct: false },
      { id: "d", text: "7.8 m/s²", correct: false },
    ]},
  ],

  funny: [
    { id: "f1", text: "Why did the developer go broke?", options: [
      { id: "a", text: "Because of too many loops", correct: false },
      { id: "b", text: "He used up all his cache", correct: true },
      { id: "c", text: "Null pointer ate his wallet", correct: false },
      { id: "d", text: "Compiled the money away", correct: false },
    ]},
    { id: "f2", text: "A skeleton walks into a bar and orders:", options: [
      { id: "a", text: "A body", correct: false },
      { id: "b", text: "A beer and a mop", correct: true },
      { id: "c", text: "Just bones", correct: false },
      { id: "d", text: "Milk", correct: false },
    ]},
    { id: "f3", text: "What do you call fake spaghetti?", options: [
      { id: "a", text: "An impasta", correct: true },
      { id: "b", text: "A fauxguette", correct: false },
      { id: "c", text: "Pseudo pasta", correct: false },
      { id: "d", text: "Noodle-ish", correct: false },
    ]},
    { id: "f4", text: "Why are elevator jokes so classic?", options: [
      { id: "a", text: "They have ups and downs", correct: true },
      { id: "b", text: "They rise quickly", correct: false },
      { id: "c", text: "They lift spirits", correct: false },
      { id: "d", text: "They’re level-headed", correct: false },
    ]},
    { id: "f5", text: "How do trees access the internet?", options: [
      { id: "a", text: "They log in", correct: true },
      { id: "b", text: "They root connect", correct: false },
      { id: "c", text: "With leaf-Fi", correct: false },
      { id: "d", text: "Branch band", correct: false },
    ]},
    { id: "f6", text: "Why did the math book look sad?", options: [
      { id: "a", text: "Too many problems", correct: true },
      { id: "b", text: "Lost its functions", correct: false },
      { id: "c", text: "Divided family", correct: false },
      { id: "d", text: "No solution", correct: false },
    ]},
    { id: "f7", text: "What did 0 say to 8?", options: [
      { id: "a", text: "Nice belt!", correct: true },
      { id: "b", text: "Why so loopy?", correct: false },
      { id: "c", text: "Stay round", correct: false },
      { id: "d", text: "Infinity dreams", correct: false },
    ]},
    { id: "f8", text: "Best way to make holy water?", options: [
      { id: "a", text: "Boil the hell out of it", correct: true },
      { id: "b", text: "Add saints", correct: false },
      { id: "c", text: "Bless it twice", correct: false },
      { id: "d", text: "De-ionize", correct: false },
    ]},
    { id: "f9", text: "Why did the scarecrow win an award?", options: [
      { id: "a", text: "Outstanding in his field", correct: true },
      { id: "b", text: "Well dressed", correct: false },
      { id: "c", text: "Owned the crop", correct: false },
      { id: "d", text: "Corny jokes", correct: false },
    ]},
    { id: "f10", text: "Parallel lines have so much in common…", options: [
      { id: "a", text: "It’s a shame they’ll never meet", correct: true },
      { id: "b", text: "They intersect socially", correct: false },
      { id: "c", text: "They zigzag", correct: false },
      { id: "d", text: "They curve eventually", correct: false },
    ]},
  ],
}
