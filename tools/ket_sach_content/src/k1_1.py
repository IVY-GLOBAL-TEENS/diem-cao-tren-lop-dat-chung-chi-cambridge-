from mk import *
T = "ket-1-1"
BK = ["The Long Night", "Hard Work", "Hospital or Cinema?"]
rw = [
O1([["A", "<b><i>Adults £2.50<br>Under 12s FREE</i></b>"], ["B", "<b>Shoes repaired while you wait</b>"], ["C", "MIND YOUR HEAD"], ["D", "Open 24 hours a day"], ["E", "INFORMATION"], ["F", "<b>Police Notice<br>Road Closed</b>"], ["G", "<b>Open daily 10–6<br>(except Mondays)</b>"], ["H", "<b>WAITING ROOM</b>"]],
 ["You can't drive this way.", "Children do not have to pay.", "You can shop here six days a week.", "Be careful when you stand up.", "We work quickly."]),
O2("Read the sentences about a birthday. <i>Example: Nina woke up early that morning because it was her birthday.</i>", [
 ("Nina was very ______ because she got lots of presents.", ["interesting", "lovely", "happy"]),
 ("She ______ some friends to her house for a party.", ["decided", "agreed", "invited"]),
 ("Her mother made a big chocolate ______ with 'Happy Birthday' on the top.", ["meal", "cake", "dish"]),
 ("Nina and her friends had a great time, singing and dancing and ______ to their favourite music.", ["listening", "hearing", "looking"]),
 ("When they had to go, everybody ______ Nina and her mother for the party.", ["said", "thanked", "told"])]),
O3a([("It's time for lunch.", ["Oh good!", "One hour.", "Half past twelve."]),
 ("Would you like a drink?", ["I don't like coffee.", "I prefer tea.", "Coffee, please."]),
 ("How much was your new shirt?", ["It's a red shirt.", "It was very cheap.", "It was in a shop."]),
 ("I'm very sorry.", ["I'm afraid so.", "I think so.", "That's all right."]),
 ("Do you speak English?", ["No, I'm not.", "Only a little.", "Yes, very much."])]),
O3b("Complete this conversation at a garage. What does the woman say to the car mechanic?",
 "<b>Mechanic:</b> Good morning, Madam. What's the problem?\n<b>Woman:</b> <i>(0) B – I'm not sure. The brakes aren't working very well.</i>\n<b>Mechanic:</b> What do you mean?\n<b>Woman:</b> {16}\n<b>Mechanic:</b> I see. We can probably repair that easily. Can you leave the car now?\n<b>Woman:</b> {17}\n<b>Mechanic:</b> I'm sorry. We're completely full on Saturday.\n<b>Woman:</b> {18}\n<b>Mechanic:</b> Yes, all right. Could you come in the morning?\n<b>Woman:</b> {19}\n<b>Mechanic:</b> OK.\n<b>Woman:</b> {20}\n<b>Mechanic:</b> I'm not sure, but probably about £30.\n<b>Woman:</b> That's fine. I'll see you on Monday.",
 [["A", "I'd prefer the afternoon."], ["B", "I'm not sure. The brakes aren't working very well."], ["C", "Oh! One other thing, how much will it cost?"], ["D", "The engine is hard to start in the morning."], ["E", "I work on Mondays."], ["F", "I'm afraid I need it today. How about the weekend?"], ["G", "When I brake, the car goes to the left."], ["H", "Oh. Could you do it on Monday?"]]),
O4("Read the information about three books and then answer the questions.",
 "<b>The Long Night</b>\nThis is David Reilly's first book. David became a writer after teaching English for several years.\nMaha is a nurse in northern Australia, where she works in a small hospital. One day a baby is so ill that Maha has to drive all night to get her to the nearest big city. They have a lot of problems getting there and ...\n\n<b>Hard Work</b>\nThis exciting story is Joanna Jones's twentieth.\n<i>Hard Work</i> is about Sombat, who works with his father, a carpenter, in Thailand. They work long, hard hours making tables and chairs, but they do not have any money. Then one day a man dressed all in black buys the most beautiful table in the shop ...\n\n<b>Hospital or Cinema?</b>\nMarcie Jacome, who studies English in London, wrote this story earlier this year.\nTina is a young Brazilian woman whose dream is to become a doctor. She goes to London to study English and medicine but one day she meets a man who asks her to go to the USA with him to become a film star ... What will Tina do?",
 "New books this month",
 [("Which book is by somebody who has written a lot of books?", BK), ("Which book is about somebody who is very poor?", BK), ("Which book is about somebody who would like to work in a hospital?", BK), ("Which book is by somebody who worked in a school?", BK), ("Which book is about a difficult journey?", BK), ("Which book is about a man and his son?", BK), ("Which book is by a student?", BK)]),
O5("Read the information about Schnauzer dogs.",
 "There are three sizes {0} (of) Schnauzer dog. The two smaller sizes first {28} to England over 50 years ago, but the Giant Schnauzer has not {29} here very long. The name Giant is a good one because the dogs are 65 to 67.5 cm high.\n\nAll the dogs {30} long hair, which should be cut quite often. Most smaller Schnauzers {31} grey in colour, {32} the Giant Schnauzer is usually black.\n\nSchnauzers come from Germany, where farmers use the dogs to help {33} with their sheep, and they are also used {34} the police, because Schnauzer dogs are very intelligent.\n\nA Schnauzer makes {35} nice family dog. It is friendly and very good with young children.",
 "Schnauzer Dogs",
 [["came", "come", "comes"], ["being", "be", "been"], ["has", "have", "had"], ["were", "is", "are"], ["or", "if", "but"], ["them", "him", "us"], ["from", "by", "to"], ["the", "a", "any"]]),
O6(T, "Read the descriptions of some words about holidays and travel. What is the word for each description? <i>Example: You can take photos of your holiday with this. → camera</i>",
 ["You need this to travel to some foreign countries.", "You need to buy this before you get on a plane.", "This is where you go to get a plane.", "You put your clothes in this when you travel.", "This person likes visiting different places."]),
O7(p("Complete this letter."),
 box("28 Long Road\nBrighton\n22nd March\n\nDear Pat,\n\nI arrived {0} (here) three weeks ago. I'm studying at a language school {41} Brighton. The students come {42} many different countries and I {43} made a lot of new friends.\n\nThere {44} classes for five hours every day. I like {45} teacher very much. {46} name is John and he helps me {47} I make a mistake.\n\nI want {48} visit London next weekend because I {49} going back to my country on Monday. Can I see you there? Please write to {50} soon.\n\nWith best wishes from\nMaria")),
O8("Read the notice and the note from Sheila. Complete Andy's notes.",
 [box("<b>WALTON COLLEGE FILM CLUB</b>\n<b>Every Tuesday 8 p.m.</b>\n<b>In the DRAMA STUDIO</b>\n2 April – <i>City Lights</i>\n9 April – <i>The Last King</i>\n<b>Tickets</b> Students £3.50 · Visitors £5.00"),
  box("2 April\nAndy,\nLet's go to the Film Club next week. Can you get the tickets from the college office? Remember we pay the cheaper price. I must study at home for our exam on 8 April. Thanks!\nSee you next Tuesday in the Coffee Bar at 7.45, before it starts!\nSheila")],
 "Andy's Notes – Film Club with Sheila (Day: Tuesday)", ["Date", "Name of film", "Starting time", "Ticket price: £ ______", "Meet Sheila in"]),
sec("Part 9", "Câu 56", "Viết bưu thiếp (25–35 từ).", p("Read the note from your friend Richard. Write a postcard to tell him what he wants to know."),
 box("It's great that you're coming to see me in England. Tell me when you are coming, how long you want to stay and what you want to do.\nWrite soon!\nRichard"),
 p("Write <b>25–35 words</b>."), write(56))]
