// 배지훈 — scenes by meeting (Day N = the Nth meeting with Jihoon; meeting 1 = Day 2). Source: 검수/지훈재구성/최종판.md (new script 12/02, made by 검수/tools/md2ep.py 지훈 + assemble_six_1202.py; pictures = 새대본_검토/지훈.html)
// Same format as ep_junho.js (loaded after ep_yuna.js). Replaces Jihoon's calendar Day 2 scene.
// Flags: H02_up / H02_no / H02_left / H02_wait (Day 2 A/B/C/D: what I said about my photo → Day 3, 4, 12, 16R), H03_keep (Day 3 A·D: the cloud photo kept → Day 11, 14),
// H04_ask (Day 4 B·C: asked Youngmin first → Day 10, 16R), H05_swap / H05_retake / H05_keep / H05_joke (Day 5: my board photo → Day 8, 10, 13),
// H06_pass / H06_call / H06_greet / H06_voice (Day 6 at the gate → Day 13, 16R), H08_duck (Day 8 B·C·D: the duck stays on my bag → Day 16R),
// H10_del / H10_kept / H10_himself (Day 10: the sneeze photo → Day 13, 14), H11_heart (Day 11 A·D: my heart on the shadow photo → Day 12, 16R),
// H14_self / H14_print / H14_none (Day 14: the cat photo → Day 16R).
// Places: the playground (Day 2 wisteria shelter, Day 9 sand pit, Day 15 behind the goal), the front gate on a sunny day (Day 2 end, 3, 6, 14, 16R),
// the flowerbed (Day 4, Day 10 big tree, Day 12 fence), the classroom's back board (Day 5, 8, 11, 13), the entrance shoe cubbies (Day 7), the hallway (Day 13).
// Grandma (Jihoon's) talks in the bottom panel with her own face, like the teacher; she and the teacher stand on the map as pictures when you find them.
window.EP=window.EP||{};
EP.jihoon=[
// ■ Day 2 — 빛이 딱 좋아 (1)
{title:'빛이 딱 좋아',scene:'jihoon_01',place:'field',at:[960,235],taps:{field:[['shadow',880,150,60],['shadow',1130,205,85]]},goAlone:{gatesun:['A','B','C','D']},flag:{H02_up:{A:1},H02_no:{B:1},H02_left:{C:1},H02_wait:{D:1}},
 pre:[
  ['nar','','점심시간이다. 밥을 먹고 운동장으로 나왔다. {@sun|가} 쨍쨍했다.'],
  {k:'sun',goal:'「{x}」 올려다보기',bag:['sun','moon','cloud','tree','ball']},
  {pic:'jihoon_n_jn01a_wisteria'},['nar','','운동장 끝에 {@tree} 지붕 쉼터가 있다. 지붕 틈으로 빛이 쏟아졌다. 바닥에 동그란 빛 점이 잔뜩 깔렸다. 그 사이사이는 나뭇잎 그림자였다.'],
  ['think','smile','(바닥이 물방울처럼 반짝반짝해.)'],['nar','','내가 {@shadow} 하나를 꾹 밟는 순간이었다.'],['jihoon','smile','잠깐! 거기 서 봐. 빛이 딱 좋아!'],
  {pic:'jihoon_01b'},['nar','','기둥 뒤에서 한 아이가 불쑥 튀어나왔다. 모자를 거꾸로 쓰고, 목에 작은 {@camera|를} 걸었다. 우리 반 배지훈이다.'],['jihoon','smile','한 장만! 딱 한 장만 찍어도 돼? 지금 어깨에 빛이 딱 떨어졌어!'],
  ['nar','','나는 얼떨떨해서 고개만 끄덕였다. 찰칵.'],['jihoon','smile','오케이, 나왔다! 봐 봐.'],['nar','','손바닥보다 작은 화면 속에 내가 있었다. 내 어깨와 {@bag} 위에 동그란 빛 점이 콕콕 박혀 있었다.'],
  ['think','surprised','(우와. 그냥 서 있었는데 그림 같아.)'],['jihoon','smile','이거 우리 엄마 옛날 {@camera|야}. {@phone|은} 아침에 내잖아. 그래서 이 {@camera|를} 점심시간에만 쓰기로 {@teacher|이랑} 약속했어.'],
  ['jihoon','smile','근데 이 {@photo}, 우리 반 사진첩에 올려도 돼?'],['nar','','우리 반 사진첩은 {@teacher|이} 만든 앨범이다. 반 친구들과 가족들이 보고, {@photo}마다 하트를 누를 수 있다.'],
  ['jihoon','surprised','이거 올리면 하트 엄청 받을 것 같은데. 제목은 「전학생 등장!」 어때? 하트 열 개? 아니, 열다섯 개!'],
  {pic:'jihoon_01'},['think','sad','({@photo|은} 진짜 예뻐. 근데 반 애들이랑 가족들이 다 본대. 나는 아직 애들 {@name}도 다 모르는데. ……좀 떨려.)']],
 ask:'뭐라고 할까?',
 choices:[
  {k:'A',text:'떨리는 마음은 말하지 않고 「응, 올려도 돼.」 하고 고개를 끄덕인다.',pts:{jihoon:1},r:[
   {pic:'jihoon_01_A'},['jihoon','smile','앗싸! 제목은 「전학생 등장!」으로 한다? 종례 끝나고 바로 {@teacher}한테 보낼게!'],['nar','','지훈이는 내 대답도 안 듣고 벌써 운동장 쪽을 두리번거렸다.'],
   ['think','sad','(「전학생 등장」이래. 내 이름도 아닌데. 이제 다들 나를 「전학생」이라고 부르겠지. 싫다고 말할걸.)']]},
  {k:'B',text:'「{@photo|은} 좋아. 근데 올리는 건 아직 싫어. 다들 보는 건 좀 떨려.」',pts:{jihoon:2},r:[
   {pic:'jihoon_01_B'},['jihoon','surprised','……어? 왜? 하트 많이 받는데.'],['me','smile','나 아직 애들 {@name}도 다 몰라. 근데 다들 내 {@photo|을} 보는 건 이상해.'],
   ['jihoon','sad','……아, 그럴 수 있겠다. 나는 하트만 생각했네.'],['jihoon','smile','오케이. 안 올릴게. 이건 그냥 내 {@camera}에만.']]},
  {k:'C',text:'「그 {@camera} 완전 옛날 거네. 촌스러워~」 하고 웃는다.',pts:{jihoon:0},r:[
   {pic:'jihoon_01_B'},['jihoon','sad','……우리 엄마 거야.'],['nar','','지훈이가 {@camera|를} 툭 내렸다. 웃음이 금방 사라졌다. 나는 쉼터를 나와 버렸다.'],
   {pic:'jihoon_01c'},['nar','','몇 걸음 가다 슬쩍 돌아봤다. 지훈이가 혼자 쪼그려 앉아 있었다. 아무도 없는 바닥의 빛 점만 찍고 있었다.'],['think','smile','(다들 본다니까 떨려서, 괜히 지훈이 엄마 {@camera|를} 놀렸어.)'],
   ['nar','','나는 다시 쉼터로 걸어갔다.'],['me','sad','아까 {@camera} 놀려서 미안. 다들 내 {@photo|을} 본다니까 떨려서 그랬어.'],['jihoon','sad','……아, 그랬구나. 그럼 안 올릴게. {@camera|는}…… 옛날 거 맞긴 해.']]},
  {k:'D',text:'「올리는 건 이따 말할게. 근데 나 찍기 전에는 뭐 찍고 있었어? 나도 봐도 돼?」',pts:{jihoon:2},r:[
   {pic:'jihoon_01d'},['nar','','지훈이가 화면을 넘겼다. 길게 누운 철봉 {@shadow}. {@sun|가} 걸린 수돗가 물방울. 사람은 하나도 없었다.'],['me','surprised','우와. 물방울이 별처럼 나왔어.'],
   ['jihoon','smile','그치? ……근데 이런 건 하트 안 받아. 아무도 안 눌러.'],['me','smile','나는 이게 제일 좋은데.'],['nar','','지훈이 귀가 빨개졌다.'],['jihoon','sad','……진짜? 그런 말 처음 들어.'],
   ['me','smile','그리고 내 {@photo|은} 올리기 전에 한 번 더 보여 줘. 그때 말할게.'],['jihoon','smile','오케이. 약속.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_01_A'}]},
  {only:['B'],lines:[{pic:'jihoon_01_B'}]},
  {only:['C'],lines:[{pic:'jihoon_01c'}]},
  {only:['D'],lines:[{pic:'jihoon_01d'}]},
  ['nar','','딩동댕. 점심시간이 5분 남았다는 종이 울렸다.'],
  {go:'gatesun'},
  {"move":["jihoon",1010,480]},
  {pic:'jihoon_01e'},['nar','','현관 계단 앞에서 지훈이가 후다닥 뛰어와 내 옆에 섰다.'],['jihoon','smile','마지막으로 하나만 찍어도 돼? 얼굴은 안 나와. {@shadow}만.'],['me','smile','응. {@shadow|는} 괜찮아.'],
  {k:'photo',goal:'「{x}」 보기',bag:['photo:photo_cam','ball','water_bottle','sticker','umbrella']},
  {pic:'jihoon_01f'},['nar','','계단 위에 {@shadow} 두 개가 나란히 길게 누워 있었다. 지훈이 {@shadow} 머리에는 거꾸로 쓴 모자 챙이 삐죽 튀어나와 있었다.'],
  ['jihoon','smile','이건 안 올려. 하트 0개야. 근데 내 거 중에 제일 좋은 거.'],['nar','','지훈이가 엄지와 검지로 네모를 만들어 운동장을 들여다봤다.'],['jihoon','smile','{@camera} 없을 때는 이걸로 찍어. 찰칵.'],
  {only:['A'],lines:[['jihoon','smile','아까 그거, 오늘 「전학생 등장」으로 보낸다!']]},
  {only:['B','C'],lines:[['jihoon','smile','아까 그 {@photo|은} 안 올려. 약속.']]},
  {only:['D'],lines:[['jihoon','smile','네가 말해 줄 때까지 안 올리고 기다릴게.']]}],
 eve:{lead:[['me','smile','{m}, 오늘 지훈이가 「빛이 딱 좋아!」 하면서 {@camera|로} 나를 찍었어. 찍기 전에 물어봤어. 반 사진첩에 올려도 되냐고도 물었어. 반 애들이랑 가족들이 다 보는 데야.'],
   ['mom','smile','빛을 제일 먼저 알아보는 친구구나. 그래서 뭐라고 했어?']],
  A:[['me','smile','올려도 된다고 했어. 근데 다들 본다니까 좀 떨려.'],['mom','smile','떨리면 떨린다고 말해도 돼. 지훈이는 물어봐 주는 친구니까.']],
  B:[['me','smile','{@photo|은} 좋은데 올리는 건 아직 싫다고 했어. 지훈이가 바로 알겠다고 했어.'],['mom','smile','찍는 거랑 올리는 거, 따로 대답할 수 있구나.']],
  C:[['me','sad','다들 본다니까 떨려서, 괜히 지훈이 엄마 {@camera|가} 촌스럽다고 놀렸어. 그러고 나서 다시 가서 미안하다고, 떨려서 그랬다고 했어. 그랬더니 지훈이도 안 올린대.'],
   ['mom','sad','떨렸구나. 그런데 지훈이는 엄마 {@camera|를} 놀려서 속상했을 거야. 그래도 다시 가서 까닭까지 말했네.']],
  D:[['me','smile','올리는 건 이따 말한다고 했어. 그리고 지훈이가 찍은 다른 {@photo|을} 봤는데 별 같았어. 좋다고 하니까 그런 말 처음 듣는대. 귀가 빨개졌어.'],['mom','smile','처음 들었구나. 지훈이가 오래 기억하겠다.']],
  common:[['me','smile','{@shadow} {@photo|은} 안 올려서 하트가 0개래. 근데 지훈이는 그게 자기 {@photo} 중에 제일 좋대.']]}},

// ■ Day 3 — 하트 두 개 (2)
{title:'하트 두 개',scene:'jihoon_02',place:'gatesun',at:[1270,740],flag:{H03_keep:{A:1,C:1,D:1}},
 pre:[
  ['nar','','종례가 끝났다. {@teacher|이} 아침에 걷은 {@phone|을} 돌려주셨다.'],
  {pic:'jihoon_02a'},['nar','','{@school_gate} 앞이었다. 지훈이가 기둥에 기대서 {@phone} 화면을 계속 올렸다 내렸다 했다.'],['jihoon','relieved','잠깐! 전학생, 이것 좀 들어 줘! {@shoes} 끈 풀렸어.'],
  {k:'phone',goal:'「{x}」 들어 주기',bag:['phone','umbrella','water_bottle','sticker','pencil']},
  {pic:'jihoon_02a'},
  {"clear":["phone"]},
  ['nar','','지훈이 {@phone|을} 받아 들었다. 화면에 우리 반 사진첩이 떠 있었다. {@photo}마다 하트와 숫자가 붙어 있었다.'],
  {pic:'jihoon_02b'},['jihoon','smile','오케이, 고마워. ……봐 봐. 이거 하트 열다섯 개!'],['nar','','지훈이 셀카였다. 모자를 거꾸로 쓰고, 턱을 내리고, {@eye|을} 크게 떴다. 얼굴이 반짝반짝 매끈했다.'],
  {flag:'H02_up',is:1,lines:[['jihoon','smile','아, 네 {@photo} 올라갔어! 「전학생 등장!」 하트 일곱 개!'],['think','sad','(내 이름 대신 「전학생」이래. 일곱 명이 봤어.)']]},
  {flag:'H02_no',is:1,lines:[['jihoon','smile','네 {@photo|은} 안 올렸어. 안 올린다고 약속했으니까.']]},{flag:'H02_no',is:0,lines:[{flag:'H02_left',is:1,lines:[['jihoon','smile','네 {@photo|은} 안 올렸어. 안 올린다고 약속했으니까.']]}]},
  {flag:'H02_wait',is:1,lines:[['jihoon','smile','네 {@photo|은} 아직 안 올렸어. 보여 주고 물어보기로 했잖아.']]},
  ['jihoon','smile','근데 이거 봐 봐.'],
  {pic:'jihoon_02c'},['nar','','{@cloud} 사진이었다. 전깃줄에 참새 세 마리가 나란히 앉아 있었다. 그 뒤에 물고기처럼 생긴 {@cloud|이} 떠 있었다. 꼬리까지 딱 있었다. 하트는 두 개였다.'],
  ['jihoon','smile','하나는 우리 {@grandma|야}. {@grandma|는} 내가 올리면 무조건 다 눌러. 그러니까 진짜는 한 개.'],
  ['jihoon','smile','아, {@cloud} {@photo|은} 너무 촌스러워. 요즘 누가 {@cloud|을} 찍어. 사진첩에 이런 거 있으면 나까지 촌스러워 보여. 지워야지.'],
  {pic:'jihoon_02'},['nar','','지훈이 엄지가 「삭제」 버튼 쪽으로 쑥 갔다.'],['think','sad','(완전 물고기 {@cloud|이야}. 참새 세 마리가 다 물고기를 쳐다보는데. 이게 왜 촌스러워?)']],
 ask:'뭐라고 할까?',
 choices:[
  {k:'A',text:'「지우지 마. 나 이거 좋아. {@cloud|이} 물고기 같아.」',pts:{jihoon:2},r:[
   {pic:'jihoon_02'},['me','smile','꼬리도 있어. 그리고 참새 세 마리가 다 물고기를 쳐다봐.'],['jihoon','smile','……어? 진짜네. 참새가 다 그쪽 보네. 찍을 땐 몰랐어.'],['jihoon','smile','근데 하트는 두 개잖아.'],
   ['me','smile','하트 누르는 대신 말로 할게. 이거 진짜 좋아.'],['nar','','지훈이가 피식 웃었다. 엄지가 「삭제」 버튼에서 슬쩍 내려왔다.']]},
  {k:'B',text:'「……그래, 지워.」 하고 보고만 있는다.',pts:{jihoon:1},r:[
   {pic:'jihoon_02'},['jihoon','smile','……그치? 하트 적으면 애들이 이상하게 봐.'],['nar','','지훈이가 「삭제」 버튼을 눌렀다. 물고기 {@cloud|이} 뿅 사라졌다.'],
   ['think','sad','(나 그 {@cloud} 진짜 좋았는데. 말 한마디를 못 했어.)']]},
  {k:'C',text:'「진짜 촌스럽다. {@cloud|을} 왜 찍어?」 하고 따라 웃는다.',pts:{jihoon:0},r:[
   {pic:'jihoon_02'},['jihoon','sad','……그치? 나도 알아.'],['nar','','지훈이가 웃었다. 그런데 목소리는 하나도 안 웃었다. 엄지가 「삭제」 버튼 위에서 멈췄다.'],
   ['think','smile','(지훈이가 지우려고 하는데 내가 놀리기까지 했어. 사실 나는 물고기 같아서 좋았는데.)'],['me','sad','잠깐, 미안. 놀리려던 거 아니야. 사실 물고기 같아서 진짜 좋았어.'],['jihoon','sad','……뭐야. 그럼 처음부터 그렇게 말하지.']]},
  {k:'D',text:'「왜 촌스러워? 나는 잘 모르겠어. 어디가?」 하고 묻는다.',pts:{jihoon:2},r:[
   {pic:'jihoon_02'},['jihoon','smile','어디가? ……음. 요즘 애들은 다 셀카만 올려. {@cloud} 이런 건 할머니들이나 찍어.'],['me','surprised','{@grandma|는} 왜 찍어?'],
   ['jihoon','smile','예쁘대. {@cloud}만 보면 맨날 「저거 봐라, 저거 봐라」 해.'],['me','smile','내가 봐도 예쁜데. 완전 물고기 같아.'],['nar','','지훈이가 화면을 가까이 들여다봤다. 그러다 웃음이 터졌다.'],
   ['jihoon','laugh','진짜 물고기다! 꼬리도 딱 있어!']]}],
 post:[
  {pic:'jihoon_02'},
  {only:['A','C','D'],lines:[['jihoon','smile','사진첩에서는 내릴게. 애들이 다 보니까. 대신 {@phone}에는 남겨 둘래. 「안 올린 거」 폴더에.'],['me','surprised','「안 올린 거」 폴더?'],['jihoon','smile','좋은데 안 올리는 거 모아 두는 데야. 아무한테도 안 보여 줬어.']]},
  {only:['B'],lines:[['nar','','사진첩에서 물고기 {@cloud|이} 사라졌다. 하트 두 개도 같이 사라졌다.']]},
  ['nar','','그때 {@school_gate} 위로 {@cloud} 하나가 둥실 지나갔다. 길쭉하고 끝이 동그랬다.'],
  {k:'cloud',goal:'「{x}」 가리키기',bag:['cloud:cloud_long','sun','moon','tree','umbrella']},
  {pic:'jihoon_02'},['me','surprised','지훈아, 저건 뭐 같아?'],['jihoon','smile','……양말. 짝 잃어버린 양말.'],
  {pic:'jihoon_02d'},['nar','','나는 웃음이 빵 터졌다. 정말 한 짝짜리 양말 같았다.'],
  {pic:'jihoon_n_jn02e_cloud'},['nar','','지훈이가 {@phone|을} {@pocket}에 넣고 손가락으로 네모를 만들었다. 찰칵. 소리는 입으로 냈다.'],['jihoon','smile','이건 안 올려. 너만 봤으니까.']],
 eve:{lead:[['me','smile','{m}, 지훈이는 {@photo}마다 하트가 몇 개인지 하나하나 세. {@cloud} {@photo|은} 하트가 두 개래. 하나는 {@grandma|가} 누른 거래. 근데 지훈이는 촌스럽다고 지우려고 했어.'],
   ['mom','smile','{@grandma|는} 그 {@cloud|이} 마음에 드셨나 보다. 그래서 너는 뭐라고 했어?']],
  A:[['me','smile','지우지 말라고 했어. 물고기 같았거든.'],['mom','smile','어디가 좋은지 말해 주니까 지훈이도 다시 봤겠다.']],
  B:[['me','smile','그냥 지우라고 했어. 좋았는데 말을 못 했어.'],['mom','smile','좋았다는 말은 다음에 해도 늦지 않아.']],
  C:[['me','sad','지훈이가 {@cloud} {@photo|을} 지우려는데, 나도 촌스럽다고 따라 웃었어. 그러고 바로 미안하다고, 사실 좋았다고 했어. 그랬더니 지훈이가 안 지웠어.'],
   ['mom','smile','지훈이 말에 맞춰 주고 싶었구나. 그런데 지훈이는 자기가 찍은 {@photo|을} 보고 {@friend}까지 웃으니까 더 지우고 싶었을 거야. 그래도 바로 좋았다고 말해 줘서 {@photo|이} 남았네.']],
  D:[['me','smile','왜 촌스럽냐고 물어봤어. 지훈이가 웃었어.'],['mom','laugh','그 {@cloud|을} 찍은 건 지훈이잖아. 지훈이도 {@cloud|이} 좋은가 보다.']],
  common:[['me','smile','{@school_gate} 위 {@cloud|은} 짝 잃어버린 양말이래.'],['mom','smile','하하, 짝 잃어버린 양말이라니. 엄마도 보고 싶다.']]}},

// ■ Day 4 — 포즈 끝나고 (3)
{title:'포즈 끝나고',scene:'jihoon_n_jn03_one_camera',place:'flowerbed',at:[1270,560],with:[['youngmin',1060,640]],flag:{H04_ask:{B:1,C:1}},
 pre:[
  {pic:'jihoon_03a'},['nar','','점심시간이다. 화단 앞 낮은 담에 지훈이가 앉아 있었다.'],['jihoon','smile','전학생, 이리 와! 오늘은 네가 찍어 봐. 끈은 손목에 딱 두 번 감아. 떨어뜨리면 큰일 난다고 우리 엄마가 그랬어.'],
  {k:'camera',goal:'「{x}」 빌리기',bag:['camera','flower','water_bottle','book','pencil']},
  {pic:'jihoon_03a'},
  {"clear":["camera"]},
  ['nar','','{@camera} 끈을 손목에 두 번 감았다. 지훈이가 위에 있는 동그란 버튼 하나만 콕 짚어 줬다.'],
  ['jihoon','smile','{@sun|가} 등 뒤에 오게 서. 그리고 「하나, 둘」 하고 바로 눌러. 셋까지 세면 다들 {@eye} 감아. 내가 백 번 찍어 봐서 알아.'],['nar','','나는 화단 {@flower|을} 몇 장 찍었다. 화면을 보니 다 흔들려 있었다.'],
  ['jihoon','smile','오케이, 처음엔 다 그래.'],
  {pic:'jihoon_03c'},['nar','','그때 지훈이가 「쉿!」 하고 화단 끝을 가리켰다.'],['nar','','의자에 영민이가 앉아 책을 읽고 있었다. 손가락으로 한 줄씩 짚으며 천천히 읽었다.'],
  ['nar','','{@tree} 사이로 빛이 책 위에 떨어졌다. 꽃잎 하나가 책장에 사뿐 내려앉았다. 영민이가 꽃잎을 보고 아주 작게 웃었다.'],
  {pic:'jihoon_n_jn03_one_camera'},['jihoon','smile','(속삭임) 지금이야! 찍어! 저거 진짜 좋아!'],['think','smile','(진짜 예뻐. 근데 영민이는 우리가 보는 걸 몰라.)'],
  ['nar','','영민이가 책장을 넘기려 했다. 꽃잎이 금방 떨어질 것 같았다.']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'얼른 버튼을 누른다. 놓치면 아까우니까.',pts:{jihoon:0},r:[
   {pic:'jihoon_n_jn03_one_camera'},['nar','','찰칵! 소리가 생각보다 엄청 컸다. 영민이가 깜짝 놀라 고개를 들었다.'],
   {pic:'jihoon_03_A'},['youngmin','smile','……나, 찍었어? 지워 줘. 나 책 읽는 거 찍히는 거 싫어.'],['nar','','영민이 얼굴이 빨개졌다. 나는 얼른 {@photo|을} 지웠다.'],['me','sad','미안. 물어보고 찍을걸.'],
   ['jihoon','sad','아, 미안 미안. 내가 찍으라고 했어. 영민아, 미안해.'],['youngmin','sad','……응. 다음엔 물어봐 줘.']]},
  {k:'B',text:'{@camera|를} 내리고 영민이에게 가서 묻는다. 「영민아, 너 책 읽는 거 찍어도 돼?」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn03_one_camera'},['me','smile','빛이랑 꽃잎이 예뻐서.'],['nar','','영민이가 천천히 생각했다. 나는 가만히 기다렸다.'],['youngmin','smile','……응. 근데 책 표지는 안 나오게.'],
   {pic:'jihoon_03d'},['nar','','그런데 영민이가 갑자기 허리를 쭉 펴고 브이를 했다. 얼굴이 로봇처럼 딱딱했다. 아까 그 웃음은 사라져 버렸다.'],['me','smile','하나, 둘. ……찰칵.']]},
  {k:'C',text:'지훈이에게 작게 묻는다. 「너는 사람 찍기 전에 어떻게 해?」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn03_one_camera'},['jihoon','surprised','어? ……보통은 그냥 찍어. 물어보면 다들 브이만 하거든.'],['me','smile','근데 영민이는 우리가 보는 걸 몰라.'],
   {pic:'jihoon_03_C'},['jihoon','smile','……그럼 같이 가서 물어보자. 사실 나도 잘 안 해 봤어.'],['jihoon','smile','영민아, 우리 {@photo} 연습하는데. 너 찍어도 돼? 싫으면 {@flower}만 찍을게.'],
   ['youngmin','smile','……응. 근데 책 표지는 안 나오게.'],['nar','','영민이가 허리를 쭉 펴고 브이를 했다. 지훈이가 「거봐, 브이 하지?」 하는 얼굴로 어깨를 으쓱했다.'],['me','smile','하나, 둘. ……찰칵.']]},
  {k:'D',text:'물어보기가 어려워서 사람은 안 찍기로 한다. 화단의 노란 {@flower}만 찍는다.',pts:{jihoon:1},r:[
   {pic:'jihoon_03_D'},['jihoon','surprised','어? 영민이 안 찍어? 저기 빛이 진짜 좋은데.'],['me','smile','몰래 찍는 거 같아서. ……물어보는 건 좀 떨려.'],['jihoon','smile','……그건 그렇네.'],
   ['nar','','노란 {@flower} {@photo|은} 예쁘게 나왔다. 그사이 영민이가 책장을 넘겼다. 꽃잎이 바닥에 툭 떨어졌다.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_03_A'}]},
  {only:['B'],lines:[{pic:'jihoon_03d'}]},
  {only:['C'],lines:[{pic:'jihoon_03_C'}]},
  {only:['D'],lines:[{pic:'jihoon_03_D'}]},
  {only:['A','D'],lines:[['jihoon','smile','영민아, 우리 {@photo} 연습하는데. 한 장 찍어도 돼? 싫으면 안 찍을게.']]},
  {only:['A'],lines:[['youngmin','sad','……책은 빼고. 나만 찍으면 괜찮아.']]},
  {only:['A','D'],lines:[['nar','','영민이가 고개를 끄덕이고 허리를 쭉 펴서 브이를 했다. 나는 「하나, 둘」 하고 버튼을 눌렀다.']]},
  ['nar','','브이 {@photo|을} 찍고 나서였다. 영민이 책 위에 꽃잎이 또 하나 떨어졌다.'],['jihoon','sad','봐 봐! 영민아, 꽃잎이 너 따라서 책 읽는다!'],
  {pic:'jihoon_03e'},['nar','','영민이가 푸흡 웃음을 터뜨렸다. 딱딱하던 어깨가 스르르 풀렸다. 처음에 봤던 그 웃음이었다.'],['jihoon','smile','(작게) 지금!'],['me','surprised','영민아, 이것도 찍어도 돼?'],
  ['youngmin','smile','(웃으면서) ……응.'],['nar','','찰칵. 화면을 보여 주니 영민이가 한참 들여다봤다.'],['youngmin','smile','……이건 나 같다.'],
  ['jihoon','smile','봤지? 포즈 끝나고 웃을 때가 진짜야. 물어보고, 기다리면 되네.'],['youngmin','smile','저기 하얀 {@flower}도 찍어 줄래? 나 그 {@flower} 좋아해.'],
  {k:'flower',goal:'「{x}」 찍기',bag:['flower','tree','sand','water_bottle','ball']},
  {pic:'jihoon_03e'},['nar','','하얀 {@flower|을} 찍었다. 이번엔 하나도 안 흔들렸다. 종이 울리기 전에 {@camera|를} 돌려줬다.'],['jihoon','smile','오, 안 흔들렸다! 너 진짜 늘었네.']],
 eve:{lead:[['dad','smile','오늘은 아빠가 일찍 왔어.'],['me','smile','와, {d}다! {d}, 오늘 지훈이가 {@camera|를} 빌려줬어. 처음엔 다 흔들렸어. 화단에서 영민이가 꽃잎 보고 웃는 걸 봤어.'],
   ['dad','smile','예쁜 순간을 봤구나. 그래서 어떻게 했어?']],
  A:[['me','sad','영민이한테 안 묻고 얼른 찍었어. 영민이가 싫대서 바로 지우고 미안하다고 했어.'],
   ['dad','smile','예쁜 순간을 놓치기 싫었구나. 그런데 영민이는 모르는 사이에 찍혀서 깜짝 놀라고 창피했을 거야. 그래도 바로 지우고 사과했으니, 다음엔 먼저 물어보면 되겠다.']],
  B:[['me','laugh','가서 물어봤더니 영민이가 갑자기 브이를 했어.'],['dad','smile','하하, 물어보면 다들 굳어 버리지.']],
  C:[['me','smile','사람 찍기 전에 어떻게 하냐고 지훈이한테 물었더니, 자기도 잘 안 해 봤대. 같이 가서 물어보재.'],['dad','smile','같이 가자고 해 줘서 든든했겠다.']],
  D:[['me','smile','몰래 찍는 거 같아서 {@flower}만 찍었어. 물어보는 건 떨려서 못 했어.'],['dad','smile','몰래 안 찍은 건 영민이를 생각한 거네. 찍고 싶은 마음은 그냥 접었구나. 물어보는 방법도 있어.']],
  common:[['me','smile','지훈이가 그랬어. 포즈 끝나고 웃을 때가 진짜래. 영민이가 「이건 나 같다」 했어.'],['dad','smile','영민이 마음에 드는 {@photo|이} 나왔구나.']]}},

