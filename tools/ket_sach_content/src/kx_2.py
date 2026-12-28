from mk import *
T = "ket-extra-2"
rw = [
O1([["A", "<b>Mechanic needed</b><br>Call garage Manager (Cambridge 221507)"], ["B", "<b>Cambridge Station<br>taxi drivers only</b>"], ["C", "<i><b>Jane's Jeans</b></i><br>No more than 3 pairs in the changing room"], ["D", "<i>Try our home-made hot and cold snacks</i>"], ["E", "For help with cooking and housework telephone Carol on 332768"], ["F", "<b>Passengers for Cambridge change at Stevenage Station</b>"], ["G", "<b>Clean shirts in 24 hours<br>Half-price until Saturday</b>"], ["H", "Chinese and Thai cooking lessons start here on Saturday"]],
 ["You can learn how to make different kinds of food on this course.", "You have to get off one train and get on another if you want to go to Cambridge.", "Phone this person if you want a job working with cars.", "If you want someone to wash some clothes for you, it will be cheaper this week.", "You mustn't take too many clothes to try on."]),
O2("Read the sentences about a university student. <i>Example: Sarah Packer went to university for the first time on Monday.</i>", [
 ("Sarah is doing a four-year ______ in Business Studies.", ["class", "lesson", "course"]),
 ("The university secretary was there to ______ all the new students.", ["invite", "speak", "welcome"]),
 ("On the first day, Sarah ______ some of her new teachers.", ["met", "knew", "remembered"]),
 ("Today, Sarah is ______ reading her business books.", ["correct", "useful", "busy"]),
 ("Next month, Sarah is hoping to ______ the university swimming club.", ["play", "join", "become"])]),
O3a([("Please answer the phone.", ["How are you?", "Why can't you?", "When did he call?"]),
 ("Would you prefer lemonade or orange juice?", ["Have you got anything else?", "If you like.", "Are you sure about that?"]),
 ("The 9.15 train's late again.", ["It was never there.", "It often is.", "Will it ever be?"]),
 ("Can you help me with my homework?", ["I don't understand it.", "It's not ready.", "I can't help it."]),
 ("I thought the play was very boring.", ["Yes, I'd like to.", "Which did you think?", "I enjoyed it."])]),
O3b("Complete the conversation about renting a room. What does Jack say to Mrs Brown?",
 "<b>Mrs Brown:</b> Good morning. Are you Jack Gomez?\n<b>Jack:</b> <i>(0) G – Yes, I've come about the room.</i>\n<b>Mrs Brown:</b> Come this way. Here it is.\n<b>Jack:</b> {16}\n<b>Mrs Brown:</b> And it's very warm. The rent is £400 a month.\n<b>Jack:</b> {17}\n<b>Mrs Brown:</b> There's nothing more to pay. Are you a student?\n<b>Jack:</b> {18}\n<b>Mrs Brown:</b> It's very quiet here during the day. And the station's not far away.\n<b>Jack:</b> {19}\n<b>Mrs Brown:</b> Only in the road. I haven't got a garage.\n<b>Jack:</b> {20}\n<b>Mrs Brown:</b> All right. But before tomorrow.",
 [["A", "What does the heating cost?"], ["B", "I can't decide about the room. Can I phone you later?"], ["C", "Can I use the kitchen and bathroom?"], ["D", "How near is the bus stop?"], ["E", "I like the big window – it's nice and sunny."], ["F", "But is there anywhere to park my car?"], ["G", "Yes, I've come about the room."], ["H", "A nurse, so I often have to work at night."]]),
O4("Read the article about a young girl who plays the violin.",
 "Chloë was born in England. Her father works with computers and her mother teaches dance. Chloë began playing the violin when she was two. Her parents bought her a special violin which was small enough for her to use, and, even at this age, she could play without help. Her sister Virginia, who was nineteen at the time, played the piano and, after Chloë heard her play something, she tried to play it on her violin. From the age of four, she played at a number of concerts in Britain and America and in 1999 she was a child violinist in the Hollywood film <i>Onegin</i>.\n\nMany teachers offered to give Chloë lessons but when she was seven she met Professor Zakhar Bron. She was certain from the beginning that he was the right teacher for her. His work takes him around the world and each year Chloë flies thousands of kilometres to get to his classes.\n\nChloë was only fourteen when she made her first CD, but she says she is just like any other teenager. 'I have lots of friends and I love pop music. Getting better on the violin is important, but I also make sure I have time for other things.'",
 "Chloë Hanslip",
 ["Chloë's first violin was the same size as other violins.", "To start with, Chloë practised the same music as her sister.", "Chloë prefers playing concerts in America to playing in Britain.", "When Chloë first met Zakhar Bron, she knew she wanted to study with him.", "Chloë travels to other countries for her lessons with Zakhar Bron.", "Chloë thinks she has a different life from other people her age.", "Chloë plays pop music on the violin for her friends."]),
O5("Read the article about badgers.",
 "Not many people have {0} (ever) seen a badger. {28} black and white animals can sometimes {29} the size of a large dog. They live in underground holes in woods and forests in Europe and many of their homes have been there {30} centuries. Scientists have even found bones of badgers {31} 250,000 years ago. The old English word for a badger was 'brock' and a few English villages, for example Brockenhurst and Brockley, have {32} that name.\n\n{33} are lots of children's books about badgers. In {34} stories badgers are very old and clever, but in others they're not nice at all. Certainly, badgers are not very friendly and only {35} out at night. They live on insects and small animals, but also eat young plants and eggs.",
 "Badgers",
 [["That", "This", "These"], ["being", "be", "been"], ["for", "since", "during"], ["after", "from", "at"], ["keeping", "keep", "kept"], ["Here", "There", "They"], ["some", "any", "every"], ["came", "come", "comes"]]),
O6(T, "Read the descriptions of some places in a town. What is the word for each one? <i>Example: You can buy all your vegetables here. → market</i>",
 ["You can read books here and take them home too, if you have a special card.", "In this building, you can look at interesting old things.", "If you don't want to eat at home, you can buy a meal here.", "Students are taught in classrooms here.", "You buy a ticket to watch a play here."]),
O7(p("Complete the letter."),
 box("Dear Kate,\nIt will {0} (be) my 14th birthday {41} March 8. Mum and Dad {42} going to take me to the beach. We'll go by car, so I can take four friends {43} me.\n\nWould you like to come? Hannah has said {44} will come. I am asking David, Maria {45} you. Mum will take all the food, so you don't {46} to bring anything to {47}.\n\n{48} the weather is good, we may swim {49} the sea so remember to bring your swimming things.\n\nI really {50} you can come.\n\nLove,\nBarbara")),
O8("Read the advertisement and the email. Fill in the information in David's notes.",
 [box("<b>CRESSWELL'S DEPARTMENT STORE</b>\nLondon, Manchester, Edinburgh\n<b>SALE</b> 5 – 10 January\n<b>Computers £550 – were £850!</b>"),
  mail("Robert", "David", "I know you wanted to buy a computer so let's go to Cresswell's on the first day of the sale. Computers are £300 cheaper at the moment. There's a train to London at 7.10 a.m. Wait for me at the bus stop at 6.30 a.m. and we'll walk to the station together.")],
 "David's Notes – Shopping Trip (Name of shop: Cresswell's)", ["In which city", "Date of trip", "Where to meet Robert", "Train leaves at: ______ a.m.", "Cost of computer: £ ______"]),
O9("Last night you were at a friend's house. You think you left something important there. Write a note to your friend.<br>Say:<br>• <b>what</b> you have left<br>• <b>why</b> it is important<br>• <b>where</b> in the house you think it is.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What doesn't the girl like about her photo?", "Which is the boy's next lesson?", "What will the woman do first?", "What do they need to buy for dinner?", "What did Joe get for his birthday?"]),
OL2("Listen to Gemma and her husband, Harry, talking about pictures for their new house. Which picture will they put in each room? <i>Example: 0 living room – B</i>", ["bathroom", "bedroom", "kitchen", "hall", "dining room"],
 [["A", "beach"], ["B", "cathedral"], ["C", "Gemma's parents"], ["D", "Harry's village"], ["E", "horses"], ["F", "mountains"], ["G", "racing cars"], ["H", "river"]]),
OL3("Listen to Grace telling a friend about a hotel. <i>Example: The name of the hotel is Rosebank Hotel.</i>", [
 ("The hotel is", ["in a town.", "on a mountain.", "near the sea."]),
 ("At the hotel, Grace could", ["play golf.", "play tennis.", "use the swimming pool."]),
 ("In Grace's room, there was", ["a fridge.", "a video player.", "a coffee machine."]),
 ("In the restaurant, Grace had", ["too few vegetables.", "a lot of fried food.", "chips with every meal."]),
 ("Grace says the hotel was", ["cheap.", "boring.", "noisy."])]),
OL45("Part 4", 16, "You will hear a conversation about a holiday English course. Listen and complete the notes.", "Holiday English Course – Place: Oxford", ["Students must be: ______ years old or more", "Starting date: ______ July", "Students stay with: English ______", "Price of course: £ ______", "College in: ______ Street"]),
OL45("Part 5", 21, "You will hear some information about an air museum. Listen and complete the notes.", "Air Museum – Museum has: 140 planes", ["Museum is near village of", "From village, get bus number", "Summer opening times: 10 a.m. to ______ p.m.", "Price of family ticket: £ ______", "Day for plane trips"])]
save(T, rw, l)
