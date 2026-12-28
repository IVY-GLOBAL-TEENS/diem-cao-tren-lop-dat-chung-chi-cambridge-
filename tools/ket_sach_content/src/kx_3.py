from mk import *
T = "ket-extra-3"
rw = [
O1([["A", "MUSEUM OF TRAVEL AND TRANSPORT<br><i>Entrance free for children</i>"], ["B", "Please show your ticket at the museum entrance"], ["C", "<i>GET CHEAPER TICKETS WITH A FAMILY RAILCARD</i>"], ["D", "<b>NO TRAINS TODAY BECAUSE OF VERY HIGH WINDS</b>"], ["E", "<b>TRAIN TICKETS WILL COST MORE FROM 1ST JANUARY</b>"], ["F", "<b>8.30 LONDON TRAIN</b><br>DELAYED BECAUSE OF FOG"], ["G", "<b>DO NOT GET ON THE TRAIN WITHOUT A TICKET</b>"], ["H", "<b>TICKET OFFICE CLOSED<br>BUY YOUR TICKET ON THE TRAIN</b>"]],
 ["You cannot travel by railway until tomorrow.", "Children and parents travel for less with this.", "You must pay before you travel on this.", "Only adults pay to go in here.", "This is late because of bad weather."]),
O2("Read the sentences about working as a waitress. <i>Example: Indira is a waitress and works in a fast-food restaurant.</i>", [
 ("Indira has to ______ the customers and take them to a table.", ["welcome", "arrive", "invite"]),
 ("The customers ______ what they want to eat and Indira writes it down in a notebook.", ["speak", "ask", "choose"]),
 ("Indira can ______ any extra money which customers leave for her on the table.", ["change", "keep", "check"]),
 ("If Indira has lunch at the restaurant, she doesn't have to ______ for her food.", ["buy", "spend", "pay"]),
 ("In a few years, Indira ______ to study Food Science at university.", ["hopes", "likes", "decides"])]),
O3a([("Which shirt do you prefer?", ["They're both great.", "Not so much.", "It's too big."]),
 ("David isn't very well.", ["What's the matter with him?", "How long does he take?", "Why did he do it?"]),
 ("How do you know my sister?", ["We'll meet outside the cinema.", "We're in the same class.", "She's got blue eyes."]),
 ("I hope Andrew will get here soon.", ["I hope he hasn't.", "He usually gets it.", "I'm sure he will."]),
 ("Who phoned me?", ["It's Anne speaking.", "Sorry, I forgot to ask.", "I don't know your name."])]),
O3b("Complete the conversation between two friends about a camping trip. What does Mike say to Steve?",
 "<b>Steve:</b> Hi, Mike. What are you doing for your summer holiday?\n<b>Mike:</b> <i>(0) D – I'm not sure yet. What about you?</i>\n<b>Steve:</b> I'm going camping with some friends.\n<b>Mike:</b> {16}\n<b>Steve:</b> Not this year. We're going to the forest.\n<b>Mike:</b> {17}\n<b>Steve:</b> About a month, I think. Would you like to come with us?\n<b>Mike:</b> {18}\n<b>Steve:</b> That doesn't matter, I have an extra one you can use.\n<b>Mike:</b> {19}\n<b>Steve:</b> Have you ever been camping before?\n<b>Mike:</b> {20}\n<b>Steve:</b> Well, I'm sure we'll have a great time.",
 [["A", "Only once, when I was very young."], ["B", "It's a very long way to the forest."], ["C", "Thanks very much, Steve."], ["D", "I'm not sure yet. What about you?"], ["E", "I'd love to, but I haven't got a tent."], ["F", "How long are you going to stay?"], ["G", "I'm afraid I can't. I'm busy."], ["H", "Really? Are you going to the beach?"]]),
O4("Read the article about Rob Stone.",
 "Last week, Rob Stone, the famous British actor and star of many Hollywood films, had a party for his 53rd birthday. Rob invited a lot of other actors to his beautiful home for his party. After dinner, he stood up and spoke to everyone there. He told them about something that happened when he was at school 40 years ago. As a schoolboy, Rob loved the theatre and he was very happy when he had his first part in a play. It was a very sad play by Shakespeare, the sixteenth-century English writer.\n\nRob played the part of an old man who had to die on stage. He practised and practised to become good at the part. He had to lie on a bed, say a few sad words of goodbye to his sons and then shout in pain and die.\n\nLike all the other parents, Mr and Mrs Stone came to watch their son in the play. Rob told his guests, 'I shall never forget that evening. It was terrible. As I died, I could hear my father laughing! I still remember now how bad I felt and I have not asked my father to one of my plays since.'",
 "Rob Stone and the school play",
 ["Rob Stone went to a restaurant for his birthday.", "Rob talked to a few of his guests about his time at school.", "Rob preferred Shakespeare's plays to those of any other writer.", "Rob tried very hard to act well in the school play.", "The old man that Rob played died at the end of the play.", "Rob's father made his son unhappy at the play.", "Rob never invited his father to watch him act again."]),
O5("Read the article about dolphins.",
 "People love dolphins because {0} (they) are beautiful to watch and friendly. Dolphins are also {28} of the cleverest animals and are just as clever as dogs. {29} is possible to teach them in the same way we teach monkeys and dogs. Some people {30} believe that dolphins have a special way of {31} to each other.\n\n{32} many other sea animals and fish, dolphins are in danger. Many dolphins are caught {33} mistake in fishing nets, but a {34} greater problem is that thousands of dolphins {35} dying because the sea is no longer clean enough.",
 "Dolphins",
 [["another", "one", "all"], ["There", "It", "This"], ["quite", "yet", "even"], ["talking", "talk", "talked"], ["As", "For", "Like"], ["with", "by", "from"], ["more", "much", "most"], ["were", "is", "are"]]),
O6(T, "Read the descriptions of some words about clothes. What is the word for each one? <i>Example: This keeps your head warm. → hat</i>",
 ["Some boys and girls have to wear this at school.", "This is often on a shirt and you can put pens in it.", "People wear this in the winter when they go outside.", "This is the top part of a suit for men and women.", "You wear these on your feet, inside your shoes."]),
O7(p("Complete the email from Kenny to his friend Paul."),
 mail("Kenny", "Paul", "Hi Paul,\n\nI'm sending this email {0} (to) you from France! I'm having {41} excellent time here in Lyon and learning a {42} of new words on my language course.\n\nI'm staying with a great family. {43} are two teenage boys and one of {44} has got a computer in his room. I {45} send you an email every day {46} you like. They've also got a pool {47} the garden and after college I often {48} swimming.\n\nHow's everything {49} home? Write to {50} soon,\n\nKenny")),
O8("Read the notice and email about a football team. Fill in the information in Hannah's notes.",
 [box("<b>SOUTHSIDE FOOTBALL TEAM</b>\nWeekly practice starts Wednesday, 7 May.\n11 – 14 years – Wednesday, 3p.m.\n15 – 17 years – Friday, 4p.m.\nParents should wait for children in the car park.\nFirst match at City College 20 May. Call Sue Harris on 977886 for other dates."),
  mail("Hannah Jones", "Miss Harris", "I am 13 and I want to join the football team. I am on holiday until 9 May so I will come on 14 May. My phone number is 886655.")],
 "Hannah's Notes – Football Practice (Name of team: Southside)", ["Phone no. for more information", "My practice day", "My start date", "Time: ______ p.m.", "Place to meet Dad"]),
sec("Part 9", "Câu 56", "Viết ghi chú (25–35 từ).", p("Read this note from your friend Jo."), box("<i>I can't find the information about the new art class after school. What day is the class? How long is it? What do we have to bring with us?\nThanks,\nJo</i>"), p("Write a note to Jo and answer the questions. Write <b>25–35 words</b>."), write(56))]
l = [
OL1(T, ["What time will the taxi arrive at the woman's house?", "What will they give George?", "Where will they sit?", "What size does the woman buy?", "Which ice cream will they have?"]),
OL2("Listen to Laura talking to a friend about places to go. What is the problem with each place? <i>Example: 0 cinema – F</i>", ["restaurant", "disco", "swimming pool", "theatre", "sports field"],
 [["A", "closed"], ["B", "cold"], ["C", "dirty"], ["D", "expensive"], ["E", "full"], ["F", "hot"], ["G", "noisy"], ["H", "wet"]]),
OL3("Listen to a girl speaking to a man at a job information centre. <i>Example: The man has a job for a receptionist.</i>", [
 ("The job is in", ["a hotel.", "a sports centre.", "an office."]),
 ("You cannot do the job if you are younger than", ["18.", "19.", "20."]),
 ("The job will begin on the", ["23rd.", "24th.", "26th."]),
 ("Most working days will begin at", ["8.15 a.m.", "8.30 a.m.", "9.00 a.m."]),
 ("For work, the girl must wear", ["a white shirt.", "a blue skirt.", "black trousers."])]),
OL45("Part 4", 16, "You will hear a man asking for information about a holiday in Ireland. Listen and complete the notes.", "Holiday in Ireland – Leave on: Friday morning", ["Number of nights", "Name of hotel", "Coach trip to visit: a ______ factory", "Price this month: £ ______ per person", "Date of holiday: 17th ______"]),
OL45("Part 5", 21, "You will hear a head teacher giving students some information about a fire practice. Listen and complete the notes.", "Fire Practice – Day: Monday", ["Starting time: ______ a.m.", "Don't take: ______ or bags", "Go out of building through: ______ door", "Outside, wait next to", "Don't: run or ______"])]
save(T, rw, l)
