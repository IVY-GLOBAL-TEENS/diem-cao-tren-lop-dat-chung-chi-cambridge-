from mk import *
T = "ket-6-1"
NOABC = "You will hear five short conversations. You will hear each conversation twice. <i>(Trong sách tranh không ghi chữ: tranh trái là A, giữa là B, phải là C.)</i>"
rw = [
O1([["A", "Passport photographs are ready in 5 minutes"], ["B", "<i>Monica's art class will be in room 31 today</i>"], ["C", "<b>City Museum</b><br>Talk on 16th-century artists<br>Wednesday, 6.30 pm £2"], ["D", "The Art Centre library is now closed on Fridays"], ["E", "Winton Stores<br>Postcards by our village photographer on sale inside"], ["F", "<b>Homestore</b><br>all paint half-price – for one month only"], ["G", "<b>Wet Paint!<br>Please use other entrance</b>"], ["H", "Burley Art Club<br>Sale of paintings starts Monday"]],
 ["You can learn how to paint here.", "If you go shopping here this week, you'll pay much less than usual.", "This place is not open every day.", "You won't have to wait long before you get your pictures.", "Someone has just painted a door in this building."]),
O2("Read the sentences about camping. <i>Example: A lot of families prefer to stay on a campsite because it is cheaper than a hotel.</i>", [
 ("For some campsites, you have to phone and ______ before you go.", ["book", "take", "spend"]),
 ("Some people play loud music on campsites so it can be very ______.", ["angry", "busy", "noisy"]),
 ("One of the nicest things about camping is ______ breakfast outside.", ["doing", "having", "putting"]),
 ("It is better to use plastic cups and plates for camping because they don't ______ easily.", ["break", "hurt", "fail"]),
 ("One problem with camping is making ______ insects don't get into the tent.", ["careful", "clear", "sure"])]),
O3a([("Is it a good film?", ["That's right.", "It's OK.", "I don't agree."]),
 ("I'm going to Tom's party tonight.", ["Can I go too?", "Let's go.", "Was it good?"]),
 ("When did you lose your watch?", ["Once a week.", "For six days.", "A month ago."]),
 ("Sorry, I don't understand you.", ["Let me explain.", "I don't know.", "What does it mean?"]),
 ("Shall we ask Paul to come with us?", ["I believe it.", "I'm sure.", "If you like."])]),
O3b("Complete the telephone conversation between two friends. What does Jennifer say to Lily?",
 "<b>Lily:</b> Hi Jennifer, it will be lovely to see you on Friday.\n<b>Jennifer:</b> <i>(0) B – Yes, I haven't seen you for so long.</i>\n<b>Lily:</b> What time is your train?\n<b>Jennifer:</b> {16}\n<b>Lily:</b> OK. I'll meet you. Would you like to go out that evening?\n<b>Jennifer:</b> {17}\n<b>Lily:</b> If you want to. Then on Saturday we can go to the new shopping centre.\n<b>Jennifer:</b> {18}\n<b>Lily:</b> And in the evening we can go to Oliver's party.\n<b>Jennifer:</b> {19}\n<b>Lily:</b> Oh anything. It doesn't matter.\n<b>Jennifer:</b> {20}\n<b>Lily:</b> Yes. It's a good place for a party.",
 [["A", "I have to go home at 6 o'clock."], ["B", "Yes, I haven't seen you for so long."], ["C", "I've heard it's really big."], ["D", "Is he still living in the same house?"], ["E", "It should arrive early afternoon."], ["F", "How long will we stay with him there?"], ["G", "I think I'll be tired. Shall we just stay at home?"], ["H", "Great! What should I bring to wear?"]]),
O4("Read the article about a man who swam across New Zealand's Cook Strait.",
 "David Johnson has loved swimming all his life. When he was 27, he swam in a race near his home in the USA. The sea was very cold and David started to feel unwell. He was taken to hospital but he soon got better and started swimming again. In 1983, he became the first person to swim from Santa Cruz Island to the Californian coast.\n\nIn January 2004, at the age of 52, David crossed New Zealand's Cook Strait in 9 hours and 38 minutes. The oldest swimmer before David was only 42 years old. David spent over a year getting ready to swim the Strait. Then, he and his wife flew to New Zealand so that David could practise for a few weeks there. But, only days after they arrived, the weather improved so David decided to start his swim. He did it with the help of a team. 'They were great,' David said. 'They were in a boat next to me all the time! After a few hours, I thought about stopping but I didn't and went on swimming.'\n\nAfterwards, David and his wife travelled around New Zealand before returning to the USA.",
 "David swims the Cook Strait",
 ["David Johnson had problems during a swimming competition in the USA.", "After 1983, many people swam between Santa Cruz Island and the Californian coast.", "In January 2004, David was the first person of his age to swim across the Cook Strait.", "David practised for more than a year to swim across the Cook Strait.", "David was in New Zealand for a long time before he swam across the Cook Strait.", "David's wife was in the boat beside him when he swam the Cook Strait.", "David had to stop for a short time while swimming the Cook Strait."]),
O5("Read the article about doing homework.",
 "It is a good idea to {0} (start) your homework early. If you can do it {28} your evening meal, you will have {29} time later to do things that you enjoy, like talking {30} the phone.\n\nIt is also better to do homework as soon as possible after the teacher has given it to you. Then, if the homework is difficult and you {31} time to think about it, you will {32} have time to do it.\n\nAlways turn off your mobile phone and the television when you {33} doing homework. You will work a lot {34} without them. Make sure you have a quiet place to work, with {35} light and a comfortable chair.",
 "Doing homework",
 [["since", "before", "until"], ["more", "much", "most"], ["by", "at", "on"], ["should", "need", "must"], ["still", "yet", "already"], ["have", "are", "were"], ["fastest", "fast", "faster"], ["enough", "all", "many"]]),
O6(T, "Read the descriptions of some things you can find in a kitchen. What is the word for each one? <i>Example: Breakfast, lunch and dinner are all examples of this. → meal</i>",
 ["This keeps food and drink cold.", "You use this to cut things.", "You do this to water to make it hot enough for a cup of coffee.", "Some people put this in their drinks to make them sweet.", "You can make chips with this vegetable."]),
O7(p("Complete the letter."),
 box("Dear Giulia,\nThank you {0} (for) the lovely birthday present. I already had some CDs by the same singer but I didn't have {41} one. I like it {42} much.\n\nI {43} a lovely time on my birthday. My parents took me {44} a Japanese restaurant for lunch. The food was excellent and {45} all enjoyed it. {46} were some famous actors sitting near to {47} table. I asked {48} to write their names on my menu. They wrote: 'To Sunniya with love on your birthday'. It was {49} great day. I'll {50} forget meeting them.\n\nLove,\nSunniya")),
O8("Read the advertisement and the email. Fill in the information in Anna's notes.",
 [box("<b><i>Cinemax Cinema</i></b>\nMonday 8 – Sunday 14 June\n<b>BLUE JUICE</b>: 4.30 pm | 7.15 pm | 8.30 pm\n<b>Moon Race</b>: 3.45 pm | 8.45 pm\nTickets: £4.75 · £5.50 for films after 6 pm"),
  mail("Jed", "Anna", "Can you book our tickets? I'm working Friday evening but can go on Saturday. I don't want to see Blue Juice – I think the other film is better. Shall we go at the later time? Then we can eat before it starts. I'll wait for you in the café opposite at 7.30.")],
 "Anna's notes – Cinema visit (Name of cinema: Cinemax)", ["Name of film", "Day", "Start time: ______ pm", "Cost per person: £ ______", "Place to meet Jed"]),
O9("Your friend Sam is coming to your house tomorrow evening. Write a note to Sam.<br>Tell Sam:<br>• what time to come<br>• what to bring<br>• how to get to your house.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What must the man turn off?", "Where's the girl's pen?", "What will the boy do this evening?", "What animals did they see on their holiday?", "What does the man want to buy?"], NOABC),
OL2("Listen to David and Eva talking about a school art lesson. Where did they and their friends go to draw their pictures? <i>Example: 0 David – E</i>", ["Eva", "Luke", "Mary", "Patrick", "Cristina"],
 [["A", "bank"], ["B", "café"], ["C", "castle"], ["D", "market"], ["E", "museum"], ["F", "park"], ["G", "river"], ["H", "swimming pool"]]),
OL3("Listen to Dawn talking about her trip to California. <i>Example: Dawn went to California last month.</i>", [
 ("Dawn booked the concert ticket", ["on the internet.", "over the phone.", "by post."]),
 ("Dawn's plane ticket cost", ["£230.", "£300.", "£350."]),
 ("Dawn stayed in", ["a student hotel.", "a family friend's home.", "a campsite."]),
 ("Dawn thought the concert was", ["not very good.", "too short.", "too noisy."]),
 ("Most of the time, Dawn was", ["on the beach.", "on a tour bus.", "in the shops."])]),
OL45("Part 4", 16, "You will hear André telling a friend about his tennis lessons. Listen and complete the notes.", "André's tennis lessons – Teacher's name: Paul", ["Day", "Cost: £ ______ per hour", "At tennis courts in: ______ Street", "Starting time: ______ pm", "Wear: ______ and T-shirt"]),
OL45("Part 5", 21, "You will hear someone talking on the radio about a hotel in Ireland. Listen and complete the notes.", "Hotel in Ireland – Best time to visit: June", ["Name: The ______ Hotel", "Where: ______ Island", "Hotel first built in the year", "Number of bedrooms", "Restaurant famous for"])]
save(T, rw, l)
