/* IVY Teen · Luyện đọc Bridge-up (A1) – dữ liệu bài đọc.
 * Bài đọc soạn mới theo chủ đề và dạng bài của trang nguồn (src), không chép nguyên văn.
 * Mỗi lesson: mail = thông tin thư, P = các đoạn, mỗi đoạn là mảng câu; {từ|nghĩa} = từ bấm xem nghĩa.
 * acts: k = mã dạng (dùng trong link ?act=), t = kiểu bài:
 *   pop  bắn bóng từ vựng   [hình, nghĩa, từ]
 *   para nối ý với đoạn     [ý, số đoạn 0..]
 *   tf   đúng/sai           [câu, đúng?, "đoạn.câu" bằng chứng, giải thích]
 *   find tìm câu bằng chứng [câu hỏi, "đoạn.câu", trả lời ngắn]
 *   id   thẻ nhân vật       {c: nhân vật, n: tên, f: [[nhãn, đáp án]]}, x = thẻ nhiễu
 *   bank điền từ có ngân hàng từ: tx với [đáp án]
 *   mail viết bài (thầy cô chấm)
 *   who  của ai / ở đâu     ppl = [[nhân vật hoặc emoji, tên]], it = [câu, số thứ tự, bằng chứng]
 *   gist chọn ý đúng        [câu hỏi, [lựa chọn], số thứ tự đúng, giải thích]
 *   seq  xếp trình tự       it = các việc theo đúng thứ tự
 *   opt  chọn từ đúng       tx với [đúng|sai]
 *   tick có trong bài không [hình, chữ, có?]
 * Bằng chứng ghi "đoạn.câu" hoặc một cụm chữ chỉ có trong đúng một câu của bài. hd = tiêu đề từng đoạn (nếu có).
 * Tên, biểu tượng, lời dặn mặc định của mỗi kiểu nằm ở DEF cuối file.
 * Sửa xong chạy: node bai-tap/luyen-doc/tools/check.js */
