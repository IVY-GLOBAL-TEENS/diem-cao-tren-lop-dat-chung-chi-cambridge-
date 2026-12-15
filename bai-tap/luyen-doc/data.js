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
 *   mail viết email (thầy cô chấm)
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
 ]}
];
