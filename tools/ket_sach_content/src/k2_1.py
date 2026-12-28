from mk import *
T = "ket-2-1"
rw = [
O1([["A", "<b><i>SUMMER SALE<br>LOW PRICES IN ALL DEPARTMENTS</i></b>"], ["B", "FIRE DOOR<br>KEEP CLOSED"], ["C", "<b>LIFT NOT WORKING</b>"], ["D", "TOY SHOP NOW OPEN"], ["E", "BUY NOW<br>PAY NEXT YEAR!"], ["F", "<i>Keep this nightdress away from fire!</i>"], ["G", "<b>We do not take cheques or credit cards.</b>"], ["H", "<b>Under 12s<br>HALF PRICE</b>"]],
 ["Children pay less than adults here.", "Be careful because this will burn.", "We don't want any money yet.", "Things are cheaper here.", "You must pay with cash."]),
O2("Read the sentences about going to the zoo. <i>Example: On Sunday, Tim woke up early because he was going to the zoo.</i>", [
 ("He put some biscuits and an apple in a bag for his ______.", ["meat", "lunch", "dish"]),
 ("He took a bus to the zoo and got off outside the ______ entrance.", ["high", "important", "main"]),
 ("He ______ at the monkeys eating some bananas.", ["enjoyed", "watched", "laughed"]),
 ("The lions were sleeping under a tree because it was very ______.", ["hot", "tired", "full"]),
 ("Tim ______ some photos of the elephants.", ["put", "took", "made"])]),
O3a([("John's broken this plate.", ["That's very good.", "Here you are.", "It doesn't matter."]),
 ("Is this your watch?", ["It's three o'clock.", "I think it's Dave's.", "I'm sorry I'm late."]),
 ("Can I have a sandwich?", ["Yes, of course.", "Yes, it is.", "Yes, that's right."]),
 ("How many people were in the café?", ["Not much.", "A few.", "A little."]),
 ("We're from London.", ["Not at all.", "Yes, please.", "How interesting."])]),
O3b("Complete the conversation about a flat. What does Ben say to Ann?",
 "<b>Ann:</b> 279616, Ann Beaton speaking.\n<b>Ben:</b> <i>(0) D – Hello, I'm phoning about your advertisement for a flat.</i>\n<b>Ann:</b> Oh yes, in the Evening Post?\n<b>Ben:</b> {16}\n<b>Ann:</b> £300 a month.\n<b>Ben:</b> {17}\n<b>Ann:</b> Two, both of them with double beds.\n<b>Ben:</b> {18}\n<b>Ann:</b> Yes. It's quite small, but there are some nice plants in it.\n<b>Ben:</b> {19}\n<b>Ann:</b> I'm afraid not, but you can park outside on the street.\n<b>Ben:</b> {20}\n<b>Ann:</b> Of course – is tomorrow all right? At about 10 a.m.?\n<b>Ben:</b> Yes, that'll be fine. So I'll see you tomorrow. Goodbye.",
 [["A", "How many bedrooms does it have?"], ["B", "That's right. How much is it?"], ["C", "OK. Can I come and see it?"], ["D", "Hello, I'm phoning about your advertisement for a flat."], ["E", "Is there a bus stop near the flat?"], ["F", "Does it have a garden?"], ["G", "How many beds are there?"], ["H", "And is there a garage?"]]),
O4("Read the article about some birds.",
 "Canada Geese are large blue and white birds. When autumn arrives, they have to fly south where the weather is warmer. The winters are so cold in Canada that the birds die if they stay there.\n\nLast spring, Bill Lishman found sixteen young Canada Geese on his farm. They had lost their parents. Bill thought, 'These young birds won't know what to do in the autumn.'\n\nBill had a small plane and he decided to teach the birds to follow him. All through the summer, he went on short trips in his plane and the young geese flew after him.\n\nWhen the cold weather arrived in autumn, Bill flew to Virginia in the United States, 600 miles south of his home in Canada. The geese followed him all the way. Bill left the geese in Virginia and he returned home.\n\nThis spring, Bill was waiting for the birds to come back. They didn't arrive, so Bill flew to Virginia to get them. He looked for them for two weeks but he couldn't find them.\n\nWhen he arrived back home, Bill found the geese waiting for him. They had found their way home without him!",
 "Canada Geese",
 ["Bill Lishman is a farmer.", "Bill lives with his parents.", "Bill carried the geese in his plane.", "This was Bill's first visit to Virginia.", "Bill wanted the geese to stay at his home for the winter.", "Bill stayed in Virginia all winter.", "The geese returned to Canada in the spring."]),
O5("Read the article about bicycles.",
 "The bicycle is {0} (a) cheap and clean way to travel. The first bicycle {28} made about one hundred and fifty years ago.\n\nAt first, bicycles were expensive. Only rich people {29} buy one. These early bicycles looked very different from the ones we have today. Later, {30} bicycles became cheaper, many people {31} one. People started riding bicycles to work and in {32} free time.\n\nToday, people use cars more than bicycles; cars are much {33} and you don't get wet when it rains! But some people {34} prefer to cycle to work. They say that {35} are too many cars in town centres and you can't find anywhere to park!",
 "Bicycles",
 [["was", "is", "were"], ["must", "could", "may"], ["when", "if", "that"], ["buy", "buys", "bought"], ["their", "his", "its"], ["fast", "faster", "fastest"], ["yet", "still", "already"], ["they", "there", "here"]]),
O6(T, "Read the descriptions of some people in a family. What is the word for each description? <i>Example: If your child is a boy, he is this. → son</i>",
 ["This is your mother's brother.", "She is your father's mother.", "This is the person a man is married to.", "This is your father's sister.", "If your child is a girl, she is this."]),
O7(p("Complete these letters."),
 box("Dear Sir,\nI {0} (read) your advertisement for English courses {41} the newspaper. I would {42} to have some more information. How {43} does a course cost? Also, {44} long is each course and when does the next course start?\nYours,\nMaria Gonzalez"),
 box("Dear Ms. Gonzalez,\nThank {45} for your letter. Our next course starts in three weeks, {46} Monday, 9 May. This is a 6-week course and it {47} £150. If you prefer {48} begin in June, we have {49} 10-week course for £200. I hope {50} is the information you want.\nYours,\nDavid May")),
O8("Read the note from a student who wants a book from a library. Fill in the information on the Reservation Form.",
 [box("Rose Cottage, Northfleet – 26 March\nTo: Weston University Library\nMy teacher, Robin Gibson, has told me to read <i>Understanding Science</i> before my exam on 17th April. I am on holiday in Northfleet at the moment but I'll return to my home at 22 King's Road, Weston on 9th April. I'd like to get the book the next day and keep it for one week. It's by S J Renshaw. Thank you.\nMary Jones")],
 "Weston University Library – Reservation Form (Name of book: Understanding Science)", ["Name of writer", "When do you want the book?", "For how long?", "Student's name", "Student's address"]),
O9("Your friend has asked you to go swimming tomorrow evening. You can't go. Write a note to your friend.<br>Say:<br>• why you can't go<br>• when and where you can meet your friend on another day.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What will they eat for dinner this evening?", "What time is it?", "What's Michelle going to read?", "How much did the tickets cost?", "Where is the chemist's?"]),
OL2("Listen to Kate telling Emma about her family. Where is each person going today? <i>Example: 0 Sam – B</i>", ["Kate's mother", "Tanya", "Len", "Tom", "Kate's father"],
 [["A", "concert"], ["B", "dentist's"], ["C", "driving school"], ["D", "golf club"], ["E", "hairdresser's"], ["F", "shops"], ["G", "Spanish class"], ["H", "tennis club"]]),
OL3("Listen to a woman talking to a policeman. <i>Example: Where did the woman lose her bag? → in town</i>", [
 ("How much money was in the bag?", ["£20", "£40", "£50"]),
 ("What else was in the bag?", ["credit card", "driving licence", "gloves"]),
 ("The bag was", ["old.", "expensive.", "big."]),
 ("What time did the woman lose the bag?", ["9.30", "10.00", "10.30"]),
 ("The policeman will telephone her in the", ["morning.", "afternoon.", "evening."])]),
OL45("Part 4", 16, "You will hear a man speaking on the telephone. He wants to speak to Miss Dixon, but she is not there. Listen and complete the message.", "Message – To: Miss Dixon · On: Wednesday", ["From: Mr ______", "Meeting about: new ______", "Time", "In: room ______", "Please take"]),
OL45("Part 5", 21, "You will hear a man talking about a day trip. Listen and complete the notes.", "DAY TRIP – To: Loch Ness", ["Breakfast at", "Meet in", "Colour of lunch ticket", "Get lunch ticket from", "Bring"])]
save(T, rw, l)
