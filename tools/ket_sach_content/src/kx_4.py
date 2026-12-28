from mk import *
T = "ket-extra-4"
rw = [
O1([["A", "<b>For times of afternoon coach trips, please ask hotel receptionist</b>"], ["B", "<b>Telephone:</b><br>2222 for motorway news and<br>2223 for airport information"], ["C", "<i>Many children's toys and books half price<br>This weekend only!</i>"], ["D", "<b>Ask your waiter for our under-12s' menu</b>"], ["E", "<b>HARRISONS DEPARTMENT STORE</b><br>NEW SEASON'S JACKETS – LOWEST PRICES IN TOWN"], ["F", "<b>Star Restaurant</b><br>Children's Party Room<br>Open at weekends<br>Bookings ☎ 791053"], ["G", "For cheap day return tickets, you must travel after 10am"], ["H", "<b>JENNI'S AIRPORT TAXIS</b><br>(☎ 433587)<br>24 hours / 7 days a week"]],
 ["If you want to do something special for your child's birthday, call this number.", "This company can take you to catch your plane at any time.", "If you need to buy something to wear, this may be the cheapest place to look.", "This restaurant always has special meals for children.", "If you need to know about the traffic, you can call this number."]),
O2("Read the sentences about a birthday present. <i>Example: Michael wanted to buy his sister a present for her birthday.</i>", [
 ("Michael didn't ______ what kind of present to get his sister.", ["think", "know", "understand"]),
 ("His sister liked ______ photographs but she already had a camera.", ["making", "putting", "taking"]),
 ("He wanted to get her a TV but that meant spending too much ______.", ["money", "price", "cost"]),
 ("He asked a friend to help because the problem was making him ______.", ["afraid", "unhappy", "difficult"]),
 ("Michael's sister told him it didn't ______ what present he gave her.", ["prefer", "mind", "matter"])]),
O3a([("Are you going to get up soon?", ["In a minute.", "Not long.", "For ever."]),
 ("My aunt is going to stay with me.", ["How do you do?", "How long for?", "How was it?"]),
 ("Did you understand what she was saying?", ["It's not enough.", "I'm sure she wasn't.", "Not really."]),
 ("Nice to meet you, Suzanna.", ["Yes, and you.", "Yes, I have.", "I think so."]),
 ("Are you free this Tuesday?", ["I can be, if it's important.", "Sorry I'm late.", "Not very often."])]),
O3b("Complete the conversation about some homework. What does Raya say to Joel?",
 "<b>Joel:</b> Hello, Raya. How are you?\n<b>Raya:</b> <i>(0) F – Fine thanks, Joel. And you?</i>\n<b>Joel:</b> I'm fine, but I've got lots of homework to do tonight.\n<b>Raya:</b> {16}\n<b>Joel:</b> Because my computer's not working. I'm going to my cousin's house to use hers.\n<b>Raya:</b> {17}\n<b>Joel:</b> It's a short journey on the bus.\n<b>Raya:</b> {18}\n<b>Joel:</b> Are you sure? Don't you need it this evening?\n<b>Raya:</b> {19}\n<b>Joel:</b> Have you? Even the maths? I can't understand any of it!\n<b>Raya:</b> {20}\n<b>Joel:</b> That's kind.",
 [["A", "It's quite easy really. I'll help you."], ["B", "The maths was easier than the other homework."], ["C", "How far away is that?"], ["D", "Really? So why aren't you at home studying?"], ["E", "What's wrong with your computer?"], ["F", "Fine thanks, Joel. And you?"], ["G", "I've finished all my homework for tomorrow."], ["H", "I live five minutes from here. Why don't you come and use my computer?"]]),
O4("Read the article about some beautiful old cups.",
 "When I was young, my parents moved from California to Illinois with me and my two sisters. We all helped my mother pack everything from our old house into boxes. Inside three of the boxes were my grandmother's special cups, bowls and plates. They were special because my grandmother, a clever artist, painted them herself with a lovely pattern of blue flowers.\n\nSadly, one of those three boxes was lost. We never got the cups, but the plates and bowls arrived safely. We used them on special days in the year, like birthdays. We remembered those cups and were sad that we did not have them any more.\n\nTen years later, I decided to go to university in California. In my first summer there, a friend asked me to spend the day at an antique market with her. At first, I didn't want to go, but I finally agreed and we had a great day there looking around. There were many old and interesting things for sale. We were just leaving when I saw a woman selling twelve beautiful cups with a pattern of blue flowers. I looked closely and saw they were my grandmother's cups!",
 "The missing cups",
 ["The writer's grandmother asked an artist to paint the cups, plates and bowls for her.", "Some of the plates and bowls were broken when they arrived.", "The family forgot all about the grandmother's cups.", "The writer moved back to California because she wanted to study there.", "The writer went to the market alone in her first summer in California.", "The writer enjoyed looking at things for sale at the market.", "The writer paid a lot of money to buy the cups at the market."]),
O5("Read the article about ships.",
 "The first people to build ships {0} (were) the Egyptians 5000 years ago. They used {28} to travel on the River Nile, the longest river in Africa.\n\nIn the sixteenth century, people from Europe travelled thousands of kilometres in large ships. {29} was important that they found new ways around the world. Life was hard for these sailors and on the journey {30} died because they often didn't have {31} food.\n\nIn the nineteenth century, ships called 'clippers' {32} tea from China to Britain and wool from Australia to the USA. In very strong winds, clippers could sail 650 kilometres {33} day.\n\nIn modern times, the largest ships are oil tankers. {34} of these are 400 metres long {35} the sailors have to use bicycles to travel round the ship!",
 "Ships – faster and bigger",
 [["their", "them", "this"], ["There", "Here", "It"], ["many", "much", "more"], ["few", "enough", "little"], ["carried", "carrying", "carry"], ["the", "a", "one"], ["None", "Every", "Some"], ["so", "because", "when"]]),
O6(T, "Read the descriptions of some things you can see in the countryside. What is the word for each one? <i>Example: This animal eats grass, and people make butter from its milk. → cow</i>",
 ["People live in this place but it is not as big as a town.", "It may be quite dark here because there are so many trees.", "You can walk up and down these and they are smaller than mountains.", "There are thousands of different kinds of these and flies are one example.", "If there's a river, you'll need to walk over this to cross it."]),
O7(p("Complete this message left on the Internet by Sara Lewis."),
 box("<i>My name is Sara Lewis and I am fourteen {0} (years) old. I live in the centre {41} Toronto, Canada. When I grow up, I want to {42} an actress. My father {43} not think this is a good idea! He is a doctor and he wants {44} to study medicine at university. But I know I won't like medicine. I have science lessons at school and {45} are very boring.\n\nI {46} like to travel all around the world. I {47} only been to Europe once. We usually spend our holidays in Canada but {48} year we may visit Australia. Please {49} an email to tell me {50} your life.</i>")),
O8("Read the letter and the note about a school trip. Fill in the information on the School Trip Booking Form.",
 [box("8 December\nDear Mr Taylor,\nOn 6th January there is a trip for classes 3A and 4A to Blackfort Castle or Walton Zoo. The cost is only £10 – last year it was £15!\nWe could go by train or by bus. Please tell us which you prefer by 15th December.\nLois Jones"),
  box("<i>Dad,\nPlease fill in my form. I don't want to visit a castle, but the zoo sounds great.\nRemember, I'm not in 3A now!\nI don't want to travel by bus – it takes too long!\nSuzanna</i>")],
 "School Trip Booking Form (Student's name: Suzanna Taylor)", ["Class", "Trip to", "Travel by", "Date of trip", "Cost: £ ______"]),
O9("You are going to paint your bedroom. Your friend Robbie is going to help you. Write a note to Robbie.<br>Say:<br>• what <b>colour</b> paint you are going to use<br>• what <b>time</b> you will start<br>• what <b>clothes</b> to wear.<br>Write <b>25–35 words</b>.")]
l = [
OL1(T, ["What's Steve doing now?", "How are they going to get to the countryside?", "What will the woman do tonight?", "Where is the cat now?", "What job does Mary's brother do?"]),
OL2("Listen to Jane telling her father about the extra subjects she is doing at school. What subject does she do on each day? <i>Example: 0 Monday – C</i>", ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
 [["A", "art"], ["B", "computer club"], ["C", "Japanese"], ["D", "piano"], ["E", "science"], ["F", "Spanish"], ["G", "swimming"], ["H", "tennis"]]),
OL3("Listen to Peter talking to a friend about a school trip. <i>Example: Peter went to Durham on Friday.</i>", [
 ("The first place Peter visited was the", ["castle.", "museum.", "cathedral."]),
 ("Peter enjoyed listening to a talk about", ["paintings.", "stamps.", "clocks."]),
 ("Peter thought the castle was", ["empty.", "cold.", "dark."]),
 ("In a shop, Peter got", ["a book.", "some food.", "postcards."]),
 ("Peter took photographs of", ["windows.", "people.", "a bus."])]),
OL45("Part 4", 16, "You will hear a telephone conversation about a show at a theatre. Listen and complete the notes.", "Theatre Visit – Play: Cinderella", ["There are tickets for: ______ April", "A child's ticket costs: £ ______", "Name of main actor: Sophie ______", "Show begins at: ______ p.m.", "For information about Children's Club, phone"]),
OL45("Part 5", 21, "You will hear a man leaving a message. Listen and complete the message.", "Phone Message – From: Bike shop", ["Colour of bike", "Bike costs: £ ______", "Shop has also got: bicycle ______", "Come tonight before: ______ p.m.", "Address to go to: ______ King Street"])]
save(T, rw, l)