L = None
l = [
OL1(T, ["What have they forgotten?", "What time does the train go?", "Where is Room 22?", "Which man wants to see him?", "How did the woman get to work?"]),
OL2("Listen to Paul talking to a friend about his family. What does each person do? <i>Example: 0 Sally – H</i>", ["Bill", "David", "Paul's mother", "Paul's father", "Paul"],
 [["A", "bank clerk"], ["B", "doctor"], ["C", "farmer"], ["D", "shop assistant"], ["E", "stopped work"], ["F", "student"], ["G", "teacher"], ["H", "writer"]]),
OL3("Listen to Eric talking to Mary about the weekend. Their friend, Carlos, is coming to visit them. <i>Example: What does Carlos hate? → shopping</i>", [
 ("When is the football match?", ["Saturday morning", "Saturday afternoon", "Sunday afternoon"]),
 ("Where are they going to eat on Saturday evening?", ["at home", "in an Italian restaurant", "in a Chinese restaurant"]),
 ("What are they going to do on Sunday morning?", ["go for a drive", "get up late", "go to the cinema"]),
 ("Where are they going to have lunch on Sunday?", ["in a café", "in a pub", "at home"]),
 ("They can't go to the cinema on Sunday afternoon because", ["Carlos doesn't like films.", "Eric doesn't like films.", "they don't have time."])]),
OL45("Part 4", 16, "You will hear a telephone conversation. A girl wants to speak to Martin, but he is not there. Listen and complete the message.", "Phone Message – To: Martin", ["From", "Party at", "Time", "Please bring", "Her phone number"]),
OL45("Part 5", 21, "You will hear some information about a travel agency. Listen and complete the notes.", "South Seas Travel Agency – New phone number: 847 2296", ["New address", "Opposite", "Opens on", "Book a holiday for", "and get a free"])]
save(T, rw, l)
