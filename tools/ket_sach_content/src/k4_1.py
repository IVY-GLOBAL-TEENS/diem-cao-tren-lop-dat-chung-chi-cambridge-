from mk import *
T = "ket-4-1"
rw = [
O1([["A", "KEEP THIS MEDICINE AWAY FROM CHILDREN"], ["B", "Check your holiday insurance now – <i>before</i> you go away."], ["C", "<b><i>SORRY!</i></b><br>No showers in the Sports Centre this week"], ["D", "<b>Dr Jenkins is on holiday until Friday.</b>"], ["E", "<b>TODAY</b><br>Day trip to the mountains<br>Wear something warm!"], ["F", "<b>CAR WASH – £4</b><br><i>We'll make it look like new</i>"], ["G", "All our winter holidays –<br><b>25% cheaper</b>"], ["H", "<b><i>We buy and sell second-hand clothes.</i></b>"]],
 ["These cost less than usual.", "This is a bad time to be ill.", "Be careful where you put this.", "You will need to take a heavy sweater or jacket with you.", "You will not be able to wash yourself here for a few days."]),
O2("Read the sentences about cooking a meal. <i>Example: Last week, Louise made some friends at her new school.</i>", [
 ("She ______ all of them to dinner at her house on Saturday evening.", ["phoned", "invited", "said"]),
 ("Louise wrote the things she needed to buy for the meal on a ______ of paper.", ["piece", "slice", "part"]),
 ("She was ______ on Saturday morning so she went shopping in the afternoon.", ["full", "busy", "difficult"]),
 ("Louise ______ two hours cooking the meal.", ["waited", "spent", "passed"]),
 ("When the meal was ______, everyone sat down to eat.", ["right", "sure", "ready"])]),
O3a([("Are you sure the match starts at two?", ["It started well.", "It's all right.", "I think so."]),
 ("I saw the new Spielberg film last night.", ["Did I go?", "Has he come?", "Was it good?"]),
 ("How did the accident happen?", ["I can't go there.", "I didn't see it.", "I don't know how to."]),
 ("Hello, I'd like to speak to Mr Green, please.", ["Sorry, can you say that again?", "I'm sorry, I'll call again later.", "I'm afraid I don't know."]),
 ("May I leave now?", ["When we've finished.", "Until tomorrow.", "I don't agree."])]),
O3b("Complete the conversation. What does Tom say to the receptionist?",
 "<b>Receptionist:</b> Good evening, can I help you?\n<b>Tom:</b> <i>(0) C – I'm looking for a single room.</i>\n<b>Receptionist:</b> I'm afraid all our single rooms are full. How long do you want to stay?\n<b>Tom:</b> {16}\n<b>Receptionist:</b> I have a double room for £60.\n<b>Tom:</b> {17}\n<b>Receptionist:</b> I'm sure they're full too. There are a lot of tourists in town at the moment.\n<b>Tom:</b> {18}\n<b>Receptionist:</b> I'm afraid the restaurant is closed. Breakfast starts at 7 tomorrow.\n<b>Tom:</b> {19}\n<b>Receptionist:</b> Your room must be empty by 12 o'clock. But you can put your luggage in reception.\n<b>Tom:</b> {20}\n<b>Receptionist:</b> Would you write your name in the book, please?",
 [["A", "I see. Can I get something to eat in this hotel?"], ["B", "Would you show me the room?"], ["C", "I'm looking for a single room."], ["D", "What time does it finish?"], ["E", "If I stay here, can I leave my suitcase in my room tomorrow afternoon?"], ["F", "That's rather expensive. Are there any other hotels near here?"], ["G", "Just for one night."], ["H", "OK. I'll take the room."]]),
O4("Read the article about Bill Bryson, a writer.",
 "I was born in the United States but I have written several travel books about England. I lived there with my wife and four children for 20 years, but for the last three years we have lived in the United States. Our children are now learning about life in the United States. I'm sure they will be happier because they have lived in two countries. I like Britain and I want to return, but my daughter, Felicity, is going to start college here soon, so it won't be for another four years.\n\nI have just been to England for six weeks to work on a radio programme about the English language and also to talk about the book I've just written. Most writers don't like doing this; they don't like travelling around the country, selling their book. I don't mind it. I like visiting new places and meeting lots of people. It's very different from the life I have in the United States when I'm writing. In England, people drove me around in big cars and I stayed in expensive hotels. It was good because I didn't have to pay any bills. Everyone was kind to me and it was fun.",
 "Bill Bryson",
 ["Bill returned to the United States after living in England for a long time.", "Bill thinks it will be good for his children to live in more than one country.", "Bill's daughter didn't want to go to college in England.", "Bill has just visited England to finish writing his new book.", "Bill is happy with the things he has to do to sell his books.", "Bill has travelled to many different places in the United States.", "It cost Bill a lot of money to travel around England for six weeks."]),
O5("Read the article about crocodiles.",
 "We can find crocodiles in tropical parts of {0} (the) world, for example Africa, South America and Northern Australia.\n\nThey spend most of the time {28} slow-moving water but they {29} move fast through the water and on land.\n\nYou often see crocodiles together in large groups. They {30} everything they catch, {31} fish, birds and small animals. And sometimes they make a meal of large animals or even people.\n\nThere are {32} than ten types of crocodile. They all have very sharp teeth. They often lose {33} teeth, but soon get new ones.\n\nCrocodiles are usually about 3.5 metres long, but some are much {34}. Crocodiles live {35} a long time. The oldest one kept in a zoo was 66 years old.",
 "Crocodiles",
 [["in", "on", "at"], ["are", "can", "have"], ["eats", "eat", "ate"], ["by", "like", "to"], ["more", "most", "many"], ["this", "that", "these"], ["bigger", "big", "biggest"], ["for", "since", "during"]]),
O6(T, "Read the descriptions of some things you can read. What is the word for each one? <i>Example: When your friends go on holiday, they send you this. → postcard</i>",
 ["If you don't understand a word, you can look in this.", "You can buy this every week and read about many interesting subjects in it.", "If you write about your daily life in this, you may not want anyone to read it.", "You write this for your mother when you answer the phone for her.", "People buy this every morning to read about what has happened in the world."]),
O7(p("Complete the letter."),
 box("Paris\n\nDear Maria,\nIt's good to {0} (be) back home in my country but I still think {41} all the friends I made in our English class, especially you. I cried {42} I left England because my visit {43} too short. I would {44} to return to England but {45} time I will stay in a different city.\n\nI have started English classes again here. I learnt a {46} of things in England but I know I {47} to study even harder.\n\n{48} about you? {49} you still looking for a job? I hope you find {50} soon.\nLove,\nSophie")),
O8("Read the letter from Jane Harvey. Fill in the information on the Lost Property Report Form.",
 [box("The Manager, North Line Trains, London – 16 March\nDear Sir,\nOn 14 March, I got on the 12.45 train to London at Manchester station. I had a suitcase and a handbag with me. When I got off the train at 14.50, I did not have my handbag.\nHas anyone found it? Please phone me on 723419 or, after 6 p.m., on 796327.\nJane Harvey")],
 "Lost Property Report Form (Name of passenger: Jane Harvey)", ["Travelling from", "Date of journey", "Time journey started", "What did you lose?", "Daytime phone number"]),
sec("Part 9", "Câu 56", "Viết ghi chú (25–35 từ).", p("Read this note from your friend, Spencer."),
 box("Let's meet for dinner near your house on Saturday.\nWhere shall we eat? What time can you come? Where can I park my car?\nSpencer"), p("Write Spencer a note. Answer the questions. Write <b>25–35 words</b>."), write(56))]
