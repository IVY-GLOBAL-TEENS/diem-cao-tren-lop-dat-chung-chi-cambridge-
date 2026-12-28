from mk import *
T = "ket-6-4"
NOABC = "You will hear five short conversations. You will hear each conversation twice. <i>(Trong sách tranh không ghi chữ: tranh trái là A, giữa là B, phải là C.)</i>"
rw = [
O1([["A", "CASTLE TOURS EVERY 2 HOURS<br>TUES – SUN"], ["B", "<b><i>Travellers' Hotel</i></b><br>10 km from airport · 44 rooms"], ["C", "Phone 552249 to book theatre tickets<br>2pm and 8pm shows"], ["D", "<b>Flight to catch?</b><br>Call Beach Taxis first on 242 242"], ["E", "One-bedroom apartment to rent from next month<br>Call 316606"], ["F", "Park House<br>This lift for apartments on floors 1–5"], ["G", "<b>Helicopter flight over Dolphin Island leaves daily at 11:00</b>"], ["H", "Village Concert<br>pay at door or book tickets now on 988655"]],
 ["If you'd like to see this place from the air, go in the morning.", "Use this if you are going up to one of these apartments.", "Phone this company if you want to go to the airport.", "It's possible to see this place at different times of the day.", "There are two ways to get tickets for this."]),
O2("Read the sentences about Sally's day at work. <i>Example: Sally works in an office and she had a very busy day there yesterday.</i>", [
 ("Sally has worked in the ______ office since she left college.", ["single", "alone", "same"]),
 ("Every day, Sally ______ the bus to work.", ["goes", "takes", "brings"]),
 ("Yesterday, Sally ______ a dark blue skirt and jacket to work.", ["had", "used", "wore"]),
 ("Sally ______ most of her day at the office.", ["spent", "made", "kept"]),
 ("Yesterday was a ______ day for Sally because she had problems with her computer.", ["difficult", "tired", "delayed"])]),
O3a([("I'd like a cup of coffee, please.", ["Of course.", "Yes, I do.", "I like that."]),
 ("Rajni's a businesswoman, isn't she?", ["Where does he work?", "No, she can't.", "I think so."]),
 ("Minsk isn't in Russia.", ["Where is it then?", "Does it have to be?", "Isn't it somewhere?"]),
 ("Do you agree with me?", ["I haven't.", "Certainly not.", "No, I'm not."]),
 ("The train has just left.", ["When did they arrive?", "Is there another one?", "Where are our seats?"])]),
O3b("Complete the conversation between two friends. What does Paula say to Jenny?",
 "<b>Jenny:</b> It's my birthday party on Friday. Can you come?\n<b>Paula:</b> <i>(0) C – I'd love to. Is it in the evening?</i>\n<b>Jenny:</b> That's right – at eight o'clock. But I've got a lot to do before that.\n<b>Paula:</b> {16}\n<b>Jenny:</b> Well, you could come with me tomorrow to buy some food.\n<b>Paula:</b> {17}\n<b>Jenny:</b> That's a good idea. Shall we leave at about nine?\n<b>Paula:</b> {18}\n<b>Jenny:</b> Ten then. I'll come to your house and we'll leave when you're ready.\n<b>Paula:</b> {19}\n<b>Jenny:</b> Let's just buy pizza and cakes. Something quick and easy.\n<b>Paula:</b> {20}\n<b>Jenny:</b> See you tomorrow then.",
 [["A", "I have to study first. How about a bit later?"], ["B", "Good idea! Everyone likes those."], ["C", "I'd love to. Is it in the evening?"], ["D", "If you like. Do you want to go in my car?"], ["E", "Yes, I'll be there at ten."], ["F", "What do we need to get?"], ["G", "I'm afraid I'm at work that day."], ["H", "Would you like me to help?"]]),
O4("Read the article about a basketball player called Susanna Brightman.",
 "Susanna Brightman is a young Australian basketball player. She is 195 cm tall, and very fast and strong. Some people say she may become the best player in the world one day. As well as playing for her own country, she plays for a team called <i>Boston Hawks</i> in America.\n\nSusanna was born on 15th June 1992. Her mother and father were both basketball players and when she was just 2 weeks old she was already travelling around the country with them while they played basketball. When she was still very young, Susanna told her parents she wanted to play for Australia. At the age of 16, she played for her country for the first time.\n\nBut things have not always been easy. When Susanna was 12, she toured Australia for the first time. One day, the team she was playing for lost an important match because Susanna didn't want to play. Susanna's parents were angry with her but told her that she didn't have to play basketball if she didn't want to. She needed to think hard about her future. Luckily, Susanna decided she wanted to be a basketball player after all, and since then she has worked very hard to become an even better player.",
 "Susanna Brightman",
 ["Some people think Susanna is the best basketball player in the world today.", "Susanna has won an important competition with <i>Boston Hawks</i>.", "Susanna's parents stopped playing basketball when Susanna was born.", "Susanna first became interested in playing basketball when she was a little child.", "Susanna's parents asked her to stop playing basketball when she was 12.", "Susanna gets angry when her team loses.", "Susanna knows what she wants to do with her life."]),
O5("Read the article about kites and their history.",
 "No one knows {0} (who) made the first kite. Some people say {28} was Archytas. He was interested in mathematics and lived in Greece 2400 years ago.\n\nBut perhaps people in China flew kites long {29} then. Flying kites has always been an important part of Chinese life. The ninth day of the ninth month is a special day that is called 'The Feast of High Flight' and the sky is full {30} kites. {31} look like fish or birds and {32} the family joins in the fun.\n\nKites have a lot of different uses. Scientists used them in the 18th century {33} learn about storms and other kinds of weather. At the end of the 19th century, before {34} were aeroplanes, a kite that was 11 metres long {35} a man 30 metres up into the air!",
 "Kites",
 [["they", "it", "he"], ["since", "before", "already"], ["of", "in", "from"], ["Both", "Each", "Some"], ["all", "other", "many"], ["for", "by", "to"], ["these", "there", "here"], ["carried", "carries", "carrying"]]),
O6(T, "Read the descriptions of some words about reading and writing. What is the word for each one? <i>Example: You write this to your friends or family when you are on holiday. → postcard</i>",
 ["You choose from this list of food and drink in a restaurant.", "You look in this if you want to know what a word means.", "This person may write for a newspaper or a magazine.", "People who like reading enjoy going to this place.", "Some people put these on when they want to read something."]),
O7(p("Complete the email."),
 mail("Jan", "Monica", "Hi Monica,\n\nI {0} (am) writing to give you my new address – it's 24 Clifton Road. We still live in the same city but we have just moved {41} a new house. We are {42} too far from the old house so I can still see a {43} of my friends. And it's easy to go to the shops {44} bus.\n\nThe new house is bigger {45} the old one and everyone likes {46}. There are three bedrooms – mine is {47} largest. From the window I can just {48} the river.\n\n{49} you have time, please come and visit us. Everyone will {50} happy to see you.")),
O8("Read the notice and the email. Fill in the information in Brian's notes.",
 [box("<b>Hexham College – Courses</b>\nFrench (Monday or Friday class) – First class: 6 December\nSpanish (Wednesday or Friday class) – First class: 15 December\n<b>Cost</b>\n10 weeks – Beginners £85 · Advanced £95\n14 weeks – Beginners £105 · Advanced £125"),
  mail("Mick", "Brian", "Can you book me onto a beginners language course at your college? I studied French last year so I want to try Spanish this time. I'd like to do the longer course and I have football practice on Friday, so I can't do a class then.")],
 "Brian's notes – Language course (Name of college: Hexham College)", ["Which language", "Day", "Start date", "Number of weeks", "Cost: £ ______"]),
sec("Part 9", "Câu 56", "Viết email (25–35 từ).", p("Read the email from your English friend, Jools."), mail("Jools", "", "Please tell me about the music club you go to.\nWhere is it? What day is it? What do you do there?"), p("Write an email to Jools and answer the questions. Write <b>25–35 words</b>."), write(56))]
l = [
OL1(T, ["What is the man going to take to the repair shop?", "How will Nancy and Joe get to the sports centre?", "How much is the prize for the competition?", "What will the weather be like tomorrow lunchtime?", "What time will they leave home?"], NOABC),
OL2("Listen to Ben talking to his wife about the clothes in his suitcase. Which clothes will he wear each day? <i>Example: 0 Sunday – D</i>", ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
 [["A", "blue shirt"], ["B", "coat"], ["C", "jacket"], ["D", "jeans"], ["E", "light trousers"], ["F", "shorts"], ["G", "suit"], ["H", "sweater"]]),
OL3("Listen to Duncan talking to a friend about a tennis course. <i>Example: The tennis course was five days long.</i>", [
 ("Duncan stayed in a hotel", ["in a town.", "near the sea.", "in the mountains."]),
 ("Duncan's teacher comes from", ["England.", "France.", "Canada."]),
 ("How much did Duncan pay for the course?", ["£185", "£205", "£265"]),
 ("Before the course, Duncan bought himself some tennis", ["shoes.", "clothes.", "balls."]),
 ("On the last evening, there was", ["a party.", "a film show.", "a tennis match."])]),
OL45("Part 4", 16, "You will hear a woman phoning for information about a boat trip. Listen and complete the notes.", "Boat trip on the River Dee – Days of boat trip: Friday and Sunday", ["Get on boat at the", "Time boat leaves: ______ pm", "Boat goes to", "On boat, you can buy: drinks and ______", "Cost of adult ticket: £ ______"]),
OL45("Part 5", 21, "You will hear a woman giving information on the radio about a theatre school. Listen and complete the notes.", "Children's theatre school – Name of school: Silver Star", ["Cost for children over 14: £ ______ per week", "Children must take their own", "There is a show every", "The first summer course starts on: 21st ______", "Phone number"])]
save(T, rw, l)
