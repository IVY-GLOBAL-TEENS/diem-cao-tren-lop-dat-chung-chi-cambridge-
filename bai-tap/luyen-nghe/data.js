/* IVY Teen · Luyện nghe Bridge-up (A1) – dữ liệu bài nghe.
 * Hội thoại do giáo viên soạn mới theo trình tự chủ đề giáo trình beginner (không chép audio/lời sách).
 * Mỗi unit: sp = {mã người nói: [tên, giọng Gemini]}, qv = giọng đọc phần Nghe nhanh,
 * L = [người nói, lời hiển thị, (lời đọc nếu khác)], mcq / gap / dict / ord / qk = 5 dạng bài.
 * Sửa xong chạy: node bai-tap/luyen-nghe/tools/build.js  (sinh audio/list.json cho Gemini TTS). */
window.LN_UNITS=[
{id:'u2',n:'Luyện thêm 1',t:'Your world',vn:'Quốc gia, Where are you from?, his/her, số 11–30, tuổi',
 sp:{A:['Linh','Leda'],B:['Carlos','Charon']},qv:'Puck',
 L:[['A',"Hi! I'm Linh. Where are you from?"],['B',"I'm from Mexico, from Mexico City. And you?"],['A',"I'm from Vietnam. I live in Da Nang."],['B',"Cool! How old are you, Linh?"],['A',"I'm thirteen. And you?"],['B',"I'm fourteen. Look, that's my friend Yuki. She's from Japan."],['A',"And who's he?"],['B',"That's Sam. He's from Australia. He's fifteen."],['A',"Nice! Our English camp is really fun."]],
 mcq:[["Where is Carlos from?",['Mexico','Japan','Australia'],0],["How old is Linh?",['30','13','14'],1],["Who is from Japan?",['Sam','Linh','Yuki'],2],["How old is Sam?",['fifteen','fifty','fourteen'],0]],
 gap:[[1,"I'm from [Mexico], from Mexico [City]. And you?"],[2,"I'm from [Vietnam]. I live in [Da Nang]."],[4,"I'm [thirteen]. And you?"],[5,"I'm fourteen. Look, that's my friend Yuki. [She's] from [Japan]."],[7,"That's Sam. [He's] from [Australia]. He's [fifteen]."]],
 dict:[0,3,6,8],ord:[2,7],
 qk:{h:'Chú ý cặp số dễ nhầm: 13 hay 30? 14 hay 40? Trọng âm ở cuối (thirTEEN) hay ở đầu (THIRty).',it:[{s:'thirteen',o:['13','30'],a:0},{s:'forty',o:['14','40'],a:1},{s:'fifteen',o:['15','50'],a:0},{s:'sixty',o:['16','60'],a:1},{s:'twenty-two',o:['12','22','20'],a:1},{s:'eighteen',o:['18','80'],a:0},{s:'twenty-nine',o:['19','25','29'],a:2},{s:'thirty',o:['13','30'],a:1}]}},
{id:'u3',n:'Luyện thêm 2',t:'All about you',vn:'Thông tin cá nhân, nghề nghiệp, câu hỏi Yes/No',
 sp:{A:['Coach','Fenrir'],B:['Minh','Puck']},qv:'Leda',
 L:[['A',"Hello. What's your first name?"],['B',"It's Minh."],['A',"And what's your surname?"],['B',"Nguyen. N-G-U-Y-E-N.","Nguyen. N. G. U. Y. E. N."],['A',"How old are you, Minh?"],['B',"I'm twelve."],['A',"What's your phone number?"],['B',"It's 0912 345 678.","It's oh nine one two, three four five, six seven eight."],['A',"Is your mum a teacher?"],['B',"No, she isn't. She's a nurse. My dad's a taxi driver."],['A',"Great. Welcome to the team!"]],
 mcq:[["What's the boy's surname?",['Minh','Nguyen','Tran'],1],["How old is he?",['12','20','11'],0],["What's his mum's job?",['teacher','nurse','taxi driver'],1],["What's his dad's job?",['builder','doctor','taxi driver'],2]],
 gap:[[2,"And what's your [surname]?"],[5,"I'm [twelve]."],[7,"It's [0912 345 678]."],[9,"No, she [isn't]. She's a [nurse]. My dad's a [taxi driver]."],[10,"Great. [Welcome] to the team!"]],
 dict:[0,4,8,10],ord:[2,6],
 qk:{h:'Nghe câu nói về nghề nghiệp và chọn đúng nghề. Hai câu cuối: nghe và viết số điện thoại (viết bằng số).',it:[{s:"She's a receptionist.",o:['receptionist','waitress','police officer'],a:0},{s:"He's a builder.",o:['bus driver','builder','businessman'],a:1},{s:"I'm a police officer.",o:['nurse','teacher','police officer'],a:2},{s:"She's an architect.",o:['architect','doctor','student'],a:0},{s:"My brother is a waiter.",o:['waiter','builder','taxi driver'],a:0},{s:"Are you a student? Yes, I am.",o:['Yes, I am.','No, I am not.'],a:0},{s:'oh three eight, two two one, five',w:'0382215'},{s:'oh nine seven, four four six, zero',w:'0974460'}]}},
{id:'u4',n:'Luyện thêm 3',t:'Family and friends',vn:"Gia đình, sở hữu 's, have/has, đánh vần tên",
 sp:{A:['Lan','Aoede']},qv:'Kore',
 L:[['A',"Hi, I'm Lan. This is my family."],['A',"My father's name is Hung. He's a doctor."],['A',"My mother's name is Hoa. She's a teacher."],['A',"I have one brother and one sister."],['A',"My brother, Nam, is sixteen. He loves football."],['A',"My sister, Vy, is eight. She likes dancing."],['A',"We have a cat. Its name is Milo."],['A',"My best friend is Ha. Her mother is a chef."]],
 mcq:[["What's Lan's father's job?",['teacher','doctor','chef'],1],["How many sisters does Lan have?",['one','two','three'],0],["How old is Vy?",['8','16','18'],0],["What's Milo?",['a dog','a cat','Lan’s brother'],1]],
 gap:[[1,"My [father's] name is Hung. He's a [doctor]."],[3,"I [have] one brother and one [sister]."],[4,"My brother, Nam, is [sixteen]. He [loves] football."],[5,"My sister, Vy, is eight. She [likes] [dancing]."],[7,"My best friend is Ha. [Her] mother is a [chef]."]],
 dict:[0,2,3,6],ord:[5,7],
 qk:{h:'Nghe các bạn đánh vần tên và viết lại tên đó.',it:[{s:'K. A. T. E.',w:'Kate'},{s:'J. A. C. K.',w:'Jack'},{s:'L. I. N. H.',w:'Linh'},{s:'P. E. T. E. R.',w:'Peter'},{s:'E. M. M. A.',w:'Emma'},{s:'D. U. C.',w:'Duc'}]}},
{id:'u5',n:'Luyện thêm 4',t:'Every day',vn:'Giờ giấc, thói quen hằng ngày, trạng từ tần suất',
 sp:{A:['Duc','Puck']},qv:'Charon',
 L:[['A',"I usually get up at half past six."],['A',"I have breakfast with my family at seven o'clock."],['A',"I go to school by bike."],['A',"School starts at quarter past seven."],['A',"I have lunch at school with my friends."],['A',"I get home at five o'clock in the afternoon."],['A',"I never watch TV before dinner."],['A',"I sometimes play games after my homework."],['A',"I go to bed at ten o'clock."],['A',"On Sunday, I always get up late!"]],
 mcq:[["What time does Duc usually get up?",['6:30','6:15','7:00'],0],["How does he go to school?",['by bus','by bike','on foot'],1],["When does he get home?",['5:00','7:15','10:00'],0],["What does he never do?",['play games','watch TV before dinner','have lunch at school'],1]],
 gap:[[0,"I [usually] get up at [half] past six."],[3,"School [starts] at [quarter] past seven."],[6,"I [never] watch TV [before] dinner."],[7,"I [sometimes] play games after my homework."],[9,"On [Sunday], I [always] get up late!"]],
 dict:[2,4,8,1],ord:[6,9],
 qk:{h:'Nghe giờ và chọn mặt đồng hồ đúng.',it:[{s:"It's quarter to nine.",o:['8:45','9:15','9:45'],a:0},{s:"It's half past four.",o:['4:15','4:30','5:30'],a:1},{s:"It's ten past eleven.",o:['10:11','11:50','11:10'],a:2},{s:"It's twenty to three.",o:['2:40','3:20','3:40'],a:0},{s:"It's quarter past twelve.",o:['11:45','12:45','12:15'],a:2},{s:"I have English on Thursday.",o:['Tuesday','Thursday','Saturday'],a:1}]}},
{id:'u6',n:'Luyện thêm 5',t:'Favourite things',vn:'Mua đồ, How much?, like/love/hate, this/that/these/those',
 sp:{A:['Staff','Charon'],B:['Mia','Kore']},qv:'Aoede',
 L:[['A',"Hello. Can I help you?"],['B',"Yes. Can I have a hot chocolate, please?"],['A',"Small or large?"],['B',"Large, please. How much is it?"],['A',"It's three dollars fifty."],['B',"Here you are. And how much are those cookies?"],['A',"They're one dollar each."],['B',"I love cookies! Two, please."],['A',"Here you are. That's two dollars. Have a nice day!"],['B',"Thanks. You too!"]],
 mcq:[["What does Mia want to drink?",['coffee','hot chocolate','tea'],1],["Small or large?",['small','large','medium'],1],["How much is the drink?",['$3.50','$5.30','$3.15'],0],["How many cookies does she buy?",['one','two','three'],1]],
 gap:[[1,"Yes. Can I [have] a hot [chocolate], please?"],[3,"[Large], please. How [much] is it?"],[4,"It's [three] dollars [fifty]."],[5,"Here you are. And how much are [those] cookies?"],[7,"I [love] cookies! Two, please."]],
 dict:[0,2,6,9],ord:[1,7],
 qk:{h:'Nghe câu và chọn từ em nghe được.',it:[{s:'I love pizza.',o:['love','like','hate'],a:0},{s:"She doesn't like coffee.",o:['likes',"doesn't like",'loves'],a:1},{s:'My brother hates cats.',o:['likes','loves','hates'],a:2},{s:'Look at those birds.',o:['this','that','these','those'],a:3},{s:'Is this your bag?',o:['this','that','these','those'],a:0},{s:'These shoes are fantastic!',o:['this','that','these','those'],a:2}]}}
];

