from mk import *
T = "ket-4-3"
rw = [
O1([["A", "<b>ROAD CLOSED</b><br>BECAUSE OF TRAFFIC ACCIDENT"], ["B", "<b><i>SORRY – CASH ONLY</i></b>"], ["C", "<b>SHORT STAY CAR PARK</b><br>£1.50 up to 2 hours"], ["D", "<b>TWO MEALS FOR THE PRICE OF ONE WITH THIS VOUCHER</b>"], ["E", "PARKING FOR HOTEL GUESTS ONLY"], ["F", "CROSSROADS CAFÉ<br><i>Good, cheap food 24 hours a day</i>"], ["G", "<b>All meals HALF-PRICE<br>5–6 pm</b>"], ["H", "LAST PETROL STATION BEFORE MOTORWAY"]],
 ["You can't leave your car here all day.", "You pay less to eat at this time.", "If you are staying here, you may leave your car in this place.", "Bring a friend here for lunch and you will pay for only one meal.", "You cannot drive here at the moment."]),
O2("Read the sentences about going shopping. <i>Example: Susan wanted to go shopping last Saturday morning.</i>", [
 ("Her friend Carol ______ she'd like to go too.", ["said", "told", "asked"]),
 ("At the shopping centre they went up in the ______ to the shops on the second floor.", ["street", "stairs", "lift"]),
 ("Susan tried on some shoes but they were the ______ colour.", ["bad", "wrong", "dark"]),
 ("They stopped in a café for a drink and a ______ of cake.", ["part", "little", "piece"]),
 ("The café was ______ but they didn't have to wait a long time.", ["fast", "busy", "late"])]),
O3a([("How did you go to Madrid?", ["On Wednesday.", "By plane.", "It's expensive."]),
 ("I really must go now!", ["How long is it?", "Can't you stay?", "What time?"]),
 ("Is Mike still doing his homework?", ["Yes, he does.", "It's ready.", "Let's ask him."]),
 ("I can't understand this letter.", ["Would you like some help?", "Don't you know?", "I suppose you can."]),
 ("Are you sure the film starts at 10?", ["Yes, I am.", "No, I didn't.", "Yes, I do."])]),
O3b("Complete the conversation. What does Sally say to the journalist?",
 "<b>Journalist:</b> I'm from the <i>Daily News</i>. Can you tell me what happened to you in the storm last night?\n<b>Sally:</b> <i>(0) D – If you like. What do you want to know?</i>\n<b>Journalist:</b> When did the thunderstorm start?\n<b>Sally:</b> {16}\n<b>Journalist:</b> And when do you usually go to bed?\n<b>Sally:</b> {17}\n<b>Journalist:</b> So before you went to sleep, you heard a noise in the garden?\n<b>Sally:</b> {18}\n<b>Journalist:</b> Were you afraid?\n<b>Sally:</b> {19}\n<b>Journalist:</b> And how old was the tree?\n<b>Sally:</b> {20}\n<b>Journalist:</b> Well, it's an interesting story. Thanks for talking to me.",
 [["A", "That's right, I did. I ran out and saw a tree fall on the house."], ["B", "When I was tired, yes."], ["C", "At eleven most nights."], ["D", "If you like. What do you want to know?"], ["E", "That's the sad thing. It's been in the garden for about two hundred years and many birds lived in it."], ["F", "I'm not sure, but it was after I went to bed."], ["G", "I don't know. About ten minutes."], ["H", "I was at first, until I saw nobody was hurt."]]),
O4("Read the article about ice-fishing.",
 "If you drive north from Toronto for three hours, you come to Lake Nipissing. In winter, the lake becomes ice, and thousands of Canadian fishermen travel there each weekend. They build little houses of wood on the ice and paint them in bright colours. Then they sit inside to catch the fish that swim under the ice.\n\nBob Marvisch has come here at this time of year for twenty-five years. 'You need clothes that are light but warm: two pairs of socks and gloves, several thin sweaters and a snow suit on top. Catching the fish is easy,' he says. 'First you break the ice and make a small round hole in it. Next you take a fishing line and put some bread on it. Then you put the line through the hole and into the water. You pull the line up when the fish eat the bread. They are between ten and twenty centimetres long. Some people like to eat them, but when I have caught three or four fish, I prefer to have some chocolate or other snack! Today I have caught twenty-five! It's a great sport and you can meet some nice people here!'",
 "Ice-Fishing",
 ["Fishermen only use the houses on Lake Nipissing in winter.", "The fishermen sit in boats to catch the fish.", "Bob goes to Lake Nipissing every winter.", "Bob wears old clothes for ice-fishing.", "The fish are usually longer than twenty centimetres.", "When Bob has caught a few fish, he cooks them and eats them.", "Bob thinks ice-fishing is a way of making new friends."]),
O5("Read the article about farming.",
 "Before people started farming, they went to the forest to look {0} (for) plants or fruit they could eat. This meant that people {28} moving all the time to find food. But about 12,000 years ago, in the Middle East, people {29} to grow food. These people were the first farmers. Farming made {30} possible for people to stay in {31} place and slowly their villages got bigger.\n\nSome people in the villages became free to do other work, like making clothes, {32} the farmers could grow food for everyone. Unfortunately, farming was difficult when the weather was bad and then some people did not get {33} food to eat.\n\nToday, farmers {34} grow more food and it travels thousands of kilometres from where it {35} grown to our homes.",
 "The History of Farming",
 [["was", "been", "were"], ["began", "begin", "begun"], ["this", "it", "them"], ["one", "the", "other"], ["but", "or", "because"], ["enough", "all", "many"], ["need", "can", "have"], ["be", "being", "is"]]),
O6(T, "Read the descriptions of some holiday words. What is the word for each one? <i>Example: You will need to buy this to travel on a bus or an aeroplane. → ticket</i>",
 ["You may need to show this when you travel to a foreign country.", "The pictures you take with this will help you remember your holiday.", "You can sit on this on the beach or use it to dry yourself.", "Make sure this is big enough to hold all your clothes for your holiday.", "It's good to read this on the beach or in an aeroplane."]),
O7(p("Complete the letter."),
 box("23 Oak Avenue, Manchester\n\nDear Sir or Madam,\nI {0} (would) like a room at your hotel {41} three nights from September 15th {42} 17th.\n\nI'd like a single room {43} a shower. I also need {44} telephone in my room. Please can I {45} a quiet room on {46} ground floor?\n\nI am going to drive to the hotel. Is {47} a hotel car park?\n\nI {48} arrive at about 10.30 p.m. What {49} does the restaurant close in the evening? If possible, I would like a meal {50} I arrive.\n\nThank you for your help.\nYours faithfully,\nMark Jones")),
O8("Read the note and the information about language classes. Fill in the information on the registration form.",
 [box("To: Anna Dahlin\nHere is the information about language classes at City College. The Russian class is full and so is the German one, but there are still places in the Italian one. Please send me your registration form tomorrow.\nElaine Smith – 10.06.04"),
  box("Monday – Russian – 7 pm – 8 pm\nTuesday – Italian – 6 pm – 8 pm\nThursday – German – 8 pm – 9 pm\n<b>One-hour classes: £120</b>\n<b>Two-hour classes: £180</b>")],
 "City College – Registration Form (Language Classes) · Date: 11 June 2004", ["Name of student", "Language course", "Day", "Start time", "Price"]),
O9("You've just had a birthday. Write a postcard to your American friend about your favourite birthday present.<br>Say:<br>• what the present is<br>• who gave it to you<br>• why you like it.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What's George doing now?", "Which room will the woman stay in?", "What will the boy wear in the race?", "What colour will the room be?", "Where did Minnie and Richard first meet?"]),
OL2("Listen to Jack and Mark talking about a new sports centre. Which sport can they do each day at the centre? <i>Example: 0 Monday – D</i>", ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
 [["A", "badminton"], ["B", "basketball"], ["C", "football"], ["D", "golf"], ["E", "hockey"], ["F", "swimming"], ["G", "tennis"], ["H", "volleyball"]]),
OL3("Listen to Diane talking to a friend about a trip to London. <i>Example: Diane went to London yesterday evening.</i>", [
 ("Diane went to London by", ["car.", "bus.", "underground."]),
 ("Diane and her friends ate", ["Mexican food.", "Chinese food.", "Spanish food."]),
 ("Diane says the restaurant was", ["full.", "expensive.", "quiet."]),
 ("After the meal, Diane and her friends", ["sat and talked.", "saw a film.", "walked by the water."]),
 ("During Diane's trip to London,", ["it rained.", "it snowed.", "it was windy."])]),
OL45("Part 4", 16, "You will hear a woman talking to a shop assistant about buying a video film for her daughter. Listen and complete the notes.", "VIDEO – Actor in film: Brad Smith", ["Name of film: Blue ______", "For people: ______ years old or more", "Cost: £ ______", "Video shop in: ______ Street", "Opposite"]),
OL45("Part 5", 21, "You will hear some information about a visitor to a school. Listen and complete the notes.", "BLACKBURN SCHOOL – Visiting Speaker · Day: Thursday", ["Name: Dr Robert ______", "Subject: Space ______", "Place: School ______", "Time of talk: ______ p.m.", "Tickets for parents cost: £ ______"])]
save(T, rw, l)