l = [
OL1(T, ["What music will they have at the party?", "When will the man go on holiday?", "What will the weather be like tomorrow?", "What colour is Mary's coat?", "What did the woman repair?"]),
OL2("Listen to Sarah talking to a friend about her holiday photographs. What place is each person in? <i>Example: 0 Sarah's mother – E</i>", ["Caroline", "Jack", "Sarah", "Peter", "Sarah's father"],
 [["A", "castle"], ["B", "cathedral"], ["C", "hotel"], ["D", "market"], ["E", "mountains"], ["F", "museum"], ["G", "restaurant"], ["H", "sea"]]),
OL3("Listen to Sue talking to her friend, Jim, about the new sports centre. <i>Example: The new sports centre is big.</i>", [
 ("Which bus goes to the sports centre?", ["15", "18", "25"]),
 ("From Monday to Saturday, the sports centre is open from", ["6 a.m.", "7 a.m.", "9 a.m."]),
 ("If Sue goes swimming, she must take", ["soap.", "a swimming hat.", "a towel."]),
 ("At the sports centre, you can buy", ["sandwiches.", "fruit.", "drinks."]),
 ("Jim and Sue are going to go to the sports centre next", ["Wednesday.", "Thursday.", "Saturday."])]),
OL45("Part 4", 16, "You will hear a man making a telephone call. Listen and complete the message.", "MESSAGE – To: Diana · From: Ian", ["Name of hotel", "Address: ______ Street", "Meeting starts at", "Bring", "Visit factory on"]),
OL45("Part 5", 21, "You will hear some information about a zoo. Listen and complete the notes.", "Park Zoo – Monday–Saturday, open from: 9 a.m.", ["to", "Name of nearest station: ______ Station", "Elephant House closed on: ______ May", "Shop sells books, postcards and", "Cost of family ticket: £ ______"])]
save(T, rw, l)
