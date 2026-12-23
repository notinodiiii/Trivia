/**
 * 慢半拍冷知識抽卡 - 獨立資料檔
 * 總規模規劃：20 個細分類 × 每個 10 張 = 200 張（NO.001 ~ NO.200）
 */

const TRIVIA_CATEGORIES = [
  // 歷史與社會 (NO.001 - NO.040)
  { mainCategory: '歷史與社會', subCategory: '制度與權力', range: 'NO.001-NO.010' },
  { mainCategory: '歷史與社會', subCategory: '戰爭與諜報', range: 'NO.011-NO.020' },
  { mainCategory: '歷史與社會', subCategory: '奇人奇事', range: 'NO.021-NO.030' },
  { mainCategory: '歷史與社會', subCategory: '日常歷史', range: 'NO.031-NO.040' },

  // 自然與身體 (NO.041 - NO.080)
  { mainCategory: '自然與身體', subCategory: '動物怪癖', range: 'NO.041-NO.050' },
  { mainCategory: '自然與身體', subCategory: '演化與滅絕', range: 'NO.051-NO.060' },
  { mainCategory: '自然與身體', subCategory: '植物與真菌', range: 'NO.061-NO.070' },
  { mainCategory: '自然與身體', subCategory: '人體冷知識', range: 'NO.071-NO.080' },

  // 空間與物質 (NO.081 - NO.120)
  { mainCategory: '空間與物質', subCategory: '地理與邊界', range: 'NO.081-NO.090' },
  { mainCategory: '空間與物質', subCategory: '建築與基建', range: 'NO.091-NO.100' },
  { mainCategory: '空間與物質', subCategory: '物理與天文', range: 'NO.101-NO.110' },
  { mainCategory: '空間與物質', subCategory: '物質與化學', range: 'NO.111-NO.120' },

  // 文化、語言與飲食 (NO.121 - NO.150)
  { mainCategory: '文化、語言與飲食', subCategory: '語言與文字', range: 'NO.121-NO.130' },
  { mainCategory: '文化、語言與飲食', subCategory: '神話與禁忌', range: 'NO.131-NO.140' },
  { mainCategory: '文化、語言與飲食', subCategory: '飲食暗面', range: 'NO.141-NO.150' },

  // 現代運作與心智 (NO.151 - NO.200)
  { mainCategory: '現代運作與心智', subCategory: '心理與錯覺', range: 'NO.151-NO.160' },
  { mainCategory: '現代運作與心智', subCategory: '法律與漏洞', range: 'NO.161-NO.170' },
  { mainCategory: '現代運作與心智', subCategory: '商業與品牌', range: 'NO.171-NO.180' },
  { mainCategory: '現代運作與心智', subCategory: '流行文化幕後', range: 'NO.181-NO.190' },
  { mainCategory: '現代運作與心智', subCategory: '科技與網路', range: 'NO.191-NO.200' }
];

