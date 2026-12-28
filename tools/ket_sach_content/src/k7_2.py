from mk import *
T = "ket-7-2"
RJH = ["Robert", "James", "Harry"]
rw = [
O1([["A", "Zoo shop<br>Great prices on all animal books"], ["B", "Meet the penguins!<br>2p.m. / 6p.m.<br>Only 6 tickets available for each time"], ["C", "Spend a day with elephants or giraffes<br>£85<br>Adults only"], ["D", "Monkey house closed until next June"], ["E", "Fish from South America<br>Children – please do not hit the glass"], ["F", "<u>Playground</u><br>For children aged 3–11 only<br>£2.50 per child"], ["G", "<b>Birthday parties at the Zoo</b><br>For prices, visit reception or go online"], ["H", "Standing or climbing on the zoo walls is dangerous"]],
 ["For this price, you can get close to some animals.", "There are two ways to get information about this.", "This activity is for a small group of people.", "This place isn't for adults or teenagers.", "It is not possible to see these animals today."]),
O2("Read the sentences about a girl who plays tennis. <i>Example: Sharon has played tennis since she was a little girl and is now quite good.</i>", [
 ("Sharon ______ at her tennis club four times a week.", ["joins", "enjoys", "practises"]),
 ("Sharon ______ lots of competitions and often plays very well in them.", ["enters", "takes", "earns"]),
 ("It's Sharon's birthday soon and she has ______ her parents for a new racket.", ["told", "asked", "spoken"]),
 ("When Sharon loses a match, she always feels very ______.", ["upset", "difficult", "worst"]),
 ("Sharon's friend has just started playing tennis and Sharon is helping her to ______.", ["copy", "improve", "know"])]),
O3a([("How did you get to the party?", ["I caught a bus.", "It was great thanks.", "On Wednesday I think."]),
 ("Yuri phoned me yesterday from Japan.", ["Who's calling?", "How is she?", "Can I leave a message?"]),
 ("Is that Stella's new mobile?", ["I can't find one.", "She didn't answer.", "She hasn't bought one yet."]),
 ("I'm going clothes shopping tomorrow.", ["Are they in the town centre?", "How long is it?", "What do you need to get?"]),
 ("The library's closed already.", ["It's a pity you can't.", "I can wait until tomorrow.", "Can I borrow it?"])]),
O3b("Complete the conversation. What does Sarah say to Alice?",
 "<b>Alice:</b> Hi Sarah, are you going to Grace's party tomorrow?\n<b>Sarah:</b> <i>(0) H – I haven't decided yet.</i>\n<b>Alice:</b> Oh, come on! It'll be fun.\n<b>Sarah:</b> {16}\n<b>Alice:</b> I'm driving, and there's still space in my car.\n<b>Sarah:</b> {17}\n<b>Alice:</b> I've bought one – we can say it's from both of us.\n<b>Sarah:</b> {18}\n<b>Alice:</b> Great – I'll write my name on it. Shall I pick you up at 7 o'clock?\n<b>Sarah:</b> {19}\n<b>Alice:</b> Of course! By the way, I can't stay too late at the party.\n<b>Sarah:</b> {20}\n<b>Alice:</b> Me too!",
 [["A", "No problem – I have to work the next day anyway."], ["B", "That's fine. You know the way to my house, don't you?"], ["C", "How many people are going to be there?"], ["D", "Oh, OK then. How are you getting there?"], ["E", "Great, I'll go with you, then. What about a present?"], ["F", "It's quite an expensive one."], ["G", "Thanks. I'll give you some money for that, and I'll get a card."], ["H", "I haven't decided yet."]]),
O4("Read the article about the bedrooms of three teenagers and then answer the questions. <i>Example: Whose room has yellow walls? → James's</i>",
 "<b>Robert</b>\nRobert likes his room to be tidy, but it's difficult as it's his brother's bedroom too. When Robert is alone in the room he does his homework or listens to music. On the walls there are a few small posters. Robert wants to have more, and to paint the walls yellow, but his mother doesn't agree. There are photographs of family holidays and of his sister's children. 'I like my room best when they're here. It gets untidy, but I don't mind.'\n\n<b>James</b>\nJames's bedroom is painted in his favourite colour, yellow. He loves rugby, and there are several photos of him playing in the school team. 'After school I like to come up here to play computer games. My room's like my safe place. I can relax here.' James keeps his room tidy. His school work is on one shelf, and on another he has all his books.\n\n<b>Harry</b>\n'After school I come up here and chat to everyone I know on the computer,' says Harry. 'I never work in here – I study in the kitchen.' He has a big desk with a laptop in the middle, a PC on one side and a lamp on the other. On the walls there are two posters of his favourite tennis stars. 'I don't do much sport but I like watching tennis.'",
 "My Bedroom",
 [(s, RJH) for s in ["Who has more than one computer in his room?", "Who would like more pictures on the walls?", "Who has pictures of himself doing sport?", "Who shares his room with someone else?", "Who talks to friends when he's in his room?", "Who sometimes has visitors to his room?", "Who studies in his bedroom?"]]),
O5("Read the article about cheetahs.",
 "Most wild cheetahs {0} (are) found in eastern and south-western Africa. When running, they can go from 0 to 100 kilometres an hour {28} only three seconds. They can't run this {29} for very long, however, and usually stop {30} about a minute. Cheetahs can also see very well, {31} is useful when they are {32} to catch small animals.\n\nFemale cheetahs usually have three cubs at a time. These stay with their mother for between one and a half to two years. They spend most of this time playing together or learning {33} to catch small animals. Male cheetahs live alone or in small groups, {34} with their brothers. Cheetahs are not as big as other members {35} the cat family, such as lions or tigers, and only weigh 45–60 kilograms.",
 "Cheetahs",
 [["on", "in", "at"], ["fast", "faster", "fastest"], ["after", "until", "during"], ["who", "where", "which"], ["try", "trying", "tried"], ["ever", "yet", "how"], ["already", "exactly", "often"], ["of", "by", "to"]]),
O6(T, "Read the descriptions of some travel words. What is the word for each one? <i>Example: You need to buy this before you travel on a bus or train. → ticket</i>",
 ["You go on this when you fly from one place to another.", "You go to this place when you need to catch a train or coach.", "When you arrive in a new country, you may have to show this.", "If you look at this, it will help you find your way around a new city.", "You arrive here when you fly into another country."]),
O7(p("Complete the email."),
 mail("Parveen", "Marta", "Hi Marta,\n\nI hope {0} (you) are well. I was trying {41} call you yesterday but you didn't answer. Is your phone broken, {42} have you lost it again? Anyway, I wanted to ask {43} you can come to my birthday party next Saturday. My birthday was actually two weeks {44}, but I couldn't have the party then {45} lots of people were {46} holiday.\n\nI've invited {47} few people from our swimming club, as well as my friends from school. {48} you think your brother {49} free that day? Please invite {50} to come too. The party's at my house and starts at 8 p.m.\n\nParveen")),
O8("Read the advertisement and the email. Fill in the information in Lin's notes.",
 [box("<b>REDWOOD CINEMA</b>\nSpecial showings this weekend\n<b>Rosy's Story:</b> Saturday 8 p.m. · Sunday 3 p.m.\n<b>Storm:</b> Saturday 9 p.m. · Sunday 7 p.m.\nAdults: £8.00 · Students/Children: £5.00"),
  mail("Ines", "Lin", "My sister's visiting this weekend, so there'll be three of us going to the cinema instead of two. I've already seen <i>Storm</i>, so let's see the other film. Let's go in the evening, because we need to study during the day. Could you buy the tickets, as you live nearer? Don't forget to show your university ID so we get in cheaper.")],
 "Lin's notes – Cinema this weekend (Cinema: Redwood)", ["Film", "Day", "Time: ______ p.m.", "Number of tickets to get", "Price per person: £ ______"]),
O9("You are planning a picnic for next Saturday. Write an email to your English friend, Charley:<br>• invite Charley to come<br>• say where Charley should meet you<br>• tell Charley what to bring.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What does the woman order?", "What size boots is the woman going to try on next?", "Where will the man get off the bus?", "How many books does the boy want to borrow now?", "What job does Mark's brother do?"]),
OL2("Listen to Emily and John talking about activities they did last weekend. Which activity did each person do? <i>Example: 0 John – C</i>", ["Pete", "Emily", "Jenny", "Joe", "Andy"],
 [["A", "basketball"], ["B", "cycling"], ["C", "fishing"], ["D", "football"], ["E", "skateboarding"], ["F", "swimming"], ["G", "table-tennis"], ["H", "tennis"]]),
