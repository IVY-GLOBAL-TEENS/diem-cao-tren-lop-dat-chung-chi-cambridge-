from mk import *
T = "ket-6-2"
NOABC = "You will hear five short conversations. You will hear each conversation twice. <i>(Trong sách tranh không ghi chữ: tranh trái là A, giữa là B, phải là C.)</i>"
rw = [
O1([["A", "<b>School Trip to the Sea</b><br><i>Don't forget your picnic!</i>"], ["B", "<b>City Airport</b><br>Please keep exits free from luggage"], ["C", "<b>INGHAM COUNTRY PARK</b><br>After eating, take your picnic things home"], ["D", "Please write your name and address on all your suitcases"], ["E", "<b><i>Internet Café</i></b><br><i>Send emails, surf the net · £2 per hour</i>"], ["F", "<b>Central Station</b><br>Keep your luggage with you at all times"], ["G", "Pietro's Café<br>Please only eat food you have bought here"], ["H", "<b>SOUTHPORT ART MUSEUM</b><br>Sorry, <u>no</u> cameras"]],
 ["Do not leave any food here.", "Do not leave your suitcases in front of the doors.", "You can write to people from here.", "Do not bring your own sandwiches here.", "Be very careful to watch your bags and suitcases."]),
O2("Read the sentences about Ingrid's home. <i>Example: Ingrid lives in a flat on the seventh floor of a large, modern building.</i>", [
 ("Ingrid likes living ______ above the city streets.", ["tall", "high", "long"]),
 ("Ingrid was born in the countryside, but she ______ living in the city.", ["hopes", "wants", "prefers"]),
 ("It only ______ Ingrid ten minutes to walk from the flat to her school.", ["uses", "takes", "needs"]),
 ("When the lift isn't ______ Ingrid has to walk up the stairs to her flat!", ["arriving", "climbing", "working"]),
 ("When she gets home, her mother cooks a big ______.", ["meal", "dish", "food"])]),
O3a([("I like your new dress.", ["Do you really?", "What's it like?", "Do you think so?"]),
 ("How did you get to Portugal?", ["It was £50.", "Last week.", "By plane."]),
 ("I'm sorry I'm late.", ["You can't go.", "That's all right.", "There isn't time."]),
 ("Hello. Can I speak to Jane, please?", ["Can I leave a message?", "I'll try again later.", "Can I ask who's calling?"]),
 ("Remember to buy some coffee!", ["I won't forget.", "I don't mind.", "I'm certain, thank you."])]),
O3b("Complete the conversation. What does Sara say to her father?",
 "<b>Father:</b> Hi Sara. Did you have a good day at school?\n<b>Sara:</b> <i>(0) G – Not bad. How was your day?</i>\n<b>Father:</b> Good, thanks. I played a game of golf.\n<b>Sara:</b> {16}\n<b>Father:</b> Oh! Why was that?\n<b>Sara:</b> {17}\n<b>Father:</b> Oh well. Did you play tennis this afternoon?\n<b>Sara:</b> {18}\n<b>Father:</b> Good for you! We must have a game at the weekend.\n<b>Sara:</b> {19}\n<b>Father:</b> Good idea. Would you like to go now?\n<b>Sara:</b> {20}\n<b>Father:</b> OK. Dinner will be ready at 7, so we can go at about 8.",
 [["A", "Our teacher said we needed it – but it was so boring."], ["B", "OK. But why don't we play today?"], ["C", "Where did you play?"], ["D", "Mm, I should do my homework first. Let's go later."], ["E", "You're lucky! We had an extra maths lesson."], ["F", "I did. It was really good. I won all my games!"], ["G", "Not bad. How was your day?"], ["H", "Then we can have dinner after our game."]]),
O4("Read the article about two strange meetings.",
 "My name is Anna King and I was born in a small town called Madison in Wyoming in the centre of the USA. When I was twenty, I moved to the east coast, to a town just south of New York, to start a job in a department store. One day, a young man with short brown hair who was shopping in the store looked at me and asked, 'Are you Michelle Golden?'\n\n'No,' I said. 'But do you mean Michelle Golden from Madison?' He did. I told him that I was at school with Michelle. She wasn't much older than me and people often said that we looked just like each other. Then the young man told me that Michelle was in the same history class at university as he was.\n\nSix months later, I got a better job with another department store and moved to the west coast to work at their San Francisco store. One day on my way home from work, a young man with short brown hair passed me in the street and asked, 'Are you Michelle Golden?'\n\n'No,' I answered. 'You asked me that when we met in a shop several thousand miles away, near New York.'",
 "We meet twice",
 ["Anna left home and began working in a department store.", "The young man who spoke to Anna wanted to buy a new jacket.", "Anna was younger than Michelle.", "Michelle and the young man were students together.", "Anna got a job with the same company in San Francisco.", "Anna was at work when she met the young man for the second time.", "Anna was angry when the young man spoke to her a second time."]),
O5("Read the article about tigers.",
 "Tigers are the {0} (largest) cats of all. A hundred years ago 100,000 tigers lived across Asia, but today {28} are only about 6000, with {29} living in zoos around the world.\n\nTigers usually live in forests but {30} are found in wetter areas. Most of them live {31} 12 to 18 years, but in zoos they can live {32} they are 25. The coats of {33} beautiful animals are orange and black but, surprisingly, no two coats are ever the {34}. They look for food at night, and will eat fish and birds as well as larger animals.\n\nTigers are different from most cats because they like water. They are strong swimmers, and often go into rivers when the weather gets {35} hot.",
 "Tigers",
 [["that", "it", "there"], ["much", "many", "any"], ["each", "every", "some"], ["from", "in", "through"], ["during", "until", "above"], ["these", "those", "this"], ["same", "one", "other"], ["such", "too", "enough"]]),
O6(T, "Read the descriptions of some things people often carry with them in their bags or pockets. What is the word for each one? <i>Example: If you drive a car, you should carry this with you. → licence</i>",
 ["People often write their appointments in this.", "Some people wear these so they can see better.", "You will need to keep this with you when you travel by train.", "You can read about famous people in this and it also has lots of pictures.", "Many people keep their money inside this."]),
O7(p("Complete the email."),
 mail("Margaret", "Lidija", "Thank you {0} (for) letting me stay {41} you in Ljubljana last week. Slovenia's a great country and {42} was really nice to spend a {43} days with you and your family. I learned so {44} about Slovenian cooking from your mother!\n\nI really enjoyed meeting your friends {45} the university too. Please say hello to all of {46}.\n\nI {47} like to come back to Slovenia. If I do that, I'll make sure I can speak more {48} your language. What {49} the best Slovene textbook?\n\nI {50} everyone in your family is well.")),
O8("Read the advertisement and the email. Fill in the information in Marco's notes.",
 [box("<b>CAMP BELLAMY – SPRING ACTIVITIES</b>\n<b>Climbing</b> (Ages 13–16) £60 · <b>Sailing</b> (Ages 17–19) £80\n<b>Times:</b> 8.30 am or 2.30 pm\n<b>Courses begin:</b> 14 April and 21 April"),
  mail("Connor", "Marco", "I've booked us on the climbing course in the afternoon at Camp Bellamy because we're not old enough to go sailing.\n\nI know you're on holiday until 15 April, so we will start on 21 April. You need to bring some food with you but we are given special shoes when we arrive.")],
 "Marco's notes – Spring activities (Name of camp: Camp Bellamy)", ["Activity booked", "Start date", "Time", "Price per person: £ ______", "Take"]),
O9("You have just started a new summer job. Write an email to your English friend, Pat.<br>Say:<br>• what your new job is<br>• which days you work<br>• why you like it.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["Which day is the man's appointment?", "What is the woman going to eat?", "Which train will the woman take?", "How much did the man pay for the camera?", "Which race did the girl win?"], NOABC),
OL2("Listen to Rosie talking to a friend about places for a party. What is the problem with each place? <i>Example: 0 University Hotel – G</i>", ["Brown's Café", "Rivers Hotel", "Bridge Restaurant", "Garden House", "Opera Café"],
 [["A", "closed"], ["B", "cold"], ["C", "dark"], ["D", "dirty"], ["E", "expensive"], ["F", "full"], ["G", "old"], ["H", "small"]]),
OL3("Listen to Joe asking about a French language course. <i>Example: Lessons for beginners are on Wednesday.</i>", [
 ("The best class for Joe is", ["French Conversation.", "Business French.", "French for Tourists."]),
 ("Joe's class begins at", ["6.30.", "7.15.", "8.30."]),
 ("How many other students will there be in Joe's class?", ["9", "14", "15"]),
 ("What should Joe take to his first class?", ["a dictionary", "a coursebook", "a notebook"]),
 ("Joe will pay", ["£25.", "£145.", "£170."])]),
OL45("Part 4", 16, "You will hear a girl asking for information about going to Kendal by bus. Listen and complete the notes.", "Bus to Kendal – First bus leaves at: 6.45 am", ["Cost of single ticket: £ ______", "Buy ticket from", "Address of bus station: ______ Street", "next to", "At bus station, you can buy: ______ and newspapers"]),
OL45("Part 5", 21, "You will hear a telephone message about a trip to the theatre. Listen and complete the message.", "Telephone message – To: Jamie · From: Michael", ["Name of play: The ______ Party", "Date: ______ August", "The theatre is opposite: the ______", "Meet Michael at: ______ pm", "Mobile number"])]
save(T, rw, l)