/* Unit "Hello!" dùng AUDIO GỐC sách Headway Beginner Unit 1 (12 track) – audio để trên Drive của trung tâm,
 * KHÔNG đưa file vào repo công khai. Trang phát bằng trình phát Drive (drive.google.com/file/d/<id>/preview).
 * Chỉ dùng các track có đáp án là cụm từ ngắn thông dụng; track hội thoại để nghe & nhắc lại.
 * acts: t = loại (pick: chọn · write: nghe viết · order: xếp từ · rep: nghe & nhắc lại, tính hoàn thành). */
window.LN_UNITS.unshift({
  id: "hello", goc: true, n: "Lesson 1", t: "Hello! (audio sách)", vn: "Audio gốc Headway Beginner Unit 1: chào hỏi, a/an, số 1–10, số nhiều -s",
  drive: { 1: "12bI8FDxBy-rl3iHtjIusNZm230WXe2nl", 2: "1PvgCJdhzhDxyQmN8mEUgEcV408M4opE5", 3: "1EInO61A-i4L96etLUHVasn3HCpPI8OoA", 4: "1OqULuwEtcYAw32PYizn6cm5IKhm_uKs_",
    5: "1TIKXjgdD5X4Ekv7cx6_5VcY51xZtE7Da", 6: "1TT3gEfvp1F_XiJK7YmkZZ2RLAbqxTtTE", 7: "1Q4lskKGFK501L4fIsHqmFTbwqxsumi7k", 8: "19KmTEPqtNy5HLFY1YpHTtqOnxldH8NtD",
    9: "1-HnWfYNirJV9w4pcle1sVt34WexM0GnJ", 10: "1RlmyqXvTXjhmTFgnFrAE_fiQtXZiSU2B", 11: "1I4-pJms_VsbJJnosLqgeftX0NMCWbiL1", 12: "1MeJr7n1h4dU_82Lnd9DOFOHx5LJv7NJn" },
  acts: [
    { k: "t6", n: "Chào theo buổi", t: "pick", tr: [6], h: "Nghe 4 đoạn hội thoại ngắn. Mỗi đoạn, người nói chào thế nào?",
      it: [["Đoạn 1", ["Good morning!", "Good afternoon!", "Goodbye!", "Goodnight!"], 0], ["Đoạn 2", ["Good morning!", "Good afternoon!", "Goodbye!", "Goodnight!"], 1],
           ["Đoạn 3", ["Good morning!", "Good afternoon!", "Goodbye!", "Goodnight!"], 2], ["Đoạn 4", ["Good morning!", "Good afternoon!", "Goodbye!", "Goodnight!"], 3]] },
    { k: "t7", n: "Xếp cụm từ", t: "order", tr: [7], h: "Nghe rồi bấm các thẻ từ theo đúng thứ tự để thành câu em nghe được.",
      it: ["How are you today?", "A coffee, please.", "Have a nice day.", "See you later.", "Sleep well.", "And you."] },
    { k: "t8", n: "a hay an?", t: "write", tr: [8], h: "Nghe và viết 12 cụm từ (a/an + đồ vật) theo đúng thứ tự em nghe.",
      it: ["a book", "a phone", "a photo", "a bike", "a sandwich", "a house", "a laptop", "a bag", "a watch", "a bus", "an apple", "an umbrella"] },
    { k: "t11", n: "Số nhiều", t: "write", tr: [11], h: "Nghe và viết 9 cụm từ số nhiều (viết số bằng chữ hoặc bằng số đều được).",
      it: ["five books", "three bikes", "eight houses", "six umbrellas", "nine photos", "four laptops", "seven watches", "ten apples", "two sandwiches"] },
    { k: "t12", n: "Đuôi -s: /s/ /z/ /ɪz/", t: "sort", tr: [12], bins: ["/s/", "/z/", "/ɪz/"], h: "Nghe cách đọc đuôi số nhiều. Bấm từng từ rồi thả vào đúng giỏ âm.",
      it: [["books", 0], ["bags", 1], ["buses", 2], ["phones", 1], ["laptops", 0], ["watches", 2], ["apples", 1], ["houses", 2], ["bikes", 0], ["photos", 1], ["sandwiches", 2], ["umbrellas", 1]] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [1, 2, 3, 4, 5, 9, 10], h: "Nghe, nhắc lại theo từng câu rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 1: Giới thiệu tên", "Track 2: Hỏi và nói tên", "Track 3: Giới thiệu bạn (This is…)", "Track 4: Nice to meet you", "Track 5: How are you?", "Track 9: What's this in English?", "Track 10: Số 1–10"] }
  ]
});

