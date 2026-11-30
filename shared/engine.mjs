/**
 * Court coordinates are identical on both clients and the server; the display
 * may mirror them. All time values are in seconds. Only the caller owns a clock.
 */
export const W = 1000;
export const H = 560;
export const GOAL_HALF = 90;
export const TICK_RATE = 60;
export const RULESET = 2;

export const MAPS = Object.freeze([
  { id: 'noel', name: 'ÄÃªm Noel', theme: 'winter', description: 'SÃ¢n tuyáº¿t phá»§ dÃ y. Quáº¡t xÃ©o báº­t biÃªn má»Ÿ gÃ³c gÃ´n.' },
  { id: 'dinh', name: 'SÃ¢n Ä‘Ã¬nh Ä‘Ãªm há»™i', theme: 'festival', description: 'Cháº¡m máº·t trá»‘ng hai bÃªn biÃªn ngang Ä‘á»ƒ báº­t lá»±c cá»±c máº¡nh.' },
  { id: 'denlong', name: 'Phá»‘ Ä‘Ã¨n lá»“ng', theme: 'lantern', description: 'Luá»“ng giÃ³ dá»c giá»¯a sÃ¢n uá»‘n cong Ä‘Æ°á»ng Ä‘Ã¨n. Äá»c chiá»u cá» giÃ³ trÆ°á»›c khi háº¥t.' },
  { id: 'phaohoa', name: 'Há»™i PhÃ¡o Hoa', theme: 'firework', description: 'XuyÃªn vÃ²ng lá»­a giá»¯a sÃ¢n kÃ­ch hoáº¡t ÄÃ¨n PhÃ¡o, báº­t trá»¥ Ä‘Ã¨n Ä‘Ã¡ má»Ÿ gÃ³c hiá»ƒm.' },
  { id: 'tramsen', name: 'Äáº§m Sen TrÄƒng VÃ ng', theme: 'lotus', description: 'Hai lÃ¡ sen Ä‘Ã n há»“i trÃªn máº·t há»“ báº­t náº£y Ä‘Ã¨n tÄƒng tá»‘c Ä‘áº§y báº¥t ngá».' },
  { id: 'dinhmay', name: 'Äá»‰nh MÃ¢y Tháº§n GiÃ³', theme: 'cloud', description: 'Hai máº¯t lá»‘c xoÃ¡y giá»¯a Ä‘á»‰nh mÃ¢y báº» cong Ä‘Æ°á»ng Ä‘Ã¨n theo quá»¹ Ä‘áº¡o xoáº¯n.' },
  { id: 'nuilua', name: 'NÃºi Lá»­a Rá»“ng ThiÃªng', theme: 'volcano', description: 'Hai máº¡ch dung nham phun trÃ o theo nhá»‹p â€” Ä‘á»‘t chÃ¡y vÃ  tÄƒng tá»‘c Ä‘Ã¨n khi bay ngang.' },
  { id: 'bienngoc', name: 'Biá»ƒn Ngá»c Thá»§y Cung', theme: 'ocean', description: 'Thá»§y triá»u Ä‘áº©y nháº¹ Ä‘Æ°á»ng Ä‘Ã¨n cÃ¹ng 2 Ngá»c Trai dá»‹ch chuyá»ƒn tá»©c thá»i xuyÃªn sÃ¢n.' },
  { id: 'rungtre', name: 'Rá»«ng Tre Kiáº¿m Äáº¡o', theme: 'bamboo', description: 'Hai cá»c tre Ä‘Ã n há»“i trÆ°á»£t dá»c Ä‘á»•i gÃ³c liÃªn tá»¥c, táº¡o Ä‘Æ°á»ng quáº¡t báº­t biáº¿n áº£o.' },
  { id: 'cungtrang', name: 'Cung TrÄƒng ÄÃªm Ráº±m', theme: 'moon', description: 'Trá»ng lá»±c TrÄƒng Ráº±m uá»‘n cong quá»¹ Ä‘áº¡o Ä‘Ã¨n giá»¯a sÃ¢n kÃ¨m Sao BÄƒng náº¡p KhÃ­ Tháº¿.' },
  { id: 'hoangthanh', name: 'HoÃ ng ThÃ nh ÄÃ¨n Lá»“ng', theme: 'imperial', description: 'XuyÃªn 2 Cá»•ng Long MÃ´n hoÃ ng kim giá»¯a sÃ¢n Ä‘á»ƒ tÄƒng tá»‘c rá»±c lá»­a & náº¡p KhÃ­ Tháº¿.' },
  { id: 'rungdao', name: 'Rá»«ng Hoa Anh ÄÃ o', theme: 'sakura', description: 'GiÃ³ hoa Ä‘Ã o uá»‘n nháº¹ quá»¹ Ä‘áº¡o cÃ¹ng 2 Äá»‡m Hoa Ä‘Ã n há»“i táº¡o Ä‘Æ°á»ng cong má»¹ miá»u.' },
  { id: 'thapset', name: 'ThÃ¡p SÃ©t LÃ´i ÄÃ¬nh', theme: 'thunder', description: 'Báº­t 2 Trá»¥ SÃ©t LÃ´i ÄÃ¬nh kÃ­ch hoáº¡t SiÃªu SÃ©t phÃ³ng tia Ä‘iá»‡n siÃªu tá»‘c.' },
  { id: 'samac', name: 'á»c Äáº£o Kim Tá»± ThÃ¡p', theme: 'desert', description: 'Hai vÃ²ng cÃ¡t xoÃ¡y áº£o áº£nh Ä‘áº£o chiá»u nhá»‹p nhÃ ng báº» ngoáº·t quá»¹ Ä‘áº¡o Ä‘Ã¨n.' },
  { id: 'thienha', name: 'Báº§u Trá»i NgÃ¢n HÃ ', theme: 'galaxy', description: 'Cá»•ng Sao ÄÃ´i cá»±c quang dá»‹ch chuyá»ƒn dá»c xuyÃªn sÃ¢n kÃ¨m tÄƒng tá»‘c sao bÄƒng.' },
]);

export const ULTS = Object.freeze([
  { id: 'batieu', name: 'Quáº¡t Ba TiÃªu', short: 'Ba TiÃªu', desc: 'Quáº¡t bÃ£o lá»­a Ä‘áº¡t tá»‘c Ä‘á»™ tá»‘i Ä‘a vá»›i táº§m Ä‘Ã³n rá»™ng hÆ¡n.' },
  { id: 'phanthan', name: 'PhÃ¢n ThÃ¢n ÄÃ¨n', short: 'PhÃ¢n ThÃ¢n', desc: 'Táº¡o thÃªm 1 quáº£ Ä‘Ã¨n áº£o áº£nh bay Ä‘á»‘i xá»©ng Ä‘Ã¡nh lá»«a Ä‘á»‘i thá»§.' },
  { id: 'locxoay', name: 'CÆ¡n Lá»‘c XoÃ¡y', short: 'Lá»‘c XoÃ¡y', desc: 'Truyá»n Ä‘á»™ xoÃ¡y cá»±c Ä‘áº¡i lÃ m Ä‘Ã¨n báº» ngoáº·t quá»¹ Ä‘áº¡o giá»¯a sÃ¢n.' },
  { id: 'thienloi', name: 'ThiÃªn LÃ´i GiÃ¡ng', short: 'ThiÃªn LÃ´i', desc: 'PhÃ³ng tia sÃ©t xuyÃªn tháº³ng siÃªu tá»‘c vÆ°á»£t ngÆ°á»¡ng tá»‘i Ä‘a.' },
  { id: 'bangphong', name: 'BÄƒng Phong Tráº¥n', short: 'BÄƒng Phong', desc: 'ÄÃ³ng bÄƒng lÃ m cháº­m Ä‘á»‘i thá»§ 45% vÃ  tung Ä‘Æ°á»ng Ä‘Ã¨n bÄƒng xoÃ¡y láº¡nh.' },
]);

export const POWERUPS = Object.freeze([
  { id: 'speed', name: 'Tháº§n Tá»‘c', color: '#5df5e2', desc: '+28% tá»‘c cháº¡y & há»“i LÆ°á»›t ngay' },
  { id: 'giant', name: 'Quáº¡t Tháº§n', color: '#ffd95e', desc: '+30% táº§m vá»›i quáº¡t & +35% KhÃ­' },
  { id: 'shield', name: 'KhiÃªn Tráº¥n GÃ´n', color: '#64f09d', desc: 'Cháº·n tá»± Ä‘á»™ng 1 cÃº sÃºt sáº¯p vÃ o gÃ´n' },
  { id: 'flame', name: 'Há»a Cáº§u', color: '#ff6e42', desc: 'ÄÃ¨n bá»‘c chÃ¡y tÄƒng 25% tá»‘c Ä‘á»™ tá»©c thÃ¬' },
]);

export const BUFF_CARDS = Object.freeze([
  { id: 'wideFan', name: 'Quáº¡t Äáº¡i BÃ ng', desc: '+18% táº§m vá»›i quáº¡t' },
  { id: 'fastDash', name: 'Tháº§n HÃ nh Bá»™', desc: '-35% há»“i LÆ°á»›t & +14% tá»‘c cháº¡y' },
  { id: 'superSpin', name: 'XoÃ¡y Long Quyá»ƒn', desc: '+65% lá»±c xoÃ¡y & +22% tá»¥ lá»±c' },
  { id: 'quickSpirit', name: 'Tá»¥ KhÃ­ Tháº§n Tá»‘c', desc: '+50% tá»‘c Ä‘á»™ náº¡p KhÃ­ Tháº¿' },
]);