// ■ Day 5 — 눈 감은 사진 (4)
{title:'눈 감은 사진',scene:'jihoon_04',place:'class',at:[1240,290],with:[['jiho',1053,420],['yena',1390,350]],flag:{H05_swap:{A:1},H05_retake:{B:1},H05_keep:{C:1},H05_joke:{D:1}},
 pre:[
  {pic:'jihoon_n_jn04a_yena'},['nar','','쉬는 시간이다. 교실 뒤 게시판 앞에 아이들이 바글바글 모여 있었다.'],['nar','','게시판에는 「이번 주 우리 반」 칸이 있다. {@teacher|이} 사진첩에서 몇 장을 뽑아 붙여 두신다.'],
  ['yena','smile','딴-딴-따라~ 전학생! 너 나왔어!'],
  {k:'photo',goal:'「{x}」 보기',bag:['photo:photo_board','sticker','pencil','notebook','eraser']},
  {pic:'jihoon_n_jn04a_yena'},['nar','','저번 체육 시간 사진이었다. {@ball|을} 놓치고 빵 터진 내 얼굴. {@eye|은} 반쯤 감기고, 입은 엄청 크게 벌어졌다.'],
  {pic:'jihoon_04b'},['jiho','smile','으하하! 전학생 표정 봐! 완전 하마 같다!'],['nar','','아이들 몇 명이 따라 웃었다. 내 얼굴이 확 뜨거워졌다. 귀 끝까지 빨개지는 게 느껴졌다.'],
  ['jihoon','smile','아, 이건 좀……. 너무 이상하게 찍혔어. 내가 점심에 다시 찍어 줄게. 딱 잘 나오게.'],['jihoon','smile','나 같으면 바로 내려. 나는 {@eye} 감은 {@photo|은} 한 장도 안 남겨.'],
  {pic:'jihoon_04'},['think','smile','(다들 이 {@photo} 보고 나를 기억하면 어떡하지. 진짜 촌스러워 보이면 어떡하지.)'],
  ['nar','','그런데 {@photo|을} 다시 보니 그날이 떠올랐다. {@ball|이} 내 머리 위로 슝 넘어가서 웃음이 터졌었다.'],['think','sad','(그땐 진짜 웃겼는데. 근데 지금은 그냥 숨고 싶어.)']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'선생님께 가서 조용히 말한다. 「{@teacher}, 이 {@photo|은} 제가 좀 창피해요. 다른 걸로 바꿔 주실 수 있어요?」',pts:{jihoon:2},r:[
   {pic:'jihoon_04_A'},['nar','','선생님: 「아, 그 체육 시간 {@photo}? 미안해요. 붙이기 전에 물어볼걸.」'],['nar','','{@teacher|이} 바로 {@photo|을} 떼서 나한테 건네주셨다.'],
   ['nar','','선생님: 「이건 네 거예요. 다른 {@photo|을} 붙여도 되고, 안 붙여도 괜찮아요.」'],['jihoon','smile','오, 진짜 바로 떼 주셨네.']]},
  {k:'B',text:'지훈이 말대로 한다. 「응. 점심에 다시 찍어 줘.」',pts:{jihoon:1},r:[
   {pic:'jihoon_04'},['jihoon','smile','오케이! 턱 딱 내리고, {@eye} 크게, 브이!'],
   {pic:'jihoon_04d'},['nar','','지훈이가 그 자리에서 포즈를 보여 줬다. 지훈이 셀카 얼굴이랑 똑같았다.'],['think','smile','(그럼 이 {@photo|은} 없어지는 거지. {@ball} 놓치고 웃던 날도 같이.)']]},
  {k:'C',text:'{@photo|을} 한 번 더 보고 말한다. 「……근데 이거, 나 진짜 웃는 거야. 그냥 둘래.」',pts:{jihoon:2},r:[
   {pic:'jihoon_04'},['me','smile','이날 {@ball|이} 내 머리 위로 넘어갔어. 진짜 웃겼거든.'],['me','smile','그리고 하마라고는 하지 마.'],['jiho','smile','……아. 알았어. 미안.'],
   ['jihoon','surprised','……진짜? 이대로 둔다고?'],['nar','','지훈이가 신기하다는 듯이 나를 보다가, {@photo|을} 다시 들여다봤다.']]},
  {k:'D',text:'지호 {@photo|을} 가리키며 되갚는다. 「너는 이 {@photo}에서 원숭이 같거든!」',pts:{jihoon:0},r:[
   {pic:'jihoon_n_jh04_D_jiho'},['nar','','아이들이 이번엔 지호를 보고 깔깔 웃었다. 지호 얼굴이 금세 빨개졌다.'],['jiho','sad','……야, 그건 아니지.'],
   ['think','smile','(나도 창피해서 숨고 싶었는데. 지호한테 똑같이 했어.)'],['me','sad','미안. 나도 창피해서 그랬어.'],['jiho','sad','나도. 하마라고 먼저 놀려서 미안.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_04_A'}]},
  {only:['B','C','D'],lines:[{pic:'jihoon_04_A'},['nar','','{@teacher|이} 게시판 앞으로 오셨다.'],['nar','','선생님: 「이 {@photo}, 붙이기 전에 못 물어봤네요. 미안해요. 싫으면 언제든 말해요.」']]},
  {only:['A','B'],lines:[['nar','','지호가 쭈뼛쭈뼛 다가왔다.'],['jiho','sad','아까 하마라고 한 거, 미안.']]},
  ['nar','','종이 치기 직전, 지훈이가 내 옆에 서서 {@photo|을} 한참 봤다.'],['jihoon','smile','……근데 있잖아. 이 {@photo}, 웃는 게 진짜다. 다른 애들은 다 「치즈」 얼굴인데.'],
  {pic:'jihoon_04e'},['nar','','정말이었다. 게시판 {@photo|은} 다 똑같은 브이였다. 지훈이 셀카도 있었다. 턱 내리고, {@eye} 크게.'],['me','surprised','네가 웃는 {@photo|은}?'],
  ['jihoon','smile','……없어. 나는 찍는 사람이잖아.'],
  {k:'eye',goal:'「{x}」 가리키기',bag:['eye','nose','ear','hand','foot']},
  {pic:'jihoon_04e'},['nar','','{@photo} 속 내 {@eye|을} 손가락으로 가리켰다. 가까이서 보니 감긴 게 아니었다. 크게 웃느라 반달처럼 휘어 있었다.'],['me','smile','봐 봐. 감은 거 아니야. 웃어서 이렇게 된 거야.'],
  ['jihoon','smile','……진짜 반달이네.'],['jihoon','sad','아, 미안. 아까 바로 내리라고 한 거, 네 {@photo}인데 내가 정할 뻔했다.'],
  {only:['C'],lines:[['nar','','지훈이가 {@pocket}에서 하트 {@sticker|를} 꺼내 내 {@photo} 밑에 꾹 붙였다. 「웃는 건 진짜라서.」']]}],
 eve:{lead:[['me','smile','{m}, 게시판에 내 {@photo|이} 붙었어. {@eye} 반쯤 감고 입 벌린 거. 지호가 하마 같대서 얼굴이 화끈거렸어.'],['mom','smile','창피했겠다. 웃자고 한 말도 듣는 사람은 싫을 수 있지.']],
  A:[['me','smile','선생님께 작게 말했더니 바로 떼 주셨어.'],['mom','smile','{@photo|을} 붙인 분께 말하니까 금방 끝났구나.']],
  B:[['me','smile','지훈이가 다시 찍어 준대. 근데 그 포즈는 내 얼굴 같지 않을 것 같아.'],['mom','smile','웃는 네 얼굴이 제일 너 같은데.']],
  C:[['me','smile','그냥 뒀어. 지호한테 하마라고는 하지 말랬어.'],['mom','smile','{@photo|은} 두고 싫은 말만 따로 말했구나.']],
  D:[['me','sad','하마라는 말에 창피해서, 나도 지호를 원숭이 같다고 놀렸어. 그러고 나서 둘이 서로 미안하다고 했어.'],
   ['mom','smile','놀림을 받아서 얼굴이 뜨거웠구나. 그런데 지호도 똑같이 놀림받으니까 같은 마음이었을 거야. 그래도 서로 사과해서 다행이다. 다음엔 「그 말 싫어」 하고 말로 해 보자.']],
  common:[['me','smile','{m}, 내 {@eye|은} 감은 게 아니었어. 웃어서 반달이 된 거야.'],['mom','smile','엄마도 그 반달 {@eye|이} 제일 너 같아.']]}},

