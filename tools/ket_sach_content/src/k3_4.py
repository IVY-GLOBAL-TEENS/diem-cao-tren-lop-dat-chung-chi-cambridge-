from mk import *
T = "ket-3-4"
rw = [
O1([["A", "<b>WANTED</b><br>Spanish lessons<br>evenings or weekends"], ["B", "<b>English Language Student Library</b><br>books, magazines and cassettes"], ["C", "College Film Night 'TITANIC'<br>College students £2.50 · Others £3.00"], ["D", "<i>The Biggest Video Store in Town</i><br>OPEN 24 HOURS"], ["E", "<b>YORK MUSEUM</b><br>Mon–Fri £5<br>Sat–Sun £2 / Students free"], ["F", "<b>Weekend Travel Card £10</b><br>Train or Bus<br>Central London only"], ["G", "Learn to play the guitar in four months<br>Video course – £50"], ["H", "Colour Photos<br>Passport size only 4 for £3"]],
 ["You can use this for two days.", "Students do not have to pay to go here at weekends.", "Someone would like to speak another language.", "If you study here, you will pay less for this.", "You can find things to listen to here in the college."]),
O2("Read the sentences about Jane's hobby. <i>Example: Jane's favourite hobby is taking photographs.</i>", [
 ("She hopes to ______ a photographer for a newspaper one day.", ["work", "become", "do"]),
 ("She ______ a photography club to learn more about using a camera.", ["made", "went", "joined"]),
 ("Jane says it's ______ to take pictures of children or animals because they are always moving.", ["careful", "hard", "fast"]),
 ("There was a ______ about a competition in a photography magazine.", ["notice", "bill", "ticket"]),
 ("Jane ______ the first prize for one of her pictures.", ["won", "carried", "caught"])]),
O3a([("When will lunch be ready?", ["Quite soon.", "It's soup and toast.", "I hope you're hungry."]),
 ("It's very hot in here.", ["Do you feel cold?", "I'll turn on the heating.", "Let's go outside then."]),
 ("Have you met Henry before?", ["Yes, at first.", "Yes, on holiday.", "Yes, I do."]),
 ("Do you like visiting museums?", ["I'd love to!", "No, I haven't.", "Not really."]),
 ("I've broken my glasses.", ["Here's another one.", "You can't see.", "That's a pity!"])]),
O3b("Complete the conversation. What does the student say to the assistant in the tourist information office?",
 "<b>Assistant:</b> Hello, can I help you?\n<b>Student:</b> <i>(0) H – Yes, please. Where are the tennis courts?</i>\n<b>Assistant:</b> Do you want the university tennis courts or the city ones?\n<b>Student:</b> {16}\n<b>Assistant:</b> Yes. Are you a university student? They can use the university ones.\n<b>Student:</b> {17}\n<b>Assistant:</b> So, you need the city tennis courts. They're in Park Street.\n<b>Student:</b> {18}\n<b>Assistant:</b> Well, if you walk, it's about 20 minutes.\n<b>Student:</b> {19}\n<b>Assistant:</b> That's right. Take the third road on the left, then it's on the right.\n<b>Student:</b> {20}\n<b>Assistant:</b> You're welcome.",
 [["A", "Thank you. I'll go there now."], ["B", "I suppose so."], ["C", "Oh, are there different ones? I didn't know."], ["D", "That's fine. Is Park Street just after the High Street?"], ["E", "Can I use them?"], ["F", "Is that far from here?"], ["G", "Well, I'm a student at a language school, not the university."], ["H", "Yes, please. Where are the tennis courts?"]]),
O4("Read the article about a singer.",
 "In a park in a small town in central England, John Pickering cuts the grass and waters the flowers. But all last week he was in Tokyo and millions of Japanese people watched the thirty-five-year-old gardener on television because John is the number one singer in Japan at the moment. John visited Japan a few months ago to sing in dance clubs in Osaka and Nagoya. A disc jockey heard his songs and played them on his radio show. Hundreds of young people phoned the radio and asked the disc jockey to play the songs once more.\n\nJohn, who uses the name Jon Otis when he sings in Japan, is not going to stop working in the park in England. He does not know yet how much he will earn from his music. 'I must keep my job in the park,' he says. 'I still have to pay my bills!' The other gardeners do not know that he is famous in Japan. They've never even heard him sing.\n\nJohn's wife, Denise, a hospital worker, says, 'This will not change the way we live. I only know John Pickering, not Jon Otis!'",
 "John Pickering",
 ["A few days ago, John was on television in Japan.", "John's first show in Japan was on the radio.", "John hopes to become famous in England one day.", "John Pickering and Jon Otis are the same person.", "John will still work in the park because he needs the money.", "John's colleagues think his songs are very good.", "John's wife would like him to stop singing."]),
O5("Read the article about postcards.",
 "Today, people like to send postcards {0} (to) their friends and family. These postcards often {28} pictures of beaches, mountains or castles on them and you {29} write a message on the back. Many people send postcards {30} they are on holiday because postcards are cheap and the pictures on them are often {31} than people's own photos.\n\nSomebody sent the first postcard {32} the end of the nineteenth century. It had a picture of a town by the sea on it. Later on, postcards had pictures showing something in the news that week, perhaps an accident {33} an important person's visit. People liked to {34} them because they did {35} have pictures in their newspapers then.",
 "Postcards",
 [["had", "has", "have"], ["can", "shall", "do"], ["until", "when", "during"], ["best", "better", "good"], ["at", "in", "on"], ["also", "too", "or"], ["see", "saw", "seen"], ["never", "not", "no"]]),
O6(T, "Read the descriptions of some things you may learn about in a geography lesson. What is the word for each description? <i>Example: This is a large group of trees. → forest</i>",
 ["You may find snow on the top of this at all times of the year.", "The farmer puts animals or plants here.", "People have to cross water to get to this.", "The water in this starts in the hills and runs to the sea.", "Engineers build this to take things in boats from one place to another."]),
O7(p("Complete the letter."),
 box("Dear Mrs Brian,\nI {0} (am) sorry but I can't come to your class {41} more because I have {42} return to my country. My sister is going to get married {43} month. I want to go shopping {44} her to choose a dress. My parents {45} going to make a big meal for the guests and there will {46} a lot of work in the kitchen.\n\nI'm sorry I {47} leave the English class. You are {48} very good teacher. Please {49} goodbye to the other students for {50}.\n\nThanks again.\nBest wishes,\nSoraya")),
O8("Read the note and the information about music lessons. Fill in the information on the application form.",
 [box("<i>Dear Mrs Bell,\nI would like to join your piano class. I can play some classical music, but now I'd like to learn to play modern music. I have English classes with Mr Smith every morning, but I am free in the afternoons.\nMaria Gomez</i>"),
  box("<b>MUSIC LESSONS – Mrs Bell</b>\nWednesday: 10 am Piano · 2 pm Guitar\nThursday: 9.30 am Guitar · 3.30 pm Piano")],
 "College Music Lessons – Application Form (Name: Maria Gomez)", ["Teacher", "Musical instrument", "What kind of music do you want to learn?", "Day of class", "Time of class"]),
O9("You are going to go walking with your English friend next Friday. Write a note to your friend.<br>Say:<br>• where you can go walking<br>• what you are going to wear<br>• what your friend should bring.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["Which is Tom's mother?", "Where will the beach party be?", "What will Fiona wear to the dance?", "What homework is the girl doing now?", "What's David going to buy?"]),
OL2("Listen to Sonya talking to Martin about her family. How old are her brothers and sisters? <i>Example: 0 Sonya – H</i>", ["Sally", "Vivienne", "Roger", "Frank", "Deborah"],
 [["A", "two"], ["B", "five"], ["C", "seven"], ["D", "ten"], ["E", "thirteen"], ["F", "fifteen"], ["G", "eighteen"], ["H", "twenty"]]),
OL3("Listen to a woman asking a travel agent for some information about a park in the mountains. <i>Example: The woman will visit the park for one week.</i>", [
 ("In the park, there is", ["a café.", "a hotel.", "a guest-house."]),
 ("The village has a", ["swimming pool.", "cinema.", "food shop."]),
 ("You can only go through the park", ["by car.", "by bus.", "on foot."]),
 ("On weekdays, a visit to the park costs", ["$12.", "$13.", "$16."]),
 ("In the park, the woman will see", ["animals.", "flowers.", "snow."])]),
OL45("Part 4", 16, "You will hear Mats talking to his friend, Sarah, about a trip to Manchester in England. Listen and complete the notes.", "TRIP TO MANCHESTER – Go to Manchester in: October", ["Temperature in autumn: ______ degrees", "Will need to wear", "Name of train station in London", "Cost of train: £ ______", "Take Sarah some"]),
OL45("Part 5", 21, "You will hear some information about a museum. Listen and complete the notes.", "THE REDFERN MUSEUM – Open: Monday to Thursday", ["Downstairs: old ______", "Upstairs: pictures by ______ artists", "Concerts during month of", "Student ticket: £ ______", "Telephone number"])]
save(T, rw, l)