export const ARCADE_STAGES = Object.freeze([
  {
    stage: 1, id: 'ch1', title: 'ChÆ°Æ¡ng 1 Â· Trá»‘ng Há»™i Khai XuÃ¢n', name: 'LÃ¢n Con Tinh Nghá»‹ch',
    mapId: 'dinh', difficulty: 'easy', ult: 'batieu', targetScore: 3, draftBuffs: false,
    subtitle: 'ÄÃ²i láº¡i máº£nh giÃ³ Ä‘áº§u tiÃªn bÃªn trá»‘ng Ä‘Ã¬nh lÃ ng',
    bossOutfit: { coat: 'lac', fan: 'tre', hat: 'mu-hoi' },
    intro: 'ÄÃªm ráº±m khai há»™i, Ngá»c Quáº¡t Tráº¥n Phong bá»‹ bÃ£o tá»‘ xÃ© thÃ nh 6 máº£nh. LÃ¢n Con nháº·t Ä‘Æ°á»£c máº£nh Ä‘áº§u tiÃªn bÃªn sÃ¢n Ä‘Ã¬nh vÃ  cÆ°á»i vang: "ChÃº em cáº§m quáº¡t mo mÃ  dÃ¡m thÃ¡ch Ä‘áº¥u ta sao? Äá»¡ thá»­ cÃº báº­t trá»‘ng nÃ y!"',
    victory: 'LÃ¢n Con gÃ£i Ä‘áº§u bÃ¡i phá»¥c, trao láº¡i Máº£nh GiÃ³ Lá»­a Ä‘áº§u tiÃªn: "Quáº¡t tay cá»©ng Ä‘áº¥y! NhÆ°ng phÃ­a Báº¯c tuyáº¿t rÆ¡i Ä‘ang cÃ³ kiáº¿m khÃ¡ch Ä‘á»£i ngÆ°Æ¡i!"',
    mission: { id: 'power1', text: 'Tung Ã­t nháº¥t 1 cÃº Quáº¡t Máº¡nh', bonusCoins: 20 },
    rewardCoins: 25,
  },
  {
    stage: 2, id: 'ch2', title: 'ChÆ°Æ¡ng 2 Â· ÄÃªm Tuyáº¿t PhÆ°Æ¡ng Báº¯c', name: 'LÃ£ng KhÃ¡ch Tuyáº¿t SÆ¡n',
    mapId: 'noel', difficulty: 'normal', ult: 'locxoay', targetScore: 3, draftBuffs: false,
    subtitle: 'Thá»­ thÃ¡ch bá»™ phÃ¡p trÃªn máº·t bÄƒng tuyáº¿t phá»§ dÃ y',
    bossOutfit: { coat: 'kiem-khach', fan: 'bang', hat: 'mu-kiem-si', aura: 'hao-quang-tuyet' },
    intro: 'Tuyáº¿t rÆ¡i tráº¯ng xÃ³a kháº¯p sÃ¢n Ä‘Ã¡ cá»•. Vá»‹ lÃ£ng khÃ¡ch Ä‘á»™i nÃ³n tre xoay chiáº¿c quáº¡t bÄƒng lam, láº¡nh lÃ¹ng nÃ³i: "Máº£nh GiÃ³ BÄƒng chá»‰ thuá»™c vá» káº» Ä‘á»©ng vá»¯ng giá»¯a giÃ¡ rÃ©t."',
    victory: 'LÃ£ng khÃ¡ch cÃºi nÃ³n kÃ­nh ná»ƒ, máº£nh giÃ³ thá»© hai nháº­p vÃ o quáº¡t mo cá»§a báº¡n. Xa xa, Ã¡nh trÄƒng vÃ ng Ä‘ang chiáº¿u rá»i xuá»‘ng Äáº§m Sen.',
    mission: { id: 'catch2', text: 'ÄÃ³n Gá»n thÃ nh cÃ´ng 2 láº§n', bonusCoins: 25 },
    rewardCoins: 30,
  },
  {
    stage: 3, id: 'ch3', title: 'ChÆ°Æ¡ng 3 Â· Báº¿n Hoa Ãnh TrÄƒng', name: 'Há»“ Ly Cá»­u VÄ©',
    mapId: 'tramsen', difficulty: 'normal', ult: 'phanthan', targetScore: 3, draftBuffs: false,
    subtitle: 'Coi chá»«ng lÃ¡ sen báº­t náº£y vÃ  nhá»¯ng cÃº bá» nhá» ma má»‹',
    bossOutfit: { coat: 'ho-ly', fan: 'sen', hat: 'tai-cao', aura: 'hao-quang-hoa' },
    intro: 'TrÃªn máº·t Ä‘áº§m sen láº¥p lÃ¡nh Ã¡nh trÄƒng, Há»“ Ly váº«y chiáº¿c quáº¡t cÃ¡nh sen, ba chiáº¿c Ä‘uÃ´i tráº¯ng phe pháº©y: "Äá»«ng Ä‘á»ƒ bÃ³ng Ä‘Ã¨n trÃªn lÃ¡ sen lÃ m hoa máº¯t nhÃ© khÃ¡ch qua Ä‘Æ°á»ng..."',
    victory: 'Há»“ Ly báº­t cÆ°á»i duyÃªn dÃ¡ng, hÃ³a cÃ¡nh hoa Ä‘Ã o tan vÃ o sÆ°Æ¡ng Ä‘Ãªm, Ä‘á»ƒ láº¡i Máº£nh GiÃ³ TrÄƒng vÃ  lá»i háº¹n á»Ÿ Phá»‘ ÄÃ¨n Lá»“ng.',
    mission: { id: 'rally5', text: 'Äáº¡t chuá»—i cháº¡m (rally) tá»« 5 trá»Ÿ lÃªn', bonusCoins: 30 },
    rewardCoins: 35,
  },
  {
    stage: 4, id: 'ch4', title: 'ChÆ°Æ¡ng 4 Â· Phá»‘ ÄÃªm NgÆ°á»£c GiÃ³', name: 'Ã”ng Äá»‹a GiÃ³ Lá»‘c',
    mapId: 'denlong', difficulty: 'hard', ult: 'locxoay', targetScore: 3, draftBuffs: false,
    subtitle: 'Äá»c vá»‹ luá»“ng giÃ³ dá»c báº» cong Ä‘Æ°á»ng bay cá»§a Ä‘Ã¨n lá»“ng',
    bossOutfit: { coat: 'ngoc', fan: 'kim', hat: 'mu-trung-thu' },
    intro: 'Phá»‘ cá»• treo kÃ­n Ä‘Ã¨n lá»“ng Ä‘á» rá»±c. Ã”ng Äá»‹a phe pháº©y quáº¡t kim ngÃ¢n cÆ°á»i sáº£ng khoÃ¡i: "HÃ´ hÃ´! Muá»‘n láº¥y Máº£nh GiÃ³ Phá»‘ thÃ¬ pháº£i biáº¿t nÆ°Æ¡ng theo chiá»u giÃ³ mÃ  Ä‘Ã¡nh!"',
    victory: 'Ã”ng Äá»‹a vá»— bá»¥ng khen ná»©c ná»Ÿ: "Giá»i láº¯m! Äi tháº³ng ra bá» há»“ phÃ¡o hoa, Long TÆ°á»›ng Ä‘ang giá»¯ cá»­a lÃªn Äá»‰nh MÃ¢y Ä‘áº¥y!"',
    mission: { id: 'ult1', text: 'Tung Tuyá»‡t ChiÃªu Ã­t nháº¥t 1 láº§n', bonusCoins: 35 },
    rewardCoins: 45,
  },
  {
    stage: 5, id: 'ch5', title: 'ChÆ°Æ¡ng 5 Â· ÄÃªm Há»™i PhÃ¡o Trá»i', name: 'Long TÆ°á»›ng Kim GiÃ¡p',
    mapId: 'phaohoa', difficulty: 'hard', ult: 'batieu', targetScore: 3, draftBuffs: true,
    subtitle: 'VÃ²ng lá»­a bÃ¹ng ná»•, trá»¥ Ä‘Ã¡ Ä‘á»•i gÃ³c vÃ  tháº» Äá»™t Biáº¿n',
    bossOutfit: { coat: 'giap-rong', fan: 'ba-tieu', hat: 'sung-rong', aura: 'hao-quang-lua' },
    intro: 'PhÃ¡o hoa rá»£p trá»i Ä‘Ãªm. Vá»‹ tÆ°á»›ng khoÃ¡c chiáº¿n giÃ¡p vÃ ng cáº§m Quáº¡t Ba TiÃªu rá»±c lá»­a cháº¯n trÆ°á»›c cáº§u mÃ¢y: "VÆ°á»£t qua lá»­a phÃ¡o vÃ  trá»¥ Ä‘Ã¡ cá»§a ta, ngÆ°Æ¡i má»›i xá»©ng Ä‘á»‘i máº·t Tháº§n GiÃ³!"',
    victory: 'Long TÆ°á»›ng thu giÃ¡o cháº¯p tay: "Háº£o cÃ´ng phu! NÄƒm máº£nh giÃ³ Ä‘Ã£ quy tá»¥ â€” báº­c thang lÃªn Äá»‰nh MÃ¢y Tháº§n GiÃ³ Ä‘Ã£ má»Ÿ!"',
    mission: { id: 'concede1', text: 'Tháº¯ng vÃ  khÃ´ng Ä‘á»ƒ thá»§ng quÃ¡ 1 bÃ n', bonusCoins: 45 },
    rewardCoins: 55,
  },
  {
    stage: 6, id: 'ch6', title: 'ChÆ°Æ¡ng 6 Â· Quyáº¿t Chiáº¿n Äá»‰nh MÃ¢y', name: 'Tháº§n GiÃ³ Cá»• Äáº¡i',
    mapId: 'dinhmay', difficulty: 'boss', ult: 'locxoay', targetScore: 5, draftBuffs: true,
    subtitle: 'Tráº­n chiáº¿n cuá»‘i cÃ¹ng giá»¯a hai máº¯t lá»‘c xoÃ¡y táº§ng mÃ¢y',
    bossOutfit: { coat: 'may', fan: 'phong-than', hat: 'mu-lan-vang', aura: 'hao-quang-rong' },
    intro: 'Giá»¯a biá»ƒn mÃ¢y hoÃ ng hÃ´n vÃ  hai vÃ²ng lá»‘c xoÃ¡y gáº§m rÃº, Tháº§n GiÃ³ má»Ÿ rá»™ng quáº¡t Phong Tháº§n: "NgÆ°Æ¡i Ä‘Ã£ vÆ°á»£t qua nÄƒm cÃµi. HÃ£y cho ta tháº¥y chiáº¿c quáº¡t mo phÃ m tráº§n cÃ³ thá»ƒ khuáº¥t phá»¥c thiÃªn phong hay khÃ´ng!"',
    victory: 'Ngá»c Quáº¡t Tráº¥n Phong há»£p nháº¥t tá»a hÃ o quang kháº¯p báº§u trá»i! BÃ£o tá»‘ láº·ng im, há»™i Ä‘Ã¨n ráº±m bá»«ng sÃ¡ng â€” báº¡n chÃ­nh thá»©c trá»Ÿ thÃ nh Truyá»n NhÃ¢n Tráº¥n Phong!',
    mission: { id: 'power3', text: 'Tung Ã­t nháº¥t 3 cÃº Quáº¡t Máº¡nh', bonusCoins: 60 },
    rewardCoins: 100,
  },
  {
    stage: 7, id: 'ch7', title: 'ChÆ°Æ¡ng 7 Â· Há»a Diá»‡m Long Cá»‘c', name: 'PhÆ°á»£ng HoÃ ng Lá»­a',
    mapId: 'nuilua', difficulty: 'hard', ult: 'batieu', targetScore: 3, draftBuffs: true,
    subtitle: 'Canh nhá»‹p máº¡ch dung nham phun trÃ o Ä‘á»ƒ Ä‘á»‘t Ä‘Ã¨n cá»±c máº¡nh',
    bossOutfit: { coat: 'mythic-phuong-hoang', fan: 'ba-tieu', aura: 'hao-quang-lua' },
    intro: 'Khi 6 máº£nh giÃ³ há»£p nháº¥t, khe ná»©t Há»a Diá»‡m má»Ÿ ra. PhÆ°á»£ng HoÃ ng Lá»­a dang rá»™ng Ä‘Ã´i cÃ¡nh rá»±c chÃ¡y: "Muá»‘n bÆ°á»›c vÃ o Tá»© Linh Äiá»‡n, hÃ£y chá»‹u Ä‘á»±ng ngá»n lá»­a vÄ©nh háº±ng cá»§a ta!"',
    victory: 'PhÆ°á»£ng HoÃ ng thu cÃ¡nh lá»­a, táº·ng báº¡n LÃ´ng VÅ© Báº¥t Diá»‡t vÃ  má»Ÿ Ä‘Æ°á»ng xuá»‘ng Ä‘Ã¡y Biá»ƒn Ngá»c Thá»§y Cung.',
    mission: { id: 'power2', text: 'Tung Ã­t nháº¥t 2 cÃº Quáº¡t Máº¡nh', bonusCoins: 50 },
    rewardCoins: 65,
  },
  {
    stage: 8, id: 'ch8', title: 'ChÆ°Æ¡ng 8 Â· Thá»§y Cung Ngá»c Trai', name: 'Thá»§y Tinh Háº£i VÆ°Æ¡ng',
    mapId: 'bienngoc', difficulty: 'hard', ult: 'bangphong', targetScore: 3, draftBuffs: true,
    subtitle: 'Báº¯t bÃ i Ngá»c Trai dá»‹ch chuyá»ƒn tá»©c thá»i giá»¯a thá»§y triá»u',
    bossOutfit: { coat: 'hero-thuy-tinh', fan: 'bang', aura: 'hao-quang-tuyet' },
    intro: 'DÆ°á»›i Ä‘Ã¡y biá»ƒn ngá»c láº¥p lÃ¡nh, Thá»§y Tinh gÃµ kÃ­ch sÃ³ng: "ÄÃ¨n vÃ o Ngá»c Trai trÃªn sáº½ vá»t ra dÆ°á»›i! Nháº¯m mÃ  Ä‘á»¡ ná»•i thá»§y triá»u cá»§a báº£n vÆ°Æ¡ng khÃ´ng!"',
    victory: 'Thá»§y triá»u láº·ng sÃ³ng, Thá»§y Tinh gáº­t Ä‘áº§u kÃ­nh phá»¥c, chá»‰ lá»‘i lÃªn Rá»«ng Tre Kiáº¿m Äáº¡o phÃ­a ÄÃ´ng.',
    mission: { id: 'catch3', text: 'ÄÃ³n Gá»n thÃ nh cÃ´ng 3 láº§n', bonusCoins: 55 },
    rewardCoins: 75,
  },
  {
    stage: 9, id: 'ch9', title: 'ChÆ°Æ¡ng 9 Â· Rá»«ng Tre Kiáº¿m KhÃ­', name: 'Báº¡ch Há»• Tinh QuÃ¢n',
    mapId: 'rungtre', difficulty: 'boss', ult: 'thienloi', targetScore: 4, draftBuffs: true,
    subtitle: 'Cá»c tre di chuyá»ƒn che gÃ³c sÃºt cÃ¹ng tuyá»‡t chiÃªu ThiÃªn LÃ´i',
    bossOutfit: { coat: 'mythic-bach-ho', fan: 'trong-dong', aura: 'hao-quang-rong' },
    intro: 'Sáº¥m rá»n giá»¯a rá»«ng tre xanh tháº³m. Báº¡ch Há»• Tinh QuÃ¢n vung quáº¡t Trá»‘ng Äá»“ng táº¡o tia chá»›p lam: "Cá»c tre Ä‘á»•i gÃ³c tá»«ng giÃ¢y â€” cháº­m ná»­a nhá»‹p lÃ  Äƒn sÃ©t ngay!"',
    victory: 'Báº¡ch Há»• cÆ°á»i vang tÃ¡n thÆ°á»Ÿng: "Kiáº¿m Ã½ quáº¡t mo quáº£ nhiÃªn báº¥t phÃ m! Chá»‰ cÃ²n Cung TrÄƒng ÄÃªm Ráº±m Ä‘ang Ä‘á»£i ngÆ°Æ¡i."',
    mission: { id: 'rally6', text: 'Äáº¡t chuá»—i cháº¡m (rally) tá»« 6 trá»Ÿ lÃªn', bonusCoins: 65 },
    rewardCoins: 90,
  },
  {
    stage: 10, id: 'ch10', title: 'ChÆ°Æ¡ng 10 Â· ÄÃªm Ráº±m Cung TrÄƒng', name: 'Thá» Ngá»c Háº±ng Nga',
    mapId: 'cungtrang', difficulty: 'boss', ult: 'phanthan', targetScore: 5, draftBuffs: true,
    subtitle: 'Trá»ng lá»±c TrÄƒng Ráº±m uá»‘n cong Ä‘Æ°á»ng Ä‘Ã¨n vÃ  Sao BÄƒng náº¡p KhÃ­',
    bossOutfit: { coat: 'mythic-hang-nga', fan: 'nguyet-luong', aura: 'hao-quang-hoa' },
    intro: 'DÆ°á»›i váº§ng trÄƒng ráº±m khá»•ng lá»“ vÃ  gá»‘c Ä‘a ngÃ n nÄƒm, Thá» Ngá»c Háº±ng Nga má»‰m cÆ°á»i nháº¹ nhÃ ng: "ChÃ o Truyá»n NhÃ¢n Tráº¥n Phong. HÃ£y cÃ¹ng ta dá»‡t nÃªn Ä‘iá»‡u quáº¡t rá»±c rá»¡ nháº¥t Ä‘Ãªm há»™i nhÃ©!"',
    victory: 'Ãnh trÄƒng vÃ  sao bÄƒng bá»«ng sÃ¡ng kháº¯p nhÃ¢n gian! Báº¡n Ä‘Ã£ chinh phá»¥c trá»n váº¹n 10 cÃµi â€” Danh hiá»‡u ChÃ­ TÃ´n Quáº¡t Mo chÃ­nh thá»©c thuá»™c vá» báº¡n!',
    mission: { id: 'ult2', text: 'Tung Tuyá»‡t ChiÃªu Ã­t nháº¥t 2 láº§n', bonusCoins: 85 },
    rewardCoins: 150,
  },
]);
export const STORY_CHAPTERS = ARCADE_STAGES;