const TRIVIA_CARDS = [
  /* =====================================================================
   * 1. 歷史與社會 — 制度與權力 (NO.001 ~ NO.010)
   * ===================================================================== */
  [
  {
    id: 1,
    cardNo: "NO.001",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "古雅典的陶片放逐制，被放逐者財產不會被沒收",
    content: "古雅典公民可在陶片上寫下認為具威脅的人物名字進行投票；被放逐者須在十天內離境，但財產不會被沒收、公民身分亦無喪失，十年後可返國且不帶污名。",
    sourceHint: "Wikipedia - Ostracism",
    sourceUrl: "https://en.wikipedia.org/wiki/Ostracism",
    active: true,
    verified: true
  },
  {
    id: 2,
    cardNo: "NO.002",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "「錢沒有味道」源自羅馬皇帝對尿液稅的回應",
    content: "拉丁語「Pecunia non olet」相傳出自羅馬皇帝韋斯帕先（Vespasian），當時他對尿液收集課稅，面對提圖斯質疑時回應款項確實來自尿液。",
    sourceHint: "Wikipedia - Pecunia non olet",
    sourceUrl: "https://en.wikipedia.org/wiki/Pecunia_non_olet",
    active: true,
    verified: true
  },
  {
    id: 3,
    cardNo: "NO.003",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "英格蘭曾按房屋窗戶數量課徵「窗稅」",
    content: "窗稅是以住宅窗戶數量為基準的財產稅，在英格蘭曾對社會、文化與建築外觀產生明顯影響，源於 17 世紀末的立法課徵背景。",
    sourceHint: "Wikipedia - Window tax",
    sourceUrl: "https://en.wikipedia.org/wiki/Window_tax",
    active: true,
    verified: true
  },
  {
    id: 4,
    cardNo: "NO.004",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "歐洲歷史上曾有針對動物的正式法庭審判",
    content: "動物審判指在世俗或教會法庭對非人類動物進行審訊，被告常見豬、牛、馬等家畜，也有老鼠或昆蟲等害獸紀錄，部分教會法庭案件甚至出現辯護律師。",
    sourceHint: "Wikipedia - Animal trial",
    sourceUrl: "https://en.wikipedia.org/wiki/Animal_trial",
    active: true,
    verified: true
  },
  {
    id: 5,
    cardNo: "NO.005",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "威尼斯總督選舉曾用抽籤破僵局，並採多輪抽籤篩選",
    content: "1229 年威尼斯總督選舉出現 20 比 20 平手而以抽籤決定；1268 年起更採多輪抽籤與選舉人團機制，藉此降低單一大家族對選舉的掌控。",
    sourceHint: "Wikipedia - Doge of Venice",
    sourceUrl: "https://en.wikipedia.org/wiki/Doge_of_Venice",
    active: true,
    verified: true
  },
  {
    id: 6,
    cardNo: "NO.006",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "彼得大帝的「鬍子稅」收據是可隨身攜帶的金屬代幣",
    content: "俄國沙皇彼得大帝自 1698 年起推行鬍子稅，繳稅者需攜帶如 1705 年銅製代幣等憑證以示已納稅；葉卡捷琳娜大帝於 1772 年正式廢除該稅。",
    sourceHint: "Wikipedia - Beard tax",
    sourceUrl: "https://en.wikipedia.org/wiki/Beard_tax",
    active: true,
    verified: true
  },
  {
    id: 7,
    cardNo: "NO.007",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "英國下議院禁止「非議會語言」，議員常改用委婉詞鋒",
    content: "在英國下議院，使用被議長認定為非議會語言的詞彙會被要求撤回，拒不撤回可能受紀律處分；部分議員因此發展出以委婉語諷刺對手的傳統。",
    sourceHint: "Wikipedia - Unparliamentary language",
    sourceUrl: "https://en.wikipedia.org/wiki/Unparliamentary_language",
    active: true,
    verified: true
  },
  {
    id: 8,
    cardNo: "NO.008",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "古埃及法老的塞德節，常見於統治約三十年後慶祝",
    content: "塞德節是古埃及慶祝法老延續統治的儀式，文獻常記載在統治約三十年後舉行，之後若國王仍在世，有時每隔數年再行慶祝。",
    sourceHint: "Wikipedia - Sed Festival",
    sourceUrl: "https://en.wikipedia.org/wiki/Sed_Festival",
    active: true,
    verified: true
  },
  {
    id: 9,
    cardNo: "NO.009",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "英國曾有「奇爾特恩百戶區」這個專供議員辭職的虛銜",
    content: "英國下議院議員依慣例不得直接辭職，但自 1751 年起，若想離任可申請擔任由王室任命的「奇爾特恩百戶區執事」等無實權虛銜。由於該職位形式上屬有俸公職，獲任者會自動喪失議員資格，等同合法下台。",
    sourceHint: "Wikipedia - Chiltern Hundreds",
    sourceUrl: "https://en.wikipedia.org/wiki/Chiltern_Hundreds",
    active: true,
    verified: true
  },
  {
    id: 10,
    cardNo: "NO.010",
    mainCategory: "歷史與社會",
    subCategory: "制度與權力",
    title: "日本江戶時代的「鎖國」，其實仍保留對荷、中、朝、琉的往來",
    content: "江戶幕府的「鎖國」並非全面斷絕外界接觸，而是嚴格管控貿易與出入境。當時仍透過長崎（荷蘭與清朝）、對馬藩（朝鮮）、薩摩藩（琉球）與松前藩（愛努）維持特定窗口，由幕府掌握對外權力。",
    sourceHint: "Wikipedia - Sakoku",
    sourceUrl: "https://en.wikipedia.org/wiki/Sakoku",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 2. 歷史與社會 — 戰爭與諜報 (NO.011 ~ NO.020)
   * ===================================================================== */
  {
    id: 11,
    cardNo: "NO.011",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "歷史上最短的戰爭，只打了 38 分鐘",
    content: "1896 年英國與東非桑給巴爾蘇丹國爆發衝突，英軍軍艦砲擊王宮後約 38 分鐘便結束戰鬥。這場戰爭成為公認歷時最短的戰爭紀錄，戰後英國還向桑給巴爾追討了部分砲彈與行動費用。",
    sourceHint: "Wikipedia - Anglo-Zanzibar War",
    sourceUrl: "https://en.wikipedia.org/wiki/Anglo-Zanzibar_War",
    active: true,
    verified: true
  },
  {
    id: 12,
    cardNo: "NO.012",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "二戰美軍曾測試用「蝙蝠」攜帶微型燃燒彈",
    content: "「X 射線計畫」構想把小型燃燒裝置綁在蝙蝠身上，利用牠們白天棲息在木造屋簷下的習性引發火災。測試期間確實曾導致部分建築意外起火，但因進度緩慢、可控性低且資源轉向其他武器計畫而中止。",
    sourceHint: "Wikipedia - Bat bomb",
    sourceUrl: "https://en.wikipedia.org/wiki/Bat_bomb",
    active: true,
    verified: true
  },
  {
    id: 13,
    cardNo: "NO.013",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "一戰英軍曾用「鋼製假樹」作為前線觀察哨",
    content: "為了在不暴露的情況下監視敵軍，英軍工兵會先拍下戰場上的枯樹，再連夜製作外型極為相似的空心鋼製假樹替換。內部可容納一名觀察員，透過偽裝縫隙整日以望遠鏡記錄敵方砲兵位置。",
    sourceHint: "Wikipedia - O.P. tree",
    sourceUrl: "https://en.wikipedia.org/wiki/Observation_post_tree",
    active: true,
    verified: true
  },
  {
    id: 14,
    cardNo: "NO.014",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "CIA 曾研究把竊聽器植入貓體內的「聲學貓咪計畫」",
    content: "1960 年代冷戰期間，CIA 確實啟動過「聲學貓咪計畫」，嘗試在貓體內植入麥克風、電池與隱藏天線進行監聽。但評估後發現貓極難依指令停留在目標旁，實戰可行性低，最終於 1967 年終止。",
    sourceHint: "Wikipedia - Acoustic Kitty",
    sourceUrl: "https://en.wikipedia.org/wiki/Acoustic_Kitty",
    active: true,
    verified: true
  },
  {
    id: 15,
    cardNo: "NO.015",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "二戰的「幽靈部隊」靠充氣坦克與音效欺騙偵察機",
    content: "美軍第 23 總部特種部隊在歐洲戰場大量使用充氣橡膠坦克、假火砲與高功率喇叭播放部隊行進音效。他們的目的不是作戰，而是讓德軍偵察機與情報系統誤判盟軍主力位置，掩護真正調動。",
    sourceHint: "Wikipedia - Ghost Army",
    sourceUrl: "https://en.wikipedia.org/wiki/Ghost_Army",
    active: true,
    verified: true
  },
  {
    id: 16,
    cardNo: "NO.016",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "冷戰美軍曾在格陵蘭冰蓋底下挖隧道藏核彈",
    content: "「冰蟲計畫」試圖在格陵蘭冰層下方建造可移動飛彈基地網路。然而冰川移動的速度遠超預期，導致隧道持續變形與擠壓，工程難以維持，美軍於 1966 年撤離並遺留了部分設施與廢料。",
    sourceHint: "Wikipedia - Project Iceworm",
    sourceUrl: "https://en.wikipedia.org/wiki/Project_Iceworm",
    active: true,
    verified: true
  },
  {
    id: 17,
    cardNo: "NO.017",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "蘇聯送給美國大使的木雕國徽，藏了七年無電池竊聽器",
    content: "1945 年蘇聯學童贈送給美國駐莫斯科大使一枚木雕美國國徽，內部藏有名為「The Thing」的被動式竊聽器。它本身不裝電池也不會主動發報，只有在外部射入特定頻率無線電波時才會共振回傳對話，直到 1952 年才被發現。",
    sourceHint: "Wikipedia - The Thing (listening device)",
    sourceUrl: "https://en.wikipedia.org/wiki/The_Thing_(listening_device)",
    active: true,
    verified: true
  },
  {
    id: 18,
    cardNo: "NO.018",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "英文「salary」常被說源自鹽，但羅馬士兵其實領鑄幣",
    content: "英文 salary 源自拉丁文 salarium，傳統語源學確實將它與鹽（sal）連結，但古羅馬軍團是否真以鹽發薪在學界仍有爭議。目前較明確的史料顯示，羅馬士兵平時主要領取銀幣或銅幣作為軍餉。",
    sourceHint: "Wikipedia - Salary",
    sourceUrl: "https://en.wikipedia.org/wiki/Salary#Etymology",
    active: true,
    verified: true
  },
  {
    id: 19,
    cardNo: "NO.019",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "一戰軍艦塗上高對比「斑馬紋」，不是為了隱形",
    content: "稱為「炫目迷彩」（Dazzle camouflage）的幾何條紋在大海上極為顯眼，它的用途並非讓敵艦看不見船，而是干擾潛艇光學測距儀的判讀，讓對手難以估算軍艦的尺寸、航速與轉向角度。",
    sourceHint: "Wikipedia - Dazzle camouflage",
    sourceUrl: "https://en.wikipedia.org/wiki/Dazzle_camouflage",
    active: true,
    verified: true
  },
  {
    id: 20,
    cardNo: "NO.020",
    mainCategory: "歷史與社會",
    subCategory: "戰爭與諜報",
    title: "1932 年澳洲軍方曾帶機槍支援對付鴯鶓，但成效有限",
    content: "西澳退伍軍人農田遭大批鴯鶓破壞後，政府派出配備路易斯機槍的士兵協助驅離。由於鴯鶓行動迅速且會自動分散，軍方耗費大量彈藥卻收效有限，最終撤軍並改採圍籬等農牧方式防治。",
    sourceHint: "Wikipedia - Emu War",
    sourceUrl: "https://en.wikipedia.org/wiki/Emu_War",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 3. 歷史與社會 — 奇人奇事 (NO.021 ~ NO.030)
   * ===================================================================== */
  {
    id: 21,
    cardNo: "NO.021",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "舊金山曾有自封「美國皇帝」的市民，葬禮吸引大批民眾",
    content: "1859 年破產商人約書亞·諾頓在報紙刊登啟事自封「美國皇帝」，此後長年穿梭舊金山街頭。部分商家與市民配合他的身分給予優待，1880 年他辭世時，送葬隊伍規模相當可觀，成為城市民俗的一頁。",
    sourceHint: "Wikipedia - Emperor Norton",
    sourceUrl: "https://en.wikipedia.org/wiki/Emperor_Norton",
    active: true,
    verified: true
  },
  {
    id: 22,
    cardNo: "NO.022",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "18 世紀法國男子 Tarrare 以極端暴食與異食留名醫史",
    content: "Tarrare 在軍醫與文獻中留有異乎尋常的食量與異食記載，曾被軍方測試以隨身容器傳遞物品。不過坊間流傳的吞嚥物清單與間諜橋段多混雜後世轉述，學界對細節多採保留態度。",
    sourceHint: "Wikipedia - Tarrare",
    sourceUrl: "https://en.wikipedia.org/wiki/Tarrare",
    active: true,
    verified: true
  },
  {
    id: 23,
    cardNo: "NO.023",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "騙徒 Victor Lustig 曾假冒官員兜售艾菲爾鐵塔得手",
    content: "1925 年 Victor Lustig 偽造文件向廢金屬商聲稱政府打算拆除艾菲爾鐵塔，成功收取款項後逃往奧地利。他日後重返巴黎企圖再次行騙時遭察覺並脫身，並非兩次都順利成交。",
    sourceHint: "Wikipedia - Victor Lustig",
    sourceUrl: "https://en.wikipedia.org/wiki/Victor_Lustig",
    active: true,
    verified: true
  },
  {
    id: 24,
    cardNo: "NO.024",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "護林員 Roy Sullivan 留有七次遭閃電擊中仍生還的紀錄",
    content: "美國雪蘭多國家公園護林員 Roy Sullivan 在 1942 至 1977 年間，先後有七次遭雷擊的紀錄並皆倖存，列入金氏世界紀錄。相關事件多依賴本人陳述與部分醫療或目擊佐證，細節曾引發討論。",
    sourceHint: "Wikipedia - Roy Sullivan",
    sourceUrl: "https://en.wikipedia.org/wiki/Roy_Sullivan",
    active: true,
    verified: true
  },
  {
    id: 25,
    cardNo: "NO.025",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "南極考察隊醫師曾為自己施行盲腸切除手術",
    content: "1961 年蘇聯南極站醫師列昂尼德·羅戈佐夫突發急性闌尾炎，因天候無法撤離，在局部麻醉下由同事協助照明與遞械，親手完成自我盲腸切除並康復。",
    sourceHint: "Wikipedia - Leonid Rogozov",
    sourceUrl: "https://en.wikipedia.org/wiki/Leonid_Rogozov",
    active: true,
    verified: true
  },
  {
    id: 26,
    cardNo: "NO.026",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "伊朗難民曾因證件問題在巴黎機場航廈滯留多年",
    content: "梅赫蘭·卡里米·納賽里自 1988 年起因居留與旅行文件爭議，長期滯留在巴黎戴高樂機場航廈內，直至 2006 年才因健康因素離境。這段經歷後來啟發了電影《航站情緣》。",
    sourceHint: "Wikipedia - Mehran Karimi Nasseri",
    sourceUrl: "https://en.wikipedia.org/wiki/Mehran_Karimi_Nasseri",
    active: true,
    verified: true
  },
  {
    id: 27,
    cardNo: "NO.027",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "商人 Timothy Dexter 以反常貿易與無標點自傳聞名",
    content: "18 世紀美國商人 Timothy Dexter 曾進行取暖設備外銷等看似逆向的交易，並自費印行缺乏標點符號的自傳。但他的財富並非全靠荒唐賭局「穩賺」，早期累積與市場時機同樣關鍵。",
    sourceHint: "Wikipedia - Timothy Dexter",
    sourceUrl: "https://en.wikipedia.org/wiki/Timothy_Dexter",
    active: true,
    verified: true
  },
  {
    id: 28,
    cardNo: "NO.028",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "法國郵差費迪南·薛瓦勒耗時數十年自建「理想宮」",
    content: "郵差費迪南·薛瓦勒在送信途中撿拾奇石，自 1879 年起利用工餘時間搬運石塊，歷時約 33 年在自家院子砌出融合多樣風格的「理想宮」（Palais Idéal），現列為法國歷史古蹟。",
    sourceHint: "Wikipedia - Palais Idéal",
    sourceUrl: "https://en.wikipedia.org/wiki/Palais_Id%C3%A9al",
    active: true,
    verified: true
  },
  {
    id: 29,
    cardNo: "NO.029",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "美國總統安德魯·傑克森的寵物鸚鵡在葬禮上喧嘩留傳",
    content: "傳聞安德魯·傑克森飼養的灰鸚鵡在 1845 年葬禮現場因鳴叫與粗口過於吵鬧而被帶離。不過這則逸事最早見於數十年後的報刊回憶，缺乏當代一手紀錄，屬歷史趣聞而非定論。",
    sourceHint: "Wikipedia - Andrew Jackson's parrot",
    sourceUrl: "https://en.wikipedia.org/wiki/Andrew_Jackson#Parrot",
    active: true,
    verified: true
  },
  {
    id: 30,
    cardNo: "NO.030",
    mainCategory: "歷史與社會",
    subCategory: "奇人奇事",
    title: "船員 Violet Jessop 歷經奧林匹克號撞船與兩次巨輪沉沒",
    content: "白星航運乘務員 Violet Jessop 曾隨奧林匹克號遭遇 1911 年撞船事故（該船未沉沒），隨後又在 1912 年鐵達尼號與 1916 年不列顛號沉沒事件中生還，因此被稱為「不沉之女」。",
    sourceHint: "Wikipedia - Violet Jessop",
    sourceUrl: "https://en.wikipedia.org/wiki/Violet_Jessop",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 4. 歷史與社會 — 日常歷史 (NO.031 ~ NO.040)
   * ===================================================================== */
  
  {
    id: 31,
    cardNo: "NO.031",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "工業革命時代，有人專門用竹竿敲窗叫人起床",
    content: "鬧鐘未普及前，英國同愛爾蘭工業城鎮流行「knocker-up」。他們拿長竹竿或豌豆管，專敲客人樓上窗戶，確認對方起床點燈才離開，成為當時工人準時返工的重要服務。",
    sourceHint: "Wikipedia - Knocker-up",
    sourceUrl: "https://en.wikipedia.org/wiki/Knocker-up",
    active: true,
    verified: true
  },
  {
    id: 32,
    cardNo: "NO.032",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "番茄曾經被包裝成「萬能胃藥」大賣",
    content: "1830年代美國醫師 John Cook Bennett 宣稱番茄能治腹瀉同消化不良，帶動商人把番茄製成濃縮藥丸販售。後來仿冒品氾濫、藥效存疑，番茄醬才逐漸回歸調味品角色。",
    sourceHint: "Wikipedia - Ketchup#History",
    sourceUrl: "https://en.wikipedia.org/wiki/Ketchup#History",
    active: true,
    verified: true
  },
  {
    id: 33,
    cardNo: "NO.033",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "高跟鞋原來係波斯男騎兵的馬鐙防滑裝置",
    content: "早期波斯騎兵靴子的鞋跟用途務實：站在馬背上拉弓時，鞋跟能卡住馬鐙防止滑脫。17世紀傳入歐洲後，逐漸變成貴族男性炫耀身分同身高的時尚單品。",
    sourceHint: "Wikipedia - High-heeled shoe#History",
    sourceUrl: "https://en.wikipedia.org/wiki/High-heeled_shoe#History",
    active: true,
    verified: true
  },
  {
    id: 34,
    cardNo: "NO.034",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "古人其實係「兩段式睡眠」，半夜會醒一輪",
    content: "歷史學家 Roger Ekirch 研究指出，人工照明普及前歐洲常見「第一覺」同「第二覺」。半夜會清醒一兩個小時讀書、聊天或做家務，再繼續睡到天亮，並非現代的連續長眠。",
    sourceHint: "Wikipedia - Polyphasic sleep#Historical_sleep_patterns",
    sourceUrl: "https://en.wikipedia.org/wiki/Polyphasic_sleep#Historical_sleep_patterns",
    active: true,
    verified: true
  },
  {
    id: 35,
    cardNo: "NO.035",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "維多利亞人拍照唔笑，唔單止因為曝光時間長",
    content: "早期攝影曝光時間長確實難以維持笑容，但更重要的是當時視拍照如油畫般莊重的紀錄。加上口腔保健差，露齒微笑在正式肖像中被視為不莊重，並不常見。",
    sourceHint: "Wikipedia - Portrait photography",
    sourceUrl: "https://en.wikipedia.org/wiki/Portrait_photography",
    active: true,
    verified: true
  },
  {
    id: 36,
    cardNo: "NO.036",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "1904奧運馬拉松冠軍途中被餵士的寧同白蘭地",
    content: "聖路易斯奧運馬拉松條件極惡劣，冠軍 Thomas Hicks 途中被教練餵少量士的寧（當時當興奮劑）同白蘭地提神。當時奧運尚未建立現代反禁藥規範，最終他幾乎被抬過終點。",
    sourceHint: "Wikipedia - Thomas Hicks (athlete)",
    sourceUrl: "https://en.wikipedia.org/wiki/Thomas_Hicks_(athlete)",
    active: true,
    verified: true
  },
  {
    id: 37,
    cardNo: "NO.037",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "叉子初入歐洲，曾被教會痛罵「太矯情」",
    content: "11世紀拜占庭公主攜金叉嫁至威尼斯，神職人員批評上帝已賜予手指，用金屬叉具過於奢華矯情。此後經歷數百年，叉子才逐漸被西歐社會接受並普及到日常餐桌。",
    sourceHint: "Wikipedia - Fork#History",
    sourceUrl: "https://en.wikipedia.org/wiki/Fork#History",
    active: true,
    verified: true
  },
  {
    id: 38,
    cardNo: "NO.038",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "歐洲曾經把木乃伊磨成粉當藥材賣",
    content: "12至17世紀歐洲流行名為 Mumia 的藥材。最初源自對波斯瀝青藥效的翻譯混淆，後來演變成把古埃及木乃伊殘骸磨粉入藥的風潮，直到醫學進步後才逐漸被淘汰。",
    sourceHint: "Wikipedia - Mummia",
    sourceUrl: "https://en.wikipedia.org/wiki/Mummia",
    active: true,
    verified: true
  },
  {
    id: 39,
    cardNo: "NO.039",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "鉛筆從來冇含過鉛，只係古人認錯礦物",
    content: "16世紀英國發現高純度石墨礦時，誤以為係某種鉛礦而稱「黑鉛」。實際上鉛筆芯一直是石墨與黏土混合物，只有早期木殼外層油漆才可能含鉛。",
    sourceHint: "Wikipedia - Pencil#Discovery_of_graphite_deposit",
    sourceUrl: "https://en.wikipedia.org/wiki/Pencil#Discovery_of_graphite_deposit",
    active: true,
    verified: true
  },
  {
    id: 40,
    cardNo: "NO.040",
    mainCategory: "歷史與社會",
    subCategory: "日常歷史",
    title: "古羅馬食譜已有「原型漢堡」肉餅",
    content: "古羅馬食譜《阿皮基烏斯》記載 Isicia Omentata，將絞肉混入胡椒、松子與發酵魚露製成肉餅烤熟。雖然沒有現代麵包夾層，但調味結構已具備漢堡肉餅的基本雛形。",
    sourceHint: "Wikipedia - Isicia Omentata",
    sourceUrl: "https://en.wikipedia.org/wiki/Isicia_Omentata",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 5. 自然與身體 — 動物怪癖 (NO.041 ~ NO.050)
   * ===================================================================== */
  
  {
    id: 41,
    cardNo: "NO.041",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "袋熊拉出近正方體糞便，唔易從斜坡滾走",
    content: "袋熊腸道壁軟硬不均，加上極度吸收水分，糞便在蠕動中被壓成近似立方體。這種形狀較難從岩石或斜坡滾落，方便牠們用嚟標記領域範圍。",
    sourceHint: "Wikipedia - Wombat#Feces",
    sourceUrl: "https://en.wikipedia.org/wiki/Wombat#Feces",
    active: true,
    verified: true
  },
  {
    id: 42,
    cardNo: "NO.042",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "蜜蜂跳「八字舞」報導花源方向同距離",
    content: "工蜂找到豐富花蜜後，會喺巢脾上跳擺尾舞。舞步軸線同垂直方向嘅夾角對應太陽方位，擺尾時間則反映距離，堪稱昆蟲界即時導航系統。",
    sourceHint: "Wikipedia - Waggle dance",
    sourceUrl: "https://en.wikipedia.org/wiki/Waggle_dance",
    active: true,
    verified: true
  },
  {
    id: 43,
    cardNo: "NO.043",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "阿德利企鵝用光滑石頭築巢兼送石求偶",
    content: "阿德利企鵝繁殖季會四處尋找鵝卵石築巢，避免蛋接觸融雪積水。部分個體會把石頭獻給伴侶，甚至趁鄰居不在時偷走別巢的石頭。",
    sourceHint: "Wikipedia - Adélie penguin#Reproduction",
    sourceUrl: "https://en.wikipedia.org/wiki/Ad%C3%A9lie_penguin",
    active: true,
    verified: true
  },
  {
    id: 44,
    cardNo: "NO.044",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "長頸鹿舌頭深紫近半米長，可捲取帶刺樹葉",
    content: "長頸鹿舌頭長約45–50厘米，前端富含黑色素呈藍黑或深紫，能靈活捲取金合歡尖刺樹葉。深色素可能有助減少長時間日曬的紫外線傷害。",
    sourceHint: "Wikipedia - Giraffe#Neck_and_head",
    sourceUrl: "https://en.wikipedia.org/wiki/Giraffe",
    active: true,
    verified: true
  },
  {
    id: 45,
    cardNo: "NO.045",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "樹懶每週只下樹排便一次，卻係最危險時刻",
    content: "樹懶大部分時間喺樹冠，但每週會緩慢爬到地面排便，期間極易成為掠食者目標。研究推測此行為可能同毛皮上樹懶蛾繁殖及養分循環有關。",
    sourceHint: "Wikipedia - Sloth#Ecology",
    sourceUrl: "https://en.wikipedia.org/wiki/Sloth",
    active: true,
    verified: true
  },
  {
    id: 46,
    cardNo: "NO.046",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "烏鴉認得特定人臉，仲會用叫聲警告同伴",
    content: "華盛頓大學研究顯示，烏鴉能長期記住戴特定面具嘅人。之後只要見到同一面具，就會集體鳴叫示警，連冇直接經歷嘅年輕烏鴉都學到警戒反應。",
    sourceHint: "Wikipedia - American crow#Intelligence",
    sourceUrl: "https://en.wikipedia.org/wiki/American_crow",
    active: true,
    verified: true
  },
  {
    id: 47,
    cardNo: "NO.047",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "海豚睡覺只休息半邊大腦，另一半繼續換氣",
    content: "海豚需定期浮上水面呼吸，無法像陸地哺乳類整腦深睡。牠們會讓左腦或右腦輪流休息，清醒的一半負責維持呼吸節奏同警戒周圍環境。",
    sourceHint: "Wikipedia - Unihemispheric slow-wave sleep",
    sourceUrl: "https://en.wikipedia.org/wiki/Unihemispheric_slow-wave_sleep",
    active: true,
    verified: true
  },
  {
    id: 48,
    cardNo: "NO.048",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "螳螂蝦有十多種感光受體，辨色方式卻好特別",
    content: "人類只有3種視錐細胞，螳螂蝦卻有12至16種感光受體，仲可偵測偏振光。實驗發現牠們唔會精細混色，而係用類似條碼比對方式快速區分顏色。",
    sourceHint: "Wikipedia - Mantis shrimp#Eyes",
    sourceUrl: "https://en.wikipedia.org/wiki/Mantis_shrimp#Eyes",
    active: true,
    verified: true
  },
  {
    id: 49,
    cardNo: "NO.049",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "松鼠分散埋堅果，忘咗嘅反而幫森林更新",
    content: "松鼠秋季會把堅果分散埋藏，以防被一窩端。雖然多數靠記憶同嗅覺找回，但仍有部分被遺忘或因死亡留下，最後在春季發芽長成新樹。",
    sourceHint: "Wikipedia - Scatter-hoarding",
    sourceUrl: "https://en.wikipedia.org/wiki/Scatter-hoarding",
    active: true,
    verified: true
  },
  {
    id: 50,
    cardNo: "NO.050",
    mainCategory: "自然與身體",
    subCategory: "動物怪癖",
    title: "河馬皮膚分泌橘紅「血汗」，其實係天然防曬",
    content: "河馬冇真正汗腺，但皮膚會分泌無色黏液，遇空氣後氧化成紅橘色。該分泌物含有吸收紫外線嘅色素，兼具保濕、防曬同抑制部分細菌作用。",
    sourceHint: "Wikipedia - Hippopotamus#Skin",
    sourceUrl: "https://en.wikipedia.org/wiki/Hippopotamus",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 6. 自然與身體 — 演化與滅絕 (NO.051 ~ NO.060)
   * ===================================================================== */
  
  {
    id: 51,
    cardNo: "NO.051",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "渡渡鳥因島上無天敵而喪失警覺，終在十七世紀末滅絕",
    content: "模里西斯原生不會飛的渡渡鳥，在缺乏大型掠食者的環境中演化，對人類與外來動物警覺性極低。水手登陸後獵捕，加上豬、鼠等干擾繁殖，物種於十七世紀末消失。",
    sourceHint: "Wikipedia - Dodo",
    sourceUrl: "https://en.wikipedia.org/wiki/Dodo",
    active: true,
    verified: true
  },
  {
    id: 52,
    cardNo: "NO.052",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "鯨魚的遠祖其實是陸棲偶蹄類動物",
    content: "古生物學與分子證據顯示，鯨類起源於約五千萬年前的陸棲或兩棲偶蹄類祖先，如巴基鯨等早期類群。其後前肢特化為鰭、後肢退化，逐漸重返海洋生活。",
    sourceHint: "Wikipedia - Evolution of cetaceans",
    sourceUrl: "https://en.wikipedia.org/wiki/Evolution_of_cetaceans",
    active: true,
    verified: true
  },
  {
    id: 53,
    cardNo: "NO.053",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "二疊紀末期地層出現「真菌尖峰」，反映生態大崩壞",
    content: "部分二疊紀－三疊紀交界地層記錄到極高比例的真菌孢子化石，學界常解讀為森林大規模退化與枯木分解的現象。不過孢子激增的精確成因與全球一致性仍存討論。",
    sourceHint: "Wikipedia - Fungal spike",
    sourceUrl: "https://en.wikipedia.org/wiki/Fungal_spike",
    active: true,
    verified: true
  },
  {
    id: 54,
    cardNo: "NO.054",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "腔棘魚被視為已滅絕後，一九三八年在南非重現",
    content: "腔棘魚類群在白堊紀末期後的化石紀錄稀少，長期被認為已滅絕。直至一九三八年南非東倫敦港捕獲活體標本，震驚古生物學界，成為著名的「拉撒路物種」。",
    sourceHint: "Wikipedia - Coelacanth",
    sourceUrl: "https://en.wikipedia.org/wiki/Coelacanth",
    active: true,
    verified: true
  },
  {
    id: 55,
    cardNo: "NO.055",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "弗蘭格爾島矮化猛獁象存活至約四千年前才滅絕",
    content: "雖然大陸型長毛猛獁象在更新世末期已大幅衰退，但北極弗蘭格爾島的隔離族群延續至約四千年前，與古埃及金字塔建造年代在時間軸上有所交錯。",
    sourceHint: "Wikipedia - Woolly mammoth#Extinction",
    sourceUrl: "https://en.wikipedia.org/wiki/Woolly_mammoth#Extinction",
    active: true,
    verified: true
  },
  {
    id: 56,
    cardNo: "NO.056",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "「螃蟹化」：多個甲殼類譜系獨立演化出蟹形體態",
    content: "演化生物學中的carcinisation指部分十足目甲殼類在不同譜系中各自發展出寬扁頭胸甲與摺疊腹部的形態，展現趨同演化特徵，但並非所有類群都會走上同一條路。",
    sourceHint: "Wikipedia - Carcinisation",
    sourceUrl: "https://en.wikipedia.org/wiki/Carcinisation",
    active: true,
    verified: true
  },
  {
    id: 57,
    cardNo: "NO.057",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "袋狼外型似犬科，實為澳洲有袋類的趨同演化",
    content: "已滅絕的塔斯馬尼亞虎（袋狼）具有條紋背毛與類似犬科的顱骨輪廓，但生殖與演化系譜屬於有袋類。相似的掠食生態位常促使不同血統發展出相近外觀。",
    sourceHint: "Wikipedia - Thylacine",
    sourceUrl: "https://en.wikipedia.org/wiki/Thylacine",
    active: true,
    verified: true
  },
  {
    id: 58,
    cardNo: "NO.058",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "石炭紀巨脈蜻蜓翼展可達數十公分，常與高氧大氣關聯",
    content: "晚古生代巨脈目昆蟲化石顯示其翼展顯著大於現生蜻蜓。學界常討論當時大氣氧分壓較高對昆蟲氣管系統擴散限制的放寬作用，但體型演化亦涉及掠食與生態因素。",
    sourceHint: "Wikipedia - Meganeura",
    sourceUrl: "https://en.wikipedia.org/wiki/Meganeura",
    active: true,
    verified: true
  },
  {
    id: 59,
    cardNo: "NO.059",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "北美洲旅鴿曾數量龐大，一九一四年宣告滅絕",
    content: "旅鴿在十九世紀曾形成極為壯觀的遷徙群體，但大規模商業獵捕與森林砍伐使族群急劇崩潰。最後一隻已知個體「瑪莎」於一九一四年在辛辛那提動物園死亡。",
    sourceHint: "Wikipedia - Passenger pigeon",
    sourceUrl: "https://en.wikipedia.org/wiki/Passenger_pigeon",
    active: true,
    verified: true
  },
  {
    id: 60,
    cardNo: "NO.060",
    mainCategory: "自然與身體",
    subCategory: "演化與滅絕",
    title: "自然選擇無預設終點，殘留構造常反映歷史妥協",
    content: "演化並不會從零重寫生物藍圖，而是在既有解剖結構上修改，因此常見看似迂迴或易出問題的構造。只要不阻礙生存與繁殖，這類特徵便可能在族群中保留下來。",
    sourceHint: "Wikipedia - Natural selection",
    sourceUrl: "https://en.wikipedia.org/wiki/Natural_selection",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 7. 自然與身體 — 植物與真菌 (NO.061 ~ NO.070)
   * ===================================================================== */
  
  {
    id: 61,
    cardNo: "NO.061",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "真菌不是植物，親緣反而更接近動物",
    content: "真菌獨立成界，既無葉綠素也不行光合作用，而是分泌酵素分解有機物吸收養分。其細胞壁主要含幾丁質（與節肢動物外骨骼相同），演化親緣上較接近動物而非植物。",
    sourceHint: "Wikipedia - Fungus",
    sourceUrl: "https://en.wikipedia.org/wiki/Fungus",
    active: true,
    verified: true
  },
  {
    id: 62,
    cardNo: "NO.062",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "已知面積最大的單一生物之一，是地底蜜環菌菌絲體",
    content: "美國奧勒岡州馬盧爾國家森林地底有一株奧氏蜜環菌，地下菌絲網絡橫跨數平方公里。地面蘑菇只是繁殖時的子實體，真正本體長年隱藏於土壤與樹根之間。",
    sourceHint: "Wikipedia - Armillaria ostoyae",
    sourceUrl: "https://en.wikipedia.org/wiki/Armillaria_ostoyae",
    active: true,
    verified: true
  },
  {
    id: 63,
    cardNo: "NO.063",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "眉蘭模擬雌蜂氣味與外型，誘使雄蜂「假交配」授粉",
    content: "許多眉蘭不提供花蜜，而是透過花瓣紋理與揮發性化合物模擬特定雌蜂的性費洛蒙，誘使雄蜂前來假交配，過程中帶走花粉團完成傳粉。",
    sourceHint: "Wikipedia - Ophrys",
    sourceUrl: "https://en.wikipedia.org/wiki/Ophrys",
    active: true,
    verified: true
  },
  {
    id: 64,
    cardNo: "NO.064",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "辣椒的「辣」不是味覺，而是觸發痛覺與熱感受體",
    content: "辣椒素會結合口腔與皮膚上的TRPV1受體，讓大腦誤以為局部溫度升高而出現灼熱感。鳥類相關受體對辣椒素不敏感，因而能完整吞下果實並散播種子。",
    sourceHint: "Wikipedia - Capsaicin",
    sourceUrl: "https://en.wikipedia.org/wiki/Capsaicin",
    active: true,
    verified: true
  },
  {
    id: 65,
    cardNo: "NO.065",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "屍花巨魔芋開花時自行升溫，加速腐臭氣味揮發",
    content: "巨魔芋花序在開花期間可透過代謝產熱，使肉穗花序溫度高於環境數度，藉此將類似腐肉的含硫氣味散播得更遠，吸引食腐甲蟲與蒼蠅前來授粉。",
    sourceHint: "Wikipedia - Amorphophallus titanum",
    sourceUrl: "https://en.wikipedia.org/wiki/Amorphophallus_titanum",
    active: true,
    verified: true
  },
  {
    id: 66,
    cardNo: "NO.066",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "含羞草快速閉合葉片，靠的是細胞膨壓變化而非肌肉",
    content: "植物沒有肌肉組織。當含羞草受觸碰或震動時，葉柄基部葉枕細胞會將離子與水分快速排出，導致細胞膨壓驟降、葉片下垂閉合，有助減少被啃食或強風損傷的風險。",
    sourceHint: "Wikipedia - Mimosa pudica",
    sourceUrl: "https://en.wikipedia.org/wiki/Mimosa_pudica",
    active: true,
    verified: true
  },
  {
    id: 67,
    cardNo: "NO.067",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "部分松樹與澳洲植物的種子，需野火高溫才易萌發",
    content: "具備晚熟開裂特性的植物，會將種子封存在覆蓋樹脂或木質的果球中。直到林火高溫使樹脂融化或外殼裂開，種子才散落至清空遮蔽、富含灰燼養分的地表發芽。",
    sourceHint: "Wikipedia - Serotiny",
    sourceUrl: "https://en.wikipedia.org/wiki/Serotiny",
    active: true,
    verified: true
  },
  {
    id: 68,
    cardNo: "NO.068",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "冬蟲夏草實為真菌寄生蝙蝠蛾幼蟲後長出的複合體",
    content: "冬蟲夏草菌感染寄主幼蟲後逐步消耗其組織，最終形成僵化菌核，並在適宜季節從蟲體頭部抽出子座釋放孢子。它並非字面上「冬天是蟲、夏天變成草」。",
    sourceHint: "Wikipedia - Ophiocordyceps sinensis",
    sourceUrl: "https://en.wikipedia.org/wiki/Ophiocordyceps_sinensis",
    active: true,
    verified: true
  },
  {
    id: 69,
    cardNo: "NO.069",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "許多竹類會跨地域同步開花，隨後整片竹林枯死",
    content: "不少竹種具備長達數十年至上百年的營養生長期，同一品系即便分布不同地區，也可能在相近時期集體開花結籽並死亡。學界常以「捕食者飽和假說」解釋此現象。",
    sourceHint: "Wikipedia - Bamboo#Mass_flowering",
    sourceUrl: "https://en.wikipedia.org/wiki/Bamboo#Mass_flowering",
    active: true,
    verified: true
  },
  {
    id: 70,
    cardNo: "NO.070",
    mainCategory: "自然與身體",
    subCategory: "植物與真菌",
    title: "蘋果籽含苦杏仁苷，偶爾誤吞完整幾顆通常不足為害",
    content: "蘋果種子含有苦杏仁苷，嚼碎後經酵素分解可釋出微量氰化氫。完整吞下通常會隨消化道排出而不易釋放；要達到成人中毒劑量需一次嚼碎並攝取大量種子。",
    sourceHint: "Wikipedia - Amygdalin",
    sourceUrl: "https://en.wikipedia.org/wiki/Amygdalin",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 8. 自然與身體 — 人體冷知識 (NO.071 ~ NO.080)
   * ===================================================================== */
  
  {
    id: 71,
    cardNo: "NO.071",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "成年人的藍眼睛，可能都源自單一共同祖先的基因突變",
    content: "研究顯示藍眼特徵多與HERC2基因調控區的特定單核苷酸多態性有關，它降低了OCA2基因在虹膜產生黑色素的表現量。該突變推測源自約六千至一萬年前的單一共同祖先。",
    sourceHint: "Wikipedia - Eye color#Blue",
    sourceUrl: "https://en.wikipedia.org/wiki/Eye_color#Blue",
    active: true,
    verified: true
  },
  {
    id: 72,
    cardNo: "NO.072",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "胃酸酸度足以腐蝕部分金屬，靠黏液屏障與細胞更新保護胃壁",
    content: "人體胃液含鹽酸，pH值可低至1.5至2左右。胃之所以沒有消化自己，主要仰賴胃黏膜分泌的富含碳酸氫鹽黏液層形成化學緩衝，以及胃上皮細胞持續進行高頻率更新修復。",
    sourceHint: "Wikipedia - Gastric acid",
    sourceUrl: "https://en.wikipedia.org/wiki/Gastric_acid",
    active: true,
    verified: true
  },
  {
    id: 73,
    cardNo: "NO.073",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "內耳除了負責聽覺，也是維持身體平衡的關鍵系統",
    content: "內耳前庭系統包含三條半規管與耳石器，能偵測頭部旋轉、傾斜與線性加速度。暈車或暈船常與視覺回報「靜止」而前庭系統回報「移動」的感官訊號衝突有關。",
    sourceHint: "Wikipedia - Vestibular system",
    sourceUrl: "https://en.wikipedia.org/wiki/Vestibular_system",
    active: true,
    verified: true
  },
  {
    id: 74,
    cardNo: "NO.074",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "指紋不只影響抓握，也能放大滑過物體表面時的微震動",
    content: "除了協助摩擦力與身分辨識，生物物理研究發現指尖的指脊在滑過物體表面時會產生特定頻率的微震動，有助將細微紋理訊號傳遞給深層皮膚機械受器。",
    sourceHint: "Wikipedia - Fingerprint#Function",
    sourceUrl: "https://en.wikipedia.org/wiki/Fingerprint",
    active: true,
    verified: true
  },
  {
    id: 75,
    cardNo: "NO.075",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "腦實質沒有痛覺受器，部分開顱手術可讓病人在清醒下進行",
    content: "大腦組織本身缺乏痛覺神經末梢，手術中會引發疼痛的主要是頭皮、骨膜與硬腦膜。因此在切除鄰近語言或運動區的病灶時，醫師有時採清醒開顱術以便即時確認神經功能。",
    sourceHint: "Wikipedia - Awake craniotomy",
    sourceUrl: "https://en.wikipedia.org/wiki/Awake_craniotomy",
    active: true,
    verified: true
  },
  {
    id: 76,
    cardNo: "NO.076",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "每隻眼睛都有天然盲點，但大腦會自動補齊周圍畫面",
    content: "視神經穿出視網膜的位置沒有感光細胞，因此每隻眼都存在生理盲點。平時雙眼會互相覆蓋，即使閉上一隻眼，大腦也會根據周圍顏色與紋理進行填補，使人不易察覺空缺。",
    sourceHint: "Wikipedia - Blind spot (vision)",
    sourceUrl: "https://en.wikipedia.org/wiki/Blind_spot_(vision)",
    active: true,
    verified: true
  },
  {
    id: 77,
    cardNo: "NO.077",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "打哈欠的確實功能仍在研究，其中一項假說是協助大腦降溫",
    content: "除了與疲倦或無聊相關，部分研究提出「腦部散熱假說」，認為張口深吸氣與顎部拉伸可促進顱內血流交換與熱量散失；不過打哈欠的完整生理功能與傳染機制目前學界尚無單一定論。",
    sourceHint: "Wikipedia - Yawn#Proposed_functions",
    sourceUrl: "https://en.wikipedia.org/wiki/Yawn",
    active: true,
    verified: true
  },
  {
    id: 78,
    cardNo: "NO.078",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "骨骼並非靜態支架，終生都在進行拆解與重建",
    content: "骨組織會持續透過骨重塑更新：蝕骨細胞負責吸收舊骨質，成骨細胞則沉積新骨基質。適度負重運動能促進骨密度維持，而長期失重或臥床則會加速骨質流失。",
    sourceHint: "Wikipedia - Bone remodeling",
    sourceUrl: "https://en.wikipedia.org/wiki/Bone_remodeling",
    active: true,
    verified: true
  },
  {
    id: 79,
    cardNo: "NO.079",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "人的左右鼻孔會交替充血與暢通，稱為「鼻週期」",
    content: "在自律神經調控下，多數人左右鼻腔的血管組織每隔數小時會輪流腫脹與收縮，使一側通氣量較高、另一側相對受限。平常不易察覺，但在鼻塞或發炎時感受會特別明顯。",
    sourceHint: "Wikipedia - Nasal cycle",
    sourceUrl: "https://en.wikipedia.org/wiki/Nasal_cycle",
    active: true,
    verified: true
  },
  {
    id: 80,
    cardNo: "NO.080",
    mainCategory: "自然與身體",
    subCategory: "人體冷知識",
    title: "人體在睡眠平躺後，早晨身高通常會比傍晚略高一點",
    content: "白天站立與活動時，重力會輕微壓縮脊椎椎間盤並擠出部分水分；夜間平躺卸除軸向負荷後，椎間盤重新吸水恢復厚度，因此剛起床時的身高通常會比傍晚高出約1公分左右。",
    sourceHint: "Wikipedia - Intervertebral disc",
    sourceUrl: "https://en.wikipedia.org/wiki/Intervertebral_disc",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 9. 空間與物質 — 地理與邊界 (NO.081 ~ NO.090)
   * ===================================================================== */
  
  {
    id: 81,
    cardNo: "NO.081",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "美國最西的州，也同時最東",
    content: "阿拉斯加最西端的阿留申群島部分島嶼跨越西經180度經線進入東經範圍，使其在純粹的經度劃分上成為美國最東也最西的州，同時橫跨東西半球。",
    sourceHint: "Wikipedia - Aleutian Islands",
    sourceUrl: "https://en.wikipedia.org/wiki/Aleutian_Islands",
    active: true,
    verified: true
  },
  {
    id: 82,
    cardNo: "NO.082",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "從美國往南走，反而進了加拿大",
    content: "雖然加拿大整體緯度位於美國以北，但受底特律河走向彎曲影響，美國密西根州的底特律市其實位在加拿大安大略省溫莎市的正北方，從底特律往南過河便會進入加拿大。",
    sourceHint: "Wikipedia - Windsor, Ontario",
    sourceUrl: "https://en.wikipedia.org/wiki/Windsor,_Ontario",
    active: true,
    verified: true
  },
  {
    id: 83,
    cardNo: "NO.083",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "唯一同時踏足四個半球的大陸",
    content: "赤道橫穿非洲中部，而本初子午線通過西非並與赤道在幾內亞灣交會，讓非洲大陸成為唯一在東、西、南、北四個半球皆有陸地分布的大洲。",
    sourceHint: "Wikipedia - Africa",
    sourceUrl: "https://en.wikipedia.org/wiki/Africa",
    active: true,
    verified: true
  },
  {
    id: 84,
    cardNo: "NO.084",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "法國最長陸地邊界，不在歐洲",
    content: "位於南美洲的法屬圭亞那是法國的海外省，在行政上屬於法國領土一部分。它與巴西相連的邊界長達約730公里，比法國本土與西班牙或比利時的邊界都還要長。",
    sourceHint: "Wikipedia - Brazil–France border",
    sourceUrl: "https://en.wikipedia.org/wiki/Brazil%E2%80%93France_border",
    active: true,
    verified: true
  },
  {
    id: 85,
    cardNo: "NO.085",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "兩座小島相距不到4公里，時差卻差一天",
    content: "俄羅斯的大代奧米德島與美國的小代奧米德島之間只隔著不到4公里的海面，但國際換日線正好穿過兩者之間，因此冬季時兩島時差可達21小時（夏季約20小時）。",
    sourceHint: "Wikipedia - Diomede Islands",
    sourceUrl: "https://en.wikipedia.org/wiki/Diomede_Islands",
    active: true,
    verified: true
  },
  {
    id: 86,
    cardNo: "NO.086",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "這片「海」其實沒有出海口",
    content: "位於約旦與以色列之間的死海沒有出海口，屬於封閉型內陸湖泊。由於周邊氣候乾燥蒸發量大，湖水鹽度遠高於一般海洋，密度增加讓泳客很容易自然浮在水面。",
    sourceHint: "Wikipedia - Dead Sea",
    sourceUrl: "https://en.wikipedia.org/wiki/Dead_Sea",
    active: true,
    verified: true
  },
  {
    id: 87,
    cardNo: "NO.087",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "撒哈拉曾不是沙漠，而是綠地",
    content: "古氣候與考古研究顯示，距今約一萬年至五千年前左右，受地球軌道變化影響導致北非季風增強，撒哈拉曾出現濕地、湖泊與較為繁茂的植被，岩畫亦記錄了當時的野生動物。",
    sourceHint: "Wikipedia - African humid period",
    sourceUrl: "https://en.wikipedia.org/wiki/African_humid_period",
    active: true,
    verified: true
  },
  {
    id: 88,
    cardNo: "NO.088",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "這國家像條細長絲帶，氣候卻極端多變",
    content: "夾在安地斯山脈與太平洋之間，智利國土呈極端狹長狀，南北直線距離超過四千公里。從北部的阿塔卡馬沙漠到南端的峽灣與冰原，境內涵蓋了截然不同的氣候帶。",
    sourceHint: "Wikipedia - Geography of Chile",
    sourceUrl: "https://en.wikipedia.org/wiki/Geography_of_Chile",
    active: true,
    verified: true
  },
  {
    id: 89,
    cardNo: "NO.089",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "單一湖泊的淡水，竟多過五大湖總和",
    content: "西伯利亞的貝加爾湖最深處超過1600公尺，蓄水量約23600立方公里，略高於北美五大湖總和，單一湖泊便容納了全球逾兩成的未凍結地表淡水。",
    sourceHint: "Wikipedia - Lake Baikal",
    sourceUrl: "https://en.wikipedia.org/wiki/Lake_Baikal",
    active: true,
    verified: true
  },
  {
    id: 90,
    cardNo: "NO.090",
    mainCategory: "空間與物質",
    subCategory: "地理與邊界",
    title: "歐洲在非洲大陸上的陸地邊界",
    content: "位於地中海南岸的休達與梅利利亞是西班牙的自治市，也是歐盟在非洲大陸唯二的陸地邊界城市。當地設有邊境圍欄，並長期伴隨跨境貿易與移民議題。",
    sourceHint: "Wikipedia - Ceuta",
    sourceUrl: "https://en.wikipedia.org/wiki/Ceuta",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 10. 空間與物質 — 建築與基建 (NO.091 ~ NO.100)
   * ===================================================================== */
  
  {
    id: 91,
    cardNo: "NO.091",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "古羅馬混凝土，越泡海水越堅固",
    content: "古羅馬混凝土混入火山灰與石灰，與海水長期接觸後會產生穩定的鋁托勃莫來石等礦物結晶，增強抗裂與抗侵蝕能力。這讓部分古羅馬防波堤與港灣結構得以保存近兩千年。",
    sourceHint: "Wikipedia - Roman concrete",
    sourceUrl: "https://en.wikipedia.org/wiki/Roman_concrete",
    active: true,
    verified: true
  },
  {
    id: 92,
    cardNo: "NO.092",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "艾菲爾鐵塔夏天會「長高」一點",
    content: "艾菲爾鐵塔由熟鐵構築，夏季高溫會使鋼構產生熱膨脹，整體高度最高可較冬季增加約15公分；同時由於向陽側受熱較多，塔頂也會微微朝背光方向偏斜數公分。",
    sourceHint: "Wikipedia - Eiffel Tower",
    sourceUrl: "https://en.wikipedia.org/wiki/Eiffel_Tower",
    active: true,
    verified: true
  },
  {
    id: 93,
    cardNo: "NO.093",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "比薩斜塔沒倒，竟靠停工與抽土",
    content: "比薩斜塔在12世紀動工後不久便因軟弱地基不均勻沉降而傾斜。其後因戰爭等因素多次停工，讓土壤得以自然壓密固結；20世紀末工程師又透過抽取北側地基土壤，才成功降低傾角並穩定結構。",
    sourceHint: "Wikipedia - Leaning Tower of Pisa",
    sourceUrl: "https://en.wikipedia.org/wiki/Leaning_Tower_of_Pisa",
    active: true,
    verified: true
  },
  {
    id: 94,
    cardNo: "NO.094",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "萬神殿穹頂無鋼筋，卻屹立近兩千年",
    content: "萬神殿穹頂跨度逾43公尺，是現存最大的無鋼筋混凝土穹頂。工匠由下而上逐步更換較輕的骨材（頂層混入輕質浮石）以減輕自重與側推力，並保留中央露天圓孔作採光與通風。",
    sourceHint: "Wikipedia - Pantheon, Rome",
    sourceUrl: "https://en.wikipedia.org/wiki/Pantheon,_Rome",
    active: true,
    verified: true
  },
  {
    id: 95,
    cardNo: "NO.095",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "晴空塔抗震，靈感來自古塔心柱",
    content: "日本傳統木造五重塔在地震時藉由中央心柱與外層塔身獨立擺動、相位錯開來消耗震動能量。東京晴空塔將這項原理現代化，透過中心鋼筋混凝土柱與外圍鋼桁架間的阻尼裝置提升抗震能力。",
    sourceHint: "Wikipedia - Tokyo Skytree#Structural_design",
    sourceUrl: "https://en.wikipedia.org/wiki/Tokyo_Skytree",
    active: true,
    verified: true
  },
  {
    id: 96,
    cardNo: "NO.096",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "倫敦地鐵早期，隧道裡全是煙霧",
    content: "1863年通車的大都會鐵路是全球首條地下客運鐵路，初期採用燃煤蒸汽機車牽引。儘管設有冷凝裝置與通風井，隧道內仍長期充斥煤煙與硫味，直到20世紀初電氣化後才大幅改善。",
    sourceHint: "Wikipedia - London Underground#History",
    sourceUrl: "https://en.wikipedia.org/wiki/London_Underground",
    active: true,
    verified: true
  },
  {
    id: 97,
    cardNo: "NO.097",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "威尼斯木樁泡水數百年，竟然不爛",
    content: "威尼斯潟湖的淤泥中打入了大量橡木、落葉松與赤楊木樁作為基礎。由於木材完全浸沒在缺乏氧氣的泥水環境下，腐朽真菌與細菌難以存活，加上水中礦物質滲透，使木樁得以維持數百年。",
    sourceHint: "Wikipedia - Venice#Architecture",
    sourceUrl: "https://en.wikipedia.org/wiki/Venice",
    active: true,
    verified: true
  },
  {
    id: 98,
    cardNo: "NO.098",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "摩天樓不怕風搖，靠造型與巨型擺錘",
    content: "強風吹過高樓會在背風面交替產生漩渦，若與建築自振頻率接近便可能引發共振。工程上除了將外型設計成階梯、切角或扭轉來打亂風渦，也常在高處裝設巨型調諧質量阻尼器以抵消晃動。",
    sourceHint: "Wikipedia - Tuned mass damper",
    sourceUrl: "https://en.wikipedia.org/wiki/Tuned_mass_damper",
    active: true,
    verified: true
  },
  {
    id: 99,
    cardNo: "NO.099",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "古羅馬水道不用泵，全靠精密斜坡",
    content: "古羅馬輸水系統利用重力將高地泉水長距離引入城內，工程師透過精細測量維持極緩而穩定的降坡，避免水流過急沖毀渠道或過緩導致泥沙淤積，展現高超的古代土木技術。",
    sourceHint: "Wikipedia - Roman aqueduct",
    sourceUrl: "https://en.wikipedia.org/wiki/Roman_aqueduct",
    active: true,
    verified: true
  },
  {
    id: 100,
    cardNo: "NO.100",
    mainCategory: "空間與物質",
    subCategory: "建築與基建",
    title: "雪梨歌劇院屋頂，合起來可以變一個完整的球",
    content: "建築師約恩·烏松最初的自由曲面草圖難以直接進行結構計算與預鑄。最終團隊提出「球面方案」，讓所有貝殼狀屋頂都取自同一個假想球面的不同切片，成功簡化施工並實現量產拼裝。",
    sourceHint: "Wikipedia - Sydney Opera House#Design_and_construction",
    sourceUrl: "https://en.wikipedia.org/wiki/Sydney_Opera_House",
    active: true,
    verified: true
  },

/* =====================================================================
   * 11. 空間與物質 — 物理與天文 (NO.101 ~ NO.110)
   * ===================================================================== */
  
  {
    id: 101,
    cardNo: "NO.101",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "金星的一天，比一年還長",
    content: "金星繞太陽公轉一圈約需224.7個地球日，但恆星日自轉週期卻長達約243個地球日，且自轉方向與多數行星相反（逆行自轉）。這使它成為太陽系中自轉比公轉更慢的行星。",
    sourceHint: "Wikipedia - Venus",
    sourceUrl: "https://en.wikipedia.org/wiki/Venus",
    active: true,
    verified: true
  },
  {
    id: 102,
    cardNo: "NO.102",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "陽光到地球只需八分鐘，從核心卻要十萬年",
    content: "光子在太陽表面出發只需約8分20秒便能抵達地球；然而能量從太陽核心產生後，需在高密度電漿中不斷散射與吸收再發射，估計往往要花上數萬至十數萬年以上才能到達表面。",
    sourceHint: "Wikipedia - Sun#Radiative_zone",
    sourceUrl: "https://en.wikipedia.org/wiki/Sun",
    active: true,
    verified: true
  },
  {
    id: 103,
    cardNo: "NO.103",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "太空並非真正「空無一物」",
    content: "雖然外太空氣壓遠低於地球任何實驗室能抽出的真空，但星際介質每立方公分仍存在少數氫原子、離子與微塵，加上無處不在的宇宙微波背景輻射，物理意義上的「完全空無一物」極難實現。",
    sourceHint: "Wikipedia - Outer space",
    sourceUrl: "https://en.wikipedia.org/wiki/Outer_space",
    active: true,
    verified: true
  },
  {
    id: 104,
    cardNo: "NO.104",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "土星密度比水還低，理論上可浮在水面",
    content: "土星主要由氫與氦等輕元素組成，雖然核心密度極高，但整顆行星的平均密度約為每立方公分0.687公克，低於常溫液態水（約1公克／立方公分）。",
    sourceHint: "Wikipedia - Saturn",
    sourceUrl: "https://en.wikipedia.org/wiki/Saturn",
    active: true,
    verified: true
  },
  {
    id: 105,
    cardNo: "NO.105",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "太空中流淚，眼淚不會往下掉",
    content: "由於太空船內缺乏足夠的重力牽引，淚液分泌後無法順著臉頰流下，而是依靠液體的表面張力附著在眼眶周圍越積越大。太空人若要清除，通常需用毛巾或紙巾直接吸除。",
    sourceHint: "Wikipedia - Tears#In_space",
    sourceUrl: "https://en.wikipedia.org/wiki/Tears",
    active: true,
    verified: true
  },
  {
    id: 106,
    cardNo: "NO.106",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "熱水有時比冷水先結冰？學界仍在吵",
    content: "儘管歷史上有多次觀察紀錄，但物理學界對姆潘巴效應的重現性與成因仍無定論。蒸發、對流、過冷與容器傳熱都可能干擾結果，部分實驗甚至無法在嚴格控制變因下重現該現象。",
    sourceHint: "Wikipedia - Mpemba effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Mpemba_effect",
    active: true,
    verified: true
  },
  {
    id: 107,
    cardNo: "NO.107",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "超導體一涼，電阻歸零還會排斥磁場",
    content: "特定材料冷卻至臨界溫度以下時，不僅能以零電阻傳導直流電流，還會展現抗磁性的「邁斯納效應」將磁力線排出體外。目前多數實用超導體仍需液態氦或液態氮等低溫冷卻。",
    sourceHint: "Wikipedia - Superconductivity",
    sourceUrl: "https://en.wikipedia.org/wiki/Superconductivity",
    active: true,
    verified: true
  },
  {
    id: 108,
    cardNo: "NO.108",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "夜空中的星光，其實都是「過去」的影像",
    content: "光在真空中的傳播速度有限（每秒約30萬公里）。因此肉眼或望遠鏡接收到的星光，往往在數年、數百年甚至數億年前就已出發，距離越遠的天體，對應的時間點也越久遠。",
    sourceHint: "Wikipedia - Light-year",
    sourceUrl: "https://en.wikipedia.org/wiki/Light-year",
    active: true,
    verified: true
  },
  {
    id: 109,
    cardNo: "NO.109",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "聲音在海裡跑得比空氣快四倍以上",
    content: "聲波是透過介質分子振動傳遞的機械波。海水的體積模量遠高於空氣，儘管密度較大，聲速在海水中仍可達每秒約1500公尺，遠快於常溫空氣中的每秒約343公尺。",
    sourceHint: "Wikipedia - Speed of sound",
    sourceUrl: "https://en.wikipedia.org/wiki/Speed_of_sound",
    active: true,
    verified: true
  },
  {
    id: 110,
    cardNo: "NO.110",
    mainCategory: "空間與物質",
    subCategory: "物理與天文",
    title: "月球每年都在悄悄離我們遠一點",
    content: "受地球與月球之間的潮汐摩擦影響，地球自轉角動量會逐步轉移給月球，使地球自轉極微幅變慢、月球軌道半徑緩慢擴大。科學家透過阿波羅任務遺留的雷射反射鏡精確測得每年約3.8公分。",
    sourceHint: "Wikipedia - Lunar Laser Ranging experiments",
    sourceUrl: "https://en.wikipedia.org/wiki/Lunar_Laser_Ranging_experiments",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 12. 空間與物質 — 物質與化學 (NO.111 ~ NO.120)
   * ===================================================================== */
  
  {
    id: 111,
    cardNo: "NO.111",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "古窗玻璃底部較厚，不是因為它「流」下去了",
    content: "玻璃在原子尺度缺乏長程週期排列，屬於非晶態固體。古建築窗玻璃底部較厚，主要源於早期手工吹製或切割工藝的厚度差異，而非室溫下像液體般肉眼可見地往下流。",
    sourceHint: "Wikipedia - Glass",
    sourceUrl: "https://en.wikipedia.org/wiki/Glass",
    active: true,
    verified: true
  },
  {
    id: 112,
    cardNo: "NO.112",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "同一種碳，可以軟到能寫字，也能硬到切玻璃",
    content: "碳原子以不同鍵結與空間排列形成多種同素異形體。石墨呈層狀六角網格、質地軟且具導電性；鑽石則為三維共價晶格，是已知最硬的天然礦物之一。",
    sourceHint: "Wikipedia - Allotropes of carbon",
    sourceUrl: "https://en.wikipedia.org/wiki/Allotropes_of_carbon",
    active: true,
    verified: true
  },
  {
    id: 113,
    cardNo: "NO.113",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "氦氣再冷也難結冰，常壓下永遠保持液態",
    content: "液態氦即使逼近絕對零度，在常壓下仍保持液態。要讓氦-4固化，必須同時降至極低溫並施加約25 bar（2.5 MPa）以上的壓力。",
    sourceHint: "Wikipedia - Helium",
    sourceUrl: "https://en.wikipedia.org/wiki/Helium",
    active: true,
    verified: true
  },
  {
    id: 114,
    cardNo: "NO.114",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "水結冰反而變輕，所以冰會浮在水面上",
    content: "多數物質在固態時比液態更密，但水分子因氫鍵排列形成較開闊的晶格，讓冰的密度低於液態水。這層浮冰能隔絕部分熱交換，對水生生態具重要意義。",
    sourceHint: "Wikipedia - Properties of water",
    sourceUrl: "https://en.wikipedia.org/wiki/Properties_of_water",
    active: true,
    verified: true
  },
  {
    id: 115,
    cardNo: "NO.115",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "單一酸溶不了金，兩種酸混在一起卻行",
    content: "金不易被單一常見酸腐蝕；由濃硝酸與濃鹽酸混合而成的「王水」，兼具強氧化性與氯離子配位能力，因此能溶解金與鉑等貴金屬。",
    sourceHint: "Wikipedia - Aqua regia",
    sourceUrl: "https://en.wikipedia.org/wiki/Aqua_regia",
    active: true,
    verified: true
  },
  {
    id: 116,
    cardNo: "NO.116",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "乾冰不會融化成水，直接變成氣體消失",
    content: "固態二氧化碳在標準大氣壓下不會先融化成液體，而是直接由固態轉為氣態（昇華）。在通風不良的密閉空間大量使用時，需留意氣體積聚風險。",
    sourceHint: "Wikipedia - Dry ice",
    sourceUrl: "https://en.wikipedia.org/wiki/Dry_ice",
    active: true,
    verified: true
  },
  {
    id: 117,
    cardNo: "NO.117",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "高級香水曾用過鯨魚腸道裡的東西",
    content: "龍涎香是抹香鯨腸道內形成的蠟狀物質，經海水氧化漂洗後氣味轉變，在調香史上曾被用作定香成分；現代香水工業則多以合成化合物替代。",
    sourceHint: "Wikipedia - Ambergris",
    sourceUrl: "https://en.wikipedia.org/wiki/Ambergris",
    active: true,
    verified: true
  },
  {
    id: 118,
    cardNo: "NO.118",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "這種金屬握在手心就會慢慢融化",
    content: "金屬鎵熔點約29.76°C，略高於一般室溫卻低於體溫，握在手中會逐漸軟化液化。此外鎵能滲入鋁的晶界造成液態金屬脆化，實驗與存放需避免接觸鋁材。",
    sourceHint: "Wikipedia - Gallium",
    sourceUrl: "https://en.wikipedia.org/wiki/Gallium",
    active: true,
    verified: true
  },
  {
    id: 119,
    cardNo: "NO.119",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "吃到辣只喝清水，往往越漱越不舒服",
    content: "辣椒素在水中的溶解度有限，偏脂溶性，因此僅以清水沖洗常無法有效帶走殘留分子。含油脂或乳化成分的飲品與食物，在日常緩解上通常較為常見。",
    sourceHint: "Wikipedia - Capsaicin",
    sourceUrl: "https://en.wikipedia.org/wiki/Capsaicin",
    active: true,
    verified: true
  },
  {
    id: 120,
    cardNo: "NO.120",
    mainCategory: "空間與物質",
    subCategory: "物質與化學",
    title: "重水看起來像普通水，喝太多卻有毒",
    content: "重水（D₂O）以氘取代普通氫，外觀與味道接近一般水，但因同位素質量效應會影響氫鍵強度與部分生化反應速率；大量攝取具生物毒性風險。",
    sourceHint: "Wikipedia - Heavy water",
    sourceUrl: "https://en.wikipedia.org/wiki/Heavy_water",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 13. 文化、語言與飲食 — 語言與文字 (NO.121 ~ NO.130)
   * ===================================================================== */
  
  {
    id: 121,
    cardNo: "NO.121",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "一本五萬字小說，全文完全不用字母E",
    content: "美國作家Ernest Vincent Wright的《Gadsby》是著名的限制寫作（lipogram）小說，全文超過五萬字卻刻意不使用英文出現頻率最高的字母「E」，展現極端的寫作制約。",
    sourceHint: "Wikipedia - Gadsby (novel)",
    sourceUrl: "https://en.wikipedia.org/wiki/Gadsby_(novel)",
    active: true,
    verified: true
  },
  {
    id: 122,
    cardNo: "NO.122",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "詞典地圖會故意放假詞條抓抄襲",
    content: "出版商偶爾會在參考書中加入虛構詞條或地名（常見稱mountweazel或trap street），一旦對手整本照抄便會露餡。這與語言學中因誤植產生的「幽靈字」（ghost word）概念不同。",
    sourceHint: "Wikipedia - Fictitious entry",
    sourceUrl: "https://en.wikipedia.org/wiki/Fictitious_entry",
    active: true,
    verified: true
  },
  {
    id: 123,
    cardNo: "NO.123",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "「色」與「情」古義，其實不專指男女之事",
    content: "先秦文獻裡的「色」多指臉色、神情或外貌，「情」則偏向實情、狀況與真實反應。經過歷代語義演變與複合詞擴張，才逐漸與現代熟悉的情感或情色語感掛鉤。",
    sourceHint: "Wikipedia - Chinese language",
    sourceUrl: "https://en.wikipedia.org/wiki/Chinese_language",
    active: true,
    verified: true
  },
  {
    id: 124,
    cardNo: "NO.124",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "日文片假名，其實是從漢字「拆零件」來的",
    content: "平安時代起，學者與僧侶閱讀漢文佛經時，會取漢字的一部分筆畫作為簡化讀音標記，例如「伊」取左邊成「イ」、「阿」取左邊成「ア」。這套符號後來定型為片假名。",
    sourceHint: "Wikipedia - Katakana",
    sourceUrl: "https://en.wikipedia.org/wiki/Katakana",
    active: true,
    verified: true
  },
  {
    id: 125,
    cardNo: "NO.125",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "全球通用的「OK」，原來是報紙玩笑拼錯字",
    content: "1830年代末波士頓報社流行故意拼錯縮寫的幽默用法，將「all correct」戲謔寫成「oll korrect」，再縮寫為OK。經過政治競選標語推波助瀾後，迅速成為日常用語。",
    sourceHint: "Wikipedia - OK",
    sourceUrl: "https://en.wikipedia.org/wiki/OK",
    active: true,
    verified: true
  },
  {
    id: 126,
    cardNo: "NO.126",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "很多語言沒有「藍色」，藍綠共用一個詞",
    content: "跨語言顏色詞研究發現，不少文化在詞彙演化上會將藍與綠合併為單一基本顏色範疇（語言學常稱grue）。這反映的是分類邊界與命名習慣不同，而非視覺系統看不見藍色。",
    sourceHint: "Wikipedia - Blue–green distinction in language",
    sourceUrl: "https://en.wikipedia.org/wiki/Blue%E2%80%93green_distinction_in_language",
    active: true,
    verified: true
  },
  {
    id: 127,
    cardNo: "NO.127",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "QWERTY鍵盤，當初不是為了讓你打慢",
    content: "19世紀末早期機械打字機的連桿容易在快速輸入相鄰字母時互相卡住。設計者調整字母配置以分散高頻組合、提升流暢度，並非如常見傳說般「刻意拖慢打字速度」。",
    sourceHint: "Wikipedia - QWERTY",
    sourceUrl: "https://en.wikipedia.org/wiki/QWERTY",
    active: true,
    verified: true
  },
  {
    id: 128,
    cardNo: "NO.128",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "古籍原本沒逗號句號，全靠「句讀」斷句",
    content: "傳統古籍原本多不加逗號、句號與問號，讀者需憑文法與語氣自行判斷停頓，或由師長、評點者以圈點標註「句讀」。現代新式標點符號是在20世紀初才逐步推行標準化。",
    sourceHint: "Wikipedia - Chinese punctuation",
    sourceUrl: "https://en.wikipedia.org/wiki/Chinese_punctuation",
    active: true,
    verified: true
  },
  {
    id: 129,
    cardNo: "NO.129",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "冰島人現在還能直接讀中世紀故事",
    content: "受地理隔離與語文政策影響，冰島語保留了大量古諾爾斯語的文法結構與核心詞彙，與其他北歐語言差異明顯。面對新科技名詞時，當地也常傾向創造本土複合詞而非直接借詞。",
    sourceHint: "Wikipedia - Icelandic language",
    sourceUrl: "https://en.wikipedia.org/wiki/Icelandic_language",
    active: true,
    verified: true
  },
  {
    id: 130,
    cardNo: "NO.130",
    mainCategory: "文化、語言與飲食",
    subCategory: "語言與文字",
    title: "DNA也有「回文」，酶靠它精準剪裁",
    content: "在分子生物學中，若一條DNA鏈的序列與互補鏈反向讀起來完全相同，便稱為回文序列（palindromic sequence）。許多限制酶正是透過辨識這類對稱結構來精準切割DNA。",
    sourceHint: "Wikipedia - Palindromic sequence",
    sourceUrl: "https://en.wikipedia.org/wiki/Palindromic_sequence",
    active: true,
    verified: true
  }

  /* =====================================================================
   * 14. 文化、語言與飲食 — 神話與禁忌 (NO.131 ~ NO.140)
   * ===================================================================== */
  
  {
    id: 131,
    cardNo: "NO.131",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "「13號星期五」其實沒那麼古老",
    content: "雖然數字13與星期五各自在西方文化中早有負面聯想，但兩者結合成特定迷信的文獻紀錄主要出現在19世紀。聖殿騎士團於1307年10月13日被捕常被援引作背景，但學界多認為起源仍不確定。",
    sourceHint: "Wikipedia - Friday the 13th",
    sourceUrl: "https://en.wikipedia.org/wiki/Friday_the_13th",
    active: true,
    verified: true
  },
  {
    id: 132,
    cardNo: "NO.132",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "希臘塞蓮本來不是魚尾美人魚",
    content: "古典時期的塞蓮常以具翼、鳥足或鳥身女面的形象出現，以歌聲誘惑水手；直到中世紀拉丁動物誌與文學流傳過程中，才逐漸混入魚尾美人魚的描繪。",
    sourceHint: "Wikipedia - Siren (mythology)",
    sourceUrl: "https://en.wikipedia.org/wiki/Siren_(mythology)",
    active: true,
    verified: true
  },
  {
    id: 133,
    cardNo: "NO.133",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "劇場裡這齣戲，寧可叫「蘇格蘭劇」",
    content: "英文戲劇圈流傳「蘇格蘭詛咒」，演員在劇場內若非台詞需要，通常避免直接說出《馬克白》片名，而以「那齣蘇格蘭劇」代稱，以防招致演出意外或厄運。",
    sourceHint: "Wikipedia - The Scottish Play",
    sourceUrl: "https://en.wikipedia.org/wiki/The_Scottish_Play",
    active: true,
    verified: true
  },
  {
    id: 134,
    cardNo: "NO.134",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "諸神黃昏之後，世界並沒有徹底結束",
    content: "在《詩體埃達》與《散文埃達》的記載中，諸神黃昏描繪眾神與巨獸交戰、世界遭烈火吞噬，但隨後大地再度浮現，倖存者與新世代將延續世界。",
    sourceHint: "Wikipedia - Ragnarök",
    sourceUrl: "https://en.wikipedia.org/wiki/Ragnar%C3%B6k",
    active: true,
    verified: true
  },
  {
    id: 135,
    cardNo: "NO.135",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "敲木頭求好運，起源其實說不清",
    content: "敲擊木材以避厄或保佑好運在英語世界相當普遍，但確切源頭在民俗學界仍無單一定論，常見說法包括古代樹木崇拜、驅逐惡靈或向教會聖木求助等假設。",
    sourceHint: "Wikipedia - Knocking on wood",
    sourceUrl: "https://en.wikipedia.org/wiki/Knocking_on_wood",
    active: true,
    verified: true
  },
  {
    id: 136,
    cardNo: "NO.136",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "黑貓不一定是壞兆頭，看地方而定",
    content: "雖然中世紀歐洲部分信仰將黑貓與巫術或厄運連結，但在其他地區與航海、民間傳統中，黑貓也曾被視為好兆頭或財富象徵，意義隨時代與地域轉變。",
    sourceHint: "Wikipedia - Black cat#Folklore_and_superstition",
    sourceUrl: "https://en.wikipedia.org/wiki/Black_cat",
    active: true,
    verified: true
  },
  {
    id: 137,
    cardNo: "NO.137",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "邪眼護身符，很多地方都是「眼睛」造型",
    content: "相信他人嫉妒或惡意目光會帶來病痛與災禍的觀念，見於地中海、中東、南亞與拉丁美洲等多地民俗；當地常配戴藍眼珠或玻璃護身符作為象徵性防禦。",
    sourceHint: "Wikipedia - Evil eye",
    sourceUrl: "https://en.wikipedia.org/wiki/Evil_eye",
    active: true,
    verified: true
  },
  {
    id: 138,
    cardNo: "NO.138",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "古代東亞，有些名字不能直接寫或叫",
    content: "在帝制時期的東亞，出於敬畏或法律規範，民眾在書寫與日常稱謂上需避開君主、祖先或尊長的名諱，常採改字、缺筆或以封號、官職代稱。",
    sourceHint: "Wikipedia - Naming taboo",
    sourceUrl: "https://en.wikipedia.org/wiki/Naming_taboo",
    active: true,
    verified: true
  },
  {
    id: 139,
    cardNo: "NO.139",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "鏡子在不少文化裡，被當成靈魂入口",
    content: "在跨文化民俗中，鏡面因能映照影像而常被賦予象徵意義，例如喪葬或特定儀式後遮蓋鏡子、避免打破鏡子被視為招致厄運的傳說。",
    sourceHint: "Wikipedia - Mirror#Cultural_significance",
    sourceUrl: "https://en.wikipedia.org/wiki/Mirror",
    active: true,
    verified: true
  },
  {
    id: 140,
    cardNo: "NO.140",
    mainCategory: "文化、語言與飲食",
    subCategory: "神話與禁忌",
    title: "陪葬品不只是「怕鬼回來討東西」",
    content: "考古學顯示隨葬器物並非單一動機：既有安葬禮制與來世觀念，也反映家族財富、身分地位與當時工藝水準，不能一概簡化為「怕亡靈回來討債」。",
    sourceHint: "Wikipedia - Grave goods",
    sourceUrl: "https://en.wikipedia.org/wiki/Grave_goods",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 15. 文化、語言與飲食 — 飲食暗面 (NO.141 ~ NO.150)
   * ===================================================================== */
  
  {
    id: 141,
    cardNo: "NO.141",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "蜂蜜密封放千年，幾乎不會壞",
    content: "蜂蜜含水量極低、糖分高且呈酸性，加上酵素作用產生的微量過氧化氫，使多數細菌與黴菌難以生長。平時看到的變白變硬通常是葡萄糖結晶，並非變質發霉。",
    sourceHint: "Wikipedia - Honey#Preservation",
    sourceUrl: "https://en.wikipedia.org/wiki/Honey",
    active: true,
    verified: true
  },
  {
    id: 142,
    cardNo: "NO.142",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "壽司店那坨綠糊，多半不是真山葵",
    content: "真正的山葵（Wasabi）栽培條件嚴苛、價格高昂且現磨香氣揮發快。因此全球多數餐廳與軟管包裝常改用成本較低的辣根、芥末粉與食用色素調出相似嗆辣味。",
    sourceHint: "Wikipedia - Wasabi#Surrogates",
    sourceUrl: "https://en.wikipedia.org/wiki/Wasabi",
    active: true,
    verified: true
  },
  {
    id: 143,
    cardNo: "NO.143",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "市售肉桂有兩種，香豆素差很大",
    content: "錫蘭肉桂香氣較溫和且香豆素（coumarin）含量極低；而常見於烘焙的桂皮／肉桂（Cassia）香氣較濃，但香豆素含量較高，長期大量攝取需留意肝臟負擔。",
    sourceHint: "Wikipedia - Cinnamon#Species",
    sourceUrl: "https://en.wikipedia.org/wiki/Cinnamon",
    active: true,
    verified: true
  },
  {
    id: 144,
    cardNo: "NO.144",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "「零熱量」「無糖」其實允許四捨五入",
    content: "在多數地區的食品標示法規中，若每份含糖量或熱量低於特定上限（例如每份低於0.5公克糖或5大卡），即可合法標示為無糖或零卡，並非數學意義上的絕對歸零。",
    sourceHint: "Wikipedia - Nutrition facts label",
    sourceUrl: "https://en.wikipedia.org/wiki/Nutrition_facts_label",
    active: true,
    verified: true
  },
  {
    id: 145,
    cardNo: "NO.145",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "硬起司長霉可切，軟起司建議整包丟",
    content: "藍紋起司是刻意接種特定青黴菌熟成；若一般硬質起司意外長霉，菌絲較難深入致密組織。但水分高的軟質或抹醬起司一旦發霉，黴菌與毒素容易擴散，通常建議整份棄置。",
    sourceHint: "Wikipedia - Cheese#Storage",
    sourceUrl: "https://en.wikipedia.org/wiki/Cheese",
    active: true,
    verified: true
  },
  {
    id: 146,
    cardNo: "NO.146",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "「賞味期限」不是「不能吃」的日子",
    content: "商業殺菌罐頭只要外觀完好、無膨罐或鏽蝕，即使超過「最佳賞味期」通常仍具食安穩定性，只是口感與風味可能略減；但若涉及易腐敗的冷藏生鮮，則須嚴守有效期限。",
    sourceHint: "Wikipedia - Shelf life",
    sourceUrl: "https://en.wikipedia.org/wiki/Shelf_life",
    active: true,
    verified: true
  },
  {
    id: 147,
    cardNo: "NO.147",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "咖啡豆其實是果實裡的種子",
    content: "咖啡樹結出的紅色或黃色果實稱為咖啡櫻桃，我們日常烘焙研磨的「豆子」，其實是果肉包覆的種子。曬乾後的果皮與果肉則可製成名為cascara的茶飲。",
    sourceHint: "Wikipedia - Coffee bean",
    sourceUrl: "https://en.wikipedia.org/wiki/Coffee_bean",
    active: true,
    verified: true
  },
  {
    id: 148,
    cardNo: "NO.148",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "包裝寫「手工」，未必真全人手做",
    content: "與有機或特定產地保護不同，「手工製作」（artisan / handmade）在不少市場並無嚴格的製程比例規範，有時僅代表部分包裝或最後修飾步驟由人工完成，選購時仍應檢視成分表。",
    sourceHint: "Wikipedia - Artisan food",
    sourceUrl: "https://en.wikipedia.org/wiki/Artisan_food",
    active: true,
    verified: true
  },
  {
    id: 149,
    cardNo: "NO.149",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "海鹽礦物質很少，還可能缺碘",
    content: "雖然海鹽因顆粒與口感深受料理界喜愛，但其所含的鎂、鈣等微量元素比例甚低，難以作為礦物質主要來源；此外多數海鹽未經碘強化，與日常加碘食鹽相比成分有所不同。",
    sourceHint: "Wikipedia - Sea salt",
    sourceUrl: "https://en.wikipedia.org/wiki/Sea_salt",
    active: true,
    verified: true
  },
  {
    id: 150,
    cardNo: "NO.150",
    mainCategory: "文化、語言與飲食",
    subCategory: "飲食暗面",
    title: "巧克力表面白霜，通常不是發霉",
    content: "當巧克力經歷溫度反覆升降或環境潮濕時，可可脂或糖分會遷移至表面重新結晶，形成類似發霉的灰白層（分別稱為脂霜fat bloom與糖霜sugar bloom）。口感雖較粗糙，但通常仍可安全食用。",
    sourceHint: "Wikipedia - Chocolate bloom",
    sourceUrl: "https://en.wikipedia.org/wiki/Chocolate_bloom",
    active: true,
    verified: true
  },

/* =====================================================================
   * 16. 現代運作與心智 — 心理與錯覺 (NO.151 ~ NO.160)
   * ===================================================================== */
  
  {
    id: 151,
    cardNo: "NO.151",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "記憶每次回想，都可能被悄悄改寫",
    content: "認知心理學研究顯示，記憶並非靜態存檔，而是在回憶時進行「再建構」。過程中容易受到事後資訊、他人提問方式或既有期待影響而混入偏差，甚至形成生動的「虛假記憶」。",
    sourceHint: "Wikipedia - False memory",
    sourceUrl: "https://en.wikipedia.org/wiki/False_memory",
    active: true,
    verified: true
  },
  {
    id: 152,
    cardNo: "NO.152",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "沒做完的事，反而更容易記在腦裡",
    content: "心理學家蔡格尼克在1920年代觀察到，人們對中途被打斷或未完成的任務往往維持較高記憶度。不過後續研究發現此效應並非在所有情境下都成立，仍受任務動機與難度影響。",
    sourceHint: "Wikipedia - Zeigarnik effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Zeigarnik_effect",
    active: true,
    verified: true
  },
  {
    id: 153,
    cardNo: "NO.153",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "已經花掉的錢，卻讓人繼續硬撐下去",
    content: "在經濟學與行為決策中，已發生且無法收回的成本不應左右未來選擇。然而人們常因損失厭惡與面子考量，為了替過去的時間或金錢找交代，反而持續投入不划算的選項。",
    sourceHint: "Wikipedia - Sunk cost",
    sourceUrl: "https://en.wikipedia.org/wiki/Sunk_cost",
    active: true,
    verified: true
  },
  {
    id: 154,
    cardNo: "NO.154",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "人越多，越少人覺得該自己出手",
    content: "社會心理學研究發現，目擊者人數增加時，每個人傾向假設「別人會處理」，形成責任分散。但後續實證也指出，在明確危險或熟悉環境下，實際互助機率未必如早期模型那般低迷。",
    sourceHint: "Wikipedia - Bystander effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Bystander_effect",
    active: true,
    verified: true
  },
  {
    id: 155,
    cardNo: "NO.155",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "你以為大家盯著你，其實沒那麼多",
    content: "實驗心理學指出，人們因身處自身經驗中心，常誤以為周圍每個人都在盯著自己的穿著或小出糗。實際上旁人注意與記住的程度，通常遠低於當事人的主觀預期。",
    sourceHint: "Wikipedia - Spotlight effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Spotlight_effect",
    active: true,
    verified: true
  },
  {
    id: 156,
    cardNo: "NO.156",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "先有立場，再找證據來證明自己",
    content: "這是一種常見的認知偏誤：當人們先有預設觀點時，會更容易注意到支持自己的資訊，並對反面證據提高懷疑門檻或選擇性忽略，進一步強化原本的信念。",
    sourceHint: "Wikipedia - Confirmation bias",
    sourceUrl: "https://en.wikipedia.org/wiki/Confirmation_bias",
    active: true,
    verified: true
  },
  {
    id: 157,
    cardNo: "NO.157",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "第一個聽到的數字，悄悄定下基準",
    content: "在進行估價或決策時，人類容易過度依賴最先獲得的參考資訊（錨點），即便該數字與當前問題毫無邏輯關聯，仍會牽動最終的調整幅度與價格感受。",
    sourceHint: "Wikipedia - Anchoring (cognitive bias)",
    sourceUrl: "https://en.wikipedia.org/wiki/Anchoring_(cognitive_bias)",
    active: true,
    verified: true
  },
  {
    id: 158,
    cardNo: "NO.158",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "回憶一段體驗，多半只記高潮與結尾",
    content: "康納曼等學者的研究顯示，人在回顧一段經驗時，往往並非平均計算每一分鐘的好壞，而是受「情緒最強烈的瞬間」與「結束時的感受」影響最深，過程總長度影響反而相對有限。",
    sourceHint: "Wikipedia - Peak–end rule",
    sourceUrl: "https://en.wikipedia.org/wiki/Peak%E2%80%93end_rule",
    active: true,
    verified: true
  },
  {
    id: 159,
    cardNo: "NO.159",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "能力較低時，反而容易高估自己",
    content: "Dunning–Kruger效應的原始研究指出，表現較弱者因缺乏判斷標準，較難察覺自身不足而傾向高估表現；不過後續統計研究也提醒，部分曲線效應與迴歸均值有關，不宜簡化解讀。",
    sourceHint: "Wikipedia - Dunning–Kruger effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Dunning%E2%80%93Kruger_effect",
    active: true,
    verified: true
  },
  {
    id: 160,
    cardNo: "NO.160",
    mainCategory: "現代運作與心智",
    subCategory: "心理與錯覺",
    title: "看多了就喜歡，哪怕它本來沒特別好",
    content: "心理學實驗發現，人們往往僅僅因為「比較熟悉」某個圖像、旋律或符號，就更容易對它給出正面評價。不過當曝光次數過高且缺乏變化時，也可能出現審美疲勞。",
    sourceHint: "Wikipedia - Mere-exposure effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Mere-exposure_effect",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 17. 現代運作與心智 — 法律與漏洞 (NO.161 ~ NO.170)
   * ===================================================================== */
  
  {
    id: 161,
    cardNo: "NO.161",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "公海上的船，其實有「國籍」管著",
    content: "超出領海的公海區域由船旗國行使主要管轄權，但涉及海盜、奴隸販運或《聯合國海洋法公約》與環保條約等情形時，其他締約國或港口國仍可能介入執法。",
    sourceHint: "Wikipedia - Flag state",
    sourceUrl: "https://en.wikipedia.org/wiki/Flag_state",
    active: true,
    verified: true
  },
  {
    id: 162,
    cardNo: "NO.162",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "著作權保護的是「怎麼說」，不是「想什麼」",
    content: "在多數著作權法制中，受保護的是具體的表達形式（如文字、分鏡、程式碼），而非抽象構想、原理或通用套路；實務爭議常落在「改編、借鑑與抄襲」的界線判定。",
    sourceHint: "Wikipedia - Idea–expression distinction",
    sourceUrl: "https://en.wikipedia.org/wiki/Idea%E2%80%93expression_distinction",
    active: true,
    verified: true
  },
  {
    id: 163,
    cardNo: "NO.163",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "牆上那張「概不負責」，未必真能免責",
    content: "店家或網站張貼的免責條款在契約與侵權爭議中具參考作用，但若涉及故意、重大過失或消費者保護法明定不得排除的責任，法院仍可能認定條款無效或不可執行。",
    sourceHint: "Wikipedia - Exclusion clause",
    sourceUrl: "https://en.wikipedia.org/wiki/Exclusion_clause",
    active: true,
    verified: true
  },
  {
    id: 164,
    cardNo: "NO.164",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "超過時效，不一定等於整件事就結束",
    content: "時效制度規範案件須在法定期間內提起，逾時可能喪失勝訴或追訴資格；若已在期限內立案，審理與裁判仍可能延續至期滿之後，且部分法域需由當事人主張抗辯。",
    sourceHint: "Wikipedia - Statute of limitations",
    sourceUrl: "https://en.wikipedia.org/wiki/Statute_of_limitations",
    active: true,
    verified: true
  },
  {
    id: 165,
    cardNo: "NO.165",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "品牌還沒去新市場，名字可能已被搶註",
    content: "在許多法域，商標權以註冊為核心而非僅靠知名度自動取得；品牌進入新市場前若未提前檢索與布局，可能遇到既有註冊人主張權利，需透過異議、授權或買回處理。",
    sourceHint: "Wikipedia - Trademark",
    sourceUrl: "https://en.wikipedia.org/wiki/Trademark",
    active: true,
    verified: true
  },
  {
    id: 166,
    cardNo: "NO.166",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "行使沉默權，調查並不會因此自動停下來",
    content: "刑事程序中的緘默權保障被告或嫌疑人免於強迫供述，但執法機關仍可依既有證據、搜索或鑑定推進調查；實務上如何應對，通常需視當地法規與辯護策略而定。",
    sourceHint: "Wikipedia - Right to silence",
    sourceUrl: "https://en.wikipedia.org/wiki/Right_to_silence",
    active: true,
    verified: true
  },
  {
    id: 167,
    cardNo: "NO.167",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "稅務居民看的是生活重心，不是護照顏色",
    content: "個人是否具某地稅務居民身分，通常依居留天數、通常住所、就業或核心生活利益判定，各國標準不一；跨國工作時仍須留意雙重課稅協定與申報義務。",
    sourceHint: "Wikipedia - 稅務居民",
    sourceUrl: "https://zh.wikipedia.org/zh-tw/%E7%A8%8E%E5%8A%A1%E5%B1%85%E6%B0%91",
    active: true,
    verified: true
  },
  {
    id: 168,
    cardNo: "NO.168",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "口頭說好的契約，官司打起來卻很難證明",
    content: "除法律明定須以書面或登記生效的交易外，當事人意思表示一致即可成立契約；然而一旦發生履約爭議，沒有書面紀錄、通訊留存或證人時，訴訟舉證風險會大幅升高。",
    sourceHint: "Wikipedia - Oral contract",
    sourceUrl: "https://en.wikipedia.org/wiki/Oral_contract",
    active: true,
    verified: true
  },
  {
    id: 169,
    cardNo: "NO.169",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "判決還沒下來，資產卻可能先被凍結",
    content: "民事訴訟中若擔憂勝訴後難以執行，債權人可依規定聲請假扣押或類似保全措施；法院多會審查急迫性並要求提供擔保金，以平衡防脫產與限制財產的侵害。",
    sourceHint: "Wikipedia - Provisional remedy",
    sourceUrl: "https://en.wikipedia.org/wiki/Provisional_measure",
    active: true,
    verified: true
  },
  {
    id: 170,
    cardNo: "NO.170",
    mainCategory: "現代運作與心智",
    subCategory: "法律與漏洞",
    title: "進入公共領域的時間，各國算法不一樣",
    content: "作品何時進入公有領域取決於所屬法域的保護年限計算方式（如作者逝世後年數或出版年份），歷史上多次修法曾延後部分作品解鎖時間，改編前仍須逐案核對。",
    sourceHint: "Wikipedia - Public domain",
    sourceUrl: "https://en.wikipedia.org/wiki/Public_domain",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 18. 現代運作與心智 — 商業與品牌 (NO.171 ~ NO.180)
   * ===================================================================== */
  
  {
    id: 171,
    cardNo: "NO.171",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "免費服務不收費，你其實在付「注意力」",
    content: "多數零月費平台採雙邊市場模式：一邊免費提供內容或工具吸引用戶，另一邊向廣告主出售曝光與精準投放。當產品不收費時，使用者的時間、數據與注意力往往構成商業基礎。",
    sourceHint: "Wikipedia - Free-to-use / Two-sided market",
    sourceUrl: "https://en.wikipedia.org/wiki/Two-sided_market",
    active: true,
    verified: true
  },
  {
    id: 172,
    cardNo: "NO.172",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "牛奶雞蛋放最裡面，不只是為了好補貨",
    content: "零售空間規劃中，牛奶、雞蛋等高頻剛需商品常配置於賣場後方或兩側。除了冷鏈管線與補貨動線的工程考量外，這也能讓顧客經過更多促銷與高毛利貨架，提高順手選購機率。",
    sourceHint: "Wikipedia - Supermarket#Layout",
    sourceUrl: "https://en.wikipedia.org/wiki/Supermarket",
    active: true,
    verified: true
  },
  {
    id: 173,
    cardNo: "NO.173",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "標價差一塊錢，感覺卻差很多",
    content: "心理定價利用人們閱讀數字時傾向偏重最左側位數的特性，使99元感覺明顯低於100元。歷史上部分零售商也藉此迫使店員開啟收銀機找零並留下紀錄，降低私吞整數現鈔的機會。",
    sourceHint: "Wikipedia - Psychological pricing",
    sourceUrl: "https://en.wikipedia.org/wiki/Psychological_pricing",
    active: true,
    verified: true
  },
  {
    id: 174,
    cardNo: "NO.174",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "航空公司真正賺錢的，不一定是飛機票",
    content: "航空公司將哩程點數大量批售給合作銀行與聯名卡發卡機構，作為刷卡回饋。這項高毛利業務在票價競爭激烈或旅運低谷期，有時甚至成為支撐航司整體現金流與估值的關鍵部門。",
    sourceHint: "Wikipedia - Frequent-flyer program",
    sourceUrl: "https://en.wikipedia.org/wiki/Frequent-flyer_program",
    active: true,
    verified: true
  },
  {
    id: 175,
    cardNo: "NO.175",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "限量聯名賣的不只是產品，還有話題",
    content: "商業上的稀缺效應利用商品供給有限的訊號，強化消費者的迫切感與收藏價值。許多品牌推出低產量聯名款，目的未必在於單品銷量，而是製造話題曝光並帶動常態主線產品的定價權。",
    sourceHint: "Wikipedia - Scarcity (social psychology)",
    sourceUrl: "https://en.wikipedia.org/wiki/Scarcity_(social_psychology)",
    active: true,
    verified: true
  },
  {
    id: 176,
    cardNo: "NO.176",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "註冊超簡單，取消卻像進了迷宮",
    content: "「暗黑模式」（Dark pattern）指刻意誘導用戶做出不利決策的介面設計，例如把註冊按鈕做得很顯眼、卻將取消續訂層層藏起（俗稱蟑螂旅館模式），藉此提高留存率與續費收入。",
    sourceHint: "Wikipedia - Dark pattern",
    sourceUrl: "https://en.wikipedia.org/wiki/Dark_pattern",
    active: true,
    verified: true
  },
  {
    id: 177,
    cardNo: "NO.177",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "多放一個「不划算」的選項，反而賣得更好",
    content: "在行為經濟學中，若只有低價與高價兩個方案，消費者往往較為猶豫；一旦加入一個性價比明顯偏低的中間或對比選項（誘餌），原本較昂貴的方案就會顯得更划算，從而提高轉換率。",
    sourceHint: "Wikipedia - Decoy effect",
    sourceUrl: "https://en.wikipedia.org/wiki/Decoy_effect",
    active: true,
    verified: true
  },
  {
    id: 178,
    cardNo: "NO.178",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "大品牌改Logo，初期幾乎都會被罵",
    content: "既有顧客對熟悉的視覺識別具有情感連結，因此大品牌更換Logo時常在社群引發批評（例如2010年Gap甚至在幾天內撤回新版標誌）。但若核心產品穩定，多數改版最終仍會被市場消化。",
    sourceHint: "Wikipedia - Rebranding",
    sourceUrl: "https://en.wikipedia.org/wiki/Rebranding",
    active: true,
    verified: true
  },
  {
    id: 179,
    cardNo: "NO.179",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "超市自有品牌便宜，關鍵不在品質差",
    content: "零售商委託製造商生產並掛上自家標誌的商品（Private label），因無須投入高額全國性廣告與品牌授權費，且能直接掌控貨架配置，通常得以用低於全國性大牌的價格維持毛利。",
    sourceHint: "Wikipedia - Private label",
    sourceUrl: "https://en.wikipedia.org/wiki/Private_label",
    active: true,
    verified: true
  },
  {
    id: 180,
    cardNo: "NO.180",
    mainCategory: "現代運作與心智",
    subCategory: "商業與品牌",
    title: "退貨率低，不一定代表大家都滿意",
    content: "電商與實體零售分析績效時，若退貨條件嚴苛、手續費高昂或客服流程繁瑣，帳面退貨率雖會降低，卻可能伴隨負評與流失。因此退貨指標通常需搭配回購率與淨推薦值交叉解讀。",
    sourceHint: "Wikipedia - Product return",
    sourceUrl: "https://en.wikipedia.org/wiki/Product_return",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 19. 現代運作與心智 — 流行文化幕後 (NO.181 ~ NO.190)
   * ===================================================================== */
  
  {
    id: 181,
    cardNo: "NO.181",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "電影裡的腳步聲，多半是棚內重新踩出來的",
    content: "擬音（Foley）在後期製作中透過鞋底踩踏不同材質地板、布料摩擦等手法配合畫面錄音，可補齊現場收音不足並形塑空間感，分為腳步、動作與特定音效三類。",
    sourceHint: "Wikipedia - Foley (sound design)",
    sourceUrl: "https://en.wikipedia.org/wiki/Foley_(sound_design)",
    active: true,
    verified: true
  },
  {
    id: 182,
    cardNo: "NO.182",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "遊戲世界的盡頭，不一定真的有牆",
    content: "關卡設計者會在懸崖邊或世界盡頭設置隱形牆，避免玩家跌落或闖入未完成區域；大型開放世界有時改以地形或高致死威脅等替代方案限制移動。",
    sourceHint: "Wikipedia - Invisible wall",
    sourceUrl: "https://en.wikipedia.org/wiki/Invisible_wall",
    active: true,
    verified: true
  },
  {
    id: 183,
    cardNo: "NO.183",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "好萊塢幾百部電影，共用同一聲慘叫",
    content: "這個著名的音效素材最早錄於1951年電影《遠鼓》，後來被音效師Ben Burtt在《星際大戰》中重新啟用，從此演變成音效界的內部彩蛋，出現在數百部電影與電玩之中。",
    sourceHint: "Wikipedia - Wilhelm scream",
    sourceUrl: "https://en.wikipedia.org/wiki/Wilhelm_scream",
    active: true,
    verified: true
  },
  {
    id: 184,
    cardNo: "NO.184",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "串流播一次歌，其實牽動兩套版稅系統",
    content: "數位串流同時涉及詞曲著作權與錄音著作權，兩者分別由出版／詞曲集管與唱片或版權方透過ISRC、ISWC等識別碼對應結算，入帳時間也常不同步。",
    sourceHint: "SNVRKOTICS Wiki - Music royalties",
    sourceUrl: "https://wiki.snvrkotics.com/music-royalties",
    active: true,
    verified: true
  },
  {
    id: 185,
    cardNo: "NO.185",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "動畫每秒不一定畫滿24張，常為了省工",
    content: "電影每秒通常播放24格，傳統手繪動畫若每格都重畫（一拍一）成本極高；因此多數TV動畫會採「一拍二」或「一拍三」（每張圖停兩到三格），既節省工時也能營造獨特的節奏張力。",
    sourceHint: "Wikipedia - Limited animation",
    sourceUrl: "https://en.wikipedia.org/wiki/Limited_animation",
    active: true,
    verified: true
  },
  {
    id: 186,
    cardNo: "NO.186",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "電視喜劇裡的笑聲，早期是機器後製加進去的",
    content: "1950年代美國電視工程師Charley Douglass開發了名為「Laff Box」的機械裝置，讓製作人在後製階段自由混入不同強度的笑聲與掌聲，用來填補重錄或單機拍攝時的冷場。",
    sourceHint: "Wikipedia - Laugh track",
    sourceUrl: "https://en.wikipedia.org/wiki/Laugh_track",
    active: true,
    verified: true
  },
  {
    id: 187,
    cardNo: "NO.187",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "銀幕上的聲音，通常由上百條音軌疊出來",
    content: "影視音訊後期常將擬音、音效、對白與配樂拆成數十甚至上百條音軌同步對位，既能掩蓋拍攝現場雜音，也能讓觀眾判斷場景大小與距離。",
    sourceHint: "Wikipedia - Foley (sound design)",
    sourceUrl: "https://en.wikipedia.org/wiki/Foley_(sound_design)",
    active: true,
    verified: true
  },
  {
    id: 188,
    cardNo: "NO.188",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "大片畫面常偏藍橘，並非偶然審美",
    content: "許多商業大片偏好將背景或陰影調成青藍色，並讓人物膚色與爆炸火光維持在橘黃色調。這利用了色環上互補色的視覺對比，能在不搶戲的前提下讓主體從背景中跳脫出來。",
    sourceHint: "Wikipedia - Color grading",
    sourceUrl: "https://en.wikipedia.org/wiki/Color_grading",
    active: true,
    verified: true
  },
  {
    id: 189,
    cardNo: "NO.189",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "電影裡被砸的玻璃，多半不是真玻璃",
    content: "為了避免特技演員被尖銳碎片割傷，早期片場常使用蔗糖、玉米糖漿與水熬製冷卻成透明脆硬的「糖玻璃」（sugar glass）；現代則多改用更輕且不易融化的特殊合成樹脂製作。",
    sourceHint: "Wikipedia - Sugar glass",
    sourceUrl: "https://en.wikipedia.org/wiki/Sugar_glass",
    active: true,
    verified: true
  },
  {
    id: 190,
    cardNo: "NO.190",
    mainCategory: "現代運作與心智",
    subCategory: "流行文化幕後",
    title: "好萊塢電話號碼常以555開頭，是故意的",
    content: "北美電信系統將555-0100至555-0199保留作為虛構作品專用號碼段。這樣既能維持對白與畫面的真實感，也能防止熱心觀眾照著螢幕撥號打進一般住戶或商家。",
    sourceHint: "Wikipedia - 555 (telephone number)",
    sourceUrl: "https://en.wikipedia.org/wiki/555_(telephone_number)",
    active: true,
    verified: true
  },

  /* =====================================================================
   * 20. 現代運作與心智 — 科技與網路 (NO.191 ~ NO.200)
   * ===================================================================== */
  
  {
    id: 191,
    cardNo: "NO.191",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "跨洲上網，多半靠海底一條條光纖",
    content: "所謂「雲端」背後仍是實體基礎設施，超過九成以上的國際數據傳輸仰賴鋪設於海底的通訊光纖電纜。電纜常因漁船拖網、船錨勾斷，甚至曾發生鯊魚咬損事件而需要海纜船出海修復。",
    sourceHint: "Wikipedia - Submarine communications cable",
    sourceUrl: "https://en.wikipedia.org/wiki/Submarine_communications_cable",
    active: true,
    verified: true
  },
  {
    id: 192,
    cardNo: "NO.192",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "HTTP有個狀態碼，專門說「我是茶壺」",
    content: "1998年4月1日發布的RFC 2324定義了玩笑性質的「超文字咖啡壺控制協定」（HTCPCP），其中418狀態碼表示「茶壺無法用來沖泡咖啡」。雖然並非正式商業標準，卻被許多開發框架保留至今作為彩蛋。",
    sourceHint: "Wikipedia - Hyper Text Coffee Pot Control Protocol",
    sourceUrl: "https://en.wikipedia.org/wiki/Hyper_Text_Coffee_Pot_Control_Protocol",
    active: true,
    verified: true
  },
  {
    id: 193,
    cardNo: "NO.193",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "無痕模式只清本機，外面的人仍看得到",
    content: "無痕視窗（Private browsing）的作用是在關閉後不將瀏覽紀錄、表單與部分Cookie留在裝置上；但你的網路服務供應商（ISP）、公司網管以及造訪的目標網站，依然能透過IP位址或登入狀態追蹤連線。",
    sourceHint: "Wikipedia - Private browsing",
    sourceUrl: "https://en.wikipedia.org/wiki/Private_browsing",
    active: true,
    verified: true
  },
  {
    id: 194,
    cardNo: "NO.194",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "「Bug」這個詞，真的曾因一隻飛蛾而留名",
    content: "雖然工程界早在19世紀就用「bug」形容機械故障，但1947年哈佛大學馬克二號電腦團隊確實從繼電器中抓出一隻死掉的飛蛾，並將牠貼進工作日誌寫下「第一個找到真臭蟲的案例」，讓這個詞廣為流傳。",
    sourceHint: "Wikipedia - Bug (engineering)#History",
    sourceUrl: "https://en.wikipedia.org/wiki/Bug_(engineering)",
    active: true,
    verified: true
  },
  {
    id: 195,
    cardNo: "NO.195",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "QR Code破了三成，有時還是掃得出來",
    content: "日本Denso Wave公司於1994年為追蹤汽車零件而發明QR Code。透過裡德－所羅門（Reed-Solomon）糾錯演算法，最高容錯等級下即使條碼表面有高達30%的面積受損或被遮擋，掃描器仍有機會還原資料。",
    sourceHint: "Wikipedia - QR code#Error_correction",
    sourceUrl: "https://en.wikipedia.org/wiki/QR_code",
    active: true,
    verified: true
  },
  {
    id: 196,
    cardNo: "NO.196",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "密碼夠長，往往比定期強制更換更重要",
    content: "美國國家標準暨技術研究院（NIST）近年修訂的數位身分指引建議，取消無故強制用戶定期改密碼（因容易導致只改尾數或寫在紙條上），轉而強調使用更長的通行短句（Passphrase）與雙重驗證。",
    sourceHint: "Wikipedia - NIST Special Publication 800-63B",
    sourceUrl: "https://en.wikipedia.org/wiki/NIST_Special_Publication_800-63B",
    active: true,
    verified: true
  },
  {
    id: 197,
    cardNo: "NO.197",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "電腦時間，多半從1970年1月1日開始算",
    content: "多數作業系統與資料庫內部以「Unix時間戳記」記錄時間，也就是自協調世界時（UTC）1970年1月1日00:00:00起經過的秒數。這也讓舊型32位元系統將在2038年面臨數值溢位的「2038年問題」。",
    sourceHint: "Wikipedia - Unix time",
    sourceUrl: "https://en.wikipedia.org/wiki/Unix_time",
    active: true,
    verified: true
  },
  {
    id: 198,
    cardNo: "NO.198",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "網頁Cookie的名字，可能來自「魔法餅乾」",
    content: "瀏覽器用來記住登入狀態與偏好的HTTP Cookie，是由網景工程師Lou Montulli在1994年設計。該名稱一般認為源自電腦科學早期的「magic cookie」術語，指程式間傳遞而不拆解的一小包識別資料。",
    sourceHint: "Wikipedia - HTTP cookie#History",
    sourceUrl: "https://en.wikipedia.org/wiki/HTTP_cookie",
    active: true,
    verified: true
  },
  {
    id: 199,
    cardNo: "NO.199",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "史上第一個網路攝影機，只是為了看咖啡壺",
    content: "1991年劍橋大學電腦實驗室的研究人員厭倦了每次走下樓才發現咖啡壺空了，於是架設相機定時拍攝並透過內部網路傳回畫面。這個「特洛伊室咖啡壺」後來在1993年接上全球資訊網，成為歷史上第一個網路攝影機。",
    sourceHint: "Wikipedia - Trojan Room coffee pot",
    sourceUrl: "https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot",
    active: true,
    verified: true
  },
  {
    id: 200,
    cardNo: "NO.200",
    mainCategory: "現代運作與心智",
    subCategory: "科技與網路",
    title: "第一個.com網域，既不是微軟也不是蘋果",
    content: "1985年3月15日，位於麻薩諸塞州的電腦系統公司Symbolics註冊了`symbolics.com`，成為全球第一個正式登記的`.com`網域名稱，比微軟、蘋果與HP都還要早。",
    sourceHint: "Wikipedia - Symbolics#Internet_history",
    sourceUrl: "https://en.wikipedia.org/wiki/Symbolics",
    active: true,
    verified: true
  }
];