OL3("Listen to Suzy talking to a friend about a new shop. <i>Example: The new shop opened last week.</i>", [
 ("Where is the new shop?", ["near the college", "outside the town centre", "opposite the newsagent's"]),
 ("In the shop you cannot buy", ["clothes.", "bags.", "boots."]),
 ("What time does the shop close on a Thursday?", ["6 p.m.", "8 p.m.", "10 p.m."]),
 ("What days does the shop open?", ["Tuesday to Sunday", "every day", "Monday to Friday"]),
 ("What should Suzy's friend do if she wants a job?", ["phone the manager", "go to the shop", "write a letter"])]),
OL45("Part 4", 16, "You will hear a man phoning about a flat he wants to rent. Listen and complete the notes.", "Flat to rent – Address of flat: 25A Green Street", ["Price of flat: £ ______ a month", "How far from station: ______ minutes on foot", "Number of bedrooms", "Furniture in flat: ______ and table", "Day to see flat"]),
OL45("Part 5", 21, "You will hear some information for new students about a college. Listen and complete the notes.", "Langley College – Day classes start: Wednesday", ["Cost to join sports centre per year: £ ______", "Closing time of café: ______ p.m.", "Name of receptionist: Mrs ______", "Phone number", "What to bring to college"])]
save(T, rw, l)