export const DRUM_LEFT = 330;
export const DRUM_RIGHT = 670;
export const WIND_HALF = 115;
export const BALL_RADIUS = 11;
export const FAN_REACH = 84;
export const DASH_COOLDOWN = 1.35;
export const RING_HALF = 46;
export const PILLARS = Object.freeze([
  { x: W / 2, y: 92, r: 15 },
  { x: W / 2, y: H - 92, r: 15 },
]);
export const LOTUS_PADS = Object.freeze([
  { x: 345, y: 132, r: 22 },
  { x: 655, y: 428, r: 22 },
]);
export const CYCLONES = Object.freeze([
  { x: W / 2, y: 150, r: 80, dir: 1 },
  { x: W / 2, y: H - 150, r: 80, dir: -1 },
]);
export const LAVA_VENTS = Object.freeze([
  { x: 375, y: 155, r: 44 },
  { x: 625, y: H - 155, r: 44 },
]);
export const PEARL_PORTALS = Object.freeze([
  { x: W / 2, y: 118, r: 26 },
  { x: W / 2, y: H - 118, r: 26 },
]);
export const BAMBOO_X = Object.freeze([395, 605]);
export const BAMBOO_R = 16;
export const MOON_WELL = Object.freeze({ x: W / 2, y: H / 2, r: 108 });
export const DRAGON_GATES = Object.freeze([
  { x: W / 2, y: 145, half: 46 },
  { x: W / 2, y: H - 145, half: 46 },
]);
export const SAKURA_PADS = Object.freeze([
  { x: 350, y: 420, r: 22 },
  { x: 650, y: 140, r: 22 },
]);
export const THUNDER_PYLONS = Object.freeze([
  { x: 340, y: 150, r: 19 },
  { x: 660, y: H - 150, r: 19 },
]);
export const SAND_WHIRLS = Object.freeze([
  { x: 325, y: 390, r: 86, dir: 1 },
  { x: 675, y: 170, r: 86, dir: -1 },
]);
export const STAR_GATES = Object.freeze([
  { x: W / 2, y: 112, r: 27 },
  { x: W / 2, y: H - 112, r: 27 },
]);