// ■ Day 6 — 교문 앞 할머니 (5)
{title:'교문 앞 할머니',scene:'jihoon_05c',place:'gatesun',at:[1060,520],with:[['jiho',840,530]],taps:{gatesun:[['school_gate',670,800,95],['school_gate',800,750,105],['school_gate',970,690,120],['school_gate',1110,640,105],['school_gate',1245,630,95]]},flag:{H06_pass:{A:1},H06_call:{B:1},H06_greet:{C:1},H06_voice:{D:1}},
 pre:[
  ['nar','','종례가 끝났다. 지훈이, 지호, 나는 나란히 {@school_gate|으로} 걸었다.'],['jihoon','smile','아, 오늘은 {@cloud|이} 하나도 없어. 완전 재미없어.'],['jiho','surprised','{@cloud|이} 대체 왜 재밌어?'],
  ['jihoon','smile','넌 몰라.'],
  {k:'school_gate',goal:'「{x}」 나가기'},
  {pic:'jihoon_05b'},['nar','','{@school_gate} 앞에 꽃무늬 모자를 쓴 {@grandma|가} 바퀴 달린 장바구니를 끌고 서 계셨다. 고소한 냄새가 났다.'],
  {"map":"gatesun_grandma","tap":[["grandma",1210,750,80]]},
  ['nar','','할머니: 「지훈아~! 할매 왔데이~!」'],['nar','','{@school_gate} 앞 아이들이 한꺼번에 돌아봤다.'],['jiho','smile','어, 누구야? 너네 {@grandma|야}? 「왔데이」? 말투 웃기다!'],
  {pic:'jihoon_05c'},['nar','','지훈이 얼굴이 확 빨개졌다.'],['jihoon','sad','……아니. 몰라. 그냥 동네 {@grandma|야}.'],['nar','','지훈이가 {@grandma} 옆을 휙 지나갔다.'],
  ['nar','','할머니: 「지훈아? ……니 와 그라노? ……왜 그러니?」'],
  {pic:'jihoon_05c'},['nar','','{@grandma|가} 흔들던 {@hand|이} 천천히 내려갔다.'],['think','smile','({@cloud} {@photo}에 하트 누르는 그 {@grandma|야}.)'],
  ['think','smile','(지훈이 얼굴이 새빨개. 게시판에 내 {@photo} 붙었을 때 나도 딱 저랬는데.)'],['nar','','할머니: 「니 지훈이 {@friend|가}? ……너 지훈이 친구니?」']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'{@grandma} {@eye|을} 피하고 집 쪽으로 걷는다. 뭐라고 해야 할지 모르겠다.',pts:{jihoon:1},r:[
   {pic:'jihoon_05_A'},['nar','','횡단보도 앞에서 슬쩍 돌아봤다. {@grandma|가} 혼자 장바구니를 끌고 서 계셨다.'],['think','sad','({@grandma|가} 나한테 물어보셨는데. 아무 대답도 못 했어.)'],
   ['nar','','나는 발걸음을 돌려 다시 {@grandma} 쪽으로 걸어갔다.']]},
  {k:'B',text:'지호를 따라 웃으며 「왔데이~」 하고 흉내 낸다.',pts:{jihoon:0},r:[
   {pic:'jihoon_05_B'},['nar','','지호가 더 크게 웃었다. 저 앞에서 걷던 지훈이 어깨가 움찔했다. {@grandma|가} 나를 가만히 바라보셨다.'],
   ['think','smile','({@grandma} 앞에서 {@grandma} 말을 따라 했어. 가슴이 쿵 했어.)'],['me','smile','{@grandma}, 죄송해요. 따라 하면 안 되는데.'],
   ['nar','','{@grandma|가} 잠깐 말이 없으셨다. 장바구니 손잡이를 꼭 쥐셨다.'],['nar','','할머니: 「괜찮다, 괜찮아. 할매 말이 좀 다르제? ……{@grandma} 말이 좀 다르지?」']]},
  {k:'C',text:'할머니께 인사한다. 「안녕하세요. 저 지훈이 친구예요. ……죄송한데 한 번만 다시 말씀해 주실 수 있어요? 잘 못 알아들었어요.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn05_C_walk_away'},['nar','','할머니: 「아이고, 그랬나? 너 지훈이 친구냐고. 할매 말이 좀 다르제? ……{@grandma} 말이 좀 다르지?」'],
   ['me','smile','네. 저 한국말 배우는 중이에요. 말이 다르면 아직 어려워요.'],['nar','','할머니: 「그래, 그래. 할매가 천천히 하꾸마. ……천천히 할게.」'],['jiho','surprised','「하꾸마」는 또 뭐예요?'],
   ['nar','','할머니: 「「할게」 하는 기다. 니도 배워라. ……「할게」라는 말이야. 너도 배워.」'],['nar','','지호가 「하꾸마!」 하고 따라 했다. {@grandma|가} 껄껄 웃으셨다.']]},
  {k:'D',text:'지호에게 말한다. 「웃긴 거 아니야. 나도 한국말 다르게 할 때 있잖아. 그때 웃으면 싫어.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn05_D_walk_away'},['nar','','목소리가 조금 떨렸다. 그래도 {@eye|을} 안 피하고 끝까지 말했다.'],['jiho','smile','……아. 그건 그렇네. 미안.'],
   ['nar','','지호가 할머니께 꾸벅 인사했다. {@grandma|가} 「오야, 오야」 하고 받아 주셨다.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_05_A'}]},
  {only:['B'],lines:[{pic:'jihoon_05_B'}]},
  {only:['C'],lines:[{pic:'jihoon_n_jn05_C_walk_away'}]},
  {only:['A'],lines:[['nar','','지호도 쭈뼛쭈뼛 {@grandma} 쪽으로 따라왔다.']]},
  {only:['A','B','C'],lines:[['jiho','smile','{@grandma}, 아까 말투 웃기다고 한 거 죄송해요.']]},
  {pic:'jihoon_05e'},['nar','','지훈이가 땅만 보며 돌아와, 말없이 장바구니 손잡이를 잡았다.'],['nar','','할머니: 「와, 인자 아는 척하나? ……이제 아는 척하니?」'],
  ['jihoon','smile','……{@grandma}, 크게 부르지 마. 애들 다 보잖아.'],['nar','','할머니: 「할매가 손주 부르는데 작게 부르나. ……{@grandma|가} 손주 부르는데 작게 부르니?」'],
  ['nar','','{@grandma|가} 종이봉투에서 깨강정을 꺼내셨다. 고소한 냄새는 이거였다.'],['nar','','할머니: 「방앗간에서 갓 만든 기다. 하나 무라. ……먹어.」'],
  {k:'grandma',goal:'「{x}」께 인사하기'},
  {pic:'jihoon_05e'},['nar','','두 {@hand|으로} 깨강정을 받고 「고맙습니다」 하고 고개를 숙였다.'],['nar','','지호는 먼저 뛰어갔다. {@grandma|가} 신호등 쪽으로 가시자, 지훈이가 내 옆에 남았다.'],
  ['jihoon','smile','……우리 {@grandma|야}. 시장에서 방앗간 해. 참기름 짜는 데.'],
  {pic:'jihoon_05g'},['nar','','지훈이가 {@phone} {@photo} 한 장을 보여 줬다. 깨 자루 위에서 노란 {@cat|가} 자고, 그 옆에 {@grandma} {@hand|이} 있었다. 주름 많은 {@hand}에 깨가 콕콕 붙어 있었다.'],
  ['me','surprised','이 {@photo}, 진짜 좋다. 사진첩에도 있어?'],['jihoon','smile','없어. 1학년 때 {@grandma|가} {@school_gate}에서 저렇게 부르셨어. 애들이 한 달 내내 「왔데이~」 하고 따라 했어.'],
  ['jihoon','smile','그때부터 {@grandma|가} 학교에 오면 좀…… 나까지 촌스러워 보일까 봐 싫었어.'],['jihoon','sad','아까 모른다고 한 거, {@grandma}한테 진짜 미안해. 내가 잘못했어.'],['me','smile','지훈아, 나는 {@grandma} 말 좋아.'],
  {only:['A'],lines:[['me','smile','나도 {@grandma} 질문에 대답을 못 했어.']]},
  {only:['B'],lines:[['me','sad','나도 따라 했어. 미안.'],['jihoon','sad','……응. 그래도 {@grandma}한테 사과한 거 봤어.']]},
  {only:['C'],lines:[['jihoon','smile','{@grandma|가} 너 좋아했어. 천천히 하꾸마, 하고.']]},
  {only:['D'],lines:[['jihoon','smile','지호한테 한 말, 들었어. ……고마워.']]},
  ['jihoon','smile','애들한테는 방앗간 얘기 하지 마.'],['me','smile','응. 그건 네 얘기니까.'],
  {pic:'jihoon_05h'},['nar','','신호가 바뀌었다. 지훈이가 장바구니를 끌고 {@grandma|와} 횡단보도를 건넜다.']],
 eve:{lead:[['me','smile','{m}, {@school_gate} 앞에서 지훈이 {@grandma|가} 「왔데이~」 하고 부르셨어. 지호가 말투 웃기다니까 지훈이가 모르는 {@grandma|라고} 했어.'],
   ['mom','smile','{@grandma} 말은 사투리야. 사는 곳마다 말이 조금씩 달라. 틀린 말이 아니라 다른 말이야.']],
  A:[['me','smile','뭐라고 할지 몰라서 그냥 걸었어. 그러다 다시 갔어.'],['mom','smile','갑자기 그러면 몸이 굳지. 그래도 다시 갔구나.']],
  B:[['me','smile','지호랑 같이 웃으면서 {@grandma} 말투를 따라 했어. 그러고 바로 할머니께 죄송하다고 했어.'],
   ['mom','sad','옆에서 웃으니까 따라 하게 됐구나. 그런데 {@grandma|는} 손주를 부른 건데 그 말을 흉내 내면 속상하셨을 거야. 그래도 바로 죄송하다고 해서 다행이야.']],
  C:[['me','smile','못 알아들어서 다시 말해 달라고 했어. 「하꾸마」는 「할게」래.'],['mom','smile','엄마도 하나 배웠네.']],
  D:[['me','smile','지호한테 웃긴 거 아니라고 했어. 목소리가 떨렸어.'],['mom','smile','떨리는데도 끝까지 말했구나.']],
  common:[['me','smile','지훈이가 {@grandma} {@hand} {@photo|을} 보여 줬어. 깨가 묻은 {@hand}인데 진짜 예뻤어.'],['mom','smile','{@hand|을} 예쁘게 보는 친구구나. 엄마도 그 {@photo} 보고 싶다.']]}},

// ■ Day 7 — 형 점퍼 (6)
{title:'형 점퍼',scene:'jihoon_n_jn06_black_bag',place:'hall',at:[1130,600],
 pre:[
  {pic:'jihoon_06a'},['nar','','점심시간이다. 1층 현관으로 내려왔다. 유리문 밖에서 바람이 쌩쌩 불었다.'],['nar','','선생님: 「(지나가시며) 오늘 바람이 아주 차요. 나갈 사람은 겉옷 꼭 입어요.」'],
  {k:'shoes',goal:'「{x}」 갈아 신기',bag:['shoes','umbrella','sock','pocket','hand']},
  {pic:'jihoon_06a'},['nar','','실내화를 넣고 운동화를 꺼내 신었다.'],
  {pic:'jihoon_06b'},['nar','','신발장 앞에 지훈이가 서 있었다. 반팔만 입고, {@hand}에는 커다란 초록 점퍼를 꾹 구겨 들고 있었다. 색이 바래고 소매 끝이 닳아 있었다. 안쪽 이름표에 글씨가 보였다. 「배지성」.'],
  ['jihoon','smile','우리 형 거야. 우리 아빠가 오늘 춥다고 꼭 입으래.'],['jihoon','smile','근데 이거 입으면 {@photo}에 완전 촌스럽게 나와. 색 봐 봐. 딱 할아버지 옷 같아.'],
  {pic:'jihoon_n_jn06_black_bag'},['nar','','지훈이가 점퍼를 신발장 맨 위 칸에 올려 두고 유리문을 밀었다. 차가운 바람이 훅 들어왔다. 지훈이 팔에 닭살이 오돌토돌 돋았다.'],
  ['jihoon','smile','으, 춥다! ……괜찮아. 뛰면 금방 따뜻해져.'],['think','smile','(하나도 안 괜찮아 보여. 그리고 저 점퍼…… {@pocket|가} 엄청 많아.)']],
 ask:'뭐라고 할까?',
 choices:[
  {k:'A',text:'내가 본 대로 말한다. 「근데 그 점퍼, {@pocket} 진짜 많다. {@camera} 넣기 딱 좋겠다.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn06c_pocket'},['nar','','지훈이가 점퍼를 다시 꺼내 안쪽 {@pocket|를} 열었다. {@camera|가} 쏙 들어갔다.'],['jihoon','smile','……어? 진짜 딱 맞네!'],
   ['nar','','지훈이가 점퍼를 쓱 걸쳤다. 소매가 손등까지 내려왔다.'],['jihoon','smile','근데 색은 그래도 할아버지 같아.'],['me','smile','응. 색은 좀 할아버지 같아.'],['jihoon','laugh','하하, 너도 그렇게 보이지!']]},
  {k:'B',text:'「안 입으면 감기 걸려. 콧물 나면 {@photo|이} 더 이상하게 나와.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn06_black_bag'},['me','smile','콧물 {@photo}. 하트 0개.'],['nar','','지훈이가 풉 웃다가 진짜로 코를 훌쩍였다. 둘 다 웃음이 빵 터졌다.'],
   {pic:'jihoon_06_B'},['jihoon','smile','아, 진짜 나왔어! 오케이, 입을게. 근데 이 모습은 절대 찍지 마.'],['me','smile','안 찍어. 찍고 싶으면 먼저 물어볼게.'],['nar','','지훈이가 신발장에서 점퍼를 꺼내 입었다.']]},
  {k:'C',text:'내 겉옷을 벗어 내민다. 「내 거 빌려줄게. 나는 조금만 있다 들어갈게.」',pts:{jihoon:1},r:[
   {pic:'jihoon_n_jn06C_cream_jacket'},['nar','','지훈이가 내 겉옷을 입었다. 밖에 나가자마자 내 {@hand|이} 얼음처럼 차가워졌다. 이가 딱딱 부딪혔다.'],['think','sad','(나 너무 춥다. 지훈이 점퍼는 신발장에 그대로 있는데.)'],
   ['jihoon','smile','야, 너 입술 파래! 빨리 이거 입어. 나 내 거 입을게.']]},
  {k:'D',text:'이름표를 읽으며 놀린다. 「배지성 할아버지 옷이다~!」',pts:{jihoon:0},r:[
   {pic:'jihoon_06b'},['nar','','신발장 앞 아이들이 한꺼번에 돌아봤다. 지훈이가 점퍼가 든 신발장 칸을 얼른 몸으로 가렸다.'],['jihoon','sad','……우리 형 거라고.'],
   ['think','smile','(지훈이가 먼저 할아버지 옷이라고 했지만, 남이 크게 말하는 건 다르구나.)'],['me','sad','미안. 장난으로 했는데, 놀린 거 맞아.'],['jihoon','sad','……나도 먼저 할아버지 옷이라고 했으니까. 그냥 입을래. 추워.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_n_jn06c_pocket'}]},
  {only:['B'],lines:[{pic:'jihoon_06_B'}]},
  {only:['C'],lines:[{pic:'jihoon_n_jn06C_cream_jacket'}]},
  {only:['D'],lines:[{pic:'jihoon_06_D'},['nar','','지훈이가 점퍼를 입고 유리문을 열었다. 소매가 손등까지 내려왔다.']]},
  {only:['C'],lines:[['nar','','지훈이가 현관으로 뛰어 들어가 신발장에서 점퍼를 꺼내 입었다.']]},
  {only:['B','C','D'],lines:[['nar','','지훈이가 {@camera|를} 안쪽 {@pocket}에 쏙 넣었다.']]},
  ['nar','','지훈이가 점퍼 팔에 달린 작은 {@pocket|를} 만졌다.'],['jihoon','surprised','어? 잠깐! 여기 뭐가 들어 있어. 지퍼가 뻑뻑해서 안 열려. 좀 열어 줘.'],
  {k:'pocket',goal:'「{x}」 열기',bag:['pocket:pocket_jumper5','camera','umbrella','shoes','sticker']},
  {only:['A'],lines:[{pic:'jihoon_n_jn06c_pocket'}]},
  {only:['B'],lines:[{pic:'jihoon_06_B'}]},
  {only:['C'],lines:[{pic:'jihoon_n_jn06C_cream_jacket'}]},
  {only:['D'],lines:[{pic:'jihoon_06_D'}]},
  ['nar','','팔 {@pocket} 지퍼를 끝까지 쭉 열었다. 작게 접힌 종이가 나왔다. 모서리가 낡은 종이였다.'],['nar','','「지훈이 줌. {@pocket} 다섯 개. 따뜻함 약속. 촌스러움도 약속. — 형」'],
  {pic:'jihoon_06e'},['nar','','지훈이가 쪽지를 한참 들여다봤다. 입꼬리가 슬쩍 올라가더니, {@eye}까지 활짝 웃었다.'],['jihoon','laugh','형이 몰래 넣어 놨나 봐. 촌스러움도 약속이래. 형도 다 알았네.'],
  ['me','smile','{@pocket} 다섯 개도 딱 맞아.'],['nar','','지훈이가 쪽지를 다시 넣고 지퍼를 끝까지 꼭 잠갔다.'],['jihoon','smile','이건 {@photo} 안 찍을래. 그냥 여기 둘래.'],
  ['think','smile','(촌스러워 보이는 점퍼 안에 이런 보물이 들어 있었구나.)']],
 eve:{lead:[['me','smile','{m}, 바람 부는데 지훈이가 형 점퍼를 안 입으려고 했어. {@photo}에 촌스럽게 나온대.'],['mom','smile','추운 날엔 따뜻한 게 먼저지. 그래서 어떻게 됐어?']],
  A:[['me','smile','{@pocket|가} 많다고 했더니 {@camera|를} 넣고 입었어.'],['mom','smile','네가 본 걸 그대로 말해 줬구나.']],
  B:[['me','smile','콧물 {@photo|은} 하트 0개라고 했어. 진짜 콧물이 나왔어.'],['mom','smile','하하, 콧물이 대답했네.']],
  C:[['me','smile','내 겉옷을 빌려줬는데 내가 추워서 다시 바꿨어. 지훈이 점퍼는 신발장에 그대로 있었거든.'],['mom','smile','너도 추웠구나. 지훈이한테도 입을 점퍼가 있었네.']],
  D:[['me','sad','지훈이가 먼저 할아버지 옷 같다고 했는데, 내가 이름표를 읽으며 크게 놀렸어. 그러고 나서 미안하다고 했더니, 지훈이가 그냥 입는댔어.'],
   ['mom','smile','지훈이가 먼저 한 말이라 괜찮은 줄 알았구나. 그런데 형이 준 옷을 애들 앞에서 크게 놀리면 지훈이는 창피했을 거야. 그래도 바로 사과해서 지훈이도 점퍼를 입을 수 있었네.']],
  common:[['me','laugh','점퍼 {@pocket}에 형 쪽지가 있었어. 「촌스러움도 약속.」 지훈이가 {@eye}까지 웃었어.'],['mom','smile','형은 촌스러운 것도 알고 줬구나.']]}},

