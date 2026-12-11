/* IVY Teen · Luyện nghe Bridge-up (A1) – dữ liệu bài nghe.
 * Hội thoại do giáo viên soạn mới theo trình tự chủ đề giáo trình beginner (không chép audio/lời sách).
 * Mỗi unit: sp = {mã người nói: [tên, giọng Gemini]}, qv = giọng đọc phần Nghe nhanh,
 * L = [người nói, lời hiển thị, (lời đọc nếu khác)], mcq / gap / dict / ord / qk = 5 dạng bài.
 * Sửa xong chạy: node bai-tap/luyen-nghe/tools/build.js  (sinh audio/list.json cho Gemini TTS). */
window.LN_UNITS=[
{id:'u1',n:'Lesson 2',t:'Hello!',vn:'Chào hỏi, giới thiệu tên, a/an, số 1–10',
 sp:{A:['Mai','Kore'],B:['Tom','Puck']},qv:'Kore',
 L:[['A',"Hello! I'm Mai. What's your name?"],['B',"Hi, Mai. My name's Tom."],['A',"Nice to meet you, Tom."],['B',"Nice to meet you too. How are you today?"],['A',"I'm fine, thanks. And you?"],['B',"Very well, thank you. What's that in English?"],['A',"It's an umbrella. And this is a book."],['B',"OK. See you later, Mai!"],['A',"Goodbye, Tom. Have a nice day!"]],
 mcq:[["What's the boy's name?",['Ben','Tom','Mai'],1],["How is Mai today?",['She is fine.','She is tired.','She is sad.'],0],["What's “that” in English?",['a book','an umbrella','an apple'],1],["What does Tom say at the end?",['Good morning!','See you later!','Nice to meet you.'],1]],
 gap:[[1,"Hi, Mai. My [name's] Tom."],[3,"Nice to meet you [too]. How are you [today]?"],[6,"It's [an] umbrella. And this is [a] [book]."],[8,"[Goodbye], Tom. Have a [nice] day!"]],
 dict:[0,2,4,8],ord:[1,6],
 qk:{h:'Nghe rồi viết lại cụm từ (a/an + đồ vật), hoặc chọn số em nghe được.',it:[{s:'an apple',w:'an apple'},{s:'a pen',w:'a pen'},{s:'an orange',w:'an orange'},{s:'a bag',w:'a bag'},{s:'seven',o:['7','6','10'],a:0},{s:'three',o:['8','3','2'],a:1},{s:'nine',o:['5','9','1'],a:1},{s:'four',o:['4','5','10'],a:0}]}},
{id:'u2',n:'Lesson 3',t:'Your world',vn:'Quốc gia, Where are you from?, his/her, số 11–30, tuổi',
 sp:{A:['Linh','Leda'],B:['Carlos','Charon']},qv:'Puck',
 L:[['A',"Hi! I'm Linh. Where are you from?"],['B',"I'm from Mexico, from Mexico City. And you?"],['A',"I'm from Vietnam. I live in Da Nang."],['B',"Cool! How old are you, Linh?"],['A',"I'm thirteen. And you?"],['B',"I'm fourteen. Look, that's my friend Yuki. She's from Japan."],['A',"And who's he?"],['B',"That's Sam. He's from Australia. He's fifteen."],['A',"Nice! Our English camp is really fun."]],
 mcq:[["Where is Carlos from?",['Mexico','Japan','Australia'],0],["How old is Linh?",['30','13','14'],1],["Who is from Japan?",['Sam','Linh','Yuki'],2],["How old is Sam?",['fifteen','fifty','fourteen'],0]],
 gap:[[1,"I'm from [Mexico], from Mexico [City]. And you?"],[2,"I'm from [Vietnam]. I live in [Da Nang]."],[4,"I'm [thirteen]. And you?"],[5,"I'm fourteen. Look, that's my friend Yuki. [She's] from [Japan]."],[7,"That's Sam. [He's] from [Australia]. He's [fifteen]."]],
 dict:[0,3,6,8],ord:[2,7],
 qk:{h:'Chú ý cặp số dễ nhầm: 13 hay 30? 14 hay 40? Trọng âm ở cuối (thirTEEN) hay ở đầu (THIRty).',it:[{s:'thirteen',o:['13','30'],a:0},{s:'forty',o:['14','40'],a:1},{s:'fifteen',o:['15','50'],a:0},{s:'sixty',o:['16','60'],a:1},{s:'twenty-two',o:['12','22','20'],a:1},{s:'eighteen',o:['18','80'],a:0},{s:'twenty-nine',o:['19','25','29'],a:2},{s:'thirty',o:['13','30'],a:1}]}},
{id:'u3',n:'Lesson 4',t:'All about you',vn:'Thông tin cá nhân, nghề nghiệp, câu hỏi Yes/No',
 sp:{A:['Coach','Fenrir'],B:['Minh','Puck']},qv:'Leda',
 L:[['A',"Hello. What's your first name?"],['B',"It's Minh."],['A',"And what's your surname?"],['B',"Nguyen. N-G-U-Y-E-N.","Nguyen. N. G. U. Y. E. N."],['A',"How old are you, Minh?"],['B',"I'm twelve."],['A',"What's your phone number?"],['B',"It's 0912 345 678.","It's oh nine one two, three four five, six seven eight."],['A',"Is your mum a teacher?"],['B',"No, she isn't. She's a nurse. My dad's a taxi driver."],['A',"Great. Welcome to the team!"]],
 mcq:[["What's the boy's surname?",['Minh','Nguyen','Tran'],1],["How old is he?",['12','20','11'],0],["What's his mum's job?",['teacher','nurse','taxi driver'],1],["What's his dad's job?",['builder','doctor','taxi driver'],2]],
 gap:[[2,"And what's your [surname]?"],[5,"I'm [twelve]."],[7,"It's [0912 345 678]."],[9,"No, she [isn't]. She's a [nurse]. My dad's a [taxi driver]."],[10,"Great. [Welcome] to the team!"]],
 dict:[0,4,8,10],ord:[2,6],
 qk:{h:'Nghe câu nói về nghề nghiệp và chọn đúng nghề. Hai câu cuối: nghe và viết số điện thoại (viết bằng số).',it:[{s:"She's a receptionist.",o:['receptionist','waitress','police officer'],a:0},{s:"He's a builder.",o:['bus driver','builder','businessman'],a:1},{s:"I'm a police officer.",o:['nurse','teacher','police officer'],a:2},{s:"She's an architect.",o:['architect','doctor','student'],a:0},{s:"My brother is a waiter.",o:['waiter','builder','taxi driver'],a:0},{s:"Are you a student? Yes, I am.",o:['Yes, I am.','No, I am not.'],a:0},{s:'oh three eight, two two one, five',w:'0382215'},{s:'oh nine seven, four four six, zero',w:'0974460'}]}},
{id:'u4',n:'Lesson 5',t:'Family and friends',vn:"Gia đình, sở hữu 's, have/has, đánh vần tên",
 sp:{A:['Lan','Aoede']},qv:'Kore',
 L:[['A',"Hi, I'm Lan. This is my family."],['A',"My father's name is Hung. He's a doctor."],['A',"My mother's name is Hoa. She's a teacher."],['A',"I have one brother and one sister."],['A',"My brother, Nam, is sixteen. He loves football."],['A',"My sister, Vy, is eight. She likes dancing."],['A',"We have a cat. Its name is Milo."],['A',"My best friend is Ha. Her mother is a chef."]],
 mcq:[["What's Lan's father's job?",['teacher','doctor','chef'],1],["How many sisters does Lan have?",['one','two','three'],0],["How old is Vy?",['8','16','18'],0],["What's Milo?",['a dog','a cat','Lan’s brother'],1]],
 gap:[[1,"My [father's] name is Hung. He's a [doctor]."],[3,"I [have] one brother and one [sister]."],[4,"My brother, Nam, is [sixteen]. He [loves] football."],[5,"My sister, Vy, is eight. She [likes] [dancing]."],[7,"My best friend is Ha. [Her] mother is a [chef]."]],
 dict:[0,2,3,6],ord:[5,7],
 qk:{h:'Nghe các bạn đánh vần tên và viết lại tên đó.',it:[{s:'K. A. T. E.',w:'Kate'},{s:'J. A. C. K.',w:'Jack'},{s:'L. I. N. H.',w:'Linh'},{s:'P. E. T. E. R.',w:'Peter'},{s:'E. M. M. A.',w:'Emma'},{s:'D. U. C.',w:'Duc'}]}},
{id:'u5',n:'Lesson 6',t:'Every day',vn:'Giờ giấc, thói quen hằng ngày, trạng từ tần suất',
 sp:{A:['Duc','Puck']},qv:'Charon',
 L:[['A',"I usually get up at half past six."],['A',"I have breakfast with my family at seven o'clock."],['A',"I go to school by bike."],['A',"School starts at quarter past seven."],['A',"I have lunch at school with my friends."],['A',"I get home at five o'clock in the afternoon."],['A',"I never watch TV before dinner."],['A',"I sometimes play games after my homework."],['A',"I go to bed at ten o'clock."],['A',"On Sunday, I always get up late!"]],
 mcq:[["What time does Duc usually get up?",['6:30','6:15','7:00'],0],["How does he go to school?",['by bus','by bike','on foot'],1],["When does he get home?",['5:00','7:15','10:00'],0],["What does he never do?",['play games','watch TV before dinner','have lunch at school'],1]],
 gap:[[0,"I [usually] get up at [half] past six."],[3,"School [starts] at [quarter] past seven."],[6,"I [never] watch TV [before] dinner."],[7,"I [sometimes] play games after my homework."],[9,"On [Sunday], I [always] get up late!"]],
 dict:[2,4,8,1],ord:[6,9],
 qk:{h:'Nghe giờ và chọn mặt đồng hồ đúng.',it:[{s:"It's quarter to nine.",o:['8:45','9:15','9:45'],a:0},{s:"It's half past four.",o:['4:15','4:30','5:30'],a:1},{s:"It's ten past eleven.",o:['10:11','11:50','11:10'],a:2},{s:"It's twenty to three.",o:['2:40','3:20','3:40'],a:0},{s:"It's quarter past twelve.",o:['11:45','12:45','12:15'],a:2},{s:"I have English on Thursday.",o:['Tuesday','Thursday','Saturday'],a:1}]}},
{id:'u6',n:'Lesson 7',t:'Favourite things',vn:'Mua đồ, How much?, like/love/hate, this/that/these/those',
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
    { k: "t12", n: "Đuôi -s đọc thế nào?", t: "pick", tr: [12], h: "Nghe cách đọc đuôi số nhiều, rồi chọn: /s/, /z/ hay /ɪz/.",
      it: [["books", ["/s/", "/z/", "/ɪz/"], 0], ["bags", ["/s/", "/z/", "/ɪz/"], 1], ["buses", ["/s/", "/z/", "/ɪz/"], 2], ["phones", ["/s/", "/z/", "/ɪz/"], 1],
           ["laptops", ["/s/", "/z/", "/ɪz/"], 0], ["watches", ["/s/", "/z/", "/ɪz/"], 2], ["apples", ["/s/", "/z/", "/ɪz/"], 1], ["houses", ["/s/", "/z/", "/ɪz/"], 2],
           ["bikes", ["/s/", "/z/", "/ɪz/"], 0], ["photos", ["/s/", "/z/", "/ɪz/"], 1], ["sandwiches", ["/s/", "/z/", "/ɪz/"], 2], ["umbrellas", ["/s/", "/z/", "/ɪz/"], 1]] },
    { k: "rep", n: "Nhắc lại & thu âm", t: "rep", tr: [1, 2, 3, 4, 5, 9, 10], h: "Nghe, nhắc lại theo từng câu rồi thu âm lại cả track để gửi thầy cô (không chấm điểm).",
      it: ["Track 1: Giới thiệu tên", "Track 2: Hỏi và nói tên", "Track 3: Giới thiệu bạn (This is…)", "Track 4: Nice to meet you", "Track 5: How are you?", "Track 9: What's this in English?", "Track 10: Số 1–10"] }
  ]
});