const MOVE_SPEED = 330;
const DASH_SPEED = 740;
const DASH_DURATION = 0.14;
const MATCH_LENGTH = 90;
const FINAL_RALLY = 5;
const MAX_SHOT = 920;
const LOOK_AHEAD = 0.12;

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const finite = (x, fallback = 0) => typeof x === 'number' && Number.isFinite(x) ? x : fallback;
const facing = (team) => team === 0 ? 1 : -1;
const validUlt = (id) => ULTS.some(u => u.id === id) ? id : 'batieu';

function rand(state) {
  state.rng = (Math.imul(state.rng, 1664525) + 1013904223) >>> 0;
  return state.rng / 4294967296;
}

function sanitizeModifiers(m = {}) {
  const scaleRaw = Number(m?.ballScale);
  const ballScale = scaleRaw === 0.68 || scaleRaw === 1.55 ? scaleRaw : 1;
  const targetRaw = Number(m?.targetScore);
  const targetScore = targetRaw === 5 ? 5 : targetRaw === 4 ? 4 : 3;
  return {
    doubleBall: m?.doubleBall === true,
    ballScale,
    targetScore,
    draftBuffs: m?.draftBuffs === true,
    powerups: m?.powerups !== false,
  };
}

function hasBuff(p, id) {
  return Array.isArray(p.buffs) && p.buffs.includes(id);
}

function makeBall(x = W / 2, y = H / 2) {
  return {
    x, y, vx: 0, vy: 0, spin: 0,
    heldBy: -1, lastTouch: -1, lastTouchTeam: -1,
    firework: false, feint: false, ult: null,
    portalCd: 0, lavaCd: 0,
  };
}

function startPos(index, teamSize) {
  const team = index % 2;
  if (teamSize <= 1) return { x: team === 0 ? 200 : 800, y: H / 2 };
  const back = Math.floor(index / 2) === 1;
  const x = team === 0 ? (back ? 145 : 310) : (back ? 855 : 690);
  const y = back ? 365 : 195;
  return { x, y };
}

function newPlayer(index, teamSize = 1, ultType = 'batieu', prev = null) {
  const team = index % 2;
  const { x, y } = startPos(index, teamSize);
  return {
    index, side: team, team, slot: Math.floor(index / 2),
    x, y, vx: 0, vy: 0, aimX: facing(team), aimY: 0,
    charge: 0, holding: false, swing: 0, cooldown: 0,
    wasHolding: false, heldTime: 0, pocketTime: 0, buffered: 0, bufferedPower: 0, bufferedFeint: false,
    dash: 0, dashCd: 0, dashX: 0, dashY: 0,
    spirit: prev ? prev.spirit : 0,
    ultType: prev ? prev.ultType : validUlt(ultType),
    ultArmed: false,
    buffs: prev ? [...prev.buffs] : [],
    frozen: 0, boostTimer: 0, wideTimer: 0,
  };
}

function emit(state, type, side = -1, x = state.ball.x, y = state.ball.y, extra = null) {
  const id = ++state.eventId;
  const ev = extra
    ? { id, type, side, x, y, tick: state.tick, ...extra }
    : { id, type, side, x, y, tick: state.tick };
  state.events.push(ev);
  if (state.events.length > 32) state.events.shift();
}

function addSpirit(p, amount) {
  const mult = hasBuff(p, 'quickSpirit') ? 1.5 : 1;
  p.spirit = clamp((p.spirit || 0) + amount * mult, 0, 100);
}

function ballRadius(state) {
  return BALL_RADIUS * (state.modifiers?.ballScale || 1);
}

function allBalls(state) {
  return state.extraBalls?.length ? [state.ball, ...state.extraBalls] : [state.ball];
}

export function createGame({ mapId = 'noel', seed = 1, teamSize = 1, modifiers = {}, ults = [] } = {}) {
  const originalSeed = finite(seed, 1) >>> 0;
  const ts = teamSize === 2 ? 2 : 1;
  const count = ts * 2;
  const mods = sanitizeModifiers(modifiers);
  const validMap = MAPS.some(m => m.id === mapId) ? mapId : 'noel';
  const players = Array.from({ length: count }, (_, i) => newPlayer(i, ts, ults[i] || 'batieu'));
  return {
    ruleset: RULESET, seed: originalSeed, rng: originalSeed, tick: 0, elapsed: 0,
    mapId: validMap,
    teamSize: ts,
    modifiers: mods,
    score: [0, 0],
    players,
    ball: makeBall(),
    extraBalls: mods.doubleBall ? [makeBall(W / 2, H / 2)] : [],
    decoys: [],
    phase: 'serve', phaseTime: 1.65, remaining: MATCH_LENGTH, lastLight: false,
    finalRemaining: 0, golden: false, winner: null, serveTo: originalSeed % 2,
    rally: 0, lastScorer: -1, events: [], eventId: 0,
    wind: validMap === 'denlong' ? Math.sin(originalSeed % 4) : 0,
    ringY: validMap === 'phaohoa' ? H / 2 + Math.sin(originalSeed % 5) * 95 : H / 2,
    lavaPhase: 0,
    tide: 0,
    bambooY: [175, H - 175],
    starOrb: null,
    powerup: null,
    nextPowerupAt: 6.5,
    shields: [false, false],
    draft: null,
    stats: { maxRally: 0, catches: [0, 0], powerHits: [0, 0], ults: [0, 0], feints: [0, 0], maxSpeed: 0 },
  };
}

function resetForServe(state, time) {
  state.phase = 'serve';
  state.phaseTime = time;
  state.rally = 0;
  state.draft = null;
  state.decoys = [];
  state.powerup = null;
  state.starOrb = null;
  state.nextPowerupAt = state.elapsed + 5.5;
  state.players = state.players.map((p, i) => newPlayer(i, state.teamSize || 1, p.ultType, p));
  Object.assign(state.ball, makeBall(W / 2, state.modifiers?.doubleBall ? H / 2 - 42 : H / 2));
  state.extraBalls = state.modifiers?.doubleBall ? [makeBall(W / 2, H / 2 + 42)] : [];
}

function beginRally(state) {
  state.phase = 'play';
  state.phaseTime = 0;
  if (state.golden) {
    state.ball.vx = 0;
    state.ball.vy = 0;
    if (state.extraBalls?.length) {
      state.extraBalls[0].vx = 0;
      state.extraBalls[0].vy = 0;
    }
  } else {
    state.ball.vx = -facing(state.serveTo) * 285;
    state.ball.vy = (rand(state) - 0.5) * 140;
    if (state.extraBalls?.length) {
      state.extraBalls[0].vx = facing(state.serveTo) * 265;
      state.extraBalls[0].vy = (rand(state) - 0.5) * 140;
    }
  }
  state.ball.spin = 0;
  emit(state, 'serve', state.golden ? -1 : state.serveTo);
}

function finish(state, winner) {
  state.phase = 'finished';
  state.phaseTime = 0;
  state.winner = winner;
  state.draft = null;
  for (const b of allBalls(state)) {
    b.vx = b.vy = b.spin = 0;
    b.heldBy = -1;
  }
  emit(state, 'finish', winner);
}

function decideClock(state) {
  if (state.score[0] !== state.score[1]) {
    finish(state, state.score[0] > state.score[1] ? 0 : 1);
  } else {
    state.golden = true;
    state.lastLight = false;
    state.finalRemaining = 0;
    emit(state, 'overtime');
    resetForServe(state, 1.45);
  }
}

function startDraft(state, team) {
  const pool = [...BUFF_CARDS];
  const choices = [];
  while (choices.length < 3 && pool.length) {
    const idx = Math.floor(rand(state) * pool.length);
    choices.push(pool.splice(idx, 1)[0].id);
  }
  state.phase = 'draft';
  state.phaseTime = 6.0;
  state.draft = { team, choices };
  emit(state, 'draft', team);
}

function applyDraft(state, choiceIdx) {
  if (!state.draft) return;
  const idx = clamp(Number.isInteger(choiceIdx) ? choiceIdx : 0, 0, state.draft.choices.length - 1);
  const buffId = state.draft.choices[idx];
  for (const p of state.players) {
    if (p.team === state.draft.team && !p.buffs.includes(buffId)) p.buffs.push(buffId);
  }
  emit(state, 'buff', state.draft.team, W / 2, H / 2, { buffId });
  resetForServe(state, 0.95);
}

function goal(state, scoringTeam) {
  state.score[scoringTeam]++;
  state.lastScorer = scoringTeam;
  // Comeback spirit boost for conceding team
  for (const p of state.players) {
    if (p.team !== scoringTeam) addSpirit(p, 30);
  }
  emit(state, 'goal', scoringTeam);
  const target = state.modifiers?.targetScore || 3;
  if (state.golden || state.score[scoringTeam] >= target) {
    finish(state, scoringTeam);
  } else if (state.lastLight || state.remaining <= 0) {
    decideClock(state);
  } else {
    state.serveTo = 1 - scoringTeam;
    state.phase = 'goal';
    state.phaseTime = 1.05;
    for (const b of allBalls(state)) b.vx = b.vy = b.spin = 0;
  }
}