/* Lesson 6 "Every day" – AUDIO GỐC Headway Beginner Unit 6 (track 01–05, 08–16), audio trên Drive. */
window.LN_UNITS.splice(1, 0, {
  id: "everyday", goc: true, n: "Lesson 6", t: "Every day (audio sách)", vn: "Audio gốc Headway Beginner Unit 6: giờ giấc, một ngày của em, thì hiện tại đơn, tần suất, các ngày trong tuần",
  drive: { 1: "1mDbmqZ5Uxhyj5mxO5jbVZ1iGI1hHv_3U", 2: "1m4cJ7C1T9Oo8Ug0cLJ9pfuAL4e1flShP", 3: "1gmVNR5dPficmFV7BYtL3ehzHCYNeLBoe", 4: "1urR9YNdYtcdoePwoGMA-4L9hJ0sa9RFV",
    5: "1k8Sbgu2MwTZf5WC6-TWxG9Vz2U3uQjUs", 8: "1Nq6wC_67s_ESRYbmG1JjT-DXLIjiTWZY", 9: "1h4YwyNuGXtt1WopjCyDOqDoE8STp_dAa", 10: "1-rEl6oXMY_rnkf2dDLPsIaRqTSrfYiD9",
    11: "1dUaDgdSyzoHYhGPFUQ4S9FY4bGUa6QUN", 12: "16E1TBBZSq-u9Kd7RcYuVSItkHNOj7i42", 13: "1W1mxhVSp03Qc3Wr7GqqhLa371N4kM5ft", 14: "1DHGXjNdgM9lDh7XebU8zAj0quapFau25",
    15: "1vCRfHzrYlFZITkVPwpLYVD9VxjETjJIz", 16: "1Jkno9wBIDTBIa0GAfCRioJmCPfQIWRI6" },
  acts: [
    { k: "t1", n: "Xem giờ", t: "write", tr: [1], grid: 1, h: "Nhìn đồng hồ, nghe và nhắc lại. Viết giờ bằng chữ vào chỗ trống (VD: nine o'clock, two thirty).",
      it: [{ clk: "a|9:00", p: "It's ___.", w: "nine o'clock" }, { clk: "a|9:30", p: "It's ___.", w: "nine thirty|half past nine" },
           { clk: "a|9:45", p: "It's ___.", w: "nine forty-five|quarter to ten" }, { clk: "a|10:00", p: "It's ___.", w: "ten o'clock" },
           { clk: "a|10:15", p: "It's ___.", w: "ten fifteen|quarter past ten" }, { clk: "d|2:00", p: "It's ___.", w: "two o'clock" },
           { clk: "d|2:30", p: "It's ___.", w: "two thirty|half past two" }, { clk: "d|2:45", p: "It's ___.", w: "two forty-five|quarter to three" },
           { clk: "d|3:00", p: "It's ___.", w: "three o'clock" }, { clk: "d|3:15", p: "It's ___.", w: "three fifteen|quarter past three" }] },
    { k: "t3", n: "Một ngày của Felipe", t: "pick", tr: [3], h: "Nghe Felipe kể về ngày làm việc. Chọn giờ đúng cho mỗi việc.",
      it: [["Get up", ["6.00", "6.45"], 1], ["Have breakfast", ["7.00", "6.30"], 0], ["Go to work", ["7.15", "7.30"], 1], ["Have lunch", ["12.15", "12.00"], 0],
           ["Leave work", ["4.30", "4.45"], 1], ["Get home", ["5.00", "5.15"], 0], ["Go to bed", ["10.45", "10.30"], 0]] },
    { k: "t5", n: "Một ngày của Anna", t: "write", tr: [5], ph: "VD: 6:30", h: "Nghe Anna kể về một ngày của cô ấy. Câu 1 là ví dụ (six o'clock). Viết giờ cho các câu 2–8 theo thứ tự em nghe.",
      it: [["Câu 2", "6:30"], ["Câu 3", "7:00"], ["Câu 4", "12:30"], ["Câu 5", "7:45"], ["Câu 6", "8:15"], ["Câu 7", "10:30"], ["Câu 8", "10:45"]] },
    { k: "t8", n: "Đuôi -s của động từ", t: "sort", tr: [8], bins: ["/s/", "/z/", "/ɪz/"], h: "Nghe cách đọc đuôi -s của động từ. Thả từng động từ vào đúng giỏ âm.",
      it: [["gets up", 0], ["works", 0], ["eats", 0], ["reads", 1], ["cycles", 1], ["goes", 1], ["leaves", 1], ["buys", 1], ["does", 1], ["watches", 2]] },
    { k: "t9", n: "Hỏi đáp về Anna", t: "write", tr: [9], h: "Đọc câu hỏi, nghe rồi điền từ còn thiếu vào câu trả lời.",
      it: [["What time does she get up? → She ___ at 6.00.", "gets up"], ["When does she go to bed? → She ___ to bed at 10.45.", "goes"],
           ["Does she go to work by car? → ___, she doesn't.", "No"], ["Does she go to work by bike? → ___, she does.", "Yes"],
           ["Does she have lunch at home? → ___, she doesn't.", "No"], ["Does she work for her exams in the evening? → ___, she does.", "Yes"]] },
    { k: "t10", n: "Kiểm tra về Anna", t: "pick", tr: [10], h: "Nghe các câu hỏi và trả lời về ngày của Anna, chọn câu trả lời đúng.",
      it: [["When does she leave home?", ["At 6.00.", "At 7.00.", "At 7.30."], 1], ["Does she go to work by bus?", ["Yes, she does.", "No, by bike."], 1],
           ["Where does she have lunch?", ["At home.", "At work.", "In a restaurant."], 1], ["Does she usually work late?", ["Yes, every day.", "No, never."], 0],
           ["Does she eat in a restaurant?", ["Yes, she does.", "No, at home."], 1], ["What does she do in the evening?", ["She watches TV.", "She meets friends.", "She works for her exams."], 2]] },
    { k: "t11", n: "Một ngày của Toby", t: "order", tr: [11], lab: "Thứ tự 12 động từ", h: "Nghe đoạn nói về Toby McMann. Bấm các động từ theo đúng thứ tự em nghe được (12 chỗ trống trong bài).",
      it: [["shares", "gets up", "goes", "walks", "loves", "starts", "gets", "gets", "eats", "plays", "meets", "goes"]] },
    { k: "t12", n: "Anna gặp Toby", t: "order", tr: [12], lab: "Thứ tự 11 từ", h: "Nghe hội thoại giữa Anna và Toby. Bấm các từ còn thiếu theo đúng thứ tự em nghe được.",
      it: [["fine", "always", "love", "too", "have", "never", "sometimes", "always", "drink", "Saturday", "see"]] },
    { k: "t13", n: "Sửa câu sai", t: "pick", tr: [13], h: "Các câu trong sách đều SAI. Nghe rồi chọn thông tin đúng.",
      it: [["Toby is…", ["a doctor", "a student of music", "a teacher"], 1], ["Anna gets up at…", ["ten thirty", "seven o'clock", "six o'clock"], 2],
           ["Toby is… years old.", ["29", "31", "13"], 1], ["Anna goes to work…", ["by car", "by bike", "by bus"], 1],
           ["In the evening, Anna…", ["meets friends", "watches TV", "works for her exams"], 2]] },
    { k: "t14", n: "Ghép động từ", t: "match", tr: [14], h: "Nối động từ với cụm từ phù hợp, rồi nghe để kiểm tra. Có 2 bảng.",
      it: [[["get up", "early"], ["go", "to bed late"], ["have", "lunch"], ["watch", "TV"], ["listen to", "music"], ["work", "in a hospital"]],
           [["stay", "at home"], ["drink", "coffee"], ["eat", "in restaurants"], ["have", "a shower"], ["play", "the cello"], ["cook", "for friends"]]] },
    { k: "t16", n: "Các ngày trong tuần", t: "order", tr: [16], lab: "Lịch tuần", h: "Nghe và xếp các ngày theo đúng thứ tự trên lịch.",
      it: [["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]] },
    { k: "t17", n: "at / on / in", t: "sort", tr: [], bins: ["at", "on", "in"], h: "Không có audio. Thả mỗi cụm thời gian vào đúng giỏ giới từ: at + giờ, on + thứ, in + buổi.",
      it: [["nine o'clock", 0], ["ten thirty", 0], ["twelve fifteen", 0], ["the weekend", 0], ["Sunday", 1], ["Monday", 1], ["Saturday evening", 1], ["Thursday morning", 1], ["Friday afternoon", 1], ["the morning", 2], ["the afternoon", 2], ["the evening", 2]] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [2, 4, 15], h: "Nghe, nhắc lại theo từng câu rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 2: Hỏi giờ", "Track 4: What time do you…?", "Track 15: Do you…? (bảng câu hỏi thói quen)"] }
  ]
});

/* Lesson 2 "Your world" – AUDIO GỐC Headway Beginner Unit 2 (track 01–15), audio trên Drive. Đáp án là tên nước thì trang tự vẽ lá cờ. */
window.LN_UNITS.splice(1, 0, {
  id: "yourworld", goc: true, n: "Lesson 2", t: "Your world (audio sách)", vn: "Audio gốc Headway Beginner Unit 2: quốc gia & thành phố, his/her, Where are you from?, số 11–30, tuổi",
  drive: { 1: "1jy7EEoAvhEg1jCTCe-UE6zolxQpwHI5s", 2: "1mqKfq0VFr4TrYeimp9nA-dReL9dn79oB", 3: "1xxitpsFxJcHEweiYTCpMBLvLPR41mFCZ", 4: "1GfgRv9viHhfqrcRYM-gbr9rkGYdV0M_-",
    5: "1JM_E_BEMK-eJ47Q6I-UleorZfrkT70p_", 6: "1Ryyxk-8nuPMeotQkJUbxwKLATEqUaJlc", 7: "14RWFvC6zNfE1BvP7lul7dkvem8VSVX6Z", 8: "1F33E5Czs6JfX3FWTrMtyaRBo8tURSBE6",
    9: "1TAKF3vbYls1Rd_1S_cmAiVKBnsj5FIND", 10: "1LsBvAAW_f6FfpxACqKy7VecXep5105Qs", 11: "1Fh6UsOzPerbkOfAtASbKeVLMzt0Wky3-", 12: "1G7apHT5UqGvSJU1y2GW-N90gt6ikgdJ9",
    13: "1SJ9GWvtUa5nf_X8fVbwcEwPt_ApXB2Hs", 14: "1RkP57l7pCSC5XXsLigqsjcQYzrD5Z4EJ", 15: "1DebNLLTo8c8SQVu0EWeJtLygf_iKizIL" },
  acts: [
    { k: "t1", n: "Vòng quanh thế giới", t: "order", tr: [1], lab: "Bấm lá cờ theo thứ tự em nghe", h: "Nghe và nhắc lại tên 14 nước. Vừa nghe vừa bấm lá cờ theo đúng thứ tự em nghe được.",
      it: [["Argentina", "Australia", "Brazil", "Canada", "China", "England", "Egypt", "France", "Italy", "Japan", "Spain", "Russia", "Turkey", "the US"]] },
    { k: "t4", n: "Hộ chiếu", t: "match", tr: [4], h: "Nghe về 7 người. Nối mỗi người với lá cờ nước của họ. (Ví dụ: Julie – England.)",
      it: [[["Nadia", "Italy"], ["Anton", "Russia"], ["Geoff", "Canada"], ["Paula", "Brazil"], ["Amun", "Egypt"], ["Lan", "China"], ["Oliver", "Australia"]]] },
    { k: "t4h", n: "His hay Her?", t: "sort", tr: [4], bins: ["His name's…", "Her name's…"], h: "Nghe lại track 4. Bạn nào dùng His, bạn nào dùng Her? Thả tên vào đúng giỏ.",
      it: [["Julie", 1], ["Nadia", 1], ["Anton", 0], ["Geoff", 0], ["Paula", 1], ["Amun", 0], ["Lan", 1], ["Oliver", 0]] },
    { k: "t6", n: "Thành phố ở đâu?", t: "match", tr: [6], h: "Nghe rồi nối mỗi thành phố với lá cờ đất nước của nó.",
      it: [[["Venice", "Italy"], ["New York", "the US"], ["Moscow", "Russia"], ["Paris", "France"], ["Beijing", "China"], ["Sydney", "Australia"], ["Rio de Janeiro", "Brazil"], ["Istanbul", "Turkey"]]] },
    { k: "t7", n: "Blanca & Rafael", t: "write", tr: [7], h: "Nghe hội thoại giữa Blanca và Rafael rồi điền từ còn thiếu.",
      it: [["What's ___ name?", "your"], ["___ name's Rafael.", "My"], ["Where are you ___?", "from"], ["___ from Spain.", "I'm|I am"], ["___ ___ Barcelona.", "I'm from|I am from"]] },
    { k: "t8", n: "Họ đến từ đâu?", t: "pick", tr: [8], h: "Nghe các bạn nói chuyện. Chọn nước của mỗi người. (Ví dụ: Mateo – Argentina.)",
      it: [["Akemi", ["China", "Japan", "Argentina"], 1], ["Loretta and Jason", ["Australia", "England", "the US"], 0],
           ["Charles", ["the US", "Canada", "England"], 2], ["Bud", ["the US", "Australia", "England"], 0]] },
    { k: "t9", n: "Ghép hỏi – đáp", t: "match", tr: [9], h: "Nối mỗi câu hỏi với câu trả lời đúng, rồi nghe để kiểm tra.",
      it: [[["Where are you from?", "I'm from China."], ["What's her name?", "Her name's Sophie."], ["What's his name?", "His name's Edvin."], ["Where's he from?", "He's from France."],
            ["What's this in English?", "It's a laptop."], ["How are you?", "Fine, thanks. And you?"], ["Where's Liverpool?", "It's in England."], ["What's your name?", "My name's Rachna."]]] },
    { k: "t10", n: "Claude & Holly", t: "write", tr: [10], h: "Nghe bài đọc về vợ chồng Claude và Holly Duval rồi hoàn thành các câu. (Ví dụ: Holly is from Montreal.)",
      it: [["Holly is from Montreal. She's an ___.", "architect"], ["Her ___ is in the centre of Montreal.", "office"], ["Claude is from ___.", "France|Montreal"],
           ["He's a ___.", "doctor"], ["His hospital is in the ___ of Montreal.", "centre|center"], ["They are on ___ in New York.", "holiday|vacation"], ["They ___ married.", "are"]] },
    { k: "t11", n: "Ở New York", t: "pick", tr: [11], h: "Nghe Claude và Holly đi chơi ở New York. Chọn từ đúng cho mỗi chỗ trống.",
      it: [["Oh no! Look at the weather! Ugh! It's ___.", ["really good", "awful", "beautiful"], 1], ["Look at my ___!", ["building", "weather", "hamburger"], 2],
           ["My pizza is ___, too!", ["really good", "awful", "amazing"], 0], ["This building is fantastic! It's ___.", ["awful", "amazing", "really good"], 1],
           ["___ at the view!", ["Look", "Listen", "Hello"], 0], ["It's ___.", ["awful", "beautiful", "hamburger"], 1]] },
    { k: "t14", n: "Bingo số 11–30", t: "bingo", tr: [14], h: "Nghe 5 số. Mỗi lần nghe một số, bấm đúng ô số đó trên bảng. Cẩn thận: 13 hay 30? 17 hay 27?",
      grid: ["3", "7", "9", "10", "11", "12", "13", "14", "15", "16", "17", "19", "20", "21", "22", "23", "27", "29", "30"], seq: ["12", "16", "9", "17", "23"] },
    { k: "t15", n: "Bao nhiêu tuổi?", t: "pick", tr: [15], h: "Mọi người bao nhiêu tuổi? Đoán trước, rồi nghe và chọn đúng tuổi.",
      it: [["Người 1: He's…", ["18", "28", "38"], 1], ["Molly", ["9", "19", "5"], 0], ["Nathan (15 tomorrow)", ["14", "15", "50"], 1], ["Hua", ["12", "2", "20"], 1], ["Clare (nearly 30)", ["29", "39", "19"], 0]] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [2, 3, 5, 12, 13], h: "Nghe, nhắc lại theo từng câu rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 2: Antonio & Nuwa – Where are you from?", "Track 3: His name's… / Her name's…", "Track 5: What's his name? Where's she from?", "Track 12: Số 11–20", "Track 13: Số 21–30"] }
  ]
});

/* Lesson 3 "All about you" – AUDIO & ẢNH GỐC Headway Beginner Unit 3 (track 01–07, 09–12), để trên Drive (không đưa vào repo).
 * Ảnh hiển thị bằng drive.google.com/thumbnail?id=… → thư mục Drive cần chia sẻ "Bất kỳ ai có đường liên kết". */
window.LN_UNITS.splice(2, 0, {
  id: "allaboutyou", goc: true, n: "Lesson 3", t: "All about you (audio sách)", vn: "Audio gốc Headway Beginner Unit 3: nghề nghiệp, thông tin cá nhân, câu hỏi Yes/No với be, câu giao tiếp hằng ngày",
  drive: { 1: "1ATOAEmi2NYG8ZHzldhfsuQWAfv-Om5p9", 2: "1ra8ZAEJaEHC7TMW8ZlQ87du5-xUtm_jH", 3: "19DZbGewYkC7CuZkaPovSjPBf5vR72X9v", 4: "1CN1R6_FS1X13FLRwolTai93ENuf9uCkh",
    5: "1LKumkO_krOR-wbFEAN44CVyZET1vqamE", 6: "1ApAHOih0q8vuJWOtQ2n-O7xN4S-K9LH4", 7: "1MksDS6ZW91FqcMs5btz82oDumyNngyid", 9: "13DBSdVjQUQRWFxqpOLf8-cQJUltxnAnj",
    10: "1uVLHc8hlbCmu9PLL9llN6l0w1dlYPlvK", 11: "1fuELsYbIvmHaaOSo20e6-cprkd8clTL1", 12: "127ghuN32H4GP65XiJs2UxLtfZFN7Ns2T" },
  acts: [
    { k: "t2", n: "Nghề gì đây?", t: "match", tr: [2], h: "Nhìn ảnh, nối mỗi người với nghề của họ, rồi nghe và nhắc lại tên nghề.",
      it: [[["img:1EklU33nN50W-452GA9oafVcQ-B8R3ZIU", "a businessman"], ["img:18uL_6Jp6tzLZZ7S7JTlYNrMdHeDPPO7N", "a police officer"], ["img:1LUuT93g8m-gs3B0e3UVlqGqYdBR8c7ZK", "a nurse"],
            ["img:1H6Lv6t1C2MqzuaWIAJSxYf_gGxNw7NWP", "a teacher"], ["img:1mzst1LHYE7hsBq4_fvFZucr6p_DXwdwP", "a receptionist"], ["img:1zU7S93DBOeDNztKkMGVpy6EfC1RlVEYx", "a taxi driver"],
            ["img:10xEeDlusKhuAx93H2eayeQNc-nDP5bua", "an architect"], ["img:1QzmI-gBWyNLbsqVhMCiRpyTxhIjD0IGn", "a builder"]]] },
    { k: "t4", n: "Sunil & Dana", t: "pick", tr: [3, 4], h: "Nghe câu hỏi What's his/her job? rồi nhìn ảnh Sunil và Dana. Họ làm nghề gì?",
      it: [["Sunil – Teacher? Student?", ["He's a teacher.", "He isn't a teacher. He's a student."], 1, "1XUHcAeqbM51MuaJwPSE5H1jSpYJfXdou"],
           ["Dana – Nurse? Doctor?", ["She isn't a nurse. She's a doctor.", "She's a nurse."], 0, "1Tjbvvp13Stm6VBVnRqB_NXxcyBjtbtQH"]] },
    { k: "t5", n: "Hồ sơ Adam Clarke", t: "write", tr: [5], h: "Nghe và hoàn thành câu hỏi – câu trả lời về Adam. (Ví dụ: What's his surname? – Clarke.)",
      it: [["What's his ___? – Adam.", "first name"], ["Where's he ___? – England.", "from"], ["What's his ___? – (một địa chỉ ở Manchester)", "address"],
           ["What's his ___ number? – 07700 955031.", "phone"], ["How old is he? – He's ___.", "27|twenty-seven"], ["What's his ___? – He's a police officer.", "job"], ["Is he ___? – No, he isn't.", "married"]] },
    { k: "t6", n: "Đúng hay sai?", t: "sort", tr: [6], bins: ["✓ Yes, he is.", "✗ No, he isn't."], h: "Nghe về Adam. Câu nào đúng (Yes), câu nào sai (No)? Thả vào đúng giỏ.",
      it: [["Is Adam from Australia?", 1], ["Is he from Canada?", 1], ["Is he from England?", 0], ["Is he 27?", 0], ["Is he a police officer?", 0], ["Is he married?", 1]] },
    { k: "t7", n: "Phỏng vấn đội bóng", t: "order", tr: [7], pic: "18Hl5LYf8TMFyk78M4VB_K3D0wEf1x1D5", lab: "Thứ tự 9 chỗ trống", h: "Phóng viên phỏng vấn đội bóng Scottish Rovers. Nghe và bấm các từ còn thiếu theo đúng thứ tự (chỗ 1: Is this…?).",
      it: [["Is this", "are you", "are you", "is", "am", "are", "Are you", "Are they", "are you"]] },
    { k: "t8", n: "Đội Scottish Rovers", t: "pick", tr: [7], pic: "18Hl5LYf8TMFyk78M4VB_K3D0wEf1x1D5", h: "Trả lời câu hỏi về đội bóng, rồi nghe lại để kiểm tra.",
      it: [["What's the team's name?", ["Scottish Rovers", "Scotland Stars", "Paris Girls"], 0], ["Are Shona and Gillian sisters?", ["Yes, they are.", "No, they aren't."], 0],
           ["Are they from England?", ["Yes, they are.", "No, they aren't."], 1], ["Are all the girls teachers?", ["Yes, they are.", "No, they aren't."], 1],
           ["Is Shona the best football player?", ["Yes, she is.", "No, she isn't."], 1], ["Are they all really good footballers?", ["Yes, they are.", "No, they aren't."], 0]] },
    { k: "t9", n: "Hồ sơ Diego & Isabella", t: "write", tr: [9], grid: 1, h: "Nghe hai cuộc hội thoại và điền thẻ thông tin của Diego và Isabella.",
      it: [{ p: "Diego · surname", w: "Hernandez" }, { p: "Diego · country", w: "Mexico" }, { p: "Diego · city", w: "Mexico City" }, { p: "Diego · phone", w: "5546-247312" },
           { p: "Diego · age", w: "42" }, { p: "Diego · job", w: "taxi driver|a taxi driver" }, { p: "Diego · married?", w: "no" },
           { p: "Isabella · surname", w: "Blanco" }, { p: "Isabella · country", w: "United States|the United States|the US|USA|US" }, { p: "Isabella · city", w: "New York" },
           { p: "Isabella · phone", w: "08842 666455" }, { p: "Isabella · age", w: "33" }, { p: "Isabella · job", w: "waitress|a waitress" }, { p: "Isabella · married?", w: "yes" }] },
    { k: "t10", n: "Sửa câu sai", t: "pick", tr: [10], h: "Các câu trong sách đều SAI. Nghe rồi chọn thông tin đúng.",
      it: [["Scottish Rovers are in…", ["Italy", "France", "Spain"], 1], ["Shona is from…", ["England", "Scotland", "the US"], 1], ["The captain is…", ["Gillian", "Kate", "Shona"], 2],
           ["The final is…", ["today", "tomorrow", "on Sunday"], 1], ["Now they're in…", ["a hotel in Paris", "a café", "a stadium"], 1]] },
    { k: "t11", n: "Ở Paris", t: "pick", tr: [11], pic: "18Hl5LYf8TMFyk78M4VB_K3D0wEf1x1D5", h: "Nghe phỏng vấn các cô gái ở Paris và chọn câu trả lời đúng.",
      it: [["Is it the team's first time in Paris?", ["Yes, it is.", "No, it isn't."], 0], ["How old are Kate, Fiona and Emma?", ["23", "25", "33"], 0], ["How old are the twins?", ["23", "25", "32"], 1],
           ["Are the twins both married?", ["Yes, they are.", "No. Shona is married, Gillian isn't.", "No. Gillian is married, Shona isn't."], 1],
           ["Who is Tom?", ["Shona's husband – a bus driver", "Gillian's husband – a taxi driver", "the team's coach"], 0]] },
    { k: "t12", n: "Câu giao tiếp hằng ngày", t: "gapbank", tr: [12], lab: "Hội thoại", h: "Nghe 6 đoạn hội thoại ngắn. Bấm các từ trong khung để điền vào chỗ trống theo thứ tự.",
      it: [{ t: "A: I'm so ___. / B: That's ___. No ___.", bank: ["OK", "sorry", "problem"], a: ["sorry", "OK", "problem"] },
           { t: "A: A black coffee, ___. / B: ___ very much.", bank: ["Thanks", "please"], a: ["please", "Thanks"] },
           { t: "A: ___ me! Where's the station? / B: I'm sorry. I ___.", bank: ["Excuse", "don't know"], a: ["Excuse", "don't know"] },
           { t: "A: Thank you ___. That's very ___. / B: You're ___.", bank: ["kind", "welcome", "very much"], a: ["very much", "kind", "welcome"] },
           { t: "A: ¿Qué hora es? / B: I'm ___. I ___.", bank: ["don't understand", "sorry"], a: ["sorry", "don't understand"] },
           { t: "A: ___ me! Where are the toilets? / B: They're ___. / A: ___.", bank: ["over there", "Thanks a lot", "Excuse"], a: ["Excuse", "over there", "Thanks a lot"] }] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [1, 3, 4, 6], h: "Nghe, nhắc lại theo từng câu rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 1: What's your name? Where are you from? What's your job?", "Track 3: What's his/her job?", "Track 4: Sunil & Dana", "Track 6: Is Adam from…?"] }
  ]
});