// ■ Day 8 — 꽥이 (7)
{title:'꽥이',scene:'jihoon_07',place:'class',at:[900,600],with:[['jiho',620,480],['yena',1070,620]],flag:{H08_duck:{B:1,C:1,D:1}},
 pre:[
  ['nar','','쉬는 시간이다. 물통을 꺼내려고 {@bag|을} 열었다.'],
  {k:'bag',goal:'「{x}」 열기',bag:['bag','textbook','eraser','umbrella','notebook']},
  {pic:'jihoon_07a'},['nar','','{@bag} 지퍼에 노란 오리 {@doll|이} 대롱대롱 달려 있다. 배를 누르면 꽥 소리가 난다.'],
  ['nar','','지훈이가 제일 먼저 달고 왔다. 그러자 반 아이들 절반이 똑같은 걸 달았다. 나도 문구점에서 사서 {@name|을} 지었다. 꽥이.'],
  {pic:'jihoon_n_jn07b_brown_bag'},['jihoon','smile','어? 잠깐! 너 아직도 그거 달고 있어? 그거 이제 완전 촌스러워. 옆 반은 벌써 다 뺐대.'],['nar','','지훈이 {@bag} 지퍼에는 아무것도 없었다.'],
  ['jiho','smile','헉, 진짜? 나 산 지 얼마 안 됐는데!'],
  {pic:'jihoon_07c'},['nar','','지호가 얼른 오리를 떼서 서랍에 쑥 넣었다. 예나도, 다른 아이들도 하나둘 뗐다. 교실 여기저기서 억울한 꽥 소리가 났다.'],
  {pic:'jihoon_07'},['think','surprised','(나는 꽥이 좋은데. 나만 달고 있으면 나만 촌스러워 보이는 걸까?)'],['nar','','얼굴이 조금 뜨거워졌다. {@hand|이} 슬금슬금 꽥이 쪽으로 갔다.'],
  {flag:'H05_keep',is:1,lines:[['think','smile','(게시판 {@photo|은} 그냥 뒀지. 그때는 내가 좋았으니까.)']]},
  {flag:'H05_swap',is:1,lines:[['think','surprised','(게시판 {@photo|은} 내가 싫어서 떼어 달라고 했지. 이건…… 내가 정말 싫은 건가?)']]}],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'슬쩍 떼어 {@bag} 안에 넣는다.',pts:{jihoon:1},r:[
   {pic:'jihoon_07_A'},['nar','','꽥이가 {@bag} 안에서 작게 꽥 울었다.'],['jihoon','smile','오케이, 그치? 잘 생각했어.'],['think','smile','(이제 아무도 안 쳐다봐. 근데 나 꽥이 싫어진 거 아닌데.)']]},
  {k:'B',text:'「나는 이거 좋아서 단 거야. 계속 달래.」',pts:{jihoon:2},r:[
   {pic:'jihoon_07'},['nar','','목소리는 작았지만 끝까지 말했다. 나는 꽥이를 한 번 꾹 눌렀다. 꽥!'],['me','smile','꽥이는 내 거야.'],['jiho','laugh','꽥이? {@name}도 지어 줬어?'],
   {pic:'jihoon_n_jn07Bx_drawer_bag'},['nar','','지호가 서랍에서 자기 오리를 꺼내 눌렀다. 꽥. 그리고 다시 {@bag}에 달았다.'],['jiho','smile','……나도 {@name} 지을래!']]},
  {k:'C',text:'지호를 놀린다. 「지호는 산 지 얼마 안 됐대! 벌써 촌스러워졌네~」',pts:{jihoon:0},r:[
   {pic:'jihoon_07'},['nar','','아이들 몇 명이 따라 웃었다. 지호가 오리를 서랍 깊이 꾹 밀어 넣었다.'],
   {pic:'jihoon_n_jh07C_jiho_drawer'},['jiho','smile','……나도 몰랐단 말이야.'],['think','smile','(나도 떼려고 했으면서. 창피한 걸 지호한테 다 미뤘어.)'],['me','sad','미안, 지호야. 나도 똑같은데 너만 놀렸어.'],
   ['jiho','sad','……응. 너는 그거 계속 달 거야?'],['me','smile','응. 나는 꽥이 좋아.']]},
  {k:'D',text:'지훈이에게 묻는다. 「너는 오리 싫어졌어? 아니면 애들이 안 해서 뺀 거야?」',pts:{jihoon:2},r:[
   {pic:'jihoon_07'},['jihoon','smile','……어? ……싫어진 건 아니고.'],
   {pic:'jihoon_07d'},['nar','','지훈이가 바지 {@pocket}에서 노란 오리를 쓱 꺼냈다. 꼬리가 닳아 있었다. 반에서 제일 많이 누른 오리 같았다.'],['jihoon','smile','{@pocket}에 넣고 다녀. {@bag}에 달면 촌스러워 보이니까.'],
   ['me','smile','나는 꽥이 계속 달래. 좋으니까. 네 거는 {@name} 있어?'],['jihoon','smile','……없어. {@name} 지으면 못 버리잖아.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_07_A'}]},
  {only:['B'],lines:[{pic:'jihoon_n_jn07Bx_drawer_bag'}]},
  {only:['C'],lines:[{pic:'jihoon_n_jh07C_jiho_drawer'}]},
  {only:['D'],lines:[{pic:'jihoon_07d'}]},
  ['nar','','딩동댕. 수업 시작 종이 울렸다. 지훈이가 자리로 가다가 슬쩍 돌아봤다.'],
  {only:['A','B','C'],lines:[['jihoon','smile','(작게) ……나도 사실 아직 있어. {@pocket}에.'],['nar','','지훈이가 꼬리 닳은 오리를 살짝 보여 줬다.']]},
  {only:['D'],lines:[['nar','','지훈이가 {@pocket} 속 오리를 나한테만 보이게 살짝 흔들었다.']]},
  ['jihoon','sad','아, 미안. 아까 촌스럽다고 한 거, 네 오리인데 내가 괜히 말했다.'],
  {k:'doll',goal:'「{x}」 누르기',bag:['doll','pencil','eraser','water_bottle','pcase']},
  {only:['A'],lines:[{pic:'jihoon_07_A'}]},
  {only:['B'],lines:[{pic:'jihoon_n_jn07Bx_drawer_bag'}]},
  {only:['C'],lines:[{pic:'jihoon_n_jh07C_jiho_drawer'}]},
  {only:['D'],lines:[{pic:'jihoon_07d'}]},
  {only:['A'],lines:[['nar','','{@bag} 천 너머로 꽥이를 꾹 눌렀다.']]},
  ['nar','','꽥! {@teacher|이} 칠판 앞에서 돌아보셨다.'],['nar','','선생님: 「어? 누가 교실에서 오리 키워요?」'],
  ['nar','','그러자 교실 여기저기서 꽥, 꽥, 꽥 대답이 터져 나왔다. 서랍 속 오리들이었다. 지훈이 {@pocket}에서도 작게 하나.'],['think','smile','(다들 서랍에 숨겨 놓고도 오리를 누르고 싶었구나.)'],
  ['nar','','선생님: 「(웃으며) 오리들, 수업 시간엔 조용히. 쉬는 시간에 만나요.」']],
 eve:{lead:[['dad','smile','오늘은 아빠가 일찍 왔어.'],['me','smile','와, {d}다! {d}, 지훈이가 오리 고리는 이제 촌스럽대. 그래서 애들이 다 뗐어. 처음 달고 온 것도 지훈이인데.'],
   ['dad','smile','하하, 유행은 빨리 바뀌지. 너는 꽥이를 어떻게 했어?']],
  A:[['me','smile','나도 {@bag} 안에 넣었어. 근데 꽥이가 답답해 보였어.'],['dad','smile','꽥이는 네가 다시 달고 싶을 때 달면 돼.']],
  B:[['me','smile','좋아서 단 거라고 했어. 지호도 다시 달았어.'],['dad','smile','네 말을 듣고 지호도 마음을 정했구나.']],
  C:[['me','sad','나도 꽥이를 떼려고 했는데, 지호만 산 지 얼마 안 됐다고 놀렸어. 그러고 나서 지호한테 미안하다고, 나도 똑같다고 했어.'],
   ['dad','sad','너도 촌스러워 보일까 봐 마음이 불편했구나. 그런데 지호는 사자마자 놀림까지 받아서 더 속상했을 거야. 그래도 너도 똑같다고 말하고 사과해서 다행이야.']],
  D:[['me','sad','나는 꽥이 계속 달기로 했어. 지훈이한테 물어봤더니 지훈이도 오리 싫어진 거 아니래. {@pocket}에 넣고 다녀.'],['dad','smile','물어보니까 지훈이 마음을 알았구나.']],
  common:[['me','smile','{@teacher|이} 누가 오리 키우냐고 하시니까 서랍마다 꽥꽥 소리가 났어.'],['dad','smile','하하, 다들 아직 좋아했네.']]}},

// ■ Day 9 — 치즈 말고 (8)
{title:'치즈 말고',scene:'jihoon_08',place:'field',at:[1040,560],with:[['youngmin',1190,600],['jiho',1070,720],['junho',1330,700],['yena',910,690],['haram',1360,500]],friend:'youngmin',
 pre:[
  {pic:'jihoon_08a'},['nar','','점심시간이다. 모래밭에 지호, 준호, 예나, 하람, 영민, 그리고 내가 모였다.'],['nar','','{@teacher|이} 지훈이에게 부탁하셨다. 사진첩에 올릴 「우리 반 점심」 {@photo|을} 한 장 찍어 달라고.'],
  ['jihoon','smile','잠깐! 다들 {@friend} 옆에 딱 붙어! 더 가까이!'],
  {k:'friend',goal:'「{x}」 옆에 서기'},
  {pic:'jihoon_08a'},['nar','','나는 영민이 옆에 바짝 섰다.'],['jihoon','smile','하나, 둘, 치즈! ……아, 지호 {@eye} 감았어! 다시!'],
  ['jihoon','smile','예나, 앞머리 날렸어! 다시! ……준호, 축구공 보지 말고 턱 내려! 다시!'],
  {pic:'jihoon_n_jn08b_ym_jiho'},['nar','','벌써 열한 번째였다. {@sun|가} 쨍쨍 뜨거웠다. 다들 웃는 입이 돌처럼 굳어 버렸다.'],['jiho','smile','야, 아직이야? 축구 언제 해!'],
  ['yena','smile','볼 너무 아파…… 딴-딴-따라~ 노래도 안 나와.'],['nar','','영민이가 억지로 웃어 보려고 애썼다. 입꼬리가 파르르 떨렸다.'],['jihoon','smile','영민아, 자연스럽게! 다시!'],
  {pic:'jihoon_08'},['think','smile','(다들 지쳤어. 지난번에 지훈이가 포즈 끝나고 웃을 때가 진짜라고 했잖아. 근데 지금은 포즈만 열한 번이야.)'],['jihoon','smile','한 번만 더! 이번엔 진짜 마지막!']],
 ask:'뭐라고 할까?',
 choices:[
  {k:'A',text:'「지훈아, 다들 힘들어. 이번만 찍고 진짜 끝내자. 잘 안 나와도 그걸로 하자.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn08A_ym_jiho'},['jihoon','smile','근데 아직 잘 안 나왔단 말이야.'],['me','sad','영민이 볼 떨려. 예나는 노래도 안 나온대.'],['nar','','지훈이가 화면에서 {@eye|을} 떼고 우리 얼굴을 하나씩 봤다.'],
   ['jihoon','smile','……오케이, 알았어. 마지막. 진짜로.']]},
  {k:'B',text:'영민이에게 짜증을 낸다. 「영민아, 제대로 좀 웃어! 너 때문에 또 찍잖아.」',pts:{jihoon:0},r:[
   {pic:'jihoon_n_jn08_B_branch_ym_jiho'},['nar','','영민이 얼굴이 확 빨개졌다. 고개를 푹 숙였다.'],['think','smile','(덥고 지쳐서 영민이한테 화풀이를 했어. 영민이 때문이 아닌데.)'],
   ['me','sad','미안, 영민아. 너 때문 아니야.'],['jihoon','sad','아니야, 미안 미안. 내가 계속 「다시」 해서 그래.'],['youngmin','sad','……응. 나 웃는 거 원래 잘 안 돼.']]},
  {k:'C',text:'「포즈 하지 말고 그냥 놀 때 찍으면 안 돼? 네가 그랬잖아. 포즈 끝나고 웃을 때가 진짜라고.」',pts:{jihoon:2},r:[
   {pic:'jihoon_08'},['jihoon','surprised','……단체 {@photo|은} 달라. 얼굴이 다 나와야 돼.'],['me','surprised','그럼 애들한테 물어보자. 얘들아, 그냥 놀 때 찍어도 돼?'],
   {pic:'jihoon_n_jn08C_ym_jiho'},['jiho','smile','응! 대신 {@ball} 차면서!'],['nar','','다들 고개를 끄덕였다. 영민이가 제일 크게 끄덕였다.'],['jihoon','surprised','……오케이. 놀아. 내가 알아서 찍을게.']]},
  {k:'D',text:'「너무 힘들어. 나는 좀 쉬었다 할래.」 하고 혼자 빠져 축구 하러 간다.',pts:{jihoon:0},r:[
   {pic:'jihoon_n_jn08_D_branch_ym_jiho'},['nar','','지호와 준호도 신나서 따라 나왔다. {@photo} 줄이 금방 반으로 줄었다.'],['jihoon','smile','야, 아직 안 끝났는데!'],
   ['think','smile','(나는 편해졌어. 근데 지훈이는 혼자 다 해야 돼.)']]}],
 post:[
  {only:['A','B','C'],lines:[{pic:'jihoon_n_jn08c_friends_laugh'}]},
  {only:['D'],lines:[{pic:'jihoon_n_jn08c_friends_laugh'}]},
  ['nar','','바로 그때였다. 지훈이가 한 발 뒤로 물러서다가 모래밭 턱에 발이 턱 걸렸다.'],['jihoon','smile','어, 어, 어—! 쿵!'],
  ['nar','','지훈이가 모래밭에 엉덩방아를 찧었다. {@camera|는} 손목 끈 덕분에 안 떨어졌다. 대신 넘어지면서 버튼이 눌렸다. 찰칵!'],
  {only:['D'],lines:[['nar','','축구하러 가던 우리도 그 소리에 깜짝 놀라 돌아봤다.']]},
  ['nar','','다들 웃음이 빵 터졌다. 영민이도 소리 내서 웃었다.'],['me','surprised','괜찮아? 다친 데 없어?'],['jihoon','smile','엉덩이만 좀 얼얼해. ……괜찮아.'],
  {pic:'jihoon_08e'},['nar','','지훈이가 {@camera} 화면을 봤다. {@photo|은} 흔들리고 비스듬했다. 하늘이 반이었다. 그런데 {@photo} 속 아이들은 하나같이 활짝 웃고 있었다.'],
  ['jihoon','smile','……아, 흔들렸어. 이건 지워야…….'],
  {k:'sand',goal:'「{x}」 털어 줄까 묻기',bag:['sand','ball','flag','water_bottle','umbrella']},
  {pic:'jihoon_08e'},
  {"clear":["sand"]},
  ['me','surprised','{@sand} 털어 줄까?'],['jihoon','smile','응. 등 좀 털어 줘.'],['nar','','지훈이 등과 바지에 묻은 {@sand|를} 탁탁 털어 주었다.'],['yena','smile','지우지 마! 그거 보여 줘!'],
  ['youngmin','smile','……나 웃는다.'],['think','smile','(흔들렸는데 다 진짜로 웃어. 그리고 지훈이는 이 {@photo}에도 없어. 찍는 사람이니까.)'],
  ['jihoon','surprised','……이거 {@teacher}한테 보내도 돼? 다들 괜찮아?'],['nar','','예나가 「응!」 하고 외쳤다. 영민이가 고개를 끄덕였다.'],
  ['jihoon','smile','오케이! 그럼 둘 다 보낼게. 치즈 {@photo|이랑} 이거. {@teacher|이} 고르시라고.'],['jihoon','sad','아, 미안 미안. 열한 번이나 다시 해서 미안해. 다들 힘들었지?']],
 eve:{lead:[['me','smile','{m}, 지훈이가 단체 {@photo|을} 찍는데 「다시!」를 열한 번 했어. 다들 볼이 아팠어.'],['mom','smile','열한 번이나? 찍는 사람도 찍히는 사람도 힘들었겠다.']],
  A:[['me','smile','이번만 찍고 끝내자고 했어. 지훈이가 우리 얼굴을 봤어.'],['mom','smile','지훈이가 화면 말고 너희를 본 거구나.']],
  B:[['me','sad','덥고 지쳐서 영민이한테 「너 때문에 또 찍잖아」 하고 짜증 냈어. 그러고 바로 미안하다고, 너 때문 아니라고 했어.'],
   ['mom','smile','열한 번이나 찍어서 많이 지쳤구나. 그런데 영민이는 웃으려고 애쓰고 있었는데, 자기 탓이라는 말을 들으니까 더 웃기 어려웠을 거야. 그래도 영민이 때문이 아니라고 바로 말해 줘서 다행이다.']],
  C:[['me','smile','지훈이가 전에 그랬거든. 포즈 끝나고 웃을 때가 진짜라고. 그래서 그냥 놀 때 찍자고 했어.'],['mom','smile','지훈이 말을 기억했구나.']],
  D:[['me','relieved','나는 힘들다고 하고 혼자 축구 하러 갔어. 지훈이 혼자 남았어.'],['mom','smile','열한 번이면 힘들지. 그런데 혼자 빠지면 지훈이 혼자 다 해야 하잖아.']],
  common:[['me','laugh','지훈이가 엉덩방아 찧을 때 찍힌 {@photo|은} 비스듬한데 다 웃고 있어. 근데 지훈이는 {@photo}에 없어.'],['mom','smile','찍는 사람은 늘 {@photo} 밖에 있구나.']]}},