function movePlayer(p, input, dt, carrying, state) {
  let mx = clamp(finite(input.mx), -1, 1), my = clamp(finite(input.my), -1, 1);
  const length = Math.hypot(mx, my);
  if (length > 1) { mx /= length; my /= length; }
  p.dashCd = Math.max(0, (p.dashCd || 0) - dt);
  p.dash = Math.max(0, (p.dash || 0) - dt);
  p.frozen = Math.max(0, (p.frozen || 0) - dt);
  p.boostTimer = Math.max(0, (p.boostTimer || 0) - dt);
  p.wideTimer = Math.max(0, (p.wideTimer || 0) - dt);
  if (input.dash === true && p.dashCd === 0 && !carrying && state && state.phase === 'play') {
    let dx = mx, dy = my;
    const dl = Math.hypot(dx, dy);
    if (dl > 0.1) {
      dx /= dl; dy /= dl;
    } else {
      const vl = Math.hypot(p.vx, p.vy);
      if (vl > 40) { dx = p.vx / vl; dy = p.vy / vl; }
      else { dx = facing(p.team); dy = 0; }
    }
    p.dash = DASH_DURATION;
    p.dashCd = DASH_COOLDOWN * (hasBuff(p, 'fastDash') ? 0.65 : 1);
    p.dashX = dx;
    p.dashY = dy;
    // Reward aggressive dash near live ball with small spirit gain
    if (Math.hypot(state.ball.x - p.x, state.ball.y - p.y) < 190) addSpirit(p, 8);
    emit(state, 'dash', p.team, p.x, p.y, { actor: p.index });
  }
  if (p.dash > 0) {
    const fMult = p.frozen > 0 ? 0.65 : 1;
    p.vx = p.dashX * DASH_SPEED * fMult;
    p.vy = p.dashY * DASH_SPEED * fMult;
  } else {
    const buffSpeed = hasBuff(p, 'fastDash') ? 1.14 : 1;
    const boostMult = p.boostTimer > 0 ? 1.28 : 1;
    const freezeMult = p.frozen > 0 ? 0.55 : 1;
    const speed = MOVE_SPEED * buffSpeed * boostMult * freezeMult * (p.holding || carrying ? 0.58 : 1);
    const smooth = Math.min(1, dt * 19);
    p.vx += (mx * speed - p.vx) * smooth;
    p.vy += (my * speed - p.vy) * smooth;
  }
  const minX = p.team === 0 ? 24 : W / 2 + 16;
  const maxX = p.team === 0 ? W / 2 - 16 : W - 24;
  p.x = clamp(p.x + p.vx * dt, minX, maxX);
  p.y = clamp(p.y + p.vy * dt, 24, H - 24);
  const dx = finite(input.aimX), dy = finite(input.aimY);
  if (Math.hypot(dx, dy) > 0.04) {
    const angle = clamp(Math.atan2(dy, dx * facing(p.team)), -1.32, 1.32);
    p.aimX = Math.cos(angle) * facing(p.team);
    p.aimY = Math.sin(angle);
  }
}

function fanReach(p) {
  let r = FAN_REACH;
  if (hasBuff(p, 'wideFan')) r *= 1.18;
  if ((p.wideTimer || 0) > 0) r *= 1.30;
  if (p.ultArmed && p.ultType === 'batieu') r *= 1.34;
  return r;
}

function inReach(p, b, state) {
  const dx = b.x - p.x, dy = b.y - p.y;
  const reach = fanReach(p) + (ballRadius(state) - BALL_RADIUS);
  return dx * facing(p.team) >= -26 && dx * dx + dy * dy <= reach * reach;
}

function bufferedStroke(state, p, power, feint = false) {
  p.buffered = LOOK_AHEAD;
  p.bufferedPower = feint ? 0 : power;
  p.bufferedFeint = feint;
  p.charge = 0;
  p.swing = 1;
  emit(state, 'swing', p.team, p.x, p.y, { feint, actor: p.index });
}

function updateGesture(state, p, input, dt) {
  const held = input.hold === true;
  const released = !held && p.wasHolding;
  p.cooldown = Math.max(0, p.cooldown - dt);
  p.swing = Math.max(0, p.swing - dt * 4.4);
  if (input.ult === true && p.spirit >= 100 && !p.ultArmed) {
    p.spirit = 0;
    p.ultArmed = true;
    if (state.stats) state.stats.ults[p.team]++;
    emit(state, 'ult', p.team, p.x, p.y, { ultType: p.ultType, actor: p.index });
    // If a live ball is already within extended reach, trigger an instant strike!
    if (allBalls(state).some(b => b.heldBy === -1 && inReach(p, b, state))) {
      p.cooldown = 0;
      bufferedStroke(state, p, 1, false);
    }
  }
  if (p.buffered > 0) {
    p.buffered = Math.max(0, p.buffered - dt);
    if (p.buffered === 0) {
      p.cooldown = 0.14;
      p.bufferedFeint = false;
      emit(state, 'miss', p.team, p.x, p.y);
    }
  }
  p.heldTime = held ? p.heldTime + dt : 0;
  p.holding = held && p.cooldown === 0;
  const chargeRate = hasBuff(p, 'superSpin') ? 0.78 / 1.22 : 0.78;
  if (p.holding) p.charge = clamp(p.charge + dt / chargeRate, 0, 1);

  if (p.cooldown === 0 && input.feint === true && p.buffered === 0) {
    bufferedStroke(state, p, 0, true);
    p.holding = false;
  } else if (p.cooldown === 0 && (released || input.tap === true) && p.buffered === 0) {
    bufferedStroke(state, p, p.charge, false);
  } else if (!held) {
    p.charge = 0;
  }
  p.wasHolding = held;
}

function fire(state, p, b, caught) {
  const incoming = Math.hypot(b.vx, b.vy);
  const feint = p.bufferedFeint === true;
  const power = feint ? 0 : p.bufferedPower;
  const ultUsed = !feint && p.ultArmed ? p.ultType : null;
  const counter = !feint && caught && p.pocketTime >= 0.08 && p.pocketTime <= 0.36;
  const passCombo = !feint && (state.teamSize || 1) > 1 && b.lastTouchTeam === p.team && b.lastTouch !== p.index;
  const nearOwnGoal = p.team === 0 ? b.x < 145 : b.x > W - 145;
  const epicSave = !feint && !caught && nearOwnGoal && incoming >= 500 && b.vx * facing(p.team) < -180;

  let speed;
  if (feint) {
    speed = 248;
  } else if (ultUsed === 'batieu') {
    speed = MAX_SHOT;
  } else if (ultUsed === 'thienloi') {
    speed = Math.round(MAX_SHOT * 1.08);
  } else {
    const counterBonus = counter ? 115 : 0;
    const passBonus = passCombo ? 145 : 0;
    const saveBonus = epicSave ? 85 : 0;
    speed = clamp((caught ? 330 : 410) + Math.min(170, incoming * 0.24)
      + (caught ? 405 : 355) * power + counterBonus + passBonus + saveBonus, 300, MAX_SHOT);
  }

  const spinMult = hasBuff(p, 'superSpin') ? 1.65 : 1;
  const lateral = -p.aimY * p.vx + p.aimX * p.vy;
  if (ultUsed === 'locxoay') {
    const sign = Math.abs(lateral) > 10 ? Math.sign(lateral) : (p.y < H / 2 ? 1 : -1);
    b.spin = sign * 2.35;
  } else if (ultUsed === 'thienloi') {
    b.spin = 0;
  } else if (ultUsed === 'bangphong') {
    const sign = Math.abs(lateral) > 10 ? Math.sign(lateral) : (p.y < H / 2 ? 1 : -1);
    b.spin = sign * 1.75;
    for (const foe of state.players) {
      if (foe.team !== p.team) foe.frozen = 2.8;
    }
    emit(state, 'freeze', p.team, b.x, b.y);
  } else if (feint) {
    b.spin = clamp(lateral / 260, -1, 1) * 0.45;
  } else {
    b.spin = Math.abs(lateral) > 45 ? clamp(lateral / 260, -1, 1) * (0.45 + 0.55 * power) * spinMult : 0;
  }

  const r = ballRadius(state);
  b.x = clamp(p.x + p.aimX * 44, r, W - r);
  b.y = clamp(p.y + p.aimY * 44, r + 1, H - r - 1);
  b.vx = p.aimX * speed;
  b.vy = p.aimY * speed;
  b.heldBy = -1;
  b.lastTouch = p.index;
  b.lastTouchTeam = p.team;
  b.feint = feint;
  b.ult = ultUsed;
  if (ultUsed === 'batieu') b.firework = true;
  else if (feint) b.firework = false;

  if (ultUsed === 'phanthan') {
    const mirrorY = Math.abs(p.aimY) > 0.14 ? -p.aimY : (p.y < H / 2 ? 0.42 : -0.42);
    const dlen = Math.hypot(p.aimX, mirrorY) || 1;
    state.decoys.push({
      x: b.x, y: b.y,
      vx: (p.aimX / dlen) * speed * 0.96,
      vy: (mirrorY / dlen) * speed * 0.96,
      ttl: 0.68, maxTtl: 0.68, ownerTeam: p.team,
    });
    if (state.decoys.length > 4) state.decoys.shift();
  }

  p.ultArmed = false;
  p.swing = 1;
  p.cooldown = feint ? 0.20 : caught ? 0.28 : 0.23;
  p.buffered = p.charge = p.heldTime = 0;
  p.bufferedFeint = false;
  state.rally++;

  if (!ultUsed) addSpirit(p, epicSave ? 28 : counter ? 26 : passCombo ? 20 : feint ? 10 : 14);
  if (epicSave) emit(state, 'save', p.team, b.x, b.y);
  if (state.stats) {
    state.stats.maxRally = Math.max(state.stats.maxRally, state.rally);
    state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(speed));
    if (power >= 0.65 || counter || ultUsed) state.stats.powerHits[p.team]++;
    if (feint) state.stats.feints[p.team]++;
  }
  emit(state, 'hit', p.team, b.x, b.y, {
    power: Math.round(power * 100) / 100,
    counter,
    feint,
    ult: ultUsed,
    passCombo,
    speed: Math.round(speed),
    actor: p.index,
  });
}

