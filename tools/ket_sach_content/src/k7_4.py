from mk import *
T = "ket-7-4"
rw = [
O1([["A", "Arabic and French dictionaries for sale<br>Great prices!<br>Contact David"], ["B", "Student café<br>Hot meals served until 10 p.m. everyday"], ["C", "Learning Centre<br>Every student can borrow up to 3 books"], ["D", "Closed for cleaning<br>Please use toilets upstairs near the café."], ["E", "With every coffee, get a sandwich for £1!<br>(normal price £2.50)"], ["F", "Football practice<br>Wednesday 7 p.m. – 8 p.m.<br>Call Bryan on 0489 967622"], ["G", "College Gym<br>Join now for 12 months and only pay for 10"], ["H", "<b>College Café</b><br>Sorry, cash only — no credit cards"]],
 ["This is cheaper than usual if you buy something else.", "If you become a member, you will get a discount.", "If you want to buy a book, speak to this person.", "This place is open in the evenings.", "You cannot enter here at the moment."]),
O2("Read the sentences about going to the theatre. <i>Example: Helen wanted to go to the theatre with a friend.</i>", [
 ("She ______ her friend Sarah if she would like to go too.", ["said", "told", "asked"]),
 ("Helen called the theatre and ______ two tickets.", ["paid", "booked", "offered"]),
 ("She chose some ______ near the stage.", ["seats", "chairs", "sofas"]),
 ("At the theatre Helen and Sarah went to the café for a drink and a ______ of cake.", ["cup", "part", "slice"]),
 ("They had a good ______ of the stage from where they sat.", ["view", "way", "place"])]),
O3a([("Don't forget to buy some fresh bread on your way home.", ["Not at all.", "I hope so.", "I'll try not to."]),
 ("Can you help me with my homework?", ["How do you know about that?", "How long is it going to take?", "How often do you go there?"]),
 ("Remember to take your keys with you.", ["I've got them already.", "I haven't been there yet.", "They're going out now."]),
 ("We have to turn left at the next traffic lights.", ["Not very often.", "I don't agree.", "It's not much."]),
 ("Who's our maths teacher this year?", ["I don't think so.", "No one's told us yet.", "He doesn't like it."])]),
O3b("Complete the conversation between two friends. What does Danika say to Lisa?",
 "<b>Lisa:</b> Are you busy this Saturday?\n<b>Danika:</b> <i>(0) D – No, I'm not doing anything. Why?</i>\n<b>Lisa:</b> Would you like to go to a concert?\n<b>Danika:</b> {16}\n<b>Lisa:</b> Well, 'Rex' are playing in town this weekend.\n<b>Danika:</b> {17}\n<b>Lisa:</b> Lots of times! You should listen to them online before we go.\n<b>Danika:</b> {18}\n<b>Lisa:</b> We'll need to. Lots of people will want to go. I can get them on Wednesday.\n<b>Danika:</b> {19}\n<b>Lisa:</b> Great. Shall I meet you at the bus station on Saturday at about 8 p.m.?\n<b>Danika:</b> {20}\n<b>Lisa:</b> Sure, no problem. It will be awesome!",
 [["A", "Can we make it half an hour earlier?"], ["B", "Alright. I'll give you the money tomorrow."], ["C", "Have you seen them before?"], ["D", "No, I'm not doing anything. Why?"], ["E", "Are they playing at the same time on Sunday?"], ["F", "That sounds like a great idea! Who do you want to see?"], ["G", "OK, I'll do that. Shall we book tickets?"], ["H", "It's not too expensive, is it?"]]),
O4("Read the article about a teenage rower.",
 "David Rawson, 15, is one of the best rowers of his age in the USA. He comes from Connecticut, and spends most of his free time practising on the many rivers near his home.\n\nDavid's dad Martin also enjoys rowing. 'David's much better than me, but I go with him when I can,' he says. David's mother, Wendy, doesn't go rowing herself but she is happy to take them to and from the rivers in her car.\n\nIt's an expensive sport. The Rawsons have seven boats, costing between $1500 and $4000 each. But you can see how important rowing is to the family when you go to their home. There are many photos of David rowing and several rowing boats in the garage.\n\nAbout 18 months ago, David started rowing on the sea. This sport is similar to surfing except that you sit in a special boat instead of standing on a board. David loves it, and it means he can continue with his sport in the summer when his favourite rivers don't have enough water in them.\n\nNext year David is hoping to go to the Premier Rowing Academy where he'll study rowing as well as all the usual school subjects.",
 "David Rawson",
 ["There are lots of places for David to do his sport in his area.", "Martin says that David is nearly as good at rowing as him.", "Wendy helps Martin and David by doing the driving.", "The Rawsons paid the same price for all their boats.", "Wendy is unhappy about how many boats there are in the garage.", "David found a teacher to help him learn to row on the sea.", "It is possible for David to row on his favourite rivers all year."]),
O5("Read the article about Emperor penguins.",
 "There are seventeen kinds of penguin {0} (in) the world. Emperor penguins are the {28} of them all. They spend {29} lives in the Antarctic and are the only animals to stay there {30} the winter. Other animals find it {31} cold.\n\nThe female Emperor penguin lays one egg a year in winter. Then she leaves to go and {32} fish. The male keeps the egg with him on the ice. He {33} to keep it warm. He does this by putting it on his feet.\n\nHe looks after the egg {34} the baby penguin comes out, {35} usually takes about 65 days. Around that time, the female Emperor penguin returns to look after the baby chick. The hungry male can finally go into the sea to eat some fish.",
 "Emperor Penguins",
 [["large", "larger", "largest"], ["your", "their", "its"], ["since", "from", "during"], ["too", "enough", "even"], ["caught", "catch", "catching"], ["has", "can", "should"], ["by", "until", "to"], ["which", "what", "where"]]),
O6(T, "Read the descriptions of some words about a birthday party. What is the word for each one? <i>Example: You listen to this when you dance. → music</i>",
 ["You are often given lots of these on your birthday.", "A girl may wear this to a party.", "This drink is made from fruit and is often served at parties.", "At a children's party, people often play these.", "You write a message in this and give it to someone on their birthday."]),
O7(p("Complete the email."),
 mail("Rosario", "Melissa", "Dear Melissa\n\nHow are things {0} (in) London? I had a great time staying with you. Thank you for looking after {41}. You are {42} great cook and your family were really kind to me. And my English is much better now {43} it was before.\n\nMy flight home was fine – there were {44} delays at all. It's good to be back, but I miss you all very {45}!\n\n{46} you remember my friend Jenny? I think she came {47} visit me at your house once {48} twice. Well, she took some great photos {49} us on our last day at the language school. I'm sending you one with this email. I hope you like {50}.\n\nRosario")),
O8("Read the advertisement and the email. Fill in the information in Sophie's notes.",
 [box("<b>Hill's bookshop</b>\nJust arrived!\n<i>'Better Photos'</i>, by David Fox, writer of last year's best-selling book <i>'Learn Photography'</i>\nUsual price – £15.00 · Buy here for £12.50\n<i>'This book's great!'</i> – said fashion photographer Jonny Clarke."),
  mail("Ben", "Sophie", "My mum wants David Fox's latest book for her birthday. Can you get it from the bookshop near you because it's cheaper there? Her birthday's on June 11, so I need it on June 10 please. If there's a problem, call me at the office on 786 861. My new mobile number is 07920 3449.")],
 "Sophie's Notes – Trip to bookshop (Name of bookshop: Hill's bookshop)", ["Name of book to buy", "Price I'll pay: £ ______", "Writer of book", "Ben's work number", "Date Ben wants the book"]),
O9("You are on holiday. Write a postcard to your English friend, Jo:<br>• tell Jo what you did yesterday<br>• describe the weather<br>• say when you are coming home.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["How will they travel to the pop concert?", "What was the weather like on Beth's holiday?", "Where has the teacher put the dictionaries?", "Where did Paul go running yesterday?", "What does Karen still need to get for the school play?"]),
OL2("Listen to Gemma telling a friend about her visits to different countries. What did she like most about each country? <i>Example: 0 France – H</i>", ["Italy", "Mexico", "India", "Australia", "Canada"],
 [["A", "animals"], ["B", "beach"], ["C", "countryside"], ["D", "food"], ["E", "hotel"], ["F", "shops"], ["G", "sport"], ["H", "weather"]]),
OL3("Listen to Tony talking to Lisa about a science club competition. <i>Example: Tony says the competition is on Wednesday.</i>", [
 ("Which building will the competition be in?", ["the school", "the town hall", "the university"]),
 ("How has the team decided to get there?", ["They will catch a bus.", "They will walk.", "They will go on the underground."]),
 ("The total number of questions in the quiz will be", ["five.", "fifteen.", "twenty-five."]),
 ("Tony's favourite area of science is", ["biology.", "chemistry.", "physics."]),
 ("Winners of the competition get", ["T-shirts.", "cinema tickets.", "a box of chocolates."])]),
OL45("Part 4", 16, "You will hear a girl asking for information about a summer job. Listen and complete the notes.", "Summer holiday job – Type of job: Farm worker", ["Time working day ends", "You need to be: ______ and careful", "You will earn: £ ______ a week", "What you must pay for", "Date work begins: ______ May"]),
OL45("Part 5", 21, "You will hear the manager of a cycling club giving some information about a bike race. Listen and complete the notes.", "Cardiff Bike Race – Date of race: 22nd September", ["Team colour", "Number of people per team", "Time of race: ______ a.m.", "Food at snack place: ______ and drink", "First prize: a new ______"])]
save(T, rw, l)