// ■ Day 10 — 찍혀 버린 사진 (9)
{title:'찍혀 버린 사진',scene:'jihoon_09',place:'flowerbed',at:[1240,470],taps:{flowerbed:[['tree',1410,160,95]]},flag:{H10_del:{A:1},H10_kept:{B:1},H10_himself:{C:1,D:1}},
 pre:[
  {pic:'jihoon_09a'},['nar','','점심시간이다. 화단 뒤 큰 {@tree} 밑에서 지훈이가 손짓하며 나를 불렀다.'],['jihoon','smile','오늘도 네가 찍어 봐! 저 위에 까치집 있어. 진짜 새집이야!'],
  ['nar','','나는 {@camera} 끈을 손목에 두 번 감았다.'],
  {k:'tree',goal:'「{x}」 올려다보기'},
  {pic:'jihoon_09b'},['nar','','높은 가지 사이에 나뭇가지로 엮은 동그란 까치집이 보였다.'],
  {pic:'jihoon_09c'},['nar','','바람이 훅 불어 민들레 씨가 하얗게 날아올랐다. 옆에서 지훈이가 「에, 에, 에—」 했다. 바로 그 순간 내가 버튼을 눌러 버렸다. 찰칵!'],['jihoon','smile','에취!'],
  ['nar','','화면을 들여다봤다. 까치집이 딱 나왔다. 그런데 {@photo} 구석에 지훈이가 함께 찍혀 있었다.'],['nar','','재채기하는 얼굴이었다. {@eye|은} 꾹 감기고 입은 삐뚤어졌다. 머리 위로 민들레 씨가 햇빛에 반짝반짝 날렸다.'],
  ['think','smile','(일부러 찍은 건 아닌데. 근데…… 이거 진짜 좋다. 셀카 얼굴이 아니야. 그냥 지훈이야.)'],
  {pic:'jihoon_09d'},['jihoon','sad','뭐 찍었어? 봐 봐. ……잠깐! 야! 당장 지워! 그거 진짜 이상해! 재채기잖아!'],['jihoon','smile','나 이런 {@photo|은} 한 장도 안 남긴단 말이야!'],
  {pic:'jihoon_09'},
  {flag:'H04_ask',is:1,lines:[['think','smile','(영민이 찍을 때는 물어보고 찍었는데. 이번엔 물어볼 틈도 없었어.)']]}],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'「알았어. 지울게.」 지훈이가 보는 앞에서 바로 지운다.',pts:{jihoon:2},r:[
   {pic:'jihoon_09_A'},['me','smile','지웠어. 봐 봐.'],['nar','','지훈이 얼굴이 천천히 원래대로 돌아왔다.'],['me','smile','근데 하나만 말해도 돼? 민들레 씨가 반짝여서 진짜 좋았어.'],
   ['jihoon','surprised','……재채기가?'],['me','smile','응. 재채기가.']]},
  {k:'B',text:'「알았어. 네 얼굴이니까 네가 지워.」 {@camera|를} 지훈이 쪽으로 내민다.',pts:{jihoon:2},r:[
   {pic:'jihoon_09_B'},['nar','','지훈이가 「삭제」 버튼 위에 엄지를 올렸다가 딱 멈췄다.'],['jihoon','smile','……어? 이거 나야? 민들레 씨 반짝이는 건 좀 괜찮네.'],
   ['jihoon','smile','……몰라. 그냥 둘래. 아무 데도 안 올리면 되잖아.'],['me','smile','응. 안 올려. 네가 정한 거야.']]},
  {k:'C',text:'「어…… 이거 꼭 지워야 돼?」 하고 머뭇거린다.',pts:{jihoon:1},r:[
   {pic:'jihoon_09_C'},['jihoon','smile','응. 꼭.'],['nar','','내가 머뭇거리는 사이에 지훈이가 버튼을 눌러 직접 지워 버렸다.'],['think','smile','(찍힌 건 지훈이야. 망설이지 말고 바로 지워 줄걸.)']]},
  {k:'D',text:'「괜찮아, 완전 웃기잖아!」 하고 깔깔 웃는다.',pts:{jihoon:0},r:[
   {pic:'jihoon_09_D'},['jihoon','sad','안 괜찮거든! ……남이 웃기다고 하면, 그게 제일 싫어.'],['nar','','지훈이가 버튼을 눌러 직접 지워 버렸다.'],['me','sad','미안. 같이 웃자고 한 건데, 놀리는 것처럼 됐어.'],
   ['jihoon','sad','……알아. 그래도 싫었어.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_09_A'}]},
  {only:['B'],lines:[{pic:'jihoon_09_B'}]},
  {only:['C'],lines:[{pic:'jihoon_09_C'}]},
  {only:['D'],lines:[{pic:'jihoon_09_D'}]},
  ['nar','','지훈이가 {@tree} 밑에 풀썩 앉았다. 나도 옆에 나란히 앉았다.'],['jihoon','smile','……찍히는 쪽이 돼 보니까 알겠다. 갑자기 찍히면 심장이 쿵 해. 이상하게 나왔을까 봐.'],
  ['nar','','지훈이가 손가락으로 네모를 만들어 내 쪽으로 들었다. 그러다 슬쩍 내렸다.'],['jihoon','smile','너 찍어도 돼? 손가락으로.'],['me','laugh','(웃음) 손가락은 돼.'],['jihoon','smile','오케이, 찰칵.'],
  {k:'camera',goal:'「{x}」 돌려주기',bag:['camera','sticker','pencil','water_bottle','umbrella']},
  {only:['A'],lines:[{pic:'jihoon_09_A'}]},
  {only:['B'],lines:[{pic:'jihoon_09_B'}]},
  {only:['C'],lines:[{pic:'jihoon_09_C'}]},
  {only:['D'],lines:[{pic:'jihoon_09_D'}]},
  {"clear":["camera"]},
  ['nar','','손목 끈을 풀고 {@camera|를} 돌려주었다.'],
  {only:['B'],lines:[['jihoon','smile','까치집은 진짜 잘 나왔다. 너 이제 꽤 늘었네.']]},
  {only:['A','C','D'],lines:[['jihoon','smile','까치집은 잘 나왔었는데. 다음에 또 찍자. 너 이제 꽤 늘었네.']]}],
 eve:{lead:[['me','sad','{m}, 까치집을 찍는데 지훈이가 옆에서 재채기를 했어. 그게 찍혔는데 지훈이가 당장 지우래.'],['mom','smile','그래서 어떻게 했어?']],
  A:[['me','smile','바로 지웠어. 민들레 씨가 좋았다고만 말했어.'],['mom','smile','지우면서 좋았던 걸 말해 줬구나.']],
  B:[['me','smile','지훈이 얼굴이니까 지훈이한테 지우라고 했어. 그냥 두기로 했대.'],['mom','smile','지훈이 얼굴이니까 지훈이가 정했구나.']],
  C:[['me','smile','꼭 지워야 되냐고 했더니 지훈이가 지웠어.'],['mom','smile','찍힌 사람이 지우라고 하면 바로 지워 주는 거구나.']],
  D:[['me','sad','지훈이 재채기 {@photo} 보고 웃기다고 깔깔 웃었어. 지훈이가 그게 제일 싫대서 미안하다고 했어.'],['mom','smile','같이 웃고 싶었구나. 그런데 찍힌 사람은 남이 웃으면 놀림받는 것 같아. 그래도 바로 미안하다고 해서 다행이다.']],
  common:[['me','smile','지훈이가 찍혀 보니까 알겠대. 갑자기 찍히면 심장이 쿵 한대.'],['mom','smile','이번엔 지훈이가 찍히는 쪽이 돼 봤네.']]}},

// ■ Day 11 — 하트 스티커 세 장 (10)
{title:'하트 스티커 세 장',scene:'jihoon_10',bag:0,place:'class',at:[1250,300],with:[['jiho',1060,330]],flag:{H11_heart:{A:1,D:1}},
 pre:[
  {pic:'jihoon_10a'},['nar','','쉬는 시간이다. {@teacher|이} 빨간 하트 {@sticker|를} 한 사람에 세 장씩 나눠 주셨다.'],
  ['nar','','선생님: 「이번 주 「우리 반」 {@photo} 중에 좋은 {@photo}에 붙여요. 한 {@photo}에는 한 장씩만요.」'],
  {k:'sticker',goal:'「{x}」 받기',bag:['sticker:sticker_heart','photo','pencil','eraser','notebook']},
  {"clear":["sticker"]},
  {pic:'jihoon_10b'},
  ['nar','','게시판에 {@photo|이} 여덟 장 붙어 있었다. {@photo} 밑에는 찍은 사람 {@name|이} 적혀 있었다. 지훈이 셀카가 두 장. 둘 다 턱을 내리고 {@eye|을} 크게 떴다. 지호가 {@ball} 차는 {@photo}. 예나가 우유 마시다 웃음이 터진 {@photo}.'],
  ['nar','','맨 구석에 {@photo|이} 한 장 더 있었다. {@school_gate} 앞 길에 하교하는 아이들 {@shadow|가} 길게 줄지어 있었다. 위에는 오후 햇빛에 물든 {@cloud|이} 떠 있었다. 그 {@photo}만 {@name} 칸이 비어 있었다. 「찍은 사람: ?」'],
  {flag:'H03_keep',is:1,lines:[['think','smile','({@shadow}, 빛, {@cloud}. 딱 지훈이 「안 올린 거」 폴더 같아.)']]},
  {pic:'jihoon_10'},['jihoon','smile','잠깐! 너 {@sticker} 세 장, 다 나 줘. 내 셀카에!'],
  ['jihoon','smile','지호는 벌써 열 장이나 받았대. 나 이번에 하트 적게 받으면 진짜 창피해. 애들 다 보는 데잖아. 우리 친구잖아. 응?'],['nar','','지훈이는 웃고 있었다. 그런데 목소리는 하나도 안 웃었다.'],
  ['jiho','smile','야, 나도 하나만! 내 {@ball} 차는 {@photo} 멋있잖아!'],['think','smile','(친구라서 붙이는 하트랑, 진짜 좋아서 붙이는 하트가 같을까. 그리고 저 구석 {@photo}, {@name|이} 없어.)']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'내가 좋은 {@photo}에 붙인다. 그리고 지훈이에게 솔직하게 말한다.',pts:{jihoon:2},r:[
   {pic:'jihoon_10c'},['nar','','첫 장은 구석 {@shadow} {@photo}에 꾹, 둘째 장은 예나 우유 {@photo}에 붙였다.'],['me','smile','지훈아, 나는 내가 진짜 좋은 {@photo}에 붙이고 싶어. 친구라서 붙이는 건 좀 이상해.'],
   ['me','smile','나는 저 {@shadow} {@photo|이} 제일 좋아. 저런 거 찍는 사람이 하트 많이 받으면 좋겠어.'],['nar','','지훈이 귀가 슬쩍 빨개졌다.'],['jihoon','sad','……누가 찍었는지도 모르면서.'],
   ['me','smile','응. 몰라도 좋아.']]},
  {k:'B',text:'지훈이 셀카 두 장에 하나씩, 남은 한 장은 지호 {@photo}에 붙인다. 친구니까.',pts:{jihoon:1},r:[
   {pic:'jihoon_n_jn10B_photos'},['jihoon','smile','오케이, 땡큐! 역시 친구밖에 없어!'],['nar','','내 {@sticker} 세 장이 금방 다 없어졌다. 구석 {@shadow} {@photo} 밑은 그대로 텅 비어 있었다.'],
   ['think','smile','({@friend} 부탁은 다 들어줬어. 근데 제일 좋은 사진엔 하나도 못 붙였어.)']]},
  {k:'C',text:'지호 앞에서 크게 비웃는다. 「셀카 둘이 똑같잖아. 누가 거기 붙여?」',pts:{jihoon:0},r:[
   {pic:'jihoon_10'},['nar','','지호가 「푸하하!」 하고 크게 웃었다. 지훈이 귀가 확 빨개졌다.'],
   {pic:'jihoon_10_C'},['jihoon','sad','……나도 알거든. 안 줘도 돼.'],['nar','','지훈이가 휙 돌아서 자리로 가 버렸다. 나는 {@sticker|를} 든 채 가만히 서 있었다.'],
   ['think','sad','(안 붙이는 건 내 마음이야. 근데 애들 다 들리게 비웃으면 안 됐어.)'],['me','sad','지훈아, 아까 비웃어서 미안.'],['jihoon','sad','……아, 미안. 나도 너한테 다 달라고 졸랐잖아. 네 {@sticker}인데.'],
   ['jiho','sad','……나도 크게 웃어서 미안.']]},
  {k:'D',text:'아이들이 흩어질 때 지훈이에게 작게 묻는다. 「저 구석 {@shadow} {@photo}, 네가 찍은 거지?」',pts:{jihoon:2},r:[
   {pic:'jihoon_10'},['jihoon','surprised','……어? 어떻게 알았어?'],['me','smile','{@shadow|랑} 빛이랑 {@cloud}. 네가 맨날 제일 먼저 보는 거잖아.'],
   {pic:'jihoon_n_jn10D_photos'},['nar','','지훈이 얼굴이 확 빨개졌다.'],['jihoon','sad','{@name} 쓰면…… 하트 0개일 때 진짜 창피하잖아. 셀카는 {@name} 썼어. 그건 하트 받으니까.'],
   ['nar','','나는 {@shadow} {@photo} 밑에 하트 {@sticker|를} 꾹 붙였다. 지훈이는 말리지 않았다.'],['me','smile','이건 친구라서 붙이는 거 아니야. 진짜 좋아서 붙이는 거야.'],
   ['nar','','지훈이 입꼬리가 슬쩍 올라갔다. 지훈이가 입을 꾹 다물었다. 그런데도 자꾸만 또 올라갔다.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_10c'}]},
  {only:['B'],lines:[{pic:'jihoon_n_jn10B_photos'}]},
  {only:['C'],lines:[{pic:'jihoon_10_C'}]},
  {only:['D'],lines:[{pic:'jihoon_n_jn10D_photos'}]},
  ['nar','','딩동댕. 수업 시작 종이 울렸다. 자리로 가기 전, 게시판을 한 번 더 돌아봤다.'],
  {only:['A','D'],lines:[['nar','','구석 {@shadow} {@photo} 밑에 하트가 둘 붙어 있었다. 내 것, 그리고 누가 붙였는지 모르는 하트 하나.']]},
  {only:['B','C'],lines:[['nar','','구석 {@shadow} {@photo} 밑에 누가 붙였는지 모르는 하트가 하나 붙어 있었다.']]},
  {only:['A','B','D'],lines:[['jihoon','sad','아, 미안 미안. 아까 세 장 다 달라고 한 거, 네 {@sticker}인데 내가 졸랐다.']]},
  {pic:'jihoon_10d'},['nar','','지훈이가 자기 자리에서 게시판을 슬쩍슬쩍 보고 있었다. 셀카 쪽이 아니라 맨 구석 쪽만.'],
  {k:'name',goal:'「{x}」 칸 보기',bag:['name','photo','paper','pencil','board']},
  {pic:'jihoon_10d'},['nar','','{@shadow} {@photo} 밑 {@name} 칸은 아직 비어 있었다. 「찍은 사람: ?」'],
  {only:['A','B','C'],lines:[['me','surprised','{@teacher}, 이 {@photo|은} 왜 {@name|이} 없어요?'],['nar','','선생님: 「찍은 사람이 {@name|을} 빼 달라고 했어요. 원하면 나중에 써도 돼요. 안 써도 괜찮고요.」']]},
  {only:['D'],lines:[['think','smile','({@name|을} 쓸지 말지는 지훈이가 정해.)']]},
  {only:['A','B','C'],lines:[['think','smile','(누가 찍었을까. {@name|은} 찍은 사람이 정하겠지.)']]},
  {only:['D'],lines:[['nar','','지훈이가 나한테만 보이게 손가락 네모를 만들었다. 찰칵. 소리는 안 내고 입 모양만.']]}],
 eve:{lead:[['me','smile','{m}, 오늘 하트 {@sticker|를} 세 장 받았어. 게시판에서 좋은 {@photo}에 붙이는 거야. 지훈이가 자기 셀카에 다 붙여 달랬어.'],['mom','smile','셀카에 다 붙여 달라고? 그래서 너는 어떻게 했어?']],
  A:[['me','smile','구석 {@shadow} {@photo}에 붙였어. 친구라서가 아니라 진짜 좋은 {@photo}에 붙이고 싶다고 했어.'],['mom','smile','솔직하게, 이유도 같이 말했구나.']],
  B:[['me','smile','지훈이랑 지호한테 다 붙였어. {@shadow} 사진엔 못 붙였어.'],['mom','smile','부탁을 들어주느라 좋아하는 사진엔 못 붙였구나.']],
  C:[['me','sad','지훈이 셀카가 똑같다고 애들 앞에서 비웃었어. 나중에 미안하다고 했더니, 지훈이도 졸라서 미안하대.'],
   ['mom','smile','{@sticker|를} 다 달라고 해서 싫었구나. 그런데 애들 다 듣는 데서 비웃으면 지훈이는 창피했을 거야. 그래도 사과하니까 지훈이도 졸랐던 걸 미안해했네.']],
  D:[['me','smile','구석에 {@name} 없는 {@shadow} {@photo|이} 있었는데, 지훈이가 찍은 거였어. 나는 거기 붙였어. 친구라서가 아니라 좋아서 붙인다고 말했어.'],['mom','smile','「좋아서」라는 말을 지훈이가 오래 기억하겠다.']],
  common:[['me','smile','구석 {@shadow} {@photo}에 누가 붙였는지 모르는 하트가 하나 있었어. 지훈이가 그것만 봤어.'],['mom','smile','그 {@photo|을} 좋아하는 {@friend|가} 또 있나 보다.']]}},