function resolveBallFans(state, b, dt) {
  if (b.heldBy !== -1) {
    const p = state.players[b.heldBy];
    b.x = p.x + facing(p.team) * 32;
    b.y = p.y - 5;
    p.pocketTime += dt;
    if (p.buffered > 0) {
      fire(state, p, b, true);
    } else if (p.pocketTime >= 0.52) {
      b.heldBy = -1;
      b.vx = facing(p.team) * 155;
      b.vy = 95;
      b.spin = 0;
      p.cooldown = 0.28;
      p.charge = 0;
      emit(state, 'slip', p.team, b.x, b.y);
    }
    return;
  }
  const candidates = state.players.filter(p => p.cooldown === 0 && inReach(p, b, state)
    && (p.buffered > 0 || (p.holding && p.heldTime <= 0.17 && b.vx * facing(p.team) < -30)));
  candidates.sort((a, c) => Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y)
    || (state.tick % 2 ? a.index - c.index : c.index - a.index));
  const p = candidates[0];
  if (!p) return;
  if (p.buffered > 0) {
    fire(state, p, b, false);
  } else {
    b.heldBy = p.index;
    b.lastTouch = p.index;
    b.lastTouchTeam = p.team;
    b.vx = b.vy = b.spin = 0;
    b.feint = false;
    p.pocketTime = p.charge = 0;
    addSpirit(p, 22);
    if (state.stats) state.stats.catches[p.team]++;
    emit(state, 'catch', p.team, b.x, b.y);
  }
}

