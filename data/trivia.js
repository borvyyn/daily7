// Daily 7 content. One entry per day; after the last day it loops back to the first.
// Each question: q = {en, ja, zh} question text, o = {en, ja, zh} four options, a = index of the right option (0-3).
window.TRIVIA = {
  days: [
    {
      theme: { en:"Food", ja:"グルメ", zh:"美食" },
      questions: [
        { q: { en:"Which fruit has its seeds on the outside?", ja:"種が外側についている果物はどれ？", zh:"哪種水果的種子長在外面？" },
          o: { en: ["Banana","Strawberry","Kiwi","Grape"], ja: ["バナナ","イチゴ","キウイ","ブドウ"], zh: ["香蕉","草莓","奇異果","葡萄"] }, a: 1 },
        { q: { en:"What is the main ingredient of guacamole?", ja:"ワカモレの主な材料は？", zh:"酪梨醬（Guacamole）的主要食材是？" },
          o: { en: ["Avocado","Pea","Cucumber","Lime"], ja: ["アボカド","グリーンピース","キュウリ","ライム"], zh: ["酪梨","豌豆","小黃瓜","萊姆"] }, a: 0 },
        { q: { en:"Sushi rice is seasoned with…", ja:"寿司のシャリに混ぜる調味料は？", zh:"壽司飯是用什麼調味的？" },
          o: { en: ["Soy sauce","Milk","Vinegar","Lemon juice"], ja: ["しょうゆ","牛乳","酢","レモン汁"], zh: ["醬油","牛奶","醋","檸檬汁"] }, a: 2 },
        { q: { en:"Kimchi comes from which country?", ja:"キムチの発祥の国は？", zh:"泡菜源自哪個國家？" },
          o: { en: ["China","Thailand","Vietnam","Korea"], ja: ["中国","タイ","ベトナム","韓国"], zh: ["中國","泰國","越南","韓國"] }, a: 3 },
        { q: { en:"Marzipan is made mainly from which nut?", ja:"マジパンの主な原料のナッツは？", zh:"杏仁膏（馬吉潘）主要用哪種堅果做成？" },
          o: { en: ["Peanut","Almond","Walnut","Cashew"], ja: ["ピーナッツ","アーモンド","クルミ","カシューナッツ"], zh: ["花生","杏仁","核桃","腰果"] }, a: 1 },
        { q: { en:"Bubble tea was invented in…", ja:"タピオカミルクティーが生まれた場所は？", zh:"珍珠奶茶發源於哪裡？" },
          o: { en: ["Taiwan","Japan","Thailand","Hong Kong"], ja: ["台湾","日本","タイ","香港"], zh: ["台灣","日本","泰國","香港"] }, a: 0 },
        { q: { en:"The most expensive spice by weight is…", ja:"重さあたりで最も高価なスパイスは？", zh:"以重量計算，最昂貴的香料是？" },
          o: { en: ["Vanilla","Cinnamon","Black pepper","Saffron"], ja: ["バニラ","シナモン","黒コショウ","サフラン"], zh: ["香草","肉桂","黑胡椒","番紅花"] }, a: 3 }
      ]
    },
    {
      theme: { en:"Space", ja:"宇宙", zh:"太空" },
      questions: [
        { q: { en:"Which planet is closest to the Sun?", ja:"太陽に一番近い惑星は？", zh:"離太陽最近的行星是？" },
          o: { en: ["Venus","Mercury","Mars","Earth"], ja: ["金星","水星","火星","地球"], zh: ["金星","水星","火星","地球"] }, a: 1 },
        { q: { en:"What is the largest planet in our solar system?", ja:"太陽系で一番大きい惑星は？", zh:"太陽系最大的行星是？" },
          o: { en: ["Saturn","Neptune","Jupiter","Uranus"], ja: ["土星","海王星","木星","天王星"], zh: ["土星","海王星","木星","天王星"] }, a: 2 },
        { q: { en:"Which planet is called the Red Planet?", ja:"「赤い惑星」と呼ばれるのは？", zh:"被稱為「紅色星球」的是？" },
          o: { en: ["Mars","Jupiter","Venus","Mercury"], ja: ["火星","木星","金星","水星"], zh: ["火星","木星","金星","水星"] }, a: 0 },
        { q: { en:"Sunlight takes about how long to reach Earth?", ja:"太陽の光が地球に届くまでの時間は約？", zh:"陽光大約要多久才會到達地球？" },
          o: { en: ["8 seconds","8 hours","8 days","8 minutes"], ja: ["8秒","8時間","8日","8分"], zh: ["8 秒","8 小時","8 天","8 分鐘"] }, a: 3 },
        { q: { en:"Who was the first person to walk on the Moon?", ja:"月面を初めて歩いた人は？", zh:"第一個在月球上行走的人是？" },
          o: { en: ["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","John Glenn"], ja: ["バズ・オルドリン","ユーリイ・ガガーリン","ニール・アームストロング","ジョン・グレン"], zh: ["巴茲・艾德林","尤里・加加林","尼爾・阿姆斯壯","約翰・葛倫"] }, a: 2 },
        { q: { en:"Which planet is famous for its huge, bright rings?", ja:"大きく明るい環で有名な惑星は？", zh:"以巨大明亮的光環聞名的行星是？" },
          o: { en: ["Saturn","Mars","Earth","Mercury"], ja: ["土星","火星","地球","水星"], zh: ["土星","火星","地球","水星"] }, a: 0 },
        { q: { en:"What sits at the center of the Milky Way?", ja:"天の川銀河の中心にあるのは？", zh:"銀河系的中心是什麼？" },
          o: { en: ["The Sun","A giant star","A supermassive black hole","A nebula"], ja: ["太陽","巨大な恒星","超大質量ブラックホール","星雲"], zh: ["太陽","一顆巨大恆星","超大質量黑洞","星雲"] }, a: 2 }
      ]
    },
    {
      theme: { en:"Animals", ja:"動物", zh:"動物" },
      questions: [
        { q: { en:"What is the fastest land animal?", ja:"陸上で一番速い動物は？", zh:"陸地上跑最快的動物是？" },
          o: { en: ["Lion","Horse","Cheetah","Ostrich"], ja: ["ライオン","ウマ","チーター","ダチョウ"], zh: ["獅子","馬","獵豹","鴕鳥"] }, a: 2 },
        { q: { en:"How many hearts does an octopus have?", ja:"タコの心臓はいくつ？", zh:"章魚有幾顆心臟？" },
          o: { en: ["1","3","2","8"], ja: ["1つ","3つ","2つ","8つ"], zh: ["1 顆","3 顆","2 顆","8 顆"] }, a: 1 },
        { q: { en:"What is the largest animal ever known?", ja:"史上最大の動物は？", zh:"已知史上最大的動物是？" },
          o: { en: ["Blue whale","T. rex","African elephant","Megalodon"], ja: ["シロナガスクジラ","ティラノサウルス","アフリカゾウ","メガロドン"], zh: ["藍鯨","暴龍","非洲象","巨齒鯊"] }, a: 0 },
        { q: { en:"What color is a polar bear's skin?", ja:"ホッキョクグマの皮膚の色は？", zh:"北極熊的皮膚是什麼顏色？" },
          o: { en: ["White","Pink","Gray","Black"], ja: ["白","ピンク","灰色","黒"], zh: ["白色","粉紅色","灰色","黑色"] }, a: 3 },
        { q: { en:"Which bird can fly backwards?", ja:"後ろ向きに飛べる鳥は？", zh:"哪種鳥可以向後飛？" },
          o: { en: ["Eagle","Hummingbird","Penguin","Owl"], ja: ["ワシ","ハチドリ","ペンギン","フクロウ"], zh: ["老鷹","蜂鳥","企鵝","貓頭鷹"] }, a: 1 },
        { q: { en:"Which of these mammals can truly fly?", ja:"本当に「飛べる」哺乳類はどれ？", zh:"下列哪種哺乳類真的會飛？" },
          o: { en: ["Flying squirrel","Sugar glider","Colugo","Bat"], ja: ["モモンガ","フクロモモンガ","ヒヨケザル","コウモリ"], zh: ["鼯鼠","蜜袋鼯","鼯猴","蝙蝠"] }, a: 3 },
        { q: { en:"How many legs does a spider have?", ja:"クモの脚は何本？", zh:"蜘蛛有幾隻腳？" },
          o: { en: ["6","8","10","12"], ja: ["6本","8本","10本","12本"], zh: ["6 隻","8 隻","10 隻","12 隻"] }, a: 1 }
      ]
    },
    {
      theme: { en:"Geography", ja:"地理", zh:"地理" },
      questions: [
        { q: { en:"What is the largest ocean on Earth?", ja:"地球で一番大きい海は？", zh:"地球上最大的海洋是？" },
          o: { en: ["Atlantic","Indian","Pacific","Arctic"], ja: ["大西洋","インド洋","太平洋","北極海"], zh: ["大西洋","印度洋","太平洋","北冰洋"] }, a: 2 },
        { q: { en:"What is the capital of Australia?", ja:"オーストラリアの首都は？", zh:"澳洲的首都是？" },
          o: { en: ["Sydney","Canberra","Melbourne","Perth"], ja: ["シドニー","キャンベラ","メルボルン","パース"], zh: ["雪梨","坎培拉","墨爾本","伯斯"] }, a: 1 },
        { q: { en:"Mount Everest sits on the border of Nepal and…", ja:"エベレストはネパールとどこの国境にある？", zh:"聖母峰位於尼泊爾和哪裡的邊界上？" },
          o: { en: ["China","India","Bhutan","Pakistan"], ja: ["中国","インド","ブータン","パキスタン"], zh: ["中國","印度","不丹","巴基斯坦"] }, a: 0 },
        { q: { en:"Which continent has the most countries?", ja:"国の数が一番多い大陸は？", zh:"哪一洲的國家數量最多？" },
          o: { en: ["Asia","Europe","South America","Africa"], ja: ["アジア","ヨーロッパ","南アメリカ","アフリカ"], zh: ["亞洲","歐洲","南美洲","非洲"] }, a: 3 },
        { q: { en:"What is the smallest country in the world?", ja:"世界で一番小さい国は？", zh:"世界上最小的國家是？" },
          o: { en: ["Monaco","San Marino","Vatican City","Liechtenstein"], ja: ["モナコ","サンマリノ","バチカン市国","リヒテンシュタイン"], zh: ["摩納哥","聖馬利諾","梵蒂岡","列支敦斯登"] }, a: 2 },
        { q: { en:"Which country has the largest land area?", ja:"面積が世界一大きい国は？", zh:"面積最大的國家是？" },
          o: { en: ["Russia","Canada","China","USA"], ja: ["ロシア","カナダ","中国","アメリカ"], zh: ["俄羅斯","加拿大","中國","美國"] }, a: 0 },
        { q: { en:"Which city is nicknamed “the Big Apple”?", ja:"「ビッグアップル」と呼ばれる都市は？", zh:"哪座城市的暱稱是「大蘋果」？" },
          o: { en: ["Los Angeles","Chicago","London","New York"], ja: ["ロサンゼルス","シカゴ","ロンドン","ニューヨーク"], zh: ["洛杉磯","芝加哥","倫敦","紐約"] }, a: 3 }
      ]
    },
    {
      theme: { en:"Games & Anime", ja:"ゲーム＆アニメ", zh:"遊戲與動漫" },
      questions: [
        { q: { en:"Who is Mario's brother?", ja:"マリオの弟は？", zh:"瑪利歐的弟弟是誰？" },
          o: { en: ["Wario","Yoshi","Luigi","Toad"], ja: ["ワリオ","ヨッシー","ルイージ","キノピオ"], zh: ["瓦利歐","耀西","路易吉","奇諾比奧"] }, a: 2 },
        { q: { en:"Which Pokémon is #001 in the National Pokédex?", ja:"全国図鑑No.001のポケモンは？", zh:"全國圖鑑編號 001 的寶可夢是？" },
          o: { en: ["Pikachu","Bulbasaur","Charmander","Mew"], ja: ["ピカチュウ","フシギダネ","ヒトカゲ","ミュウ"], zh: ["皮卡丘","妙蛙種子","小火龍","夢幻"] }, a: 1 },
        { q: { en:"How many blocks make up each Tetris piece?", ja:"テトリスのブロックは何マスでできている？", zh:"俄羅斯方塊的每一塊由幾個方格組成？" },
          o: { en: ["4","3","5","6"], ja: ["4マス","3マス","5マス","6マス"], zh: ["4 格","3 格","5 格","6 格"] }, a: 0 },
        { q: { en:"In The Legend of Zelda, what is the princess called?", ja:"『ゼルダの伝説』の姫の名前は？", zh:"《薩爾達傳說》裡的公主叫什麼名字？" },
          o: { en: ["Peach","Daisy","Rosalina","Zelda"], ja: ["ピーチ","デイジー","ロゼッタ","ゼルダ"], zh: ["碧姬","黛西","羅潔塔","薩爾達"] }, a: 3 },
        { q: { en:"Which company makes the PlayStation?", ja:"プレイステーションを作っている会社は？", zh:"PlayStation 是哪家公司推出的？" },
          o: { en: ["Nintendo","Sony","Microsoft","Sega"], ja: ["任天堂","ソニー","マイクロソフト","セガ"], zh: ["任天堂","索尼","微軟","世嘉"] }, a: 1 },
        { q: { en:"Which anime follows the Straw Hat Pirates?", ja:"「麦わらの一味」が登場するアニメは？", zh:"「草帽海賊團」出自哪部動畫？" },
          o: { en: ["Naruto","One Piece","Bleach","Dragon Ball"], ja: ["NARUTO","ONE PIECE","BLEACH","ドラゴンボール"], zh: ["火影忍者","航海王","死神","七龍珠"] }, a: 1 },
        { q: { en:"In Minecraft, which mob explodes when it gets close?", ja:"マイクラで近づくと爆発するモブは？", zh:"在 Minecraft 裡，靠近你就會爆炸的生物是？" },
          o: { en: ["Zombie","Enderman","Skeleton","Creeper"], ja: ["ゾンビ","エンダーマン","スケルトン","クリーパー"], zh: ["殭屍","終界使者","骷髏","苦力怕"] }, a: 3 }
      ]
    },
    {
      theme: { en:"Human Body", ja:"人体", zh:"人體" },
      questions: [
        { q: { en:"What is the largest organ of the human body?", ja:"人体で一番大きい器官は？", zh:"人體最大的器官是？" },
          o: { en: ["Liver","Brain","Skin","Lungs"], ja: ["肝臓","脳","皮膚","肺"], zh: ["肝臟","大腦","皮膚","肺"] }, a: 2 },
        { q: { en:"How many bones does an adult human have?", ja:"大人の骨はおよそ何本？", zh:"成年人有幾塊骨頭？" },
          o: { en: ["186","206","226","306"], ja: ["186本","206本","226本","306本"], zh: ["186 塊","206 塊","226 塊","306 塊"] }, a: 1 },
        { q: { en:"Which blood type is the “universal donor”?", ja:"誰にでも輸血できる「万能供血者」の血液型は？", zh:"被稱為「萬能捐血者」的血型是？" },
          o: { en: ["O negative","AB positive","A negative","B positive"], ja: ["O型Rh−","AB型Rh+","A型Rh−","B型Rh+"], zh: ["O 型 Rh 陰性","AB 型 Rh 陽性","A 型 Rh 陰性","B 型 Rh 陽性"] }, a: 0 },
        { q: { en:"What is the hardest substance in the human body?", ja:"人体で一番かたい部分は？", zh:"人體最堅硬的物質是？" },
          o: { en: ["Bone","Fingernail","Cartilage","Tooth enamel"], ja: ["骨","爪","軟骨","歯のエナメル質"], zh: ["骨頭","指甲","軟骨","牙齒琺瑯質"] }, a: 3 },
        { q: { en:"Which part of the eye gives it its color?", ja:"目の色を決めている部分は？", zh:"眼睛的顏色來自哪個部位？" },
          o: { en: ["Pupil","Iris","Retina","Cornea"], ja: ["瞳孔","虹彩","網膜","角膜"], zh: ["瞳孔","虹膜","視網膜","角膜"] }, a: 1 },
        { q: { en:"How many chambers does the human heart have?", ja:"人間の心臓の部屋はいくつ？", zh:"人類的心臟有幾個腔室？" },
          o: { en: ["2","3","4","6"], ja: ["2つ","3つ","4つ","6つ"], zh: ["2 個","3 個","4 個","6 個"] }, a: 2 },
        { q: { en:"Your skin makes which vitamin in sunlight?", ja:"日光を浴びると皮膚で作られるビタミンは？", zh:"皮膚照到陽光會製造哪種維生素？" },
          o: { en: ["Vitamin D","Vitamin C","Vitamin A","Vitamin B12"], ja: ["ビタミンD","ビタミンC","ビタミンA","ビタミンB12"], zh: ["維生素 D","維生素 C","維生素 A","維生素 B12"] }, a: 0 }
      ]
    },
    {
      theme: { en:"History", ja:"歴史", zh:"歷史" },
      questions: [
        { q: { en:"Who painted the Mona Lisa?", ja:"『モナ・リザ』を描いたのは？", zh:"《蒙娜麗莎》是誰畫的？" },
          o: { en: ["Michelangelo","Leonardo da Vinci","Raphael","Van Gogh"], ja: ["ミケランジェロ","レオナルド・ダ・ヴィンチ","ラファエロ","ゴッホ"], zh: ["米開朗基羅","達文西","拉斐爾","梵谷"] }, a: 1 },
        { q: { en:"Which Ancient Wonder of the World still stands?", ja:"世界の七不思議で今も残っているのは？", zh:"古代世界七大奇蹟中，哪一個至今仍存在？" },
          o: { en: ["Colossus of Rhodes","Hanging Gardens","Lighthouse of Alexandria","Great Pyramid of Giza"], ja: ["ロドス島の巨像","バビロンの空中庭園","アレクサンドリアの大灯台","ギザの大ピラミッド"], zh: ["羅德島巨像","空中花園","亞歷山卓燈塔","吉薩大金字塔"] }, a: 3 },
        { q: { en:"The Olympic Games began in which country?", ja:"オリンピックが始まった国は？", zh:"奧運起源於哪個國家？" },
          o: { en: ["Italy","Greece","Egypt","France"], ja: ["イタリア","ギリシャ","エジプト","フランス"], zh: ["義大利","希臘","埃及","法國"] }, a: 1 },
        { q: { en:"In what year did World War II end?", ja:"第二次世界大戦が終わった年は？", zh:"第二次世界大戰在哪一年結束？" },
          o: { en: ["1918","1939","1945","1950"], ja: ["1918年","1939年","1945年","1950年"], zh: ["1918 年","1939 年","1945 年","1950 年"] }, a: 2 },
        { q: { en:"Which ship sank in 1912 after hitting an iceberg?", ja:"1912年に氷山に衝突して沈んだ船は？", zh:"1912 年撞上冰山沉沒的船是？" },
          o: { en: ["Titanic","Lusitania","Mayflower","Bismarck"], ja: ["タイタニック号","ルシタニア号","メイフラワー号","ビスマルク"], zh: ["鐵達尼號","露西塔尼亞號","五月花號","俾斯麥號"] }, a: 0 },
        { q: { en:"What was the first artificial satellite?", ja:"世界初の人工衛星は？", zh:"世界上第一顆人造衛星是？" },
          o: { en: ["Apollo 11","Explorer 1","Vostok 1","Sputnik 1"], ja: ["アポロ11号","エクスプローラー1号","ボストーク1号","スプートニク1号"], zh: ["阿波羅 11 號","探險者 1 號","東方 1 號","史普尼克 1 號"] }, a: 3 },
        { q: { en:"Who was the first emperor of a unified China?", ja:"中国を初めて統一した皇帝は？", zh:"第一位統一中國的皇帝是？" },
          o: { en: ["Kublai Khan","Qin Shi Huang","Emperor Wu of Han","Taizong of Tang"], ja: ["フビライ・ハン","始皇帝","漢の武帝","唐の太宗"], zh: ["忽必烈","秦始皇","漢武帝","唐太宗"] }, a: 1 }
      ]
    }
  ]
};