window.LD_UNITS=[
{id:'d1',n:'Lesson 1',t:'Hello!',vn:'Email làm quen bạn mới: tên, quê quán, to be, his/her',c:'leo',
 src:'https://english-practice.net/practice-reading-english-exercises-for-beginner-hello/',
 mail:{from:'Leo',to:'Kofi',sub:"I'm in a band!",c:'leo'},
 P:[
  ["Hi Kofi,","Thank you for the photo of your new dog.","He's so {cute|dễ thương}!","What's his name?"],
  ["I have some {exciting|thú vị, hào hứng} {news|tin, tin tức}.","I'm in a {band|ban nhạc} at my new school in Da Nang!","Our name is The Red Pandas.","We {practise|luyện tập} in the music room on Tuesdays and Fridays after school.","It's a small room, but it's never {quiet|yên tĩnh}!"],
  ["There are four of us.","Mai is the {singer|ca sĩ}.","She's thirteen and she's from Hue, but she lives in Da Nang now.","Nam plays the {drums|trống}.","He's Mai's {cousin|anh chị em họ}, and he's very funny.","Zara plays the guitar.","She's from Brazil.","Her mum is a doctor here and her dad is a {chef|đầu bếp}.","Zara speaks three {languages|ngôn ngữ}: Portuguese, English and Vietnamese!","And me?","I play the {keyboard|đàn phím điện tử}."],
  ["Our first {concert|buổi hoà nhạc} is on Saturday at five o'clock.","I'm happy, but I'm a little {nervous|hồi hộp, lo lắng} too.","Please watch it online.","Write soon!","Your friend, Leo"]],
 acts:[
  {k:'tv',t:'pop',n:'Bắn bóng từ vựng',ic:'🎈',h:'Nhìn hình và nghĩa, bấm vỡ quả bóng có từ đúng nhé!',
   it:[['🎤','ca sĩ','singer'],['🥁','trống','drums'],['🎸','đàn ghi-ta','guitar'],['🎹','đàn phím điện tử','keyboard'],['👨‍🍳','đầu bếp','chef'],['👩‍⚕️','bác sĩ','doctor'],['😬','hồi hộp, lo lắng','nervous'],['🧑‍🤝‍🧑','anh chị em họ','cousin']]},
  {k:'doan',t:'para',n:'Thư nói gì?',ic:'✉️',h:'Mỗi đoạn trong thư có một ý chính. Bấm một thẻ ý, rồi bấm phong bì của đoạn đó.',
   it:[["An invitation and goodbye",3],["Leo's big news",1],["Hello and thank you",0],["The people in the band",2]]},
  {k:'ds',t:'tf',n:'Đường đua Đúng – Sai',ic:'🏁',h:'Đọc câu, chọn True hoặc False. Mỗi câu đúng, tớ chạy thêm một bước tới sân khấu!',run:'nam',
   it:[["Kofi has a new dog.",true,'0.1',"Leo cảm ơn Kofi vì bức ảnh chú chó mới."],
    ["The name of the band is The Red Dogs.",false,'1.2',"Tên ban nhạc là The Red Pandas."],
    ["The band practises in the music room.",true,'1.3',"Các bạn tập trong phòng nhạc."],
    ["Mai plays the guitar.",false,'2.1',"Mai là ca sĩ. Zara mới chơi ghi-ta."],
    ["Nam and Mai are cousins.",true,'2.4',"Nam là anh em họ của Mai."],
    ["Zara's mum is a chef.",false,'2.7',"Mẹ Zara là bác sĩ, bố Zara là đầu bếp."],
    ["Zara speaks three languages.",true,'2.8',"Zara nói tiếng Bồ Đào Nha, tiếng Anh và tiếng Việt."],
    ["The concert is on Friday.",false,'3.0',"Buổi diễn vào thứ Bảy. Thứ Sáu là ngày tập."]]},
  {k:'tham',t:'find',n:'Thám tử tìm bằng chứng',ic:'🔍',h:'Đọc câu hỏi rồi bấm vào đúng câu trong thư có câu trả lời.',
   it:[["When does the band practise?",'1.3',"On Tuesdays and Fridays after school."],
    ["Is the music room big?",'1.4',"No, it isn't. It's small."],
    ["Where is Mai from?",'2.2',"She's from Hue."],
    ["What is the job of Zara's dad?",'2.7',"He's a chef."],
    ["Who plays the keyboard?",'2.10',"Leo does."],
    ["Is Leo nervous about the concert?",'3.1',"Yes, a little."]]},
  {k:'hoso',t:'id',n:'Thẻ thành viên ban nhạc',ic:'🪪',h:'Thẻ thành viên bị rơi mất thông tin rồi! Bấm một mảnh giấy, rồi bấm vào ô trống để dán lại. Cẩn thận, có 2 mảnh thừa.',
   it:[{c:'mai',n:'Mai',f:[['In the band','singer'],['From','Hue']]},{c:'nam',n:'Nam',f:[['In the band','drums'],['Family',"Mai's cousin"]]},{c:'zara',n:'Zara',f:[['In the band','guitar'],['From','Brazil']]},{c:'leo',n:'Leo',f:[['In the band','keyboard'],['Feeling','a little nervous']]}],x:['London','teacher']},
  {k:'dien',t:'bank',n:'Vá lại câu chuyện',ic:'🧩',run:'cat',h:'Bạn mèo làm rách bài tóm tắt. Bấm một từ, rồi bấm vào chỗ trống. Để ý his/her và in/on/at nhé.',
   tx:"Leo and his friends [are] in a school band. Mai is [from] Hue. Nam [plays] the drums, and Mai is [his] cousin. Zara is from Brazil, and [her] mum is a doctor. The band practises [in] the music room [on] Tuesdays and Fridays. The concert is [at] five o'clock."},
  {k:'viet',t:'mail',n:'Viết email của em',ic:'📝',h:'Giờ đến lượt em! Viết email kể cho một người bạn về lớp học tiếng Anh của em. Thầy cô sẽ đọc và nhận xét.',min:30,
   pts:['Lớp học của em ở đâu','Thầy cô của em là ai, đến từ đâu','Các bạn trong lớp là ai, đến từ đâu'],
   st:['Hi …,','How are you?',"I'm in a new English class.",'My class is in …','My teacher is …',"She's from …","He's from …",'There are … students in my class.','My friend … is very …','Write soon!']}
 ]},

{id:'d2',n:'Lesson 2',t:'All about me',vn:'Giới thiệu bản thân và nơi ở: be, have, tính từ',c:'zara',src:'@all-about-me/',
 mail:{meta:'Trang cá nhân của Zara',sub:'All about me',c:'zara'},
 P:[["Hello! My name is Zara Santos.","I'm thirteen years old and I'm from Brazil.","I'm a student at Green Hill School.","It's a new school and it isn't big."],
  ["My home is in Da Nang, near the {beach|bãi biển}.","It's a small {flat|căn hộ} on the fifth floor.","The flat is old, but my room is {bright|sáng sủa} and I'm happy here."],
  ["Our street is {busy|nhộn nhịp}.","We have a supermarket, a park and a very good noodle shop next to our building.","We don't have a cinema, but the city centre is only ten minutes away by bus."],
  ["My mum is a doctor.","Her hospital is big and {modern|hiện đại}.","My dad is a chef in a hotel.","I have a cat too!","Her name is Pepper, she's black and white, and she's never {boring|nhàm chán}."]],
 acts:[
  {t:'pop',it:[['🏖️','bãi biển','beach'],['🛒','siêu thị','supermarket'],['🌳','công viên','park'],['🏥','bệnh viện','hospital'],['🏨','khách sạn','hotel'],['🏫','trường học','school'],['🏢','căn hộ','flat'],['🎬','rạp chiếu phim','cinema']]},
  {t:'gist',it:[["Which summary is right?",["Zara is a doctor in Brazil. She has a big new house.","Zara is a student in Da Nang. She likes her small home.","Zara is on holiday in Da Nang. She is in a hotel."],1,"Zara là học sinh, sống ở Da Nang và thấy vui ở căn hộ nhỏ của mình."],["What is paragraph 3 about?",["Her street","Her school","Her cat"],0,"Đoạn 3 kể về con phố: siêu thị, công viên, quán mì."],["Who is Pepper?",["Her sister","Her teacher","Her cat"],2,"Pepper là chú mèo đen trắng."]]},
  {t:'tf',run:'zara',goal:'🏖️',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới bãi biển hơn!',it:[["Zara's school is new.",true,"It's a new school"],["Her home is near the beach.",true,"near the beach"],["Her flat is new.",false,"The flat is old"],["Her room is dark.",false,"The flat is old"],["The supermarket is next to her building.",true,"We have a supermarket"],["There is a cinema on her street.",false,"We don't have a cinema"],["Her mum's hospital is small.",false,"Her hospital is big"],["Her dad's job is in a hotel.",true,"My dad is a chef"]]},
  {t:'id',n:'Mảnh ghép tính từ',h:'Tính từ nào đi với nơi nào? Bấm một mảnh giấy, rồi bấm vào ô trống. Có 2 mảnh thừa đấy.',it:[{c:'🏫',n:'School',f:[['The school is','new']]},{c:'🏢',n:'Flat',f:[['The flat is','small and old']]},{c:'🛏️',n:"Zara's room",f:[['The room is','bright']]},{c:'🏙️',n:'Street',f:[['The street is','busy']]},{c:'🏥',n:'Hospital',f:[['The hospital is','big and modern']]},{c:'🐱',n:'Pepper',f:[['Pepper is','black and white']]}],x:['quiet','brown']},
  {t:'find',it:[["How old is Zara?","I'm thirteen","She's thirteen."],["Which floor is her flat on?","fifth floor","The fifth floor."],["How can you go to the city centre?","We don't have a cinema","By bus."],["What is her dad's job?","My dad is a chef","He's a chef."],["What colour is the cat?","Her name is Pepper","Black and white."]]},
  {t:'bank',tx:"Zara [is] from Brazil. Her parents [are] in Da Nang too. They [have] a small flat. The flat [isn't] new, but Zara's room is [bright]. [Her] mum is a doctor. Zara's dad says: \"[My] hotel is near the beach.\""},
  {t:'mail',n:'Viết về nhà của em',h:'Đến lượt em! Viết một đoạn giới thiệu bản thân và nơi em ở.',q:'Viết đoạn giới thiệu bản thân và nơi ở',min:30,pts:['Em là ai, bao nhiêu tuổi','Nhà em ở đâu, trông thế nào','Gần nhà em có gì'],st:['My name is …',"I'm … years old.",'My home is in …',"It's big / small / old / new.",'My room is …','We have a … near our house.',"We don't have a …",'I have a …']}]},

{id:'d3',n:'Lesson 3',t:'Food and drink',vn:'Bữa ăn trong ngày: hiện tại đơn, don’t / doesn’t',c:'linh',src:'@food-and-drink/',
 mail:{meta:'Blog của Linh',sub:'I love food!',c:'linh'},
 P:[["Hi, I'm Linh, and I love food!","I live in Hue with my parents and my little brother, Bin."],
  ["On school days I get up at six.","My dad makes {noodle soup|bún, phở nước} for breakfast, and I drink a glass of milk.","Bin doesn't like noodles, so he has bread and eggs."],
  ["I have lunch at school with my friends.","We usually eat rice with fish or chicken, and some {vegetables|rau củ}.","I don't drink {fizzy drinks|nước ngọt có ga} at school, only water."],
  ["On Sunday my grandma cooks for ten people!","She makes {spring rolls|nem rán} and a big salad.","After dinner we eat fruit: mangoes, bananas or oranges.","Sunday is my favourite day, and grandma's spring rolls are my favourite food."]],
 acts:[
  {t:'pop',it:[['🍜','bún, phở nước','noodle soup'],['🥛','sữa','milk'],['🍞','bánh mì','bread'],['🥚','trứng','eggs'],['🐟','cá','fish'],['🍗','thịt gà','chicken'],['🥦','rau củ','vegetables'],['🥭','quả xoài','mango']]},
  {t:'tick',n:'Đi chợ cùng Linh',h:'Chỉ bỏ vào giỏ những món có trong bài của Linh. Cẩn thận, có món Linh không hề nhắc đến!',it:[['🍚','rice',1],['🍕','pizza',0],['🥗','salad',1],['🧀','cheese',0],['🍌','bananas',1],['🍔','burgers',0],['🥛','milk',1],['☕','coffee',0],['🍊','oranges',1],['🍫','chocolate',0],['🐟','fish',1],['🥚','eggs',1]]},
  {t:'opt',tx:"Linh [gets up|goes to bed] at six on school days. Her dad [makes|make] breakfast. Bin [doesn't|don't] like noodles. Linh [has|have] lunch at school. She drinks [water|milk] at school. On Sunday her [grandma|dad] cooks. They eat [fruit|noodles] after dinner."},
  {t:'tf',run:'linh',goal:'🍲',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới nồi phở hơn!',it:[["Linh lives in Hue.",true,"I live in Hue"],["Bin is Linh's big brother.",false,"I live in Hue"],["Linh's mum makes noodle soup for breakfast.",false,"My dad makes"],["Bin has bread and eggs.",true,"Bin doesn't like noodles"],["Linh has lunch at home on school days.",false,"I have lunch at school"],["She drinks water at school.",true,"only water"],["Grandma cooks for five people.",false,"for ten people"],["Linh loves grandma's spring rolls.",true,"my favourite food"]]},
  {t:'find',it:[["What time does Linh get up?","I get up at six","At six."],["Why does Bin have bread and eggs?","Bin doesn't like noodles","Because he doesn't like noodles."],["What does she eat with rice?","We usually eat rice","Fish or chicken, and vegetables."],["What does grandma make?","She makes spring rolls","Spring rolls and a big salad."],["When do they eat fruit?","After dinner","After dinner."]]},
  {t:'mail',n:'Thực đơn của em',h:'Em ăn gì mỗi ngày? Viết cho bạn Linh biết nhé!',q:'Viết về các bữa ăn trong ngày của em',min:30,pts:['Bữa sáng em ăn gì, lúc mấy giờ','Bữa trưa và bữa tối em ăn gì','Món em thích và món em không thích'],st:['I have breakfast at …','For breakfast I usually eat …','I drink …','I have lunch at …','In the evening we eat …','I love …',"I don't like …",'My favourite food is …']}]},

{id:'d4',n:'Lesson 4',t:'My life & my family',vn:'Gia đình, quốc gia, tuổi: be và hiện tại đơn',c:'kofi',src:'@my-life-and-my-family/',
 mail:{from:'Kofi',to:'Leo',sub:'My big family',c:'kofi'},
 P:[["Hi Leo,","Thanks for your email.","My dog's name is Biscuit!","Here is a photo of my family."],
  ["We live in London, but my family is from Ghana.","My dad, Daniel, is a bus driver.","My mum's name is Esi, and she works in a {library|thư viện}.","I have one sister, Ama.","She's seventeen and she plays basketball every day."],
  ["My {grandparents|ông bà} don't live in London.","They live in Accra, the {capital|thủ đô} of Ghana.","Grandpa is seventy and he still rides a bike!","My {uncle|chú, bác, cậu} Yaw lives in Canada with his wife, Claire.","They have {twin|sinh đôi} boys, Ben and Max, and they're only four."],
  ["We all meet in July.","The house is full, and nobody sleeps!","Is your family big or small?","Write soon!","Your friend, Kofi"]],
 acts:[
  {t:'pop',it:[['📚','thư viện','library'],['🚌','tài xế xe buýt','bus driver'],['👵👴','ông bà','grandparents'],['👧','chị, em gái','sister'],['👬','cặp sinh đôi','twins'],['🚲','xe đạp','bike'],['🏀','bóng rổ','basketball'],['📷','bức ảnh','photo']]},
  {t:'para',it:[["Hello and a photo",0],["Kofi's home in London",1],["Family in other countries",2],["A family party in summer",3]]},
  {t:'id',n:'Album gia đình Kofi',h:'Dán thông tin vào đúng người trong album nhé. Có 2 mảnh thừa!',it:[{c:'👨🏿',n:'Daniel',f:[['Job','bus driver']]},{c:'👩🏿',n:'Esi',f:[['Works in','a library']]},{c:'⛹🏿‍♀️',n:'Ama',f:[['Age','seventeen']]},{c:'👴🏿',n:'Grandpa',f:[['Lives in','Accra']]},{c:'🧔🏿',n:'Yaw',f:[['Lives in','Canada']]},{c:'👬🏽',n:'Ben and Max',f:[['Age','four']]}],x:['seven','a hospital']},
  {t:'bank',n:'Cây gia đình',ic:'🌳',h:'Họ là gì của Kofi? Bấm một từ, rồi bấm vào chỗ trống.',tx:"Daniel is Kofi's [dad] and Esi is his [mum]. Ama is his [sister]. Yaw is his [uncle] and Claire is his [aunt]. Ben and Max are his [cousins]. Biscuit is the family [dog]!"},
  {t:'tf',run:'kofi',goal:'🏠',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần về nhà hơn!',it:[["Kofi lives in Ghana.",false,"We live in London"],["His mum works in a library.",true,"works in a library"],["Kofi has two sisters.",false,"I have one sister"],["Ama plays basketball every day.",true,"plays basketball"],["His grandparents live in London.",false,"My grandparents don't"],["Grandpa rides a bike.",true,"Grandpa is seventy"],["Ben and Max are four years old.",true,"They have twin boys"],["The family meets in December.",false,"We all meet in July"]]},
  {t:'find',it:[["Where is Kofi's family from?","We live in London","From Ghana."],["How old is Ama?","She's seventeen","She's seventeen."],["What is the capital of Ghana?","They live in Accra","Accra."],["Who is Yaw's wife?","My uncle Yaw","Claire."],["Why is the house noisy in July?","The house is full","Because it's full of people."]]},
  {t:'mail',n:'Gia đình em',h:'Trả lời Kofi nhé! Viết email kể về gia đình em.',q:'Viết email kể về gia đình em',min:30,pts:['Nhà em có những ai','Họ bao nhiêu tuổi hoặc làm nghề gì','Họ sống ở đâu'],st:['Hi Kofi,','There are … people in my family.',"My dad's name is …",'My mum is a …','I have one brother / sister.',"He's / She's … years old.",'My grandparents live in …','We all meet …','Write soon!']}]},

{id:'d5',n:'Lesson 5',t:'Places',vn:'Nơi chốn, các tầng: there is / there are',c:'nam',src:'@places/',
 mail:{meta:'Bài đánh giá của Nam · ⭐⭐⭐⭐⭐',sub:'Star House',c:'nam'},
 P:[["There is a great {youth centre|nhà văn hoá thanh thiếu niên} on my street.","It's called Star House, and it's for students from eleven to eighteen."],
  ["On the {ground floor|tầng trệt} there's a small café and a big {notice board|bảng thông báo}.","The café is cheap, and there are always hot cakes."],
  ["On the first floor there are three classrooms and a library.","The library is quiet, so I do my homework there.","There aren't any computers, but the wifi is free."],
  ["The second floor is my favourite.","There's a games room with two {table tennis|bóng bàn} tables.","There's a music room too, and our band sometimes practises there."],
  ["There isn't a swimming pool, but there's a garden on the {roof|mái nhà}!","You can see the river from there.","Star House is open every day, but it closes at six on Sundays.","I love it!"]],
 acts:[
  {t:'pop',it:[['☕','quán cà phê','café'],['📚','thư viện','library'],['💻','máy tính','computer'],['🏓','bóng bàn','table tennis'],['🏊','bể bơi','swimming pool'],['🌻','khu vườn','garden'],['🏞️','dòng sông','river'],['🍰','bánh ngọt','cake']]},
  {t:'id',n:'Xây toà nhà Star House',ic:'🏢',h:'Mỗi tầng có gì? Bấm một mảnh giấy, rồi bấm vào tầng của nó. Có 2 thứ Star House không có!',it:[{c:'🌤️',n:'Roof',f:[['There is','a garden'],['You can see','the river']]},{c:'2️⃣',n:'Second floor',f:[['You can play table tennis in','a games room'],['The band practises in','a music room']]},{c:'1️⃣',n:'First floor',f:[['There is','a library'],['There are','three classrooms']]},{c:'🚪',n:'Ground floor',f:[['You can eat cakes in','a café'],['There is also','a notice board']]}],x:['a swimming pool','computers']},
  {t:'opt',tx:"There [is|are] a youth centre on Nam's street. There [are|is] three classrooms on the first floor. There [aren't|isn't] any computers. There [isn't|aren't] a swimming pool. The café is [on|in] the ground floor. The library is [quiet|busy]. Star House [closes|opens] at six on Sundays."},
  {t:'tf',run:'nam',goal:'🏓',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới bàn bóng bàn hơn!',it:[["Star House is for small children.",false,"It's called Star House"],["The café is expensive.",false,"The café is cheap"],["Nam does his homework in the library.",true,"The library is quiet"],["You pay for the wifi.",false,"the wifi is free"],["There are two table tennis tables.",true,"There's a games room"],["The garden is on the ground floor.",false,"There isn't a swimming pool"],["You can see the river from the roof.",true,"You can see the river"],["Star House is closed on Sundays.",false,"open every day"]]},
  {t:'find',it:[["Who is Star House for?","It's called Star House","Students from eleven to eighteen."],["What can you eat there?","The café is cheap","Hot cakes."],["How many classrooms are there?","three classrooms","Three."],["Where does the band practise?","There's a music room","In the music room."],["When does it close at six?","open every day","On Sundays."]]},
  {t:'mail',n:'Con phố của em',h:'Viết một bài giới thiệu về con phố hoặc khu nhà em, dùng there is / there are nhé.',q:'Viết về con phố của em',min:30,pts:['Phố em ở đâu','Trên phố có gì và không có gì','Nơi em thích nhất'],st:['I live on … street.','There is a …','There are some …',"There isn't a …","There aren't any …",'It is near …','My favourite place is …','I go there …']}]},

{id:'d6',n:'Lesson 6',t:'Work and routines',vn:'Nghề nghiệp, thói quen hằng ngày, giờ giấc',c:'leo',src:'@work-and-routines/',
 mail:{meta:'Báo tường của lớp Leo',sub:'Three jobs, three clocks',c:'leo'},hd:['Tuan','Grace','Omar','And you?'],
 P:[["Tuan is a {baker|thợ làm bánh} in Hai Phong.","He starts work at three in the morning, when the city is {asleep|đang ngủ}.","He makes two hundred {loaves|ổ (bánh mì)} of bread every day.","He finishes at eleven, has lunch and then goes to bed."],
  ["Grace is a {zookeeper|nhân viên sở thú} in Sydney.","She gets up at half past six and cycles to the zoo.","In the morning she {feeds|cho ăn} the penguins, and in the afternoon she cleans their pool.","She doesn't work on Mondays."],
  ["Omar is a {pilot|phi công} from Egypt.","He often flies at night and sleeps in the daytime.","He doesn't see his children every day, but he calls them before school.","At the weekend he cooks dinner for the family."],
  ["Who has the best job?","Nam says it's Grace, because penguins are funny.","Zara wants to be a pilot.","What about you?"]],
 acts:[
  {t:'pop',it:[['🥖','thợ làm bánh','baker'],['🧑‍✈️','phi công','pilot'],['🐧','nhân viên sở thú','zookeeper'],['⏰','thức dậy','get up'],['🍱','ăn trưa','have lunch'],['🛏️','đi ngủ','go to bed'],['🍳','nấu bữa tối','cook dinner'],['🧽','lau dọn','clean']]},
  {t:'who',ppl:[['🥖','Tuan'],['🐧','Grace'],['✈️','Omar']],it:[["I go to work by bike.",1,"cycles to the zoo"],["I start work at three in the morning.",0,"He starts work"],["I sleep in the daytime because I fly at night.",2,"He often flies"],["I finish work before lunch.",0,"He finishes at eleven"],["I work with animals.",1,"feeds the penguins"],["I call my children before school.",2,"He doesn't see"],["I don't work on Mondays.",1,"She doesn't work"],["I cook for my family at the weekend.",2,"At the weekend"]]},
  {t:'seq',n:'Một ngày của Tuan',h:'Xếp các việc trong ngày của Tuan theo đúng thứ tự. Bấm một việc, rồi bấm vào ô.',it:["The city is asleep. Tuan starts work.","He makes bread.","He finishes work at eleven.","He has lunch.","He goes to bed."]},
  {t:'bank',tx:"Tuan works [at] night and sleeps after lunch. Grace [gets] up at half past six. She works with penguins [in] the morning. She doesn't work [on] Mondays. Omar is a pilot and he often [flies] at night. He [calls] his children before school and [cooks] dinner for them at the weekend."},
  {t:'tf',run:'penguin',goal:'🐟',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới chú cá hơn!',it:[["Tuan makes two hundred loaves every day.",true,"two hundred loaves"],["Tuan finishes work at three.",false,"He finishes at eleven"],["Grace drives to the zoo.",false,"cycles to the zoo"],["She cleans the pool in the afternoon.",true,"feeds the penguins"],["Omar is from Egypt.",true,"Omar is a pilot"],["Omar sees his children every day.",false,"He doesn't see"],["Nam wants to be a pilot.",false,"Zara wants"]]},
  {t:'mail',n:'Một ngày của em',h:'Viết về một ngày bình thường của em nhé.',q:'Viết về một ngày của em',min:30,pts:['Buổi sáng em làm gì, mấy giờ','Buổi chiều và buổi tối em làm gì','Cuối tuần em làm gì'],st:['I get up at …','Then I …','I go to school by …','I finish school at …','In the afternoon I …','In the evening I …','I go to bed at …','At the weekend I …']}]},

{id:'d7',n:'Lesson 7',t:'Shopping & fashion',vn:'Mua sắm, quần áo, trạng từ tần suất',c:'mai',src:'@shopping-and-fashion/',
 mail:{meta:'Cẩm nang mua sắm của Mai',sub:'Three cool shops',c:'mai'},hd:['Retro Box','Sporty Feet','Paper Moon','Our readers'],
 P:[["Retro Box sells {second-hand|đồ cũ, đã qua sử dụng} clothes.","The jackets are old but they look cool, and nothing is {expensive|đắt}.","It's always closed on Mondays."],
  ["Sporty Feet is the place for {trainers|giày thể thao}.","There are shoes in every colour, and the assistants are very {helpful|nhiệt tình}.","It's usually busy on Saturdays, so go early."],
  ["Paper Moon is a small {gift shop|cửa hàng quà tặng}.","You can buy cards, {candles|nến} and funny socks there.","The owner often gives children a free sticker."],
  ["Linh never buys new clothes, because she loves old things.","Leo plays basketball every week, and his shoes are too small now.","Nam wants a birthday present for his mum."]],
 acts:[
  {t:'pop',it:[['🧥','áo khoác','jacket'],['👟','giày thể thao','trainers'],['🧦','tất','socks'],['🕯️','nến','candle'],['💌','tấm thiệp','card'],['🎁','món quà','present'],['👕','quần áo','clothes'],['💸','đắt tiền','expensive']]},
  {t:'id',n:'Bạn nào vào tiệm nào?',ic:'🛍️',h:'Giúp ba bạn tìm đúng tiệm và đúng món cần mua nhé. Có 2 mảnh thừa!',it:[{c:'linh',n:'Linh',f:[['Goes to','Retro Box'],['Buys','an old jacket']]},{c:'leo',n:'Leo',f:[['Goes to','Sporty Feet'],['Buys','new trainers']]},{c:'nam',n:'Nam',f:[['Goes to','Paper Moon'],['Buys','a card and a candle']]}],x:['Star House','a basketball']},
  {t:'who',n:'Tiệm nào đây?',ic:'🏪',h:'Đọc câu rồi bấm vào đúng tiệm.',ppl:[['🧥','Retro Box'],['👟','Sporty Feet'],['🎁','Paper Moon']],it:[["You can't go there on Mondays.",0,"always closed"],["The assistants help you a lot.",1,"There are shoes"],["You can find funny socks here.",2,"You can buy cards"],["The clothes here are not new.",0,"second-hand"],["There are many people on Saturdays.",1,"usually busy"],["Children often get a free sticker.",2,"The owner often"],["The jackets here are cheap.",0,"The jackets are old"]]},
  {t:'opt',tx:"Retro Box is [always|never] closed on Mondays. Linh [never|often] buys new clothes. Sporty Feet is [usually|never] busy on Saturdays. The owner of Paper Moon often [gives|give] children a sticker. Leo's shoes [are|is] too small. Nam [wants|want] a present for his mum."},
  {t:'find',it:[["What is cheap at Retro Box?","The jackets are old","The jackets. Nothing is expensive."],["When is a good time to go to Sporty Feet?","usually busy","Early."],["What can you buy at Paper Moon?","You can buy cards","Cards, candles and funny socks."],["Why does Leo need new shoes?","Leo plays basketball","His shoes are too small."],["Whose birthday is it?","Nam wants","Nam's mum's."]]},
  {t:'mail',n:'Tủ đồ của một người bạn',h:'Chọn một người em biết và tả quần áo người đó hay mặc.',q:'Tả quần áo của một người em biết',min:30,pts:['Người đó là ai','Người đó thường mặc gì','Người đó mua quần áo ở đâu, khi nào'],st:['My friend … loves clothes.','He / She usually wears …','At school he / she wears …','At the weekend …','He / She never wears …','He / She often buys clothes at …','His / Her favourite colour is …']}]},

{id:'d8',n:'Lesson 8',t:'Past events',vn:'Truyện trinh thám: quá khứ đơn, was / were, didn’t',c:'cat',src:'@past-events/',
 mail:{meta:'Hồ sơ vụ án số 8',sub:'Who ate the birthday cake?',c:'linh'},hd:['The problem','Nam','Zara','Bin','The answer'],
 P:[["Yesterday was Linh's birthday.","Her mum made a big cream cake and put it in the kitchen at two o'clock.","At four o'clock the cake wasn't there!","There was only an {empty|trống không} plate, some white {fur|lông thú} and a small blue {ribbon|dải ruy băng}.","The kitchen floor was clean."],
  ["Nam was in the garden.","He played football there from two to four, and his shoes were very {dirty|bẩn}.","“I didn't go into the house,” he said."],
  ["Zara was in the living room.","She watched a film with Linh's grandma.","“We didn't hear anything,” she said."],
  ["Linh's little brother, Bin, was in his bedroom.","He did his homework and listened to music.","“I don't like cream,” he said."],
  ["Then Linh looked under the table.","Snowy, the family cat, was there with a very round {tummy|cái bụng}.","She had cream on her nose and no ribbon on her neck!","Everybody laughed, and they bought ice cream for the party."]],
 acts:[
  {t:'pop',it:[['🎂','bánh sinh nhật','birthday cake'],['🎬','bộ phim','film'],['⚽','bóng đá','football'],['🍽️','cái đĩa','plate'],['🍦','kem que, kem ly','ice cream'],['👃','cái mũi','nose'],['🎀','dải ruy băng','ribbon'],['📓','bài tập về nhà','homework']]},
  {t:'id',n:'Bảng nghi phạm',ic:'🕵️',h:'Lúc mất bánh, mỗi nghi phạm ở đâu và làm gì? Dán thông tin vào đúng người. Có 2 mảnh thừa!',it:[{c:'nam',n:'Nam',f:[['He was in','the garden'],['He played','football']]},{c:'zara',n:'Zara',f:[['She was in','the living room'],['She watched','a film']]},{c:'👦',n:'Bin',f:[['He was in','his bedroom'],['He did','his homework']]},{c:'🐱',n:'Snowy',f:[['She was','under the table'],['She had','cream on her nose']]}],x:['the bathroom','table tennis']},
  {t:'gist',n:'Phá án',ic:'⚖️',h:'Thám tử ơi, đến lúc kết luận! Chọn câu trả lời đúng.',it:[["Who ate the cake?",["Nam","Bin","Snowy"],2,"Lông trắng, ruy băng và kem trên mũi đều là của mèo Snowy."],["Nam's shoes were dirty. Why is he not the thief?",["The kitchen floor was clean.","He doesn't like cake.","He was in his bedroom."],0,"Nếu Nam vào bếp, sàn bếp đã bẩn vì giày của bạn ấy."],["Whose was the blue ribbon?",["Zara's","Snowy's","Linh's mum's"],1,"Cổ Snowy không còn ruy băng."],["How did the story end?",["They were angry.","They made a new cake.","They laughed and bought ice cream."],2,"Cả nhà cười và mua kem cho bữa tiệc."]]},
  {t:'seq',n:'Dòng thời gian vụ án',h:'Xếp lại các sự việc theo đúng thứ tự xảy ra.',it:["Linh's mum made a cake.","She put it in the kitchen at two o'clock.","Snowy ate the cake.","At four o'clock the plate was empty.","Linh found Snowy under the table.","They bought ice cream."]},
  {t:'opt',tx:"Yesterday [was|is] Linh's birthday. Nam's shoes [were|was] dirty. He [didn't|doesn't] go into the house. Zara [watched|watches] a film. Bin [did|do] his homework. At four o'clock the cake [wasn't|weren't] there. Linh [looked|look] under the table."},
  {t:'find',it:[["What time was the cake in the kitchen?","Her mum made","At two o'clock."],["What was in the kitchen at four o'clock?","There was only","An empty plate, fur and a ribbon."],["Who was with Zara?","She watched a film","Linh's grandma."],["Why didn't Bin want the cake?","I don't like cream","He doesn't like cream."],["What was on Snowy's nose?","She had cream","Cream."]]},
  {t:'mail',n:'Tuần trước của em',h:'Viết blog kể một chuyện đã xảy ra với em tuần trước, dùng quá khứ đơn nhé.',q:'Viết blog về tuần trước của em',min:35,pts:['Chuyện xảy ra khi nào, ở đâu','Em đã làm gì','Cuối cùng thế nào, em thấy ra sao'],st:['Last week …','On Saturday I went to …','I was with …','First, we …','Then we …','I saw …',"I didn't …",'It was great / funny / boring.']}]},

{id:'d9',n:'Lesson 9',t:'Holidays',vn:'Chuyện du lịch: quá khứ đơn, thời tiết',c:'turtle',src:'@holidays/',
 mail:{meta:'Chuyện du lịch bạn đọc gửi về',sub:'Funny holiday stories',c:'mai'},hd:['Leo','Mai','Kofi','Your turn'],
 P:[["Last winter I went to Sa Pa with my parents.","It was very cold, and on the second day it {snowed|có tuyết rơi}!","I didn't have any {gloves|găng tay}, so I wore socks on my hands."],
  ["In June my aunt and I took the night train to Nha Trang.","I slept well, but my aunt slept well too!","We {woke up|thức dậy} at the wrong station, and we waited three hours for the next train.","But we had a lovely breakfast there."],
  ["In August my family went to a beach in Spain.","It rained for five days, so we stayed in the hotel and played cards.","On the last day the sun came out, and I {swam|đã bơi} in the sea for four hours.","I was so tired that I {fell asleep|ngủ thiếp đi} at dinner!"],
  ["Did you have a funny holiday?","Tell us your story!"]],
 acts:[
  {t:'pop',it:[['❄️','tuyết','snow'],['🧤','găng tay','gloves'],['🚆','tàu hoả','train'],['🚉','nhà ga','station'],['🏖️','bãi biển','beach'],['🏨','khách sạn','hotel'],['🌧️','mưa','rain'],['☀️','mặt trời','sun']]},
  {t:'who',ppl:[['leo','Leo'],['mai','Mai'],['kofi','Kofi']],it:[["I travelled with my aunt.",1,"took the night train"],["I saw snow.",0,"It was very cold"],["I played cards in a hotel.",2,"It rained"],["I wore socks on my hands.",0,"I didn't have any gloves"],["I waited for a train.",1,"We woke up"],["I went swimming.",2,"On the last day"],["I had a nice breakfast at a station.",1,"lovely breakfast"],["I fell asleep at dinner.",2,"I was so tired"]]},
  {t:'bank',tx:"Leo [went] to Sa Pa in winter. It was cold and it [snowed]. Mai [took] a train at night. She [woke] up at the wrong station. Kofi [stayed] in the hotel because it [rained]. On the last day he [swam] in the sea."},
  {t:'tf',run:'turtle',goal:'🏖️',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới bãi biển hơn!',it:[["Leo went to Sa Pa in summer.",false,"Last winter"],["It snowed on the second day.",true,"It was very cold"],["Leo had warm gloves.",false,"I didn't have any gloves"],["Mai's aunt slept on the train.",true,"I slept well"],["They waited three hours for the next train.",true,"We woke up"],["It was sunny every day in Spain.",false,"It rained"],["Kofi swam for four hours.",true,"On the last day"]]},
  {t:'seq',n:'Chuyến đi của Mai',h:'Xếp câu chuyện của Mai theo đúng thứ tự.',it:["Mai and her aunt got on the train.","They slept very well.","They woke up at the wrong station.","They waited for the next train.","They arrived in Nha Trang."]},
  {t:'find',it:[["Who did Leo go with?","Last winter","With his parents."],["Why did Leo wear socks on his hands?","I didn't have any gloves","Because he didn't have any gloves."],["When did Mai travel?","took the night train","In June."],["Why did Kofi stay in the hotel?","It rained","Because it rained."],["Why was Kofi tired?","On the last day","He swam for four hours."]]},
  {t:'mail',n:'Chuyến đi của em',h:'Kể một chuyến đi vui hoặc buồn cười của em nhé.',q:'Viết về một chuyến đi của em',min:35,pts:['Em đi khi nào, với ai','Em đi đâu, bằng gì','Chuyện gì đã xảy ra'],st:['Last summer I went to …','I went with …','We went by …','The weather was …','On the first day we …','Then …','It was so funny!','I want to go there again.']}]},

{id:'d10',n:'Lesson 10',t:'Here and now',vn:'Việc đang diễn ra: hiện tại tiếp diễn và hiện tại đơn',c:'zara',src:'@here-and-now/',
 mail:{from:'Zara',to:'Bia',sub:'No lights tonight!',c:'zara'},
 P:[["Hi Bia,","It's eight o'clock in the evening here, and there's a big {storm|cơn giông bão}!","The lights aren't working, so I'm writing this on my phone."],
  ["Everybody is in the living room.","Mum is reading a book with a {torch|đèn pin}.","Dad is making sandwiches, because the {cooker|bếp} isn't working.","He usually cooks hot food in the evening, so he's a bit sad!"],
  ["My friend Mai is staying with us tonight.","She's sitting on the floor and drawing a picture.","Mai usually sings, but tonight she's very quiet.","I think she's {scared|sợ hãi} of the storm."],
  ["And my cat, Pepper?","She's sleeping in my school bag!","What are you doing now?","Is it morning in Brazil?","Write soon!","Love, Zara"]],
 acts:[
  {t:'pop',it:[['⛈️','cơn giông bão','storm'],['🔦','đèn pin','torch'],['🥪','bánh mì kẹp','sandwich'],['📱','điện thoại','phone'],['💡','bóng đèn','light'],['🎒','cặp sách','school bag'],['😨','sợ hãi','scared'],['🖍️','vẽ','draw']]},
  {t:'para',it:[["No lights, big storm",0],["Mum and Dad",1],["A friend in the house",2],["The cat and some questions",3]]},
  {t:'id',n:'Ai đang làm gì?',ic:'🏠',h:'Đèn tắt rồi! Trong bóng tối, ai đang làm gì? Có 2 mảnh thừa đấy.',it:[{c:'zara',n:'Zara',f:[['She is','writing an email']]},{c:'mai',n:'Mai',f:[['She is','drawing a picture']]},{c:'👩‍⚕️',n:'Mum',f:[['She is','reading a book']]},{c:'👨‍🍳',n:'Dad',f:[['He is','making sandwiches']]},{c:'🐱',n:'Pepper',f:[['She is','sleeping in a bag']]}],x:['cooking soup','singing a song']},
  {t:'opt',tx:"Zara [is writing|writes] an email now. Dad usually [cooks|is cooking] hot food, but tonight he [is making|makes] sandwiches. Mai usually [sings|is singing], but now she [is drawing|draws]. The lights [aren't|isn't] working. The cat [is|are] sleeping."},
  {t:'tf',run:'cat',goal:'🎒',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới cái cặp ấm áp hơn!',it:[["It's morning in Zara's home.",false,"It's eight o'clock"],["Zara is writing on her computer.",false,"The lights aren't working"],["Mum is reading.",true,"Mum is reading"],["Dad is cooking hot food.",false,"Dad is making"],["Mai is staying at Zara's home tonight.",true,"My friend Mai"],["Mai is singing now.",false,"Mai usually sings"],["The cat is in Zara's school bag.",true,"She's sleeping"]]},
  {t:'find',it:[["Why is Zara using her phone?","The lights aren't working","Because the lights aren't working."],["Where is everybody?","Everybody is","In the living room."],["Why is Dad sad?","He usually cooks","He usually cooks hot food, but he can't tonight."],["Why is Mai quiet?","I think she's scared","She's scared of the storm."],["Where is Pepper?","She's sleeping","In Zara's school bag."]]},
  {t:'mail',n:'Tối nay ở nhà em',h:'Tưởng tượng em đang ở nhà vào buổi tối. Viết email kể mọi người đang làm gì.',q:'Viết email tả một buổi tối ở nhà em',min:30,pts:['Bây giờ là mấy giờ, em đang ở đâu','Ai đang ở nhà','Mỗi người đang làm gì'],st:['Hi …,',"It's … o'clock in the evening.","I'm in the …",'My mum is …ing','My dad is …ing',"I'm writing this email and …",'He / She usually …, but tonight …','What are you doing now?','Write soon!']}]},

{id:'d11',n:'Lesson 11',t:'Achievers',vn:'Người thật việc thật: quá khứ đơn, can / could',c:'owl',src:'@achievers/',
 mail:{meta:'Tạp chí của bạn Cú',sub:'Two amazing people',c:'owl'},hd:['Pham Tuan','Louis Braille: the boy','Louis Braille: the idea','And you?'],
 P:[["Pham Tuan {was born|sinh ra} in Thai Binh, Vietnam, in 1947.","He became a {pilot|phi công} when he was young.","In July 1980 he went into {space|vũ trụ} and stayed there for almost eight days.","He was the first person from Vietnam, and from Asia, in space."],
  ["Louis Braille was born in a small town in France in 1809.","When he was three, he hurt his eye in his father's {workshop|xưởng làm việc}, and later he became {blind|mù, khiếm thị}.","At ten he went to a special school in Paris.","The books there were very big and difficult to read."],
  ["When Louis was fifteen, he had a great idea: letters made of small dots.","Blind people can read them with their fingers.","Louis became a teacher at his old school, and he could play music very well too.","He died in 1852, but people all over the world still use his {alphabet|bảng chữ cái}."],
  ["One man went up to the stars, and one boy changed reading.","What can you do?","Maybe your story starts today!"]],
 acts:[
  {t:'pop',it:[['🚀','vũ trụ','space'],['🧑‍✈️','phi công','pilot'],['🖐️','ngón tay','fingers'],['🎵','âm nhạc','music'],['⭐','ngôi sao','star'],['🧑‍🏫','giáo viên','teacher'],['🧑‍🦯','khiếm thị','blind'],['🔤','bảng chữ cái','alphabet']]},
  {t:'gist',it:[["What is the article about?",["Two men from France","Two people who did great things","Two teachers in Paris"],1,"Bài kể về Phạm Tuân và Louis Braille, hai người làm được điều phi thường."],["Why is Pham Tuan famous?",["He went into space.","He made an alphabet.","He played music."],0,"Ông là người Việt Nam đầu tiên bay vào vũ trụ."],["Why is Louis Braille famous?",["He was a pilot.","He had a big workshop.","He helped blind people read."],2,"Chữ nổi của ông giúp người khiếm thị đọc được."]]},
  {t:'who',ppl:[['🚀','Pham Tuan'],['📖','Louis Braille']],it:[["He was born in Vietnam.",0,"in Thai Binh"],["He went to a special school.",1,"At ten"],["He was a pilot.",0,"became a pilot"],["He had a great idea when he was fifteen.",1,"a great idea"],["He was in space for almost eight days.",0,"In July 1980"],["He was a teacher.",1,"became a teacher"],["He could play music well.",1,"became a teacher"]]},
  {t:'seq',n:'Cuộc đời Louis Braille',h:'Xếp các sự kiện trong đời Louis theo đúng thứ tự thời gian.',it:["He was born in France.","He hurt his eye.","He went to school in Paris.","He had the idea of small dots.","He became a teacher.","He died in 1852."]},
  {t:'opt',tx:"Pham Tuan [was|were] born in 1947. He [became|becomes] a pilot. He [went|goes] into space in 1980. Louis [hurt|hurts] his eye when he was three. He [could|can] play music very well. Today blind people [can|could] read with their fingers."},
  {t:'find',it:[["When was Pham Tuan born?","in Thai Binh","In 1947."],["How long was he in space?","In July 1980","Almost eight days."],["Where did Louis hurt his eye?","hurt his eye","In his father's workshop."],["Why were the school's books a problem?","The books there","They were big and difficult to read."],["How do blind people read the dots?","with their fingers","With their fingers."]]},
  {t:'mail',n:'Người em ngưỡng mộ',h:'Viết về một người trong gia đình mà em ngưỡng mộ.',q:'Viết về cuộc đời một người trong gia đình',min:35,pts:['Người đó là ai, sinh ở đâu, khi nào','Người đó đã làm gì','Người đó giỏi việc gì, vì sao em ngưỡng mộ'],st:['My … is amazing.','He / She was born in …','When he / she was young, …','He / She worked as a …','He / She can … very well.','He / She helped …','I love him / her because …']}]},

{id:'d12',n:'Lesson 12',t:'Plans',vn:'Kế hoạch năm mới: be going to, would like to',c:'leo',src:'@plans/',
 mail:{meta:'Blog của Leo',sub:'My plans for next year',c:'leo'},
 P:[["It's the last week of December, so I'm thinking about next year.","This year I played a lot of computer games and I was always tired.","I'm going to change that!"],
  ["First, I'm going to sleep more.","I'm going to {turn off|tắt} my phone at nine and read a book in bed."],
  ["Second, I'd like to be {fit|khoẻ khoắn}.","Nam and I are going to run in the park every Sunday.","I'm not going to buy {fizzy drinks|nước ngọt có ga}."],
  ["Third, I want to help at home.","I'm going to wash the dishes on Saturdays and learn to cook one dish: {fried rice|cơm rang}!"],
  ["And the band has a big plan.","We're planning to play ten songs at the summer {festival|lễ hội} in July.","Kofi is going to visit us then, and I can't wait!","What are you going to do next year?"]],
 acts:[
  {t:'pop',it:[['🎮','trò chơi máy tính','computer games'],['😴','ngủ','sleep'],['🏃','chạy bộ','run'],['🍽️','rửa bát','wash the dishes'],['🍳','nấu ăn','cook'],['🎶','bài hát','songs'],['🎪','lễ hội','festival'],['📵','tắt điện thoại','turn off my phone']]},
  {t:'para',it:[["Time for a change",0],["Good nights",1],["Sport and healthy drinks",2],["A helpful son",3],["Music and a visitor",4]]},
  {t:'tick',n:'Danh sách năm mới của Leo',h:'Chỉ tick những việc Leo định làm. Cẩn thận, có việc Leo không hề nhắc đến!',it:[['📚','read in bed',1],['🏊','learn to swim',0],['🏃','run in the park',1],['🐶','get a dog',0],['🍽️','wash the dishes',1],['🎹','buy a new keyboard',0],['🍚','cook fried rice',1],['✈️','go to Japan',0],['🎶','play at a festival',1],['🎨','paint his room',0]]},
  {t:'bank',tx:"Leo [is] going to sleep more. He's going [to] read in bed. Leo and Nam [are] going to run every Sunday. Leo is [not] going to buy fizzy drinks. He'd [like] to be fit. The band is [planning] to play ten songs. Kofi is going to [visit] them in July."},
  {t:'tf',run:'leo',goal:'🎉',h:'Chọn True hoặc False. Mỗi câu đúng, tớ chạy gần tới năm mới hơn!',it:[["Leo was always tired this year.",true,"This year I played"],["He's going to turn off his phone at ten.",false,"turn off my phone"],["He's going to run with Nam.",true,"Nam and I"],["They're going to run every day.",false,"Nam and I"],["He's going to buy fizzy drinks.",false,"I'm not going to buy"],["He can cook fried rice now.",false,"wash the dishes"],["The festival is in July.",true,"We're planning"],["Kofi is going to visit in July.",true,"Kofi is going"]]},
  {t:'find',it:[["Why was Leo tired?","This year I played","He played a lot of computer games."],["What is he going to do at nine o'clock?","turn off my phone","Turn off his phone."],["Where is he going to run?","Nam and I","In the park."],["When is he going to wash the dishes?","wash the dishes","On Saturdays."],["How many songs is the band going to play?","We're planning","Ten."]]},
  {t:'mail',n:'Kế hoạch năm mới của em',h:'Năm mới sắp tới rồi! Viết blog kể kế hoạch của em nhé.',q:'Viết blog về kế hoạch năm mới của em',min:35,pts:['Việc em sẽ làm','Việc em sẽ không làm nữa','Việc em muốn thử'],st:['Next year I\'m going to …','First, …','Second, …',"I'm not going to …","I'd like to …",'I want to learn …','My family and I are going to …',"I can't wait!"]}]}
];
/* Mặc định theo kiểu bài: k = mã dạng trong link, n = tên, ic = biểu tượng, h = lời dặn */
(()=>{const DEF={
 pop:{k:'tv',n:'Bắn bóng từ vựng',ic:'🎈',h:'Nhìn hình và nghĩa, bấm vỡ quả bóng có từ đúng nhé!'},
 para:{k:'doan',n:'Đoạn này nói gì?',ic:'📄',h:'Mỗi đoạn có một ý chính. Bấm một thẻ ý, rồi bấm vào đoạn của nó.'},
 tf:{k:'ds',n:'Đường đua Đúng – Sai',ic:'🏁',h:'Chọn True hoặc False.'},
 find:{k:'tham',n:'Thám tử tìm bằng chứng',ic:'🔍',h:'Đọc câu hỏi rồi bấm vào đúng câu trong bài có câu trả lời.'},
 id:{k:'hoso',n:'Thẻ nhân vật',ic:'🪪',h:'Bấm một mảnh giấy, rồi bấm vào ô trống để dán.'},
 bank:{k:'dien',n:'Vá lại câu chuyện',ic:'🧩',run:'cat',h:'Bạn mèo làm rách bài tóm tắt. Bấm một từ, rồi bấm vào chỗ trống.'},
 mail:{k:'viet',n:'Viết bài của em',ic:'📝',h:'Giờ đến lượt em viết.'},
 who:{k:'ai',n:'Ai nói câu này?',ic:'💬',h:'Đọc câu nói rồi bấm vào người nói câu đó.'},
 gist:{k:'chinh',n:'Nắm ý chính',ic:'💡',h:'Đọc lướt cả bài rồi chọn câu trả lời đúng.'},
 seq:{k:'thutu',n:'Xếp trình tự',ic:'⏳',h:'Xếp các việc theo đúng thứ tự.'},
 opt:{k:'chon',n:'Chọn từ đúng',ic:'🔀',h:'Mỗi chỗ có hai từ. Bấm vào từ đúng theo bài đọc nhé.'},
 tick:{k:'tick',n:'Có trong bài không?',ic:'🧺',h:'Chọn những thứ có trong bài đọc.'}};
 window.LD_UNITS.forEach(u=>{if(u.src&&u.src[0]==='@')u.src='https://english-practice.net/practice-reading-english-exercises-for-beginner-'+u.src.slice(1);
  u.acts=u.acts.map(a=>({...DEF[a.t],...a}))})})();