function advanceSingleBall(state, b, dt) {
  if (b.heldBy !== -1) return false;
  const r = ballRadius(state);
  const prevX = b.x;
  b.portalCd = Math.max(0, (b.portalCd || 0) - dt);
  b.lavaCd = Math.max(0, (b.lavaCd || 0) - dt);

  if (state.mapId === 'denlong' && Math.abs(b.x - W / 2) < WIND_HALF && Math.abs(b.vx) > 0) {
    b.vy += state.wind * 160 * dt;
  }
  if (state.mapId === 'bienngoc' && Math.hypot(b.vx, b.vy) > 40) {
    b.vy += (state.tide || 0) * 95 * dt;
  }
  if (b.feint) {
    const drag = Math.max(0, 1 - dt * 1.15);
    b.vx *= drag;
    b.vy *= drag;
    if (Math.hypot(b.vx, b.vy) < 165) b.feint = false;
  }
  const spd = Math.hypot(b.vx, b.vy);
  if (Math.abs(b.spin || 0) > 0.001 && spd > 40) {
    const nx = -b.vy / spd, ny = b.vx / spd;
    const curve = b.spin * 155 * dt;
    b.vx += nx * curve;
    b.vy += ny * curve;
    b.spin *= Math.max(0, 1 - dt * 1.35);
    if (Math.abs(b.spin) < 0.01) b.spin = 0;
  }

  b.x += b.vx * dt;
  b.y += b.vy * dt;

  // Map 4 (Há»™i PhÃ¡o Hoa): Firework Ring boost & Stone Lantern Pillars
  if (state.mapId === 'phaohoa') {
    const crossedMid = (prevX < W / 2 && b.x >= W / 2) || (prevX > W / 2 && b.x <= W / 2);
    if (crossedMid && Math.abs(b.y - state.ringY) <= RING_HALF + r * 0.5 && Math.hypot(b.vx, b.vy) > 60) {
      const boost = Math.min(1.25, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
      b.vx *= boost;
      b.vy *= boost;
      b.firework = true;
      if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
      emit(state, 'firework', b.lastTouchTeam, W / 2, b.y);
    }
    for (const pil of PILLARS) {
      const dx = b.x - pil.x, dy = b.y - pil.y;
      const dist = Math.hypot(dx, dy);
      const minD = pil.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = pil.x + nx * minD;
        b.y = pil.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.06;
          b.vy = (b.vy - 2 * dot * ny) * 1.06;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          b.spin = (b.spin || 0) * -0.5;
          emit(state, 'pillar', b.lastTouchTeam, pil.x, pil.y);
        }
      }
    }
  }

  // Map 5 (Äáº§m Sen TrÄƒng VÃ ng): Elastic bouncing lotus pads
  if (state.mapId === 'tramsen') {
    for (const pad of LOTUS_PADS) {
      const dx = b.x - pad.x, dy = b.y - pad.y;
      const dist = Math.hypot(dx, dy);
      const minD = pad.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = pad.x + nx * minD;
        b.y = pad.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.15;
          b.vy = (b.vy - 2 * dot * ny) * 1.15;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          else if (ns < 340) { b.vx *= 340 / Math.max(1, ns); b.vy *= 340 / Math.max(1, ns); }
          b.spin = clamp((b.spin || 0) + (ny > 0 ? 0.35 : -0.35), -1.8, 1.8);
          if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
          emit(state, 'lotus', b.lastTouchTeam, pad.x, pad.y);
        }
      }
    }
  }

  // Map 6 (Äá»‰nh MÃ¢y Tháº§n GiÃ³): Twin swirling sky-cyclone vortices
  if (state.mapId === 'dinhmay' && Math.hypot(b.vx, b.vy) > 40) {
    for (const cyc of CYCLONES) {
      const dx = b.x - cyc.x, dy = b.y - cyc.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6 && dist < cyc.r) {
        const nx = dx / dist, ny = dy / dist;
        const strength = (1 - dist / cyc.r);
        const tx = -ny * cyc.dir, ty = nx * cyc.dir;
        b.vx += tx * 620 * strength * dt;
        b.vy += ty * 620 * strength * dt;
        const ns = Math.hypot(b.vx, b.vy);
        if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
        b.spin = clamp((b.spin || 0) + cyc.dir * 3.8 * strength * dt, -2.0, 2.0);
        if (state.tick % 12 === 0) emit(state, 'cyclone', b.lastTouchTeam, cyc.x, cyc.y);
      }
    }
  }

  // Map 7 (NÃºi Lá»­a Rá»“ng ThiÃªng): Rhythmic Volcanic Lava Geysers
  if (state.mapId === 'nuilua' && (state.lavaPhase || 0) > 0.62 && b.lavaCd <= 0 && Math.hypot(b.vx, b.vy) > 40) {
    for (const vent of LAVA_VENTS) {
      const dx = b.x - vent.x, dy = b.y - vent.y;
      if (dx * dx + dy * dy <= (vent.r + r) * (vent.r + r)) {
        const boost = Math.min(1.22, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
        b.vx *= boost;
        b.vy *= boost;
        b.firework = true;
        b.lavaCd = 0.45;
        if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
        emit(state, 'lava', b.lastTouchTeam, vent.x, vent.y);
        break;
      }
    }
  }

  // Map 8 (Biá»ƒn Ngá»c Thá»§y Cung): Pearl Portal Teleporters
  if (state.mapId === 'bienngoc' && b.portalCd <= 0 && Math.hypot(b.vx, b.vy) > 50) {
    for (let pi = 0; pi < PEARL_PORTALS.length; pi++) {
      const src = PEARL_PORTALS[pi], dst = PEARL_PORTALS[1 - pi];
      const dx = b.x - src.x, dy = b.y - src.y;
      if (dx * dx + dy * dy <= (src.r + r) * (src.r + r)) {
        b.x = dst.x + Math.sign(b.vx || 1) * (dst.r + r + 4);
        b.y = dst.y;
        b.portalCd = 0.55;
        b.spin = clamp((b.spin || 0) + (pi === 0 ? -0.55 : 0.55), -1.8, 1.8);
        emit(state, 'portal', b.lastTouchTeam, dst.x, dst.y, { fromX: src.x, fromY: src.y });
        break;
      }
    }
  }

  // Map 9 (Rá»«ng Tre Kiáº¿m Äáº¡o): Gliding Elastic Bamboo Pillars
  if (state.mapId === 'rungtre' && Array.isArray(state.bambooY)) {
    for (let bi = 0; bi < BAMBOO_X.length; bi++) {
      const px = BAMBOO_X[bi], py = state.bambooY[bi];
      const dx = b.x - px, dy = b.y - py;
      const dist = Math.hypot(dx, dy), minD = BAMBOO_R + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = px + nx * minD;
        b.y = py + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.10;
          b.vy = (b.vy - 2 * dot * ny) * 1.10;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          emit(state, 'bamboo', b.lastTouchTeam, px, py);
        }
      }
    }
  }

  // Map 10 (Cung TrÄƒng ÄÃªm Ráº±m): Moon Gravity Well + Shooting Star Orb
  if (state.mapId === 'cungtrang' && Math.hypot(b.vx, b.vy) > 40) {
    const dx = MOON_WELL.x - b.x, dy = MOON_WELL.y - b.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 14 && dist < MOON_WELL.r) {
      const pull = (1 - dist / MOON_WELL.r) * 340 * dt;
      b.vx += (dx / dist) * pull;
      b.vy += (dy / dist) * pull;
      b.spin = clamp((b.spin || 0) + (dy > 0 ? 0.65 : -0.65) * dt, -1.8, 1.8);
    }
    if (state.starOrb) {
      const sx = b.x - state.starOrb.x, sy = b.y - state.starOrb.y;
      if (sx * sx + sy * sy <= (20 + r) * (20 + r)) {
        const team = b.lastTouchTeam >= 0 ? b.lastTouchTeam : (b.vx > 0 ? 0 : 1);
        for (const pl of state.players) { if (pl.team === team) addSpirit(pl, 35); }
        const boost = Math.min(1.18, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
        b.vx *= boost; b.vy *= boost;
        emit(state, 'star', team, state.starOrb.x, state.starOrb.y);
        state.starOrb = null;
      }
    }
  }

  // Map 11 (HoÃ ng ThÃ nh ÄÃ¨n Lá»“ng): Dual Imperial Dragon Speed Gates
  if (state.mapId === 'hoangthanh') {
    const crossedMid = (prevX < W / 2 && b.x >= W / 2) || (prevX > W / 2 && b.x <= W / 2);
    if (crossedMid && Math.hypot(b.vx, b.vy) > 60) {
      for (const gate of DRAGON_GATES) {
        if (Math.abs(b.y - gate.y) <= gate.half + r * 0.45) {
          const spdNow = Math.max(1, Math.hypot(b.vx, b.vy));
          const boost = Math.min(1.24, MAX_SHOT / spdNow);
          b.vx *= boost;
          b.vy *= boost;
          b.firework = true;
          const hitter = state.players[b.lastTouch];
          if (hitter) addSpirit(hitter, 14);
          if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
          emit(state, 'firework', b.lastTouchTeam, W / 2, gate.y);
          break;
        }
      }
    }
  }

  // Map 12 (Rá»«ng Hoa Anh ÄÃ o): Gentle Blossom Breeze + Elastic Sakura Pads
  if (state.mapId === 'rungdao') {
    if (Math.abs(b.x - W / 2) < 210 && Math.hypot(b.vx, b.vy) > 45) {
      b.vy += Math.sin((state.elapsed || 0) * 1.7) * 85 * dt;
    }
    for (const pad of SAKURA_PADS) {
      const dx = b.x - pad.x, dy = b.y - pad.y;
      const dist = Math.hypot(dx, dy), minD = pad.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = pad.x + nx * minD;
        b.y = pad.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.14;
          b.vy = (b.vy - 2 * dot * ny) * 1.14;
          const ns = Math.hypot(b.vx, b.vy);
          if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
          b.spin = clamp((b.spin || 0) + (ny > 0 ? 0.65 : -0.65), -1.9, 1.9);
          emit(state, 'lotus', b.lastTouchTeam, pad.x, pad.y);
        }
      }
    }
  }

  // Map 13 (ThÃ¡p SÃ©t LÃ´i ÄÃ¬nh): Electrified Tesla Pylons
  if (state.mapId === 'thapset') {
    for (const py of THUNDER_PYLONS) {
      const dx = b.x - py.x, dy = b.y - py.y;
      const dist = Math.hypot(dx, dy), minD = py.r + r;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist, ny = dy / dist;
        b.x = py.x + nx * minD;
        b.y = py.y + ny * minD;
        const dot = b.vx * nx + b.vy * ny;
        if (dot < 0) {
          b.vx = (b.vx - 2 * dot * nx) * 1.26;
          b.vy = (b.vy - 2 * dot * ny) * 1.26;
          const ns = Math.hypot(b.vx, b.vy);
          const cap = MAX_SHOT * 1.05;
          if (ns > cap) { b.vx *= cap / ns; b.vy *= cap / ns; }
          else if (ns < 420) { b.vx *= 420 / Math.max(1, ns); b.vy *= 420 / Math.max(1, ns); }
          b.ult = 'thienloi';
          const hitter = state.players[b.lastTouch];
          if (hitter) addSpirit(hitter, 16);
          if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
          emit(state, 'thunder', b.lastTouchTeam, py.x, py.y);
        }
      }
    }
  }

  // Map 14 (á»c Äáº£o Kim Tá»± ThÃ¡p): Shifting Golden Sand Whirls
  if (state.mapId === 'samac' && Math.hypot(b.vx, b.vy) > 40) {
    const flip = Math.sin((state.elapsed || 0) * 0.55) >= 0 ? 1 : -1;
    for (const wh of SAND_WHIRLS) {
      const dx = b.x - wh.x, dy = b.y - wh.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 8 && dist < wh.r) {
        const nx = dx / dist, ny = dy / dist;
        const strength = 1 - dist / wh.r;
        const dir = wh.dir * flip;
        b.vx += (-ny * dir * 560 + nx * 70) * strength * dt;
        b.vy += (nx * dir * 560 + ny * 70) * strength * dt;
        const ns = Math.hypot(b.vx, b.vy);
        if (ns > MAX_SHOT) { b.vx *= MAX_SHOT / ns; b.vy *= MAX_SHOT / ns; }
        b.spin = clamp((b.spin || 0) + dir * 3.2 * strength * dt, -2.0, 2.0);
        if (state.tick % 14 === 0) emit(state, 'cyclone', b.lastTouchTeam, wh.x, wh.y);
      }
    }
  }

  // Map 15 (Báº§u Trá»i NgÃ¢n HÃ ): Twin Aurora Star Portals with Comet Surge
  if (state.mapId === 'thienha' && b.portalCd <= 0 && Math.hypot(b.vx, b.vy) > 50) {
    for (let si = 0; si < STAR_GATES.length; si++) {
      const src = STAR_GATES[si], dst = STAR_GATES[1 - si];
      const dx = b.x - src.x, dy = b.y - src.y;
      if (dx * dx + dy * dy <= (src.r + r) * (src.r + r)) {
        b.x = dst.x + Math.sign(b.vx || 1) * (dst.r + r + 5);
        b.y = dst.y;
        const spdNow = Math.max(1, Math.hypot(b.vx, b.vy));
        const boost = Math.min(1.14, MAX_SHOT / spdNow);
        b.vx *= boost;
        b.vy *= boost;
        b.portalCd = 0.55;
        b.spin = clamp(-(b.spin || 0) + (si === 0 ? -0.45 : 0.45), -1.9, 1.9);
        emit(state, 'portal', b.lastTouchTeam, dst.x, dst.y, { fromX: src.x, fromY: src.y });
        break;
      }
    }
  }

  // Arena Linh PhÃ¹ Power-Up Pickup by Ball Hit!
  if (state.powerup && Math.hypot(b.vx, b.vy) > 35) {
    const px = b.x - state.powerup.x, py = b.y - state.powerup.y;
    if (px * px + py * py <= (22 + r) * (22 + r)) {
      const pu = state.powerup;
      const team = b.lastTouchTeam >= 0 ? b.lastTouchTeam : (b.vx > 0 ? 0 : 1);
      state.powerup = null;
      state.nextPowerupAt = state.elapsed + 11.5;
      if (pu.kind === 'speed') {
        for (const pl of state.players) { if (pl.team === team) { pl.boostTimer = 7.0; pl.dashCd = 0; } }
      } else if (pu.kind === 'giant') {
        for (const pl of state.players) { if (pl.team === team) { pl.wideTimer = 7.5; addSpirit(pl, 35); } }
      } else if (pu.kind === 'shield') {
        if (!state.shields) state.shields = [false, false];
        state.shields[team] = true;
      } else if (pu.kind === 'flame') {
        const boost = Math.min(1.25, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
        b.vx *= boost; b.vy *= boost; b.firework = true;
      }
      emit(state, 'powerup', team, pu.x, pu.y, { kind: pu.kind });
    }
  }

  if ((b.y < r && b.vy < 0) || (b.y > H - r && b.vy > 0)) {
    b.y = b.y < r ? 2 * r - b.y : 2 * (H - r) - b.y;
    b.vy *= -1;
    b.spin = (b.spin || 0) * -0.5;
    const drum = state.mapId === 'dinh' && b.x >= DRUM_LEFT && b.x <= DRUM_RIGHT;
    if (drum) {
      const boost = Math.min(1.24, MAX_SHOT / Math.max(1, Math.hypot(b.vx, b.vy)));
      b.vx *= boost;
      b.vy *= boost;
      if (state.stats) state.stats.maxSpeed = Math.max(state.stats.maxSpeed, Math.round(Math.hypot(b.vx, b.vy)));
    }
    emit(state, drum ? 'drum' : 'wall', b.lastTouchTeam, b.x, b.y, b.firework ? { firework: true } : null);
    b.firework = false;
  }

  if ((b.x <= r && b.vx < 0) || (b.x >= W - r && b.vx > 0)) {
    if (Math.abs(b.y - H / 2) <= GOAL_HALF - Math.min(r, 14)) {
      const defendingTeam = b.x <= r ? 0 : 1;
      if (state.shields?.[defendingTeam]) {
        state.shields[defendingTeam] = false;
        b.x = defendingTeam === 0 ? r + 4 : W - r - 4;
        const ns = clamp(Math.hypot(b.vx, b.vy) * 1.05, 520, MAX_SHOT);
        b.vx = (defendingTeam === 0 ? 1 : -1) * Math.max(460, Math.abs(b.vx));
        const len = Math.hypot(b.vx, b.vy) || 1;
        b.vx = (b.vx / len) * ns; b.vy = (b.vy / len) * ns;
        b.lastTouchTeam = defendingTeam;
        emit(state, 'shield', defendingTeam, b.x, b.y);
        return false;
      }
      if (b.x <= 0 || b.x >= W) {
        goal(state, b.x <= 0 ? 1 : 0);
        return true;
      }
    } else {
      b.x = clamp(b.x, r, W - r);
      b.vx *= -1;
      b.spin = (b.spin || 0) * -0.5;
      emit(state, 'wall', b.lastTouchTeam, b.x, b.y, b.firework ? { firework: true } : null);
      b.firework = false;
    }
  }
  return false;
}