// ■ Day 12 — 흐린 날 거미줄 (11)
{title:'흐린 날 거미줄',scene:'jihoon_11',place:'flowerbed',at:[1260,520],with:[['jiho',900,620],['junho',1010,680]],
 pre:[
  {pic:'jihoon_11a'},['nar','','점심시간이다. 아침에 비가 와서 하늘이 온통 회색이고 땅이 축축했다.'],['nar','','지훈이가 화단 옆 의자에 앉아 입을 삐죽 내밀고 있었다.'],
  ['jihoon','smile','아, 오늘은 완전 꽝이야. {@sun|가} 없으면 찍을 게 하나도 없어. {@shadow}도 안 나오고.'],['nar','','나는 화단 울타리를 따라 천천히 걷다가 딱 멈췄다.'],
  {k:'spider',goal:'「{x}」 가리키기',bag:['spider','flower','tree','water','sand']},
  {pic:'jihoon_11b'},['nar','','거미줄마다 동그란 물방울이 구슬 목걸이처럼 주렁주렁 매달려 있었다. 그 한가운데에 작은 {@spider|가} 가만히 앉아 있었다.'],['me','smile','지훈아! 잠깐, 이거 봐 봐!'],
  {pic:'jihoon_11c'},['nar','','지훈이가 후다닥 뛰어와서 젖은 땅에 그대로 무릎을 꿇었다. 거의 엎드려서 버튼을 눌렀다. 찰칵, 찰칵!'],
  ['jihoon','smile','우와, 진짜 좋다! 흐린 날이니까 물방울이 하나하나 다 보여! {@sun|가} 쨍하면 눈부셔서 오히려 안 보이거든.'],['nar','','지훈이 바지 무릎이 시커멓게 다 젖었다. 지훈이는 신경도 안 썼다.'],
  ['nar','','그때 지호와 준호가 다가와 {@camera} 화면을 들여다보더니 {@eye|이} 동그래졌다.'],
  {pic:'jihoon_11'},['jiho','surprised','우와! 구슬 같다! 지훈아, 이거 네가 찾았어?'],['jihoon','surprised','응! 오케이, 이거 오늘 사진첩에 바로 올려야지! 「배지훈 작품」!'],
  ['nar','','지훈이는 화면만 보며 신이 잔뜩 나 있었다. 나를 일부러 빼는 얼굴은 아니었다. 그냥 까맣게 잊어버린 얼굴이었다.'],['think','smile','(저거 내가 먼저 찾았는데. 내 {@name|은} 쏙 빠졌어.)']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'그냥 둔다. {@photo|은} 지훈이가 찍었으니까.',pts:{jihoon:1},r:[
   {pic:'jihoon_11_A'},['jiho','smile','와, 역시 배지훈이다!'],['nar','','나는 울타리의 {@spider|를} 가만히 봤다. {@spider|는} 아무것도 몰랐다.'],['think','sad','(괜찮은 줄 알았는데. 좀 서운해.)']]},
  {k:'B',text:'사실대로 말한다. 「그거 내가 찾았어. 찍은 건 지훈이고.」',pts:{jihoon:2},r:[
   {pic:'jihoon_n_jn11_B_jiho_mud'},['jihoon','smile','……아! 맞다! 미안 미안, 네가 찾았지! 찍느라 깜빡했어.'],['jihoon','laugh','오케이, 그럼 같이 쓰자! 찾은 사람, 찍은 사람.']]},
  {k:'C',text:'지호와 준호가 가고 나서 지훈이에게 따로 말한다. 「올릴 때 내 {@name}도 써 줘. 내가 찾았으니까.」',pts:{jihoon:2},r:[
   {pic:'jihoon_11_C'},['jihoon','smile','……아, 미안 미안! 맞네, 네가 불렀지. 나 진짜 까먹었어.'],['me','smile','응, 알아. 찍느라 엄청 신났잖아.'],['jihoon','laugh','(웃음) 응. 진짜 엄청.']]},
  {k:'D',text:'지호 앞에서 소리친다. 「지훈이 거짓말쟁이야! 내가 찾았거든!」',pts:{jihoon:0},r:[
   {pic:'jihoon_n_jh11_D_liar'},['nar','','지호와 준호가 깜짝 놀라 지훈이를 쳐다봤다. 지훈이 얼굴이 하얗게 질렸다.'],['jihoon','smile','거짓말 아니야! ……아, 네가 불렀지. 진짜 까먹었어. 미안.'],
   ['think','smile','(지훈이는 일부러 그런 게 아니었어. 그런데 내가 애들 앞에서 거짓말쟁이라고 했어.)'],['me','sad','나도 거짓말쟁이라고 소리쳐서 미안. 너무 서운해서 크게 말했어.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_11_A'}]},
  {only:['B'],lines:[{pic:'jihoon_n_jn11_B_jiho_mud'}]},
  {only:['C'],lines:[{pic:'jihoon_11_C'}]},
  {only:['D'],lines:[{pic:'jihoon_n_jh11_D_liar'}]},
  {only:['A'],lines:[['nar','','지호와 준호가 축구하러 가고 나서, 지훈이가 고개를 번쩍 들었다.'],['jihoon','sad','어, 잠깐! ……이거 네가 불렀지? 아, 미안 미안. 그럼 네 {@name}도 써야지. 아까 말하지.']]},
  ['jihoon','surprised','아, 렌즈에 물방울 묻었다. 휴지 있어?'],
  {k:'water',goal:'「{x}」 닦기',bag:['water:water_drops','sand','flower','cloud','pencil']},
  {only:['A'],lines:[{pic:'jihoon_11_A'}]},
  {only:['B'],lines:[{pic:'jihoon_n_jn11_B_jiho_mud'}]},
  {only:['C'],lines:[{pic:'jihoon_11_C'}]},
  {only:['D'],lines:[{pic:'jihoon_n_jh11_D_liar'}]},
  {"clear":["water"]},
  ['nar','','내 휴지로 렌즈에 묻은 {@water|을} 살살 닦아 주었다.'],['nar','','지훈이가 {@pocket}에서 쪽지를 꺼냈다. 사진첩에 보낼 제목을 적는 쪽지였다. 연필로 꾹꾹 눌러 썼다.'],
  ['nar','','「흐린 날 거미줄 — 찾은 사람: {SN} / 찍은 사람: 배지훈」'],
  {flag:'H02_up',is:1,lines:[['think','smile','(처음엔 제목을 혼자 정했는데. 이번엔 내 {@name|을} 넣어 줬어.)']]},
  {pic:'jihoon_11e'},['me','surprised','바지 무릎 다 젖었는데 괜찮아?'],['jihoon','smile','몰라. 거미줄이 훨씬 더 좋아.'],
  ['think','smile','(지훈이도 촌스러워 보일까 봐 걱정 안 할 때가 있어. 진짜 좋아하는 걸 찍을 때야.)']],
 eve:{lead:[['dad','smile','오늘은 아빠가 일찍 왔지.'],['me','smile','와, {d}다! {d}, 흐린 날인데 내가 울타리에서 물방울 거미줄을 찾았어. 지훈이가 찍었는데, 지호가 「네가 찾았어?」 하니까 지훈이가 「응!」 해 버렸어.'],
   ['dad','sad','많이 서운했겠다. 그래서 어떻게 했어?']],
  A:[['me','smile','가만히 있었어. 나중에 지훈이가 알아챘어.'],['dad','sad','지훈이가 알아줘서 다행이다. 서운하면 먼저 말해도 돼.']],
  B:[['me','smile','내가 찾았다고 바로 말했어. 지훈이가 「아, 맞다!」 했어.'],['dad','smile','바로 말하니까 금방 풀렸구나.']],
  C:[['me','smile','애들 가고 나서 따로 말했어.'],['dad','smile','둘만 있을 때 말하는 방법도 있구나.']],
  D:[['me','sad','내가 찾은 걸 지훈이가 자기라고 해서, 애들 앞에서 거짓말쟁이라고 소리쳤어. 근데 지훈이는 깜빡한 거였어. 그래서 너무 서운해서 그랬다고 사과했어.'],
   ['dad','sad','많이 서운했구나. 그런데 지훈이는 일부러 그런 게 아니라서, 거짓말쟁이라는 말에 더 속상했을 거야. 그래도 서운했다고 말하고 사과도 해서 다행이다.']],
  common:[['me','smile','제목 쪽지에 「찾은 사람」은 내 {@name}, 「찍은 사람」은 배지훈이래.'],['dad','smile','둘이 같이 만든 사진이구나.']]}},

// ■ Day 13 — 내려 주세요 (12)
{title:'내려 주세요',scene:'jihoon_12',place:'class',at:[1420,330],with:[['jiho',1100,320],['yena',1250,300]],goAlone:{hall:[undefined,'A','B','C','D'],class:['A','B','C','D']},
 pre:[
  {pic:'jihoon_12a'},['nar','','쉬는 시간이다. 교실 뒤 게시판 앞이 시끌벅적했다.'],
  {k:'photo',goal:'「{x}」 보기',bag:['photo:photo_grandma','sticker','pencil','notebook','eraser']},
  {pic:'jihoon_12b'},['nar','','게시판에 새 {@photo|이} 한 장 붙어 있었다. {@school_gate} 앞에서 지훈이가 {@grandma} 장바구니를 끄는 사진이었다. {@grandma|는} 환하게 웃고 계셨고, 지훈이는 땅만 보고 있었다.'],
  ['nar','','{@photo} 밑에 {@teacher} 글씨가 있었다. 「{@grandma|를} 도와드리는 지훈이 ♡」'],['yena','surprised','딴-딴-따라~ 우와, 지훈이 완전 착하다~'],
  ['jiho','smile','어? 이거 그 {@school_gate} 할머니지?'],
  {flag:'H06_greet',is:1,lines:[['jiho','smile','「하꾸마」 할머니다!']]},
  {flag:'H06_voice',is:1,lines:[['jiho','smile','그 {@grandma} 멋있으시더라.']]},
  {pic:'jihoon_12c'},['nar','','바로 그때 지훈이가 게시판 앞으로 성큼 다가왔다. {@photo|을} 보자마자 뚝 멈췄다. 얼굴이 빨개졌다가 금방 하얘졌다.'],['jihoon','surprised','……잠깐 나와 봐.'],
  {go:'hall'},
  {pic:'jihoon_12c'},
  {"move":["jihoon",980,600]},
  ['nar','','복도로 나오자 지훈이가 목소리를 낮춰 말했다.'],['jihoon','smile','저거 네가 좀 떼 줘. 쉬는 시간 끝나기 전에. 아무도 모르게. 내가 떼면 다들 빤히 쳐다봐.'],
  ['jihoon','smile','{@grandma} {@photo} 붙으면 또 1학년 때처럼 될까 봐.'],
  {pic:'jihoon_12'},['nar','','지훈이 목소리가 파르르 떨렸다.'],['think','smile','(나는 저 {@photo} 진짜 좋아. 지훈이 {@hand|이} 손잡이를 꼭 잡고 있어. 근데 {@photo} 속 사람은 지훈이야. 지훈이는 싫어해.)'],
  {flag:'H05_swap',is:1,lines:[['think','smile','(내 하마 {@photo|은} 내가 선생님께 직접 말해서 뗐지.)']]}],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'쉬는 시간 끝나기 전에 몰래 떼어 준다. 지훈이 부탁이니까.',pts:{jihoon:1},r:[
   {pic:'jihoon_12_A'},
   {go:'class'},
   {"move":["jiho",1100,320]},
   {pic:'jihoon_n_jn12A_gate_photo'},['nar','','아이들이 흩어질 때 슬쩍 게시판에서 {@photo|을} 뗐다.'],['jiho','surprised','어? 그거 왜 떼?'],
   ['nar','','아이들이 다 문 앞의 지훈이를 돌아봤다. 게시판 빈자리가 더 눈에 띄었다.'],['think','relieved','(몰래 떼려다 걸렸어. 그리고 이건 {@teacher} 게시판인데.)']]},
  {k:'B',text:'「안 돼. 좋은 사진이니까 그냥 둬.」',pts:{jihoon:0},r:[
   {pic:'jihoon_12'},['jihoon','smile','너한테나 좋은 거잖아!'],['nar','','지훈이 목소리가 확 커졌다. 복도 끝 아이들까지 돌아봤다.'],
   {pic:'jihoon_12_B'},['jihoon','sad','……나는 싫단 말이야.'],['think','sad','(지훈이 {@photo}인데 내가 정하려고 했어. 내 하마 {@photo} 붙었을 때 나도 얼굴 화끈거렸는데.)'],
   ['me','sad','미안. 네 {@photo}인데 내 맘대로 정했어. {@teacher}한테 같이 가자.']]},
  {k:'C',text:'「몰래 떼는 건 안 될 것 같아. 같이 {@teacher}한테 가자. 나도 옆에 있을게.」',pts:{jihoon:2},r:[
   {pic:'jihoon_12'},['me','smile','{@teacher} 게시판이잖아. 네가 싫다고 하면 들어주실 거야.'],['jihoon','surprised','……내가 말해?'],
   ['me','smile','응. 네 사진이니까. 나도 내 하마 {@photo} 붙었을 때 얼굴이 뜨거웠어. 나는 옆에 서 있을게.'],
   {pic:'jihoon_12_C'},['nar','','지훈이가 한참 땅만 내려다보다가 고개를 끄덕였다.']]},
  {k:'D',text:'먼저 묻는다. 「뭐가 제일 싫어? {@photo|이야}, 아니면 밑에 글씨야?」',pts:{jihoon:2},r:[
   {pic:'jihoon_12'},['jihoon','smile','……글씨. 「도와드리는 지훈이」. 착한 척하는 거 같잖아. 그리고 {@grandma} 얘기 나오는 거.'],
   {pic:'jihoon_n_jn12D_gate_photo'},['jihoon','smile','{@photo|은}…… 좀 잘 나왔어.'],['me','smile','그럼 {@teacher}한테 그렇게 말해 보자. 나도 같이 갈게.']]}],
 post:[
  {go:'class'},
  {only:['A'],lines:[{pic:'jihoon_n_jn12A_gate_photo'}]},
  {only:['B'],lines:[{pic:'jihoon_12_B'}]},
  {only:['C'],lines:[{pic:'jihoon_12_C'}]},
  {only:['D'],lines:[{pic:'jihoon_n_jn12D_gate_photo'}]},
  {only:['A'],lines:[['nar','','선생님: 「어, 그 {@photo} 누가 뗐어요?」'],['jihoon','smile','(작게) ……죄송해요. 제가 떼 달라고 했어요.']]},
  {only:['B'],lines:[{"move":["jihoon",980,390]}]},
  {only:['B','C','D'],lines:[['nar','','우리는 교탁 앞으로 걸어갔다. 나는 지훈이 옆에 바짝 섰다.']]},
  {only:['C','D'],lines:[{"move":["jihoon",980,390]}]},
  {pic:'jihoon_12e'},
  {only:['B','C','D'],lines:[['jihoon','smile','{@teacher}. 게시판에 제 사진이요. ……좀 싫어요.'],['nar','','선생님: 「아, 그 하교 {@photo}? 미안해요, 지훈아. 물어보고 붙일걸. 할머니께도 여쭤봤어야 했는데.」']]},
  {only:['A'],lines:[['nar','','선생님: 「그랬구나. 미안해요, 지훈아. 물어보고 붙일걸. 할머니께도 여쭤봤어야 했는데.」']]},
  {only:['D'],lines:[['jihoon','sad','글씨가 제일 싫어요.']]},
  {only:['B','C'],lines:[['nar','','선생님: 「바로 내릴게요. 이 {@photo|은} 지훈이가 가져요. 다시 붙일지는 지훈이가 정해요.」']]},
  {only:['A'],lines:[['nar','','선생님: 「벌써 뗐네요. 이 {@photo|은} 지훈이가 가져요. 다시 붙일지는 지훈이가 정해요.」']]},
  {only:['D'],lines:[['nar','','선생님: 「그럼 글씨는 바로 뗄게요. {@photo}도 일단 내려서 지훈이한테 줄게요. 다시 붙일지는 지훈이가 정해요.」']]},
  ['nar','','{@teacher|은} 아이들한테 아무 설명도 안 하셨다. 「자, 다음 시간 준비해요.」 그뿐이었다.'],
  {k:'teacher',goal:'「{x}」께 고맙다고 말하기',bag:['teacher','book','pencil','notebook','sticker']},
  {pic:'jihoon_12e'},
  {"clear":["teacher"]},
  ['nar','','지훈이와 같이 「고맙습니다」 하고 꾸벅 인사했다.'],['nar','','자리로 걸어가며 지훈이가 {@photo|을} 한참 들여다봤다.'],
  ['jihoon','smile','……멀리서 찍어서 {@grandma} {@hand|은} 잘 안 보이네. {@grandma} {@hand|이} 제일 예쁜데.'],['nar','','지훈이가 {@photo|이} 구겨지지 않게 {w} 사이에 살짝 끼웠다.'],
  ['jihoon','smile','이건 내가 갖고 있을게. 나중에…… 몰라. 붙일지도.'],
  {only:['A'],lines:[['jihoon','sad','아, 미안. 몰래 떼 달라고 한 건 내가 잘못했어. 너만 혼날 뻔했잖아.']]},
  {flag:'H05_swap',is:1,lines:[{only:['B','C','D'],lines:[['jihoon','smile','너도 하마 {@photo} 떼 달라고 했잖아. 그거 생각나서, 이번엔 나도 직접 말해 봤어.']]}]}],
 eve:{lead:[['me','smile','{m}, 게시판에 지훈이가 {@grandma} 장바구니 끄는 {@photo|이} 붙었어. 지훈이는 그 {@photo|을} 보고 얼굴이 하얘졌어.'],['mom','smile','좋은 {@photo}인데도 지훈이는 싫었나 보다.']],
  A:[['me','smile','몰래 뗐는데 애들이 다 봤어.'],['mom','smile','몰래 하면 오히려 다 보이기도 하지.']],
  B:[['me','smile','좋은 사진이니까 안 된다고, 그냥 두라고 했어. 그러고 나서 지훈이 {@photo}인데 내가 정했다고 사과하고, 선생님께 같이 갔어.'],
   ['mom','smile','그 {@photo|이} 정말 좋았구나. 그런데 지훈이는 싫은 {@photo|이} 계속 붙어 있을까 봐 겁났을 거야. 그래도 사과하고 선생님께 같이 가서 다행이다.']],
  C:[['me','smile','같이 선생님께 갔어. 지훈이가 직접 말했어.'],['mom','smile','옆에 서 있어 줘서 든든했겠다.']],
  D:[['me','sad','뭐가 싫은지 물어봤더니 밑에 글씨래.'],['mom','smile','물어보니까 진짜 싫은 게 뭔지 알았구나.']],
  common:[['me','smile','지훈이가 그러는데, {@grandma} {@hand|이} 제일 예쁘대.'],['mom','smile','지훈이는 {@grandma} {@hand|을} 가까이서 찍고 싶었나 보다.']]}},

