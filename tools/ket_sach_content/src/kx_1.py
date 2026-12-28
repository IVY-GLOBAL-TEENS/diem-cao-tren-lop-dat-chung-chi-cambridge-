from mk import *
T = "ket-extra-1"
rw = [
O1([["A", "<b>JANE MUIR HAIRDRESSERS</b><br><i>Appointments are not always needed.</i>"], ["B", "We do not take traveller's cheques or credit cards."], ["C", "<b>FOUND!</b><br>Handbag with £50 cash<br>See Sonia at reception"], ["D", "CLEANER WANTED<br>Will pay £6 per hour<br>Call: 333456"], ["E", "<b>CITY COLLEGE</b><br>Free haircuts by student hairdressers<br>Book on 017982"], ["F", "<b>VISIT CRYSTAL'S</b><br><i>Our watches are the cheapest in town.</i>"], ["G", "<b>Harry's Fruit Farm</b><br>Summer jobs for students<br>Cash paid for all jobs"], ["H", "<b>LOST!</b><br>GOLD WATCH<br>£50 for its safe return<br>Phone 619342"]],
 ["If you need a job, try telephoning this number.", "You should pay with cash here.", "Sometimes you don't have to book here.", "If you find what this person is looking for, you will get some money.", "This shop has lower prices than the other shops near to it."]),
O2("Read the sentences about playing a sport. <i>Example: Gloria likes playing sport very much.</i>", [
 ("Gloria thinks football is the most ______ sport she plays.", ["favourite", "interesting", "nice"]),
 ("When Gloria plays, she ______ about everything else and just thinks about football.", ["leaves", "forgets", "loses"]),
 ("After school, Gloria ______ on her football boots and plays with her friends.", ["runs", "changes", "puts"]),
 ("When Gloria is older, she hopes that she can ______ some money from playing football.", ["earn", "bring", "take"]),
 ("One day Gloria wants to play football for her ______ in the World Cup.", ["country", "nationality", "group"])]),
O3a([("Hello. This is 245-6780.", ["I'll call again later.", "Thank you for your help.", "I'd like to speak to John, please."]),
 ("I'm going to have a party on Saturday.", ["Who will come?", "Where to?", "How often is it?"]),
 ("What do I do at the traffic lights?", ["That's right.", "Turn left.", "You can't."]),
 ("I'll take these grapes, please.", ["Can I help you?", "They're over there.", "Would you like a bag?"]),
 ("What colour will you paint the room?", ["I hope it was right.", "We can't decide.", "It wasn't very difficult."])]),
O3b("Complete the conversation between two friends. What does Frank say to Clare?",
 "<b>Clare:</b> Is this car yours, Frank?\n<b>Frank:</b> <i>(0) G – It's not mine. It's Dad's.</i>\n<b>Clare:</b> Can you drive it?\n<b>Frank:</b> {16}\n<b>Clare:</b> Oh, I'd like to learn too, then I can get a car.\n<b>Frank:</b> {17}\n<b>Clare:</b> Lessons are expensive, and then there's insurance and petrol too. Mum says I can learn next year.\n<b>Frank:</b> {18}\n<b>Clare:</b> I'd love to. Where are you going to go?\n<b>Frank:</b> {19}\n<b>Clare:</b> But who's going to drive? It's dangerous if you are!\n<b>Frank:</b> {20}\n<b>Clare:</b> Okay, but please drive slowly.",
 [["A", "That's right. There are so many things to do."], ["B", "Don't worry. My dad will be there."], ["C", "Yes. We can both go."], ["D", "Well, why don't you?"], ["E", "Not far, we'll be back in ten minutes."], ["F", "That's good. I'm going out in our car now. Do you want to come?"], ["G", "It's not mine. It's Dad's."], ["H", "I can, but I need more practice."]]),
O4("Read the article about Sean Murphy.",
 "Sean Murphy reads the late news on British television at 11 o'clock each evening.\n\n'This is a good time for a news programme because we can report the early news from America and the late news from Europe. I still arrive home before midnight because the journey from the Television Centre to my home in north London only takes six minutes. My family are all asleep when I get in, but I usually make a drink of hot milk and read a book for about an hour.\n\n'I always get up to have breakfast with my three children before they catch the school bus. Then I take the newspapers and go back to bed for a short time. Later on, I go for a swim – newsreaders spend too much time sitting down! I sometimes go running. I've done the London Marathon twice. That's a race of over 40 kilometres. I finished each time, but I wasn't among the first!\n\n'I start work after lunch at two o'clock, when I go to my office. The rest of the day is spent planning the programme, but I always try to go home for an hour to see my children before they go to bed.'",
 "Sean Murphy",
 ["Sean Murphy lives in London.", "Sean's wife gives him a hot drink when he arrives home after work.", "Sean takes his children to school in the morning.", "Sean likes to go swimming with his colleagues from work.", "Sean has won the London Marathon.", "Sean's working day begins in the afternoon.", "Sean usually leaves the office for an hour during the evening."]),
O5("Read the article about London's Tower Bridge.",
 "Many tourists {0} (have) visited Tower Bridge. It is the only bridge over the river Thames that can open and {28} ships pass under it. Tower Bridge was built in 1894 and {29} uses the same machines to lift up the two halves of the bridge. In earlier times, the river was {30} busier than now and the bridge {31} to open over a thousand times a year. Today, it only opens twice a week.\n\nIn 1952, a big red bus was {32} the middle of the bridge {33} it started to open. The driver only just got to the other side in time! Of course, now {34} are lights at {35} end and the traffic must wait for them to go green.",
 "London's Tower Bridge",
 [["lets", "let", "letting"], ["ever", "yet", "still"], ["much", "too", "very"], ["should", "had", "was"], ["to", "between", "in"], ["because", "when", "if"], ["there", "here", "they"], ["every", "each", "all"]]),
O6(T, "Read the descriptions of some holiday words. What is the word for each one? <i>Example: If you go on a camping holiday, you may sleep in this. → tent</i>",
 ["This is where you lie in the sun and go swimming.", "You can pack all your holiday clothes in this.", "Without this you cannot go to some countries.", "This is what you use to dry yourself after you go swimming.", "You need to put a stamp on this to send it to a friend."]),
O7(p("Complete the email."),
 mail("Heidi", "Gabriella", "Hi Gabriella,\n\nYou're {0} (from) the island of Sicily, aren't you? I really need you {41} help me with my homework! I went to the library yesterday to {42} for a book because I need some information {43} Sicily. I couldn't find {44} good books there, just an old map! Can I ask you {45} few questions?\n\nFirst, {46} big is the island? When did {47} become part of Italy? I {48} like to know one more thing. Farmers grow lemons there, but {49} they grow other fruit too?\n\nPlease email me your answers as {50} as possible!\n\nThanks,\nHeidi")),
O8("Read the job advertisement and the note. Fill in the information in Joan's notes.",
 [box("<b>STUDENTS WANTED</b>\nfor weekend work\nup to £24 per day\nForest Café, telephone: <b>357550</b>"),
  box("<i>Joan – I've seen a job for you. The Forest Café needs a waitress. It's six hours' work on Saturday evening, starting at 7 pm. They pay £4 an hour. They need a cleaner too, for 3 hours on Sunday. But it's only £3.50 per hour and you won't like the work. Phone the manager on Monday at the café – or phone me on 354120 for more information.\nKaren</i>")],
 "Joan's Notes (Work at: Forest Café)", ["Job", "Day", "Number of hours", "Manager's phone no", "Money per hour"]),
sec("Part 9", "Câu 56", "Viết ghi chú (25–35 từ).", p("You have seen this notice in your school."), box("<b>ALL STUDENTS:</b>\nWe are going to do a concert at school.\nWhat music do you like?\nWhat can you do to help with the concert?\nWhen are you free to come to a meeting about the concert?\n<i>Nick (Class 5)</i>"), p("You want to help with the concert. Write a note to Nick and answer the questions. Write <b>25–35 words</b>."), write(56))]
l = [
OL1(T, ["What was the weather like when the holiday began?", "What did Peter buy today?", "How far is it to the beach?", "What will Tim and his dad play today?", "What does the woman want?"]),
OL2("Listen to a woman talking to her son, Chris, about the things he has to do. What will he do at each time? <i>Example: 0 11.00 – E</i>", ["12.00", "12.30", "1.00", "1.30", "2.00"],
 [["A", "buy stamps"], ["B", "drive to pool"], ["C", "go to library"], ["D", "have lunch"], ["E", "phone grandparents"], ["F", "visit friends"], ["G", "wash car"], ["H", "watch TV"]]),
OL3("Listen to Amanda talking to a friend about a birthday party. <i>Example: 11 people can come to the party.</i>", [
 ("Which ice cream will they have at the party?", ["coffee", "lemon", "apple"]),
 ("What is broken?", ["the CD player", "the cassette recorder", "the guitar"]),
 ("Whose birthday is it?", ["Emma's", "Joan's", "Amanda's sister's"]),
 ("What present has Amanda bought?", ["a camera", "a video", "a football"]),
 ("What time should people arrive at the party?", ["8 p.m.", "8.30 p.m.", "9.30 p.m."])]),
OL45("Part 4", 16, "You will hear a woman asking for some information about a job. Listen and complete the notes.", "JOB – At: Jones Department Store", ["To sell", "Begin work at: ______ a.m.", "Days: Tuesday to ______", "Pay: £ ______ per hour", "Write to: Mrs ______"]),
OL45("Part 5", 21, "You will hear some tourist information about a town called Langley. Listen and complete the notes.", "Langley – Tourists stop here for: 3 hours", ["Town Hall – See the", "Town Hall – Cost of ticket: ______ pence", "Langley Park – Café is near", "Tour of town – Meet guide in: ______ Street", "Leave Langley at: ______ p.m."])]
save(T, rw, l)
