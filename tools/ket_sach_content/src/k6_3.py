from mk import *
T = "ket-6-3"
NOABC = "You will hear five short conversations. You will hear each conversation twice. <i>(Trong sách tranh không ghi chữ: tranh trái là A, giữa là B, phải là C.)</i>"
RV = ["footballer", "pilot", "singer"]
rw = [
O1([["A", "<b>Western Railway</b><br>Woodville Town – Drayton Park<br>Monday – Friday only"], ["B", "Bus to City Centre<br>Adults £1.50<br>Children under 2 travel free"], ["C", "ALL DRIVERS!<br>BRIDGE ONLY 5 METRES HIGH"], ["D", "<b>Airport Bus</b><br>5 am – 11.30 pm daily · £11 return"], ["E", "City Trains<br>Please put large bags between seats"], ["F", "<b>Hospital Parking for visitors</b><br>£2 per hour"], ["G", "Choose any seat on the plane<br>No numbers on tickets"], ["H", "<b>Drive Slowly<br>Lorries Turning</b>"]],
 ["Some lorries cannot go under this.", "You cannot travel by these trains at the weekend.", "You must pay to leave your car here.", "Use this if you have to catch a plane.", "You may sit where you like."]),
O2("Read the sentences about an ice-hockey player. <i>Example: Neil wanted to play ice-hockey even when he was a very small boy.</i>", [
 ("Neil ______ ice-hockey every evening with his team.", ["made", "joined", "practised"]),
 ("Neil was an excellent player and his team soon began to ______ competitions.", ["earn", "win", "take"]),
 ("Sometimes it was ______ for Neil to find enough time for both his ice-hockey and homework.", ["difficult", "terrible", "worse"]),
 ("When he ______ school at sixteen, Neil went to a special sports college.", ["moved", "left", "passed"]),
 ("Now Neil is a famous ice-hockey player and you can often ______ him on television.", ["listen", "see", "look"])]),
O3a([("Is there any sugar?", ["Nothing.", "I need it.", "I'm afraid not."]),
 ("Let's go to the concert tonight.", ["Have you got tickets?", "Who was playing?", "What's it about?"]),
 ("Can you carry these bags?", ["It doesn't matter.", "I'm fine, thanks.", "Well, I'll try."]),
 ("Thanks for a lovely meal.", ["I enjoyed seeing you.", "I'll be ready soon.", "I don't want to come."]),
 ("How is your mother?", ["She's 54.", "Much better, thanks.", "She's tall and beautiful."])]),
O3b("Complete the conversation between two friends. What does Anita say to Ivan?",
 "<b>Ivan:</b> Hi Anita. How was your weekend?\n<b>Anita:</b> <i>(0) E – Great, thanks. What about yours?</i>\n<b>Ivan:</b> OK, but I had a bit of a problem on Saturday.\n<b>Anita:</b> {16}\n<b>Ivan:</b> In a way. I couldn't find my keys.\n<b>Anita:</b> {17}\n<b>Ivan:</b> Only to the shops. I needed a birthday present for my mum.\n<b>Anita:</b> {18}\n<b>Ivan:</b> I bought some chocolates from the local shop. Do you think that'll be OK?\n<b>Anita:</b> {19}\n<b>Ivan:</b> I hope so! I found my car keys this morning. They were in the bathroom.\n<b>Anita:</b> {20}\n<b>Ivan:</b> Yes, so I can drive you home, if you like.",
 [["A", "She'll love them."], ["B", "Did you want to go anywhere special?"], ["C", "How did they get there?"], ["D", "Well, at least you've got them now."], ["E", "Great, thanks. What about yours?"], ["F", "Did you have trouble with your car again?"], ["G", "She'll help you find them."], ["H", "So did you get her anything in the end?"]]),
O4("Read the article about Ravi Patra, who works on music programmes on television, and then answer the questions.",
 "In 2006, Ravi Patra started working for a music company and three years later, in 2009, got a job on the music television channel Rock TV.\n\nRavi enjoys working on television, but when he was younger he wanted to fly planes. Later, he became more interested in football. But Ravi has always loved music, so he tried to get work with Rock TV. His boss says he gave him the job because he wanted it more than anybody else!\n\nWhen he started at Rock TV, Ravi arrived first at the office and was the last to leave at 10 in the evening. Now, he starts a bit later, but he is still busy until 10 pm. Before lunch, he usually writes his words for the show and in the afternoon he has meetings or makes Rock TV advertisements.\n\nRavi has many popular bands on his show and the stars are often interesting people. But Ravi knows that everyone watches the show to hear great music. Getting that right is more important than anything else.\n\nRavi knows what questions to ask the band members. He tries to make them laugh and this is easy for him. Sometimes he cannot remember their names but he always has information about the bands to help him.\n\nSadly, his work means that he doesn't see his friends enough, but he has great fun on skiing trips and listens to music all the time.",
 "Ravi Patra",
 [("What was the first job Ravi wanted to have when he was younger?", RV),
  ("What did Ravi's boss at Rock TV say about him?", ["Ravi asked for a job at Rock TV more than once.", "There were other people better than Ravi.", "Ravi showed him how much he wanted the job."]),
  ("How has Ravi's work changed?", ["He no longer begins very early.", "He is busier than before.", "He doesn't stay late at the office."]),
  ("In the mornings, Ravi often", ["works on Rock TV advertisements.", "meets important people at his office.", "decides what to say on his programme."]),
  ("What does Ravi think is the most important thing about the show?", ["It has lots of interesting stars.", "There is great music.", "He is popular with the guests."]),
  ("What problem does Ravi sometimes have on the Rock TV show?", ["He forgets people's names.", "He cannot stop laughing.", "His questions make people angry."]),
  ("Ravi would like to spend more time", ["in the mountains.", "with his friends.", "listening to music."])]),
O5("Read the article about a mountain in Japan.",
 "Mount Fuji is {0} (called) Fujisan in Japan. It is 3776 metres high and is visited {28} people from all over the world. It is a very beautiful mountain and many artists have used it in {29} work.\n\nIt is sometimes possible to see Mount Fuji from Tokyo, but often the weather is {30} cloudy to see it clearly. The {31} time to see the mountain is {32} the colder months of the year, and {33} the early morning and late evening.\n\nA very pleasant place to enjoy Mount Fuji from is Fuji Five Lake (Fujigoko), {34} is just north of the mountain. Mount Fuji is open for climbing in July and August, but not at {35} times of the year.",
 "Mount Fuji",
 [["by", "for", "with"], ["his", "your", "their"], ["too", "very", "only"], ["good", "better", "best"], ["since", "during", "until"], ["on", "in", "at"], ["which", "what", "where"], ["another", "both", "other"]]),
O6(T, "Read the descriptions of some things in a bathroom. What is the word for each one? <i>Example: You can use this to tidy your hair. → comb</i>",
 ["People stand under this to wash themselves.", "If this is large, the bathroom will have lots of light when it is sunny.", "People wash their hair with this.", "You can look at yourself in this.", "If your hands are dirty, you can wash them with this."]),
O7(p("Complete the emails."),
 mail("Danny", "Ali", "I heard that {0} (you) want to sell your bike.\n\nIs it OK {41} come and see the bike after college on Thursday? I don't know {42} you live. {43} you give me your address? I'd also like to know why you {44} selling it."),
 mail("Ali", "Danny", "I decided to sell the old bike {45} I got a motorbike for {46} birthday. The bike is {47} few years old but I'm sure you'll like {48}.\n\nI won't be at home on Thursday – I play football then and I don't get back until late. What about coming on Friday instead? {49} that a good day for you?\n\nI live at 35 Portland Road, {50} to the library.")),
O8("Read the advertisement and the email. Fill in the information on the form.",
 [box("<b>Smith's Bookshop</b>\nBook & DVD Language Courses\n<b>Talking Time</b>: Spanish, French\n<b>Speaking Plus</b>: Japanese, Spanish\nPrices – Level 1: £28.00 / £30.00 · Level 2: £32.00 / £35.00"),
  mail("Tom Peters", "Jane Brown", "My French course finished last week and I've just started learning Spanish. My teacher says the Speaking Plus course is the best. She can give me Level 1 so can you order Level 2 for me at the bookshop?\n\nI'm at work until 6 pm. Ring me there (553905) or phone me this evening on 020 7865 4436.")],
 "Smith's Bookshop – Order Form (Customer's name: Tom Peters)", ["Daytime phone number", "Course name", "Language", "Level", "Price: £ ______"]),
O9("There is going to be a concert in the town where you live. Write an email to your English friend, Elena.<br>• <b>ask</b> her to come to the concert<br>• tell her <b>when</b> the concert is<br>• say <b>how much</b> the tickets are.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["Where is the photograph now?", "When can Suzy come to dinner?", "Where did Jane go on holiday?", "What has Maria hurt?", "What time will Clare meet Jack at the station?"], NOABC),
OL2("Listen to Diana talking to a friend about the days they can do some courses. <i>Example: 0 Monday – F</i>", ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
 [["A", "Business Studies"], ["B", "Computer Studies"], ["C", "Cooking"], ["D", "Film Studies"], ["E", "Geography"], ["F", "Guitar"], ["G", "History of Art"], ["H", "The Night Sky"]]),
OL3("Listen to a girl asking for information about a coach trip to Edinburgh. <i>Example: The girl wants to go to Edinburgh tomorrow morning.</i>", [
 ("The girl will pay", ["£5.", "£7.", "£9."]),
 ("The girl will get on the coach", ["outside the library.", "in front of the Grand Hotel.", "in Bridge Street."]),
 ("The coach will be at the girl's stop at", ["8.45 am.", "8.55 am.", "9.05 am."]),
 ("In Edinburgh, the girl will visit", ["the castle and shops.", "the cathedral and museums.", "the castle and cathedral."]),
 ("The whole trip takes", ["2 hours.", "2¼ hours.", "4¼ hours."])]),
OL45("Part 4", 16, "You will hear the manager of a shop leaving a message for a customer. Listen and complete the message.", "Message for Anna – From: Bob Watson", ["Name of shop", "Boots – Size", "Boots – Colour", "Sale price: £ ______", "Tomorrow shop closes at"]),
OL45("Part 5", 21, "You will hear a man on the radio giving information about an art class. Listen and complete the notes.", "Art class for families – Place: Hadley College", ["Date: 9th ______", "Start time: ______ am", "Name of special guest: J.P. ______", "Price of family ticket: £ ______", "To book a place, call"])]
save(T, rw, l)