const idle = Object.freeze({});
function advance(state, inputs, dt) {
  state.tick++;
  state.elapsed += dt;
  state.wind = state.mapId === 'denlong' ? Math.sin(state.elapsed * 0.83 + state.seed % 4) : 0;
  state.ringY = state.mapId === 'phaohoa' ? H / 2 + Math.sin(state.elapsed * 1.15 + state.seed % 5) * 95 : H / 2;
  state.lavaPhase = state.mapId === 'nuilua' ? (Math.sin(state.elapsed * 1.05 + state.seed % 3) + 1) * 0.5 : 0;
  state.tide = state.mapId === 'bienngoc' ? Math.sin(state.elapsed * 0.72 + state.seed % 5) : 0;
  if (state.mapId === 'rungtre') {
    const wave = Math.sin(state.elapsed * 1.32 + state.seed % 4) * 138;
    state.bambooY = [H / 2 + wave, H / 2 - wave];
  }
  if (state.mapId === 'cungtrang' && state.phase === 'play' && !state.starOrb && state.tick > 180 && state.tick % 480 === 0) {
    state.starOrb = { x: W / 2, y: 110 + rand(state) * (H - 220), ttl: 8 };
  }
  if (state.starOrb) {
    state.starOrb.ttl -= dt;
    if (state.starOrb.ttl <= 0) state.starOrb = null;
  }
  if (state.modifiers?.powerups && state.phase === 'play' && !state.powerup && state.elapsed >= (state.nextPowerupAt ?? 6.5)) {
    const kinds = ['speed', 'giant', 'shield', 'flame'];
    const kind = kinds[Math.floor(rand(state) * kinds.length)];
    state.powerup = {
      kind,
      x: W / 2 + (rand(state) - 0.5) * 150,
      y: 95 + rand(state) * (H - 190),
      ttl: 11,
    };
  }
  if (state.powerup) {
    state.powerup.ttl -= dt;
    if (state.powerup.ttl <= 0) {
      state.powerup = null;
      state.nextPowerupAt = state.elapsed + 9;
    }
  }

  if (state.phase === 'draft') {
    for (const p of state.players) {
      if (p.team === state.draft?.team) {
        const pick = inputs[p.index]?.pick;
        if (pick === 0 || pick === 1 || pick === 2) {
          applyDraft(state, pick);
          return;
        }
      }
    }
    state.phaseTime = Math.max(0, state.phaseTime - dt);
    if (state.phaseTime === 0) applyDraft(state, 0);
    return;
  }

  if (state.phase !== 'play') {
    for (const p of state.players) {
      p.swing = Math.max(0, p.swing - dt * 4.4);
      if (state.phase === 'serve') movePlayer(p, inputs[p.index] || idle, dt, false, state);
    }
    state.phaseTime = Math.max(0, state.phaseTime - dt);
    if (state.phaseTime === 0) {
      if (state.phase === 'goal') {
        if (state.modifiers?.draftBuffs) startDraft(state, 1 - state.lastScorer);
        else resetForServe(state, 0.95);
      } else if (state.phase === 'serve') {
        beginRally(state);
      }
    }
    return;
  }

  for (const p of state.players) {
    const input = inputs[p.index] || idle;
    const carrying = allBalls(state).some(b => b.heldBy === p.index);
    movePlayer(p, input, dt, carrying, state);
    updateGesture(state, p, input, dt);
  }

  for (const b of allBalls(state)) resolveBallFans(state, b, dt);

  if (!state.golden) {
    if (state.remaining > 0) {
      state.remaining = Math.max(0, state.remaining - dt);
      if (state.remaining === 0) {
        if (allBalls(state).some(b => b.heldBy !== -1)) { decideClock(state); return; }
        state.lastLight = true;
        state.finalRemaining = FINAL_RALLY;
        emit(state, 'lastLight');
      }
    } else if (state.lastLight) {
      state.finalRemaining = Math.max(0, state.finalRemaining - dt);
    }
  }

  // Advance visual decoys deterministically
  if (state.decoys?.length) {
    for (const d of state.decoys) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y < BALL_RADIUS || d.y > H - BALL_RADIUS) d.vy *= -1;
      d.ttl -= dt;
    }
    state.decoys = state.decoys.filter(d => d.ttl > 0);
  }

  for (const b of allBalls(state)) {
    if (advanceSingleBall(state, b, dt)) return;
  }

  if (state.phase === 'play' && state.lastLight && state.finalRemaining === 0) decideClock(state);
}

/** For reproducible replays call once per fixed tick with the recorded input. */
export function stepGame(state, inputs = [], dt = 1 / TICK_RATE) {
  const duration = clamp(finite(dt), 0, 0.1);
  if (duration === 0 || state.phase === 'finished') return state;
  const steps = Math.ceil(duration * TICK_RATE - 1e-9);
  for (let i = 0; i < steps && state.phase !== 'finished'; i++) {
    const current = i === 0 ? inputs : inputs.map(input =>
      (input?.tap || input?.dash || input?.feint || input?.ult || input?.pick !== undefined)
        ? { ...input, tap: false, dash: false, feint: false, ult: false, pick: undefined }
        : input);
    advance(state, current, duration / steps);
  }
  return state;
}

function reflectY(y) {
  const span = H - 2 * BALL_RADIUS;
  const t = ((y - BALL_RADIUS) % (2 * span) + 2 * span) % (2 * span);
  return BALL_RADIUS + Math.min(t, 2 * span - t);
}

/** Deterministic rival / 2v2 teammate with finite movement and timing. */
export function botInput(state, index = 1, difficulty = 'normal') {
  const p = state.players[index];
  if (!p) return {};
  if (state.phase === 'draft' && state.draft?.team === p.team) {
    return { pick: state.seed % state.draft.choices.length };
  }

  const team = p.team;
  const dir = facing(team);
  const rivals = state.players.filter(x => x.team !== team);
  const rival = rivals[0] || state.players[1 - index];
  const boss = difficulty === 'boss' || difficulty === 'thangio';
  const expert = boss || difficulty === 'hard' || difficulty === 'ongdia';
  const novice = difficulty === 'easy' || difficulty === 'lancon';

  // Pick the most urgent live ball (handles doubleBall cleanly)
  const balls = allBalls(state);
  let b = balls[0];
  if (balls.length > 1) {
    b = balls.slice().sort((a, c) => {
      const aThreat = (a.vx * dir < 0 ? 0 : 400) + Math.hypot(a.x - p.x, a.y - p.y);
      const cThreat = (c.vx * dir < 0 ? 0 : 400) + Math.hypot(c.x - p.x, c.y - p.y);
      return aThreat - cThreat;
    })[0];
  }

  const is2v2 = (state.teamSize || 1) > 1;
  const backSlot = is2v2 && p.slot === 1;
  const frontSlot = is2v2 && p.slot === 0;
  const approachLine = backSlot ? 115 : frontSlot ? 320 : (expert && state.rally % 4 === 2 ? 300 : 175);
  const homeX = team === 0 ? approachLine : W - approachLine;
  const approaching = b.vx * dir < 0;
  const neutral = b.vx === 0 && b.heldBy === -1 && state.phase === 'play';
  const distance = Math.hypot(p.x - b.x, p.y - b.y);
  let destX = homeX, destY = H / 2 + (b.y - H / 2) * (backSlot ? 0.55 : 0.38);

  if (neutral && !backSlot) {
    destX = b.x; destY = b.y;
  } else if (approaching || b.heldBy === index) {
    const horizon = boss ? 0.95 : expert ? 0.85 : novice ? 0.34 : 0.64;
    const intercept = clamp((homeX - b.x) / (b.vx || 1), 0, horizon);
    destY = reflectY(b.y + b.vy * intercept);
    const lastStrike = state.events.findLast(e => e.type === 'hit');
    if (lastStrike && lastStrike.side !== team) {
      const variation = ((Math.imul(lastStrike.tick + state.seed + index * 31, 2654435761) >>> 0) % 1000) / 1000;
      const mistakeChance = novice ? 0.37 : boss ? 0.03 : expert ? 0.07 : 0.20;
      if (variation < mistakeChance) {
        const remainingDistance = Math.abs(b.x - homeX);
        if (remainingDistance > (expert ? 150 : 65)) {
          destY = H / 2 + (destY < H / 2 ? 108 : -108);
        }
      }
    }
    if (Math.abs(homeX - b.x) < 130) destX = b.x - dir * 28;
  }

  const wobble = novice ? 34 : boss ? 1.5 : expert ? 3 : 13;
  destY += wobble * Math.sin(2.7 * state.elapsed + 0.7 * state.seed + index);
  const offset = destY - p.y;
  const mx = clamp((destX - p.x) / 42, -1, 1), my = clamp(offset / 35, -1, 1);
  const pattern = (state.rally + state.score[team] * 2 + state.seed + index) % 5;

  let targetY = rival.y <= H / 2 ? H / 2 + GOAL_HALF - 19 : H / 2 - GOAL_HALF + 19;
  if (state.mapId === 'phaohoa' && pattern === 1 && !novice) {
    targetY = state.ringY; // Actively aim through the Firework Ring!
  } else if (pattern === 0 || (expert && pattern === 2)) {
    targetY = -targetY + 2 * BALL_RADIUS;
  }
  const aimX = dir * Math.max(100, team === 0 ? W - p.x : p.x);
  const aimY = targetY - p.y + wobble * Math.cos(state.elapsed);
  const dash = expert && state.phase === 'play' && approaching && (p.dashCd || 0) === 0
    && Math.abs(offset) > 105 && Math.abs(homeX - b.x) < 275;
  const ult = state.phase === 'play' && p.spirit >= 100 && !p.ultArmed && distance < 140 && (approaching || b.heldBy === index);
  const input = { mx, my, aimX, aimY, hold: false, tap: false, dash, feint: false, ult };

  if (state.phase !== 'play' || p.cooldown > 0 || p.buffered > 0) return input;
  const rivalDeep = team === 0 ? rival.x > 760 : rival.x < 240;
  if (b.heldBy === index) {
    if (expert && rivalDeep && pattern === 3 && p.pocketTime >= 0.14) {
      input.feint = true;
    } else {
      input.hold = p.pocketTime < (pattern % 2 === 0 ? 0.16 : 0.30);
    }
  } else if (p.wasHolding) {
    input.hold = p.heldTime < 0.22 && distance > FAN_REACH * 0.72;
  } else if (approaching && pattern % 3 === 1 && distance < 112 && !novice) {
    input.hold = true;
  } else if ((approaching || neutral || b.lastTouchTeam !== team) && distance < FAN_REACH - (novice ? 19 : 4)) {
    if (boss && rivalDeep && pattern === 4) input.feint = true;
    else input.tap = true;
  }
  return input;
}