// ■ Day 14 — 안 올린 거 (13)
{title:'안 올린 거',scene:'jihoon_13',place:'gatesun',at:[1000,640],flag:{H14_self:{B:1},H14_print:{D:1},H14_none:{A:1,C:1}},
 pre:[
  {pic:'jihoon_13a'},['nar','','종례가 끝났다. {@school_gate} 앞 화단 턱에 지훈이가 걸터앉아 있었다. {@grandma|를} 기다린다고 했다. 방앗간 일이 바빠서 조금 늦으신다고 했다.'],
  ['jihoon','smile','잠깐, 여기 앉아 봐. 보여 줄 거 있어.'],['nar','','지훈이가 {@phone}에서 폴더 하나를 콕 열었다. {@name|은} 「안 올린 거」였다.'],
  {k:'phone',goal:'「{x}」 같이 보기',bag:['phone','umbrella','water_bottle','sticker','pencil']},
  {"clear":["phone"]},
  {pic:'jihoon_13b'},['nar','','깨 자루 위에서 몸을 동그랗게 말고 자는 노란 {@cat}. 참기름 병을 닦는 {@grandma} {@hand}. 자전거 타고 가는 형 뒷모습. 물웅덩이에 비친 신호등.'],
  {flag:'H03_keep',is:1,lines:[['nar','','그리고 전깃줄 참새 세 마리랑 물고기 {@cloud}.']]},
  {flag:'H10_kept',is:1,lines:[['nar','','그리고 재채기 {@photo}. {@camera}에서 옮겨 놨다고 했다. 민들레 씨가 반짝였다.']]},
  ['nar','','{@photo} 속에 지훈이는 거의 없었다.'],['jihoon','smile','이건 하트 안 받는 거. 좀 촌스러운 거. ……근데 내가 제일 좋아하는 거.'],
  ['jihoon','smile','이 {@cat} {@name|은} 참깨야. 방앗간에 깨 먹으러 왔다가 안 나갔대.'],
  {pic:'jihoon_13'},['jihoon','surprised','있잖아. 이 중에 하나…… 사진첩에 올려 볼까?'],['jihoon','smile','근데 하트 0개면 어떡해. 그럼 진짜 촌스러운 거잖아.'],['nar','','지훈이는 웃지 않았다. 정말로 묻는 얼굴이었다.'],
  ['think','smile','(나는 이 사진들이 진짜 좋아. 근데 하트가 몇 개 나올지는 나도 몰라.)']],
 ask:'뭐라고 할까?',
 choices:[
  {k:'A',text:'「올려! 내가 {m}한테 하트 누르라고 할게. 애들한테도 부탁할게.」',pts:{jihoon:1},r:[
   {pic:'jihoon_13'},['jihoon','smile','……그럼 하트는 많이 나오겠다.'],['nar','','지훈이가 슬쩍 웃다가, 금방 웃음이 작아졌다.'],['jihoon','laugh','근데 그건 네가 부탁해서 누르는 거잖아.'],
   ['think','smile','(도와주고 싶었어. 근데 이건 {@sticker} 세 장 달라던 거랑 똑같네.)']]},
  {k:'B',text:'「몇 개 나올지는 나도 몰라. 근데 0개여도 나는 참깨 {@photo} 좋아. 올릴지는 네가 정해.」',pts:{jihoon:2},r:[
   {pic:'jihoon_13'},['nar','','지훈이 엄지가 「올리기」 버튼 위에서 딱 멈췄다. 누르지는 않았다.'],['jihoon','surprised','……0개여도 좋아?'],['me','smile','응. 0개여도 참깨는 참깨잖아.'],
   ['jihoon','laugh','(웃음) 오케이, 그건 맞아.']]},
  {k:'C',text:'「이런 걸 왜 올려? 하트 0개 나올 것 같은데.」',pts:{jihoon:0},r:[
   {pic:'jihoon_13'},['nar','','지훈이가 바로 폴더를 닫아 버렸다. 아주 빨랐다.'],['jihoon','smile','……그치? 역시 안 올리는 게 나아.'],['think','smile','(지훈이는 정말로 물어본 건데. 나는 참깨 {@photo} 좋으면서.)'],
   ['me','sad','아니, 미안. 하트는 모르겠는데, 참깨 {@photo|은} 진짜 좋아.'],['jihoon','sad','……진짜? 아까는 왜 그렇게 말했어.'],['me','smile','하트 얘기만 하다가 툭 튀어나왔어.']]},
  {k:'D',text:'「나는 사진첩은 잘 모르겠어. 근데 참깨 {@photo} 하나 갖고 싶어. 종이 {@photo|으로} 뽑아 주면 안 돼?」',pts:{jihoon:2},r:[
   {pic:'jihoon_13'},['jihoon','surprised','……너한테?'],['me','smile','응. 나는 하트 대신 그냥 갖고 있을래.'],['jihoon','laugh','하트 대신 갖고 있기. 그런 게 어딨어.'],['me','smile','여기.'],
   ['jihoon','smile','……오케이, 알았어. {@grandma|랑} {@photo} 뽑는 가게 가서 뽑아 올게.']]}],
 post:[
  {pic:'jihoon_13'},['nar','','할머니: 「지훈아~ 늦었데이~!」'],
  {"map":"gatesun_grandma","tap":[["grandma",1210,750,80]]},
  {pic:'jihoon_13c'},['nar','','{@grandma|가} 걸어오셨다. 지훈이가 자리에서 벌떡 일어났다. 이번엔 모른 척 지나가지 않았다. 할머니께 {@hand|을} 슬쩍 흔들었다. 크지는 않게. 그래도 흔들었다.'],
  {pic:'jihoon_13d'},['nar','','바로 그때 장바구니 덮개가 들썩이더니 노란 머리가 쏙 튀어나왔다.'],['jihoon','surprised','어? 참깨?! {@grandma}, 참깨 데려왔어?'],
  ['nar','','할머니: 「가가 자꾸 따라 나오는 걸 우짜노. ……자꾸 따라 나오는데 어떡하니.」'],['jihoon','smile','만져 봐. 근데 물어보고 만져. 참깨는 이마를 제일 좋아해.'],
  {k:'cat',goal:'「{x}」 쓰다듬기',bag:['cat','flower','umbrella','ball','water_bottle']},
  {pic:'jihoon_13d'},['nar','','「참깨야, 만져도 돼?」 하고 {@hand|을} 조심조심 내밀었다. 참깨가 이마를 쓱 내밀었다. 살살 쓰다듬었다.'],['nar','','지훈이가 {@phone|을} 들었다가 스르륵 멈췄다. 화면 말고 참깨를 그냥 가만히 봤다.'],
  ['jihoon','smile','……이건 안 찍을래. 그냥 눈으로만 볼래.'],
  {only:['A'],lines:[['jihoon','smile','하트 부탁은 안 해도 돼. 올릴 거면 그냥 올릴래.']]},
  {only:['B'],lines:[['jihoon','smile','나중에 하나 올려 볼게. 0개여도. ……아마.']]},
  {only:['C'],lines:[['jihoon','surprised','참깨 진짜 예쁘지?'],['me','smile','응. {@photo}도.']]},
  {only:['D'],lines:[['jihoon','smile','참깨 {@photo} 뽑아 오면, 하트 대신 갖고 있어.']]}],
 eve:{lead:[['me','smile','{m}, 지훈이가 아끼는 사진들을 보여 줬어. 방앗간 {@cat} 참깨 {@photo}도 있었어. 하나 올려 볼까 하고 나한테 물어봤어.'],['mom','smile','아끼는 {@photo|을} 보여 줬구나. 너는 뭐라고 했어?']],
  A:[['me','smile','하트 눌러 달라고 부탁해 준다고 했어. 지훈이가 그건 부탁해서 누르는 거래.'],['mom','smile','부탁해서 받은 하트는 덜 기쁜가 보다.']],
  B:[['me','smile','0개여도 좋다고, 올릴지는 지훈이가 정하랬어.'],['mom','laugh','좋다는 말은 하고, 정하는 건 지훈이한테 맡겼구나.']],
  C:[['me','sad','지훈이가 물어봤는데 「이런 걸 왜 올려?」 했어. 그러고 바로 미안하다고, 참깨 {@photo} 좋다고 했어.'],
   ['mom','smile','하트 얘기만 하다가 말이 툭 나왔구나. 그런데 지훈이는 용기 내서 물어본 거라 그 말에 마음이 확 작아졌을 거야. 그래도 진짜로 좋다고 다시 말해 줘서 다행이다.']],
  D:[['me','smile','참깨 {@photo} 하나 갖고 싶다고 했어. 뽑아 준대.'],['mom','smile','「갖고 싶다」는 말에 지훈이가 기뻤겠다.']],
  common:[['me','smile','{@grandma} 장바구니에서 {@cat} 참깨가 쏙 나왔어! 지훈이가 {@grandma}한테 {@hand}도 흔들었어.'],['mom','smile','지난번엔 모른 척했던 {@school_gate}에서 {@hand|을} 흔들었구나.']]}},

// ■ Day 15 — 카메라 없는 점심 (14)
{title:'카메라 없는 점심',scene:'jihoon_14',place:'field',at:[1500,320],with:[['junho',980,470]],
 pre:[
  {pic:'jihoon_14a'},['nar','','점심시간이다. 골대 뒤 잔디에서 지훈이가 {@camera} 버튼을 계속 꾹꾹 눌렀다. 화면이 새까맸다.'],
  ['jihoon','smile','아, 배터리 없어! 충전하는 걸 까먹었어. 오늘 {@sun|가} 진짜 좋은데. 다 놓치겠어.'],
  {k:'sun',goal:'「{x}」 가리키기',bag:['sun','moon','cloud','tree','ball']},
  {pic:'jihoon_14a'},
  {"clear":["sun"]},
  ['nar','','한 {@hand|으로} {@eye|을} 가리고, 다른 {@hand|으로} {@sun|가} 있는 쪽을 가리켰다. {@sun|를} 똑바로 보지는 않았다.'],
  ['jihoon','smile','{@sun|가} 저쪽에 있으면 {@shadow|가} 이쪽으로 길게 가. 지금 딱 좋을 때야.'],
  {pic:'jihoon_14'},['nar','','지훈이가 {@camera|를} 무릎에 툭 내려놓고 잔디를 뜯었다.'],['jihoon','smile','……{@camera} 없으면 나 뭐 하지. 나 그냥 애야. 아무것도 아닌 애.'],
  ['nar','','지훈이가 웃으면서 말했다. 그런데 목소리는 하나도 안 웃었다.'],['jihoon','laugh','{@photo} 찍는 애. 그게 나잖아. {@camera} 없으면 애들이 나 볼 때 뭘 보지?'],
  ['think','surprised','(나는 지훈이 보면 뭐가 보이지?)'],['junho','smile','야, 얘들아! 한 명 모자라! 빨리 와!'],['nar','','운동장 가운데서 준호가 팔을 번쩍 흔들었다. 축구공이 우리 쪽으로 떼굴떼굴 굴러왔다.']],
 ask:'어떻게 할까?',
 choices:[
  {k:'A',text:'「그냥 여기 있자. {@camera} 대신, 네 {@eye}에 보이는 거 말로 해 줘.」',pts:{jihoon:2},r:[
   {pic:'jihoon_14'},['me','smile','나는 네가 보는 거 잘 못 보거든. 말로 하면 나도 보여.'],['nar','','나는 {@ball|을} 준호 쪽으로 툭 차 주며 「이따 갈게!」 하고 {@hand|을} 흔들었다.'],
   {pic:'jihoon_14b'},['jihoon','smile','……저기 봐 봐. 준호 {@shadow|가} 준호보다 빨라. {@sun|가} 뒤에 있어서.'],['jihoon','surprised','저기 예나. 수돗가 {@water|이} {@sun} 쪽으로 튈 때만 하얘져.'],
   ['jihoon','smile','그리고 저 {@cloud}. ……저건 짝 찾은 양말.'],['nar','','나는 웃음이 빵 터졌다. 지훈이가 말할 때마다 운동장이 하나씩 반짝였다.']]},
  {k:'B',text:'「맞아, {@camera} 없으면 너 재미없어. 나 간다!」',pts:{jihoon:0},r:[
   {pic:'jihoon_14'},['nar','','나는 웃으며 {@ball|을} 몰고 휙 뛰어갔다. {@ball|을} 차다가 문득 골대 뒤를 돌아봤다.'],
   {pic:'jihoon_14_B'},['nar','','지훈이가 혼자 무릎을 꾹 안고 앉아 있었다.'],['think','smile','(장난이었는데. 지훈이는 진짜로 한 말이었어.)'],['nar','','나는 한 판이 끝나기 전에 후다닥 돌아왔다.'],
   ['me','sad','아까 재미없다고 해서 미안. 장난으로 한 말인데, 진짜처럼 들렸지?'],['jihoon','smile','……응. 좀.']]},
  {k:'C',text:'굴러온 {@ball|을} 지훈이에게 툭 차 준다. 「같이 하자. 찍는 거 말고 하는 거.」',pts:{jihoon:2},r:[
   {pic:'jihoon_14'},['nar','','지훈이가 발로 {@ball|을} 딱 받았다.'],['jihoon','smile','……{@camera|가} 없으니까 할 게 없어서 가는 거 같잖아.'],['me','smile','응. 그래도 같이 하자.'],
   ['nar','','지훈이가 피식 웃고 {@camera|를} {@bag} 위에 살짝 올려 두고 일어났다.'],
   {pic:'jihoon_14c'},['nar','','지훈이는 {@ball}만 쫓아 쌩쌩 달렸다. 땀에 젖은 머리가 이마에 착 붙고 모자도 삐뚤어졌다. 지훈이는 신경도 안 쓰고 마구 뛰었다.']]},
  {k:'D',text:'지훈이 물음에는 대답하지 않고 말한다. 「{@teacher}한테 충전기 빌려 달라고 하자. 교실에 있을 거야.」',pts:{jihoon:1},r:[
   {pic:'jihoon_n_jn14D_entrance_teacher'},['nar','','우리는 현관 앞에서 {@teacher|을} 만났다.'],
   ['nar','','선생님: 「학교 콘센트에서는 자기 물건을 충전할 수 없어요. 미안해요, 지훈아. 오늘은 {@camera|가} 쉬는 날이네.」'],['nar','','지훈이 어깨가 축 내려갔다. 골대 뒤로 돌아오니 점심시간이 반이나 지나 있었다.'],
   ['think','sad','({@camera}만 살리려고 했어. 「아무것도 아닌 애」라는 말엔 대답을 안 했어.)']]}],
 post:[
  {only:['C'],lines:[{pic:'jihoon_14c'},['nar','','한 판이 끝났다. 우리는 땀범벅이 돼서 골대 뒤에 돌아왔다.']]},
  {pic:'jihoon_14e'},['nar','','지훈이가 잔디에 벌렁 누웠다. 나도 옆에 나란히 누웠다. {@cloud|이} 천천히 흘러갔다.'],
  {only:['D'],lines:[{pic:'jihoon_14_D'}]},
  ['jihoon','smile','……{@camera} 없으니까 이상해. 다 그냥 지나가.'],
  {only:['A'],lines:[['me','smile','응. 그래도 봤잖아.']]},
  {only:['B','C','D'],lines:[['me','smile','응. 그래도 지금 {@cloud} 보고 있잖아.']]},
  ['me','smile','나는 너 보면 {@camera}보다 네가 먼저 보여. 너는 {@sun|가} 어디 있는지 제일 먼저 봐. {@grandma} {@hand} 같은 거, 남들이 못 보는 걸 봐. 그건 {@camera} 없어도 할 수 있잖아.'],
  ['nar','','지훈이가 한참 말이 없었다.'],
  ['jihoon','smile','……우리 엄마도 비슷한 말 했어. {@photo}보다 내가 먼저래. 이 {@camera}, 우리 엄마가 옛날에 쓰던 거야. 우리 엄마가 나 어릴 때 이걸로 엄청 찍었대. 다 흔들렸대. 나 가만히 안 있어서.'],
  ['jihoon','smile','근데 우리 엄마가 그랬어. 흔들린 게 제일 너 같다고.'],['nar','','지훈이가 {@eye|을} 스르르 감았다. 입꼬리가 슬쩍 올라갔다.'],
  ['nar','','딩동댕. 점심시간이 5분 남았다는 종이 울렸다. 운동장에 {@ball} 하나가 데굴데굴 굴러다녔다.'],
  {k:'ball',goal:'「{x}」 갖다 놓기',bag:['ball','water_bottle','flag','umbrella','sun']},
  {only:['A','B','C'],lines:[{pic:'jihoon_14e'}]},
  {only:['D'],lines:[{pic:'jihoon_14_D'}]},
  {"clear":["ball"]},
  ['nar','','{@ball|을} 주워 체육 창고 앞 바구니에 쏙 넣었다.'],
  {only:['A'],lines:[['jihoon','smile','오케이, 말로 찍는 것도 괜찮네. 짝 찾은 양말, 너도 보였지?']]},
  {only:['B'],lines:[['jihoon','smile','다음엔 나도 축구 갈게. 그땐 재미없다고 하지 마.'],['me','smile','응. 절대 안 해.']]},
  {only:['C'],lines:[['jihoon','smile','아, 머리 엉망이다. ……괜찮아. 오늘은 {@photo} 없으니까.']]},
  {only:['D'],lines:[['jihoon','smile','충전기 알아봐 줘서 고마워. 근데 그냥 누워 있는 것도 나쁘지 않네.']]}],
 eve:{lead:[['me','smile','{m}, 지훈이 {@camera} 배터리가 없었어. 지훈이가 웃으면서 「{@camera} 없으면 나는 아무것도 아닌 애야」 했어. 근데 목소리는 안 웃었어.'],['mom','smile','웃는 목소리가 아니었구나. 그래서 어떻게 했어?']],
  A:[['me','smile','보이는 걸 말로 해 달라고 했어. {@cloud|은} 짝 찾은 양말이래.'],['mom','smile','하하, 양말이 드디어 짝을 찾았네.']],
  B:[['me','sad','{@camera} 없으면 재미없다고 하고 축구하러 갔어. 그러다 돌아와서 미안하다고 했어.'],
   ['mom','sad','장난으로 한 말이었구나. 그런데 지훈이는 {@camera|가} 없어서 속상했는데, 그 말을 들으니까 더 서운했을 거야. 그래도 돌아가서 사과해서 다행이다.']],
  C:[['me','smile','같이 축구 했어. 지훈이는 모자가 삐뚤어져도 신경 안 썼어.'],['mom','smile','{@camera} 없는 지훈이를 봤구나.']],
  D:[['me','sad','충전기 빌리려다 안 돼서 점심이 반 지났어.'],['mom','smile','{@camera|를} 살리려고 애썼구나. 그런데 지훈이는 {@camera|가} 없으면 「아무것도 아닌 애」 같다고 했잖아. 그 말이 그대로 남았겠다.']],
  common:[['me','smile','잔디에 누워서 같이 {@cloud} 봤어. {@camera} 없어도 좋았어.'],['mom','smile','{@camera} 없이 보는 {@cloud}도 좋구나.']]}},