/* Lesson 4 "Family and friends" – AUDIO GỐC Headway Beginner Unit 4 (track 01–14, 16), audio trên Drive.
 * Cây gia đình do trang tự vẽ (không dùng ảnh sách). */
window.LN_UNITS.splice(3, 0, {
  id: "family", goc: true, n: "Lesson 4", t: "Family and friends (audio sách)", vn: "Audio gốc Headway Beginner Unit 4: gia đình, quan hệ trong gia đình, my/your/his/her/our/their, bảng chữ cái",
  /* Audio tải lên không có số track trong tên file → chỉ giữ các bài đã đối chiếu chắc chắn được với audio (độ dài, số khoảng dừng).
   * track 4 = file "_1" (10 từ, 10 lần dừng nhắc lại), track 14 = file "_12" (bảng chữ cái, 3 phút). Các bài khác chờ audio có tên gốc. */
  drive: { 3: "1QZiWOZ49wNQ2j_rwTfs0P_t2w7I_cs_O", 4: "1spsS3X5UBCwOsDASQ1GXDPAOH0jThO4Y", 6: "1FowTYOkIwswhWfRr64q3qZbfnS3lWtoc", 7: "1pghzKcgrq0xXd-9hNbdydsBFnMJ4p_Oi", 8: "1AkI3GU3Bu-QD-CXnXIQUHn_fKyL5naHI", 14: "1011ZLNQPooDXHks9_h4TkPpA6XgBkwN6" },
  acts: [
    { k: "t3", n: "Gia đình McCaul", t: "pick", tr: [3], tree: { t: "The McCaul family – Belfast", p: [["Ian", "?", "leo"], ["Jenny", "?", "mai"]], c: [["Michael", "?", "nam"], ["Becky", "?", "linh"]] },
      h: "Trả lời 6 câu hỏi về gia đình McCaul, rồi nghe để kiểm tra. (Câu 1: Is Ian married? – Yes, he is.)",
      it: [["Is Ian married?", ["Yes, he is.", "No, he isn't."], 0], ["Where's their house?", ["In London.", "In Belfast.", "In Dublin."], 1],
           ["What's Ian's job?", ["He's a teacher.", "He's a head teacher.", "He's a doctor."], 1], ["Where's his school?", ["In the centre of Belfast.", "Near their house.", "In England."], 0],
           ["What's Jenny's job?", ["She's a doctor.", "She's a teacher.", "She's a nurse."], 2], ["Are their children both at school?", ["Yes, they are.", "No. Becky is at school, Michael is at university."], 1]] },
    { k: "t5", n: "Ai là gì của ai?", t: "match", tr: [], tree: { t: "The McCaul family", p: [["Ian", "", "leo"], ["Jenny", "", "mai"]], c: [["Michael", "", "nam"], ["Becky", "", "linh"]] },
      h: "Nhìn cây gia đình McCaul (Ian và Jenny là vợ chồng, Michael và Becky là con). Nối mỗi câu với từ chỉ quan hệ đúng.",
      it: [[["Jenny is Ian's…", "wife"], ["Ian is Jenny's…", "husband"], ["Becky is their…", "daughter"], ["Michael is their…", "son"], ["Ian is Becky's…", "father"]],
           [["Jenny is Michael's…", "mother"], ["Becky is Michael's…", "sister"], ["Michael is Becky's…", "brother"], ["Jenny and Ian are the children's…", "parents"], ["Michael and Becky are their…", "children"]]] },
    { k: "t6", n: "Ai đang nói?", t: "pick", tr: [6], tree: { t: "The McCaul family", p: [["Ian", "", "leo"], ["Jenny", "", "mai"]], c: [["Michael", "", "nam"], ["Becky", "", "linh"]] },
      h: "Nghe 5 đoạn ngắn. Ai trong gia đình McCaul đang nói?",
      it: [["Đoạn 1", ["Ian", "Jenny", "Michael", "Becky"], 1], ["Đoạn 2", ["Ian", "Jenny", "Michael", "Becky"], 3], ["Đoạn 3", ["Ian", "Jenny", "Michael", "Becky"], 1],
           ["Đoạn 4", ["Ian", "Jenny", "Michael", "Becky"], 0], ["Đoạn 5", ["Ian", "Jenny", "Michael", "Becky"], 2]] },
    { k: "t7", n: "Gia đình Darren", t: "write", tr: [7], grid: 1, h: "Darren Marinos ở Sydney kể về gia đình. Nghe và điền tên, tuổi, nghề.",
      it: [{ p: "Sister · age", w: "12|twelve" }, { p: "Sister · job", w: "schoolgirl|a schoolgirl|student" }, { p: "Mother · name", w: "Elizabeth" }, { p: "Mother · age", w: "42" },
           { p: "Mother · job", w: "teacher|a teacher" }, { p: "Father · name", w: "Manos" }, { p: "Father · age", w: "44" }, { p: "Father · job", w: "chef|a chef" }] },
    { k: "t8", n: "my / your / his…", t: "gapbank", tr: [8], lab: "Câu", h: "Bấm từ đúng (my, your, his, her, our, their) để điền vào chỗ trống, rồi nghe để kiểm tra. (Ví dụ: This is my wife.)",
      it: [{ t: "What are ___ names?", bank: ["my", "your", "his", "her", "our", "their"], a: ["your"] }, { t: "___ school is in Paris.", bank: ["My", "Your", "His", "Her", "Our", "Their"], a: ["Their"] },
           { t: "What's ___ husband's name?", bank: ["my", "your", "his", "her", "our", "their"], a: ["her"] }, { t: "What's ___ job?", bank: ["my", "your", "his", "her", "our", "their"], a: ["his"] },
           { t: "We're in ___ English class.", bank: ["my", "your", "his", "her", "our", "their"], a: ["our"] }, { t: "What's the name of ___ hotel?", bank: ["my", "your", "his", "her", "our", "their"], a: ["their"] }] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [4, 14], h: "Nghe, nhắc lại theo từng từ rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 4: Từ chỉ người trong gia đình", "Track 14: Bảng chữ cái"] }
  ]
});
