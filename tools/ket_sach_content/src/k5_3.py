from mk import *
T = "ket-5-3"
rw = [
O1([["A", "Children's book department now on ground floor"], ["B", "<b>Grey's Books</b><br>Famous children's writer, Michael Whistler, here on Monday 25th"], ["C", "SALE<br>All travel books – half price"], ["D", "<b>Coffee shop first floor</b><br>Hot drinks & snacks<br>9.30–6.30"], ["E", "<b>Just arrived! <i>The Teenage Diaries</i></b><br>by Judy Watson"], ["F", "Can't find the right book?<br>Ask at the information desk"], ["G", "WANTED – Sales assistant to help in children's book department"], ["H", "<i>New for customers</i><br>Visit our new website to order your books"]],
 ["They need someone to work here.", "A special visitor is coming to the shop.", "Go here if you need help.", "This has moved to a different place.", "There is a new book on sale."]),
O2("Read the sentences about a club for teenagers. <i>Example: Harry Brennan has just joined a club called Teens Plus.</i>", [
 ("Teens Plus is a club for young adults who want to ______ new friends.", ["do", "begin", "make"]),
 ("Harry joined the club when he ______ to the town.", ["moved", "changed", "became"]),
 ("There is a ______ number of activities to choose from.", ["tall", "large", "full"]),
 ("Last week, everyone went to a restaurant and had a nice ______ together.", ["meal", "food", "plate"]),
 ("Harry has ______ lots of interesting people at the club.", ["learnt", "met", "got"])]),
O3a([("I loved the book!", ["Did you?", "Was it?", "Why not?"]),
 ("Would you like some water?", ["Yes, of course I do.", "Yes, with ice, please.", "Yes, I like it very much."]),
 ("I watched a good film last night.", ["What time does it begin?", "Has it finished yet?", "What was it called?"]),
 ("Do you think Peter will like this sweater?", ["He isn't like that.", "You are right.", "I'm sure he will."]),
 ("Here, I've found your glasses.", ["Well done.", "That's all.", "Never mind."])]),
O3b("Complete the conversation between two friends. What does Melissa say to Saskia?",
 "<b>Saskia:</b> Hello, Melissa, what are you doing this weekend?\n<b>Melissa:</b> <i>(0) D – I'm going to the new theatre in Bridge Street.</i>\n<b>Saskia:</b> Oh yes, I've been there.\n<b>Melissa:</b> {16}\n<b>Saskia:</b> I went to a concert, but I've heard there's a good play on this week.\n<b>Melissa:</b> {17}\n<b>Saskia:</b> Do you think they've still got tickets for it?\n<b>Melissa:</b> {18}\n<b>Saskia:</b> Great! I'll book today and call you this evening.\n<b>Melissa:</b> {19}\n<b>Saskia:</b> Let me check I've got your mobile number.\n<b>Melissa:</b> {20}\n<b>Saskia:</b> It's OK, I've got it.",
 [["A", "Well, they had lots left yesterday."], ["B", "Was it a famous singer?"], ["C", "That's what I'm going to see on Saturday. Would you like to come?"], ["D", "I'm going to the new theatre in Bridge Street."], ["E", "Shall I give it to you again?"], ["F", "OK. I'll be home after eight o'clock."], ["G", "No, I don't really think so."], ["H", "What did you go and see?"]]),
O4("Read the article about Nick Barlow, who makes travel programmes for television.",
 "Nick Barlow loves his work. He's a British actor and he travels around the world making TV programmes. 'People welcome me everywhere I go and when I get home I remember all the wonderful things that happened in each country.' Nick has travelled to many places but there are a few trips that he would still like to make. 'I'd love to visit South America and go back to Australia one day,' he says.\n\nOn each trip, Nick travels with a team of people. They bring the cameras and other filming equipment needed to make the programme. Nick doesn't take a lot of things for himself, just a few shirts and trousers, but he always makes sure he has some books in his suitcase.\n\nNick's wife, Helen, doesn't mind him travelling for his work. She has a lot of friends and keeps busy. When he gets back, she likes to listen to all his travel stories. But sometimes there are problems. When he was in the Malaysian rain forest, Nick heard that his wife was ill in hospital. 'I felt terrible because I couldn't help, but she didn't want me to come home. I was so happy when I heard she was better.'",
 "World traveller",
 ["Nick says that people in the places he visits are very friendly.", "Nick buys something to take home from every country he visits.", "On some trips, Nick travels alone.", "There are often problems with the television cameras.", "Every time Nick goes away, he packs something to read.", "Helen is unhappy when he's away from home.", "When Helen was sick, Nick returned home."]),
O5("Read the article about big cats.",
 "There are {0} (many) different kinds of cats. They are different in size and they do not look or act the same.\n\nTigers are the biggest cats. {28} head to tail they can be 3.7m long. Most cats don't like water, {29} tigers will often lie in a pool of water when {30} is hot!\n\nLions are the {31} cats that stay together in large family groups. Several lions may work together to get food for the group. They usually {32} in flat, open countryside where they can see a long way and easily follow {33} animals.\n\n{34} cats need good eyes, because they catch smaller animals for their food. They also need to be fast, and {35} strong.",
 "Big cats",
 [["From", "At", "By"], ["so", "if", "but"], ["he", "they", "it"], ["only", "just", "once"], ["living", "live", "lives"], ["another", "any", "other"], ["All", "Every", "Each"], ["too", "very", "even"]]),
O6(T, "Read the descriptions of some buildings in a town. What is the word for each one? <i>Example: This is where a company makes the things that it sells. → factory</i>",
 ["People can study different things here.", "You can look at very old things here.", "You may need to buy a ticket before you go on the platform here.", "In this place, a waiter will bring you your meal.", "You can go here to watch a big match."]),
O7(p("Complete the letter."),
 box("Dear Deshini,\nIt's great that {0} (you) are my new penfriend. My name is Tom and I {41} fifteen years old. I {42} born in Canada but I live in England now. Please write and tell me all {43} your life in India. I {44} love to go there one day.\n\nDo you live in a small village {45} in a big town? {46} is your school like? {47} you got any pictures of your school you could send me? I'm sending you {48} few photos of my family. I'll send more the {49} time I write.\n\nI hope you'll write {50} me soon.\nTom")),
O8("Read the advertisement and the email. Fill in the information in Marina's notes.",
 [box("<b>RIVERSIDE SPORTS CLUB – CLASSES</b>\n<b>Swimming</b>: Thursday or Sunday · 2 p.m. and 7 p.m.\n<b>Tennis</b>: Thursday or Saturday · 2 p.m. and 8 p.m.\nPrice of courses: Daytime £20 · Evenings £30"),
  mail("Vika", "Marina", "Could you book a sports course for the three of us – us two and Ali? Let's have tennis lessons – we can do swimming in the summer. The weekend isn't good for me – it has to be Thursday. Also, Ali's music lesson is at 2 p.m. so we have to do the later class. It costs more, but never mind.")],
 "Marina's notes – Sports course (Where: Riverside Sports Club)", ["Which sport", "Day", "Time: ______ p.m.", "Number of people", "Cost each: £ ______"]),
O9("You went shopping for clothes yesterday. Write a postcard to a friend.<br>Say:<br>• what clothes you bought<br>• why you bought them<br>• how much they cost.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["Which boy is Peter?", "Which day will they go to the cinema?", "What are they going to do on Saturday?", "Where does Paul live?", "Where are they going to put the computer?"]),
OL2("Listen to Janet talking to her friend about a party. What did each person wear? <i>Example: 0 Janet – E</i>", ["Emma", "Mike", "Michelle", "Rachel", "Jason"],
 [["A", "blouse"], ["B", "dress"], ["C", "jacket"], ["D", "jeans"], ["E", "skirt"], ["F", "suit"], ["G", "sweater"], ["H", "T-shirt"]]),
OL3("Listen to Zak talking to Maria about his sports bag. <i>Example: What colour is Zak's bag? → blue</i>", [
 ("The bag is", ["small.", "old.", "dirty."]),
 ("Where is the bag?", ["in the classroom", "on the sports field", "at the hospital"]),
 ("What is inside the bag?", ["money", "a watch", "clothes"]),
 ("Maria should take the bag to Zak", ["this afternoon.", "this evening.", "tomorrow morning."]),
 ("Zak hurt himself when he was", ["playing football.", "running.", "changing his clothes."])]),
OL45("Part 4", 16, "You will hear a man asking for some information about a swimming pool. Listen and complete the notes.", "Swimming pool – Closing day: Monday", ["The 'early morning swim' starts at: ______ a.m.", "9.30–12.30, pool is used by", "Each lesson costs: £ ______", "Date of next course", "Teacher's name: Roy ______"]),
OL45("Part 5", 21, "You will hear some information about free cinema tickets. Listen and complete the notes.", "Free cinema tickets – Usual price: £5 · Send postcard to: Radio South-West", ["Name of film: The Elephant ______", "Address: 27 ______ Road, Bristol", "Before: ______ July", "Number of tickets per family", "Everybody will get a"])]
save(T, rw, l)