// ■ Day 16R — 빛이 딱 좋아 (15)
{title:'빛이 딱 좋아',scene:'jihoon_15',place:'gatesun',at:[1000,640],
 pre:[
  {pic:'jihoon_15a'},['nar','','종례가 끝났다. {@sun|가} 낮게 내려와 {@school_gate} 앞 그림자들이 길게 늘어났다.'],
  {k:'shadow',goal:'「{x}」 밟기',bag:['shadow','ball','umbrella','flower','water_bottle']},
  {pic:'jihoon_15a'},
  {"clear":["shadow"]},
  ['nar','','내 {@shadow} 끝을 밟으려고 한 발 내디뎠다. {@shadow}도 한 발 갔다.'],
  {"map":"gatesun_grandma","tap":[["grandma",1210,750,80]]},
  ['think','smile','(처음 만난 날도 {@shadow|를} 밟다가 지훈이를 만났지.)'],
  {pic:'jihoon_15b'},['nar','','{@school_gate} 옆에 {@grandma|가} 계셨다. 지훈이가 벌써 옆에서 장바구니 손잡이를 잡고 있었다.'],['nar','','할머니: 「아이고, {@friend} 왔나. ……{@friend} 왔니?」'],
  ['jihoon','smile','{SN}, 부탁 하나만. 나랑 {@grandma} 좀 찍어 줘.'],['nar','','지훈이가 {@phone|을} 내밀었다. {@hand|이} 살짝 망설였다.'],
  ['jihoon','smile','사진첩에 올릴지는 몰라. 그냥…… {@grandma|랑} 웃으면서 찍은 {@photo|이} 없어서. 맨날 {@grandma} {@hand}만 찍었거든.'],
  ['jihoon','smile','근데 안 촌스럽게 찍어 줘. 알지? 턱 내리고, {@eye} 크게!'],
  {pic:'jihoon_15'},['nar','','지훈이가 턱을 내리고 {@eye|을} 크게 뜨고 브이를 했다. 셀카 얼굴이었다.'],['nar','','{@grandma|는} 두 {@hand|으로} 브이를 하셨다. 마디가 굵고 깨 냄새가 나는 손이었다.'],
  ['think','smile','(빛은 딱 좋은데, 지훈이 얼굴이 딱딱해.)'],
  {flag:'H04_ask',is:1,lines:[['think','smile','(영민이 찍을 때 물어보고 기다렸지. 포즈가 끝날 때까지.)']]},
  {flag:'H06_pass',is:1,lines:[['think','sad','(처음 {@grandma} 뵌 날, {@grandma|가} 물어보셨는데 나 대답을 못 했지.)']]},
  {flag:'H06_call',is:1,lines:[['think','smile','(처음 {@grandma} 뵌 날, 내가 {@grandma} 말을 따라 했지. 그러고 죄송하다고 했어.)']]},
  {flag:'H06_greet',is:1,lines:[['think','smile','(처음 {@grandma} 뵌 날, {@grandma|가} 「천천히 하꾸마」 하셨지.)']]},
  {flag:'H06_voice',is:1,lines:[['think','smile','(처음 {@grandma} 뵌 날, 여기서 지호한테 「웃긴 거 아니야」 했지.)']]}],
 ask:'어떻게 찍을까?',
 choices:[
  {k:'A',text:'할머니께 말한다. 「{@grandma}, 브이는 좀 촌스러워요. {@hand} 내려 주세요.」',pts:{jihoon:0},r:[
   {pic:'jihoon_15_A'},['nar','','{@grandma|가} 브이를 천천히 내리셨다. 웃던 얼굴이 멈췄다.'],['think','smile','(지훈이 말만 듣고, {@grandma|가} 좋아서 하신 브이를 내리게 했어.)'],
   ['me','smile','죄송해요, {@grandma}. 브이 좋아요. 다시 해 주세요.'],['nar','','할머니: 「할매도 브이 할 줄 안데이. ……{@grandma}도 브이 할 줄 알아.」'],
   ['jihoon','sad','내가 안 촌스럽게 해 달라고 해서 그래. {@grandma}, 미안해.']]},
  {k:'B',text:'할머니께 먼저 여쭌다. 「{@grandma}, {@photo} 찍어도 돼요? 반 사진첩에 올릴 수도 있대요.」',pts:{jihoon:2},r:[
   {pic:'jihoon_15'},['nar','','할머니: 「아이고, 할매한테도 묻나? 찍어라. 올리는 건 할매한테 한 번 더 묻고. ……올리는 건 {@grandma}한테 한 번 더 묻고.」'],['jihoon','surprised','……{@grandma}도 물어보는 거 알아?'],
   ['nar','','할머니: 「할매도 다 안다. 니만 아나. ……{@grandma}도 다 알아. 너만 아니?」'],['nar','','{@grandma|가} 지훈이 어깨에 {@hand|을} 턱 올리셨다.'],
   {pic:'jihoon_15d'},['nar','','지훈이가 웃음을 터뜨렸다. 턱 내리는 것도 잊어버렸다.'],['me','surprised','지훈아, 지금 이것도 찍어도 돼?'],['jihoon','smile','(웃으면서) ……찍어.']]},
  {k:'C',text:'포즈 {@photo|을} 찍고 나서 말한다. 「한 장 더. 이번엔 그냥 서 있어 봐. 둘 다 보여 줄게, 네가 골라.」',pts:{jihoon:2},r:[
   {pic:'jihoon_15'},['me','smile','하나, 둘. 찰칵. ……한 장 더. {@grandma|랑} 얘기해도 돼.'],['jihoon','smile','그냥? 그럼 완전 촌스럽게 나오는데.'],
   ['nar','','지훈이가 브이를 내리고 섰다. {@grandma|가} 지훈이 머리를 쓰다듬다가 어깨에 {@hand|을} 올리셨다.'],['nar','','할머니: 「우리 강아지, 많이 컸네.」'],['think','smile','(할머니들은 귀여운 손주를 「강아지」라고 부르신대.)'],
   ['jihoon','smile','아, {@grandma}! 나 강아지 아니라고!'],['nar','','지훈이가 귀 끝까지 빨개져서 웃었다. {@eye}까지 웃었다. 찰칵!'],['nar','','두 장을 보여 주자 지훈이가 두 번째 {@photo|을} 가리켰다.']]},
  {k:'D',text:'묻지 않고 필터를 켠다. 「얼굴 반짝이는 거 하자. 그럼 안 촌스러울 거야.」',pts:{jihoon:1},r:[
   {pic:'jihoon_15_D'},['nar','','화면 속 두 얼굴이 반짝반짝 매끈해졌다. {@grandma} 주름이 싹 사라졌다.'],['nar','','할머니: 「이기 누꼬? 할매 아이다. ……이게 누구야? {@grandma|가} 아니네.」'],
   ['jihoon','smile','……어? {@grandma} {@hand} 주름이 다 없어졌네.'],['nar','','지훈이가 바로 필터를 껐다. 그리고 필터 없이 다시 찍어 달라고 했다.']]}],
 post:[
  {only:['A'],lines:[{pic:'jihoon_15_A'}]},
  {only:['D'],lines:[{pic:'jihoon_15_D'}]},
  {only:['A','D'],lines:[['nar','','다시 찍을 때, {@grandma|가} 지훈이 어깨에 {@hand|을} 올리셨다. 지훈이가 「{@grandma}!」 하고 웃었다. 내가 「한 장 더 찍어도 돼?」 하고 묻자 지훈이가 고개를 끄덕였다. 찰칵!']]},
  {pic:'jihoon_15g'},['nar','','{@photo} 속 지훈이는 {@grandma} {@hand|을} 어깨에 얹고 웃었다. 턱도 안 내리고, {@eye}도 크게 안 뜨고.'],['jihoon','surprised','……이거 진짜 나야?'],
  ['me','smile','응. 너야.'],['jihoon','smile','촌스럽다.'],['nar','','그런데 {@eye}까지 웃고 있었다.'],['jihoon','laugh','……근데 좋다.'],
  ['nar','','{@phone|을} 돌려받은 지훈이가 {@sun|를} 등 뒤에 두고 선 나를 봤다.'],
  {pic:'jihoon_15h'},['jihoon','smile','잠깐! 거기 서 봐. 빛이 딱 좋아!'],['nar','','처음 만난 날이랑 같은 말이었다.'],['jihoon','surprised','……찍어도 돼?'],
  ['nar','','이번엔 {@phone|을} 내리고, 내 대답을 기다렸다.'],['me','smile','응.'],['nar','','찰칵! 노란 빛 속에 내가 웃고 있었다. 내 {@shadow|가} {@grandma} 장바구니까지 닿아 있었다.'],
  {flag:'H08_duck',is:1,lines:[['nar','','{@bag}에 달린 꽥이도 같이 나와 있었다.']]},
  ['jihoon','surprised','{@photo} 한 장만…… 올려도 돼?'],['nar','','이번엔 제목을 먼저 정해 놓지 않았다.'],
  {flag:'H02_up',is:1,lines:[['think','smile','(처음엔 묻기도 전에 제목부터 정했지.)']]},
  ['jihoon','smile','싫으면 안 올려. 「안 올린 거」에 넣어도 좋은 {@photo|이야}.'],['me','smile','응. 근데 올리기 전에 한 번 더 보여 줘. 제목도 같이 정하자.'],['jihoon','smile','오케이. 약속.'],
  {flag:'H11_heart',is:1,lines:[['jihoon','smile','아, 그리고 그 {@shadow} {@photo}. {@name} 써서 다시 냈어. 「찍은 사람: 배지훈」.']]},
  {flag:'H14_self',is:1,lines:[['jihoon','smile','참깨 {@photo}, 사진첩에 올렸어. 하트 세 개. 하나는 {@grandma}. ……괜찮았어.']]},
  {flag:'H14_print',is:1,lines:[['nar','','지훈이가 {@bag}에서 작은 {@photo|을} 꺼내 건네주었다. 깨 자루 위에서 자는 참깨였다.'],['jihoon','smile','하트 대신. 약속했잖아.']]},
  ['nar','','지훈이가 {@grandma} 장바구니 손잡이를 잡고, 돌아서서 {@hand|을} 크게 흔들었다.'],['jihoon','smile','다음에 봐!'],['nar','','할머니: 「또 보재이~! ……또 보자~!」'],
  {k:'hand',goal:'「{x}」 흔들기',bag:['hand','shoes','sock','pocket','knee']},
  {pic:'jihoon_15h'},['nar','','나도 {@hand|을} 크게 흔들었다.'],['nar','','신호가 바뀌었다. 두 사람과 장바구니의 긴 {@shadow|가} 횡단보도를 건넜다.'],['nar','','나는 손가락 네모 안에 {@shadow} 셋을 담았다.'],
  ['me','smile','찰칵.'],['think','smile','(이건 안 올려. 나만 봤으니까.)']],
 eve:{lead:[['dad','smile','오늘은 아빠가 일찍 왔어.'],['me','smile','와, {d}다! {d}, {m}, 오늘 지훈이 {@grandma|가} 또 오셨어. 지훈이가 {@grandma|랑} 같이 찍어 달래. 안 촌스럽게.'],
   ['dad','smile','그래서 어떻게 찍었어?']],
  A:[['me','smile','{@grandma} 브이가 촌스럽다고 {@hand} 내려 달라고 했어. 그러고 바로 죄송하다고 했더니 다시 브이 해 주셨어.'],
   ['dad','smile','지훈이가 안 촌스럽게 찍어 달래서 그랬구나. 그런데 {@grandma|는} 손주랑 찍는 게 신나서 브이를 하셨을 거야. 그래도 바로 죄송하다고 해서 {@grandma}도 다시 웃으셨네.']],
  B:[['me','smile','할머니께 먼저 「찍어도 돼요?」 하고 여쭤봤어. {@grandma|가} 「할매한테도 묻나?」 하고 좋아하셨어. 지훈이가 「할머니도 물어보는 거 알아?」 하니까, 「할매도 다 안다. 니만 아나.」 하셨어. 할머니도 다 안다는 뜻이래.'],['dad','smile','하하, {@grandma}도 찍히는 사람이니까 물어봐 줘서 좋으셨겠다.']],
  C:[['me','smile','그냥 서 있는 것도 찍어서 지훈이가 고르게 했어. 그냥 서 있는 걸 골랐어.'],['dad','smile','지훈이 {@photo|을} 지훈이가 골랐구나.']],
  D:[['me','smile','필터를 켰더니 {@grandma|가} 「이게 누구야」 하셨어.'],['dad','laugh','주름이 없어지니까 {@grandma|가} 아닌 것 같았구나.']],
  common:[['me','smile','지훈이가 {@photo} 보고 「촌스럽다」 하더니, {@eye}까지 웃으면서 「근데 좋다」 했어. 그리고 나한테 찍어도 되냐고 묻고, 대답할 때까지 기다렸어.'],['mom','smile','지훈이가 네 대답을 기다려 줬구나.']]}}
];

// the new words in Jihoon's scenes (photo, cloud, school_gate, shoes, pocket, bag, sticker, water, cat, ball, hand are already in the game)
window.EP_WORDS_JN={
 shadow:{ko:'그림자',en:'shadow',id:'bayangan',vi:'cái bóng',zh:'影子',ja:'かげ',ru:'тень'},
 phone:{ko:'휴대폰',en:'phone',id:'ponsel',vi:'điện thoại',zh:'手机',ja:'スマホ',ru:'телефон'},
 camera:{ko:'카메라',en:'camera',id:'kamera',vi:'máy ảnh',zh:'相机',ja:'カメラ',ru:'фотоаппарат'},
 flower:{ko:'꽃',en:'flower',id:'bunga',vi:'bông hoa',zh:'花',ja:'はな',ru:'цветок'},
 eye:{ko:'눈',en:'eye',id:'mata',vi:'con mắt',zh:'眼睛',ja:'め',ru:'глаз'},
 grandma:{ko:'할머니',en:'grandma',id:'nenek',vi:'bà',zh:'奶奶',ja:'おばあちゃん',ru:'бабушка'},
 doll:{ko:'인형',en:'stuffed toy',id:'boneka',vi:'thú bông',zh:'玩偶',ja:'ぬいぐるみ',ru:'мягкая игрушка'},
 friend:{ko:'친구',en:'friend',id:'teman',vi:'người bạn',zh:'朋友',ja:'ともだち',ru:'друг'},
 sand:{ko:'모래',en:'sand',id:'pasir',vi:'cát',zh:'沙子',ja:'すな',ru:'песок'},
 tree:{ko:'나무',en:'tree',id:'pohon',vi:'cái cây',zh:'树',ja:'き',ru:'дерево'},
 name:{ko:'이름',en:'name',id:'nama',vi:'cái tên',zh:'名字',ja:'なまえ',ru:'имя'},
 spider:{ko:'거미',en:'spider',id:'laba-laba',vi:'con nhện',zh:'蜘蛛',ja:'クモ',ru:'паук'},
 teacher:{ko:'선생님',en:'teacher',id:'guru',vi:'cô giáo',zh:'老师',ja:'せんせい',ru:'учительница'},
 sun:{ko:'해',en:'sun',id:'matahari',vi:'mặt trời',zh:'太阳',ja:'たいよう',ru:'солнце'}};

// ---- what Jihoon's scenes need from the engine (on top of meet.js and the other per-friend files) ----
// a choice's reaction (r) is said as plain lines; when it holds {pic}/{lay}/{flag} steps it plays at the start of post instead (runSteps handles those)
for(const e of EP.jihoon)for(const o of e.choices)if(o.r&&o.r.some(x=>!Array.isArray(x))){e.post=[{only:[o.k],lines:o.r}].concat(e.post||[]);o.r=[]}
{const add=window.EP_WORDS_JN;for(const[k,w]of Object.entries(add))if(!D2WORDS[k])D2WORDS[k]=w;d2Merge()}
for(const k of Object.keys(EP_WORDS_JN))CARDS_HAVE.add(k);
// Grandma talks like the teacher: her own face (faces/grandma_*.jpg) and, as her name, the word the player learns for 할머니
NAME.grandma='할머니';
// the shadow photo in meeting 1 shows my own shadow: a boy and a girl version (scenes/jihoon_01f_m.jpg / _f.jpg)
if(typeof HEROPIC!=='undefined')HEROPIC.add('jihoon_01f');HEROPIC.add('jihoon_04e');// (12/19 owner) 4회: 지훈이가 내가 든 내 웃는 사진을 가리킴 — 남·여 그림(jihoon_04e_m/_f)
{const _nmJn=nm;nm=function(id){if(id==='grandma')return LANGS[LANG].words.grandma||'할머니';return _nmJn(id)}}
// ep.friend = the classmate who is the {friend} of a find (Day 9: stand next to Youngmin): tapping them answers that find; the camera glides over to them like Mom's missions
{const _findJn=find;find=function(k,done,goal,label){const e=SCENE_EP,f=e&&e.friend;
 if(f&&k==='friend'){WORDKEY[f]='friend';const d=done;done=function(){delete WORDKEY[f];return d&&d.apply(this,arguments)}}
 const r=_findJn(k,done,goal,label);if(f&&k==='friend')setTimeout(()=>lookAt(f),300);return r}}
// test shortcuts: #jn5 = the morning of the day you meet Jihoon the 5th time (Day 6); #jn5eve = that evening; #jn15b = Day 16R with the flags off
{const h=location.hash.match(/^#jn(\d+)(eve|b)?$/);
 if(h)setTimeout(()=>{const k=+h[1];HEART_D1={};FOUND.add('handkerchief');MEET={jihoon:k-1};
  if(h[2]!=='b'){if(k>1)FLAGS.H02_wait=true;if(k>2)FLAGS.H03_keep=true;if(k>3)FLAGS.H04_ask=true;if(k>4)FLAGS.H05_swap=true;if(k>5)FLAGS.H06_greet=true;
   if(k>7)FLAGS.H08_duck=true;if(k>9)FLAGS.H10_kept=true;if(k>10)FLAGS.H11_heart=true;if(k>13)FLAGS.H14_print=true}
  else{if(k>1)FLAGS.H02_left=true;if(k>4)FLAGS.H05_joke=true;if(k>5)FLAGS.H06_pass=true;if(k>9)FLAGS.H10_himself=true;if(k>13)FLAGS.H14_none=true}const day=k+1;
  if(h[2]!=='eve'){startDay(day);return}
  setDay(day);PICKS=['jihoon'];EPIDX.jihoon=k-1;TODAYEP.jihoon=EP.jihoon[k-1];MEET.jihoon=k;D2CHOICE.jihoon='B';
  stage='d2_after';load('class');useDoor()},103)}
// Day 7 (meeting 6, 형 점퍼): on the map Jihoon walks in his brother's green jumper, as in that day's pictures (walk/jihoon_jumper[_nobag].png, 11/07).
// Through the engine's walkSrc, so his seated picture (seat/) is never touched (11/07: the whole walk sheet showed at his desk)
{const _wsJn=walkSrc;walkSrc=function(id){const s=_wsJn(id);return id==='jihoon'&&typeof SCENE_EP!=='undefined'&&SCENE_EP&&SCENE_EP===EP.jihoon[5]?s.replace('walk/jihoon','walk/jihoon_jumper').replace('_jumper_pe','_jumper'):s}
 setInterval(()=>{if(typeof npcs==='undefined')return;const n=npcs.find(q=>q.id==='jihoon'&&!q.seat&&q.el);if(!n)return;const u=`url("${walkSrc('jihoon')}")`;if(n.el.style.backgroundImage!==u)n.el.style.backgroundImage=u},400)}

// the gate map's upper path and lower pavement leave a thin gap (a few px) along their seam, so a hero starting at the entrance (900,480) got stuck at its edge and could never walk to a friend standing on the lower pavement (Day 16: Jihoon, 11/08). One bridge polygon across the seam.
{const bridge=()=>{for(const g of [typeof MAPS!=='undefined'&&MAPS.gatesun&&MAPS.gatesun.walk,typeof EXTRA_MAPS!=='undefined'&&EXTRA_MAPS.gatesun&&EXTRA_MAPS.gatesun.walk])if(g&&!g.some(p=>p._bridge)){const p=[[740,578],[1000,556],[1000,580],[740,612]];p._bridge=1;g.push(p)}};
 bridge();addEventListener('load',bridge)}
