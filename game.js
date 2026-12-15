(function () {
  const GAME_DATA = {
    tasks: [
      { id: 'A', type: 'core', name: '蒐集市場與消費者資料', time: 0.5, intel: '【市場洞察】CRM與市調顯示：單身租屋族佔流失客群 35%，痛點為傳統洗衣精大桶難抓份量，亟需小份量解方。', scores: { c: 15, p: 10, f: 0 } },
      { id: 'B', type: 'core', name: '確認新品上市行銷目標', time: 0.5, intel: '【行銷目標】本次上市核心指標為「帶動新品 2% 轉換率」，並透過專屬促銷碼追蹤實際銷售歸因。', scores: { c: 10, p: 5, f: 10 } },
      { id: 'C', type: 'core', name: '擬定廣告溝通策略', time: 0.5, intel: '【溝通策略】創意主軸定調為「一顆剛好洗一籃」，將雨夜陽台收衣場景與小份量不浪費的賣點直接掛鉤。', scores: { c: 10, p: 0, f: 10 } },
      { id: 'D', type: 'core', name: '確認可用預算與廣告成本', time: 0.5, intel: '【預算結構】總預算上限 100 萬。建議製作費壓在 30 萬內、保留 70% 媒體觸及費，並備妥輕量級素材備案。', scores: { c: 10, p: 0, f: 15 } },
      { id: 'E', type: 'core', name: '評估廣告效益與預算配置', time: 0.5, intel: '【效益預估】IG Reels 與 YouTube 精準投放預估可使 ROI 大於 1，設定明確單次獲客成本（CPA）停損點。', scores: { c: 15, p: 0, f: 25 } },
      { id: 'F', type: 'bonus', name: '比較過去廣告投放方案', time: 0.5, intel: '【歷史經驗】過去洗衣產品純買品牌形象廣告轉換率低於 0.5%，必須搭配導購 Landing Page 才能帶動業績。', scores: { c: 8, p: 10, f: 0 } },
      { id: 'G', type: 'bonus', name: '聯繫內部相關部門', time: 0.5, intel: '【跨部門整合】已與電商部拉齊檔期，專屬活動頁與首購優惠券已架設完成，廣告一上線即可無縫承接流量。', scores: { c: 8, p: 20, f: 15 } },
      { id: 'H', type: 'bonus', name: '盤點提案風險與應變措施', time: 0.5, intel: '【風險備案】若主影片拍攝延遲，已備妥 80 萬輕量圖文素材方案與候補製作團隊，確保準時開跑。', scores: { c: 8, p: 10, f: 10 } },
      { id: 'I', type: 'bonus', name: '主動與主管確認提案方向', time: 0.5, intel: '【主管期待】確認總監最在意「財務回本（ROI）」與「通路備貨是否跟上」，不接受只談品牌聲量的空泛提案。', scores: { c: 8, p: 25, f: 5 } },
      { id: 'J', type: 'bonus', name: '聯繫外部合作廠商', time: 0.5, intel: '【廠商報價】媒體代理商與製作公司已確認檔期與報價，承諾 10 個工作天內可交付雙規格影音素材。', scores: { c: 8, p: 20, f: 10 } },
      { id: 'K', type: 'trap', name: '美化提案簡報版面', time: 0.5, intel: '【視覺排版】套用了漂亮的莫蘭迪色系模板，但目前裡面填的數據還很空洞。（提示：內容未定前過早美化效益有限）', scores: { c: 0, p: 0, f: 0 } },
      { id: 'L', type: 'trap', name: '蒐集其他品牌得獎廣告案例', time: 0.5, intel: '【創意參考】看了 10 支坎城創意獎影片，畫面很震撼，但不確定是否適合小份量洗衣膠囊。（提示：未扣緊自家客群）', scores: { c: 0, p: 0, f: 0 } },
      { id: 'M', type: 'trap', name: '提前製作完整廣告影片', time: 0.5, intel: '【提前製作】先請人剪了一支 30 秒樣片，但因為還沒確認預算與核心賣點，可能面臨全部重拍風險。', scores: { c: 0, p: 0, f: 0 } },
      { id: 'N', type: 'trap', name: '研究最新數位行銷趨勢與工具', time: 0.5, intel: '【趨勢研究】整理了一份最新的 AI 生成短影音趨勢報告，但缺乏本次新品的具體轉換率試算。', scores: { c: 0, p: 0, f: 0 } },
      { id: 'O', type: 'trap', name: '蒐集網紅名單並洽談合作', time: 0.5, intel: '【網紅名單】問了 15 位居家生活 KOL 報價，但因尚未確認預算配置與目標客群，暫時無法簽約。', scores: { c: 0, p: 0, f: 0 } }
    ],

    managers: {
      david: {
        id: 'david',
        name: 'David 經理',
        title: '資深品牌經理',
        avatar: '👨‍💼',
        motto: '「細節決定成敗，別拿感覺跟我談預算。」',
        styleLabel: '嚴肅質疑型主管（幫你穿防彈衣的魔鬼教練）',
        takeaway: 'David 每句尖銳逼問，其實都是下午總監會議一定會被攻擊的盲點。聽懂質疑背後的防禦漏洞，用「數據與備案」回應，而非情緒防衛。'
      },
      mia: {
        id: 'mia',
        name: 'Mia 經理',
        title: '資深品牌經理',
        avatar: '👩‍💼',
        motto: '「我很期待你的創意！一起把想法變得更落地吧。」',
        styleLabel: '鼓勵型主管（微笑背後的弦外之音）',
        takeaway: '面對總是先肯定你的鼓勵型主管，千萬別被讚美沖昏頭！她溫柔的「這個方向很棒，那我們怎麼衡量成效呢？」其實和嚴肅主管在考驗完全相同的商業基本功。'
      }
    },

    checkpoints: [
      {
        id: 1,
        title: '關卡 1：目標與效益的拷問',
        reqTasks: ['B', 'E'],
        question: {
          david: '「Josh，我看了提案。這 100 萬花下去，你要怎麼證明有回本？」',
          mia: '「Josh，我看完了！畫面感很強，我很喜歡。對了，我有點好奇，如果總監問這 100 萬花完之後我們會看到什麼，你會怎麼跟她說呀？」'
        },

        transition: {
          david: '我只看到效益上有提升好感度。連 KPI 都不會抓，下午怎麼過關？給我一個現在不撤案的理由。',
          mia: '我很喜歡這支廣告的氛圍！提案裡寫到希望提升品牌好感度，這個方向很好呀。不過我有點好奇，如果總監問這 100 萬花完之後會看到什麼，我們要怎麼說呢？'
        },

        scenarioA: {
          david: [
            { text: '「透過網路聲量與討論熱度，衡量這 100 萬帶來的品牌溢價。」', r: 0, reply: '「聲量不能發薪水，總監要的是財務轉換。」' },
            { text: '「設定 KPI 為帶動 2% 轉換率，並用專屬促銷碼追蹤歸因，確保 ROI > 1。」', r: 2, reply: '「這才叫商業提案。下午把促銷碼追蹤機制講清楚。」' },
            { text: '「預估帶來 200 萬次觸及，並把單次點擊成本壓在同業以下。」', r: 1, reply: '「點擊成本再低，不結帳就是做慈善。你只看漏斗頂端是不夠的。」' }
          ],
          mia: [
            { text: '「謝謝 Mia！我會說這支片能帶起年輕人對輕泡的討論度和品牌好感。」', r: 0, reply: '「嗯嗯，好感很重要！那就照你的感覺講囉。」' },
            { text: '「預估有 200 萬次觸及，點擊成本也低於同業。這樣的數字夠嗎？」', r: 1, reply: '「數字很漂亮耶！不過大家看到之後，會去買嗎？你可以再想想。」' },
            { text: '「目標是新品 2% 轉換率，用專屬促銷碼追蹤。您覺得總監會接受這個算法嗎？」', r: 2, reply: '「這樣就很清楚了！她可能還會問沒到 2% 怎麼辦，你可以先想一下。」' }
          ]
        },
        scenarioB: {
          david: [
            { text: '「我會要求媒體代理商簽合約，保證創造超出業界平均的互動率。」', r: 0, reply: '「代理商保證按讚，但不保證業績。下午總監問營業額你怎麼回？」' },
            { text: '「抱歉，財務轉換模型還在跑，請給我到中午補上一份粗估 ROI 試算表。」', r: 1, reply: '「現在才要算？好，中午前沒生出來，下午不用進會議室了。」' },
            { text: '「這 100 萬買的是年輕人對品牌的信任，未來會反映在終身價值上。」', r: 0, reply: '「用 100 萬買一個你算不出來的未來？這句話下午千萬別說。」' }
          ],
          mia: [
            { text: '「您剛剛問花完會看到什麼，是不是代表只講好感度不夠？我中午前補一版粗估數字給您看。」', r: 1, reply: '「你有聽出來耶。對，她一定會問。中午給我看，一頁就好。」' },
            { text: '「謝謝 Mia，那我下午就主打好感度。」', r: 0, reply: '「好呀，加油！」' },
            { text: '「如果總監問到數字，您可以幫我補充嗎？」', r: 0, reply: '「當然呀，我會在旁邊的。」' }
          ]
        },
        guide: {
          david: { q: '「這 100 萬花下去，怎麼證明有回本？」', subtext: '高層不買單「感覺」與「純聲量」，必須給出可追蹤的轉換 KPI 與 ROI。', best: '「設定 KPI 為 2% 轉換率，並透過專屬促銷碼追蹤歸因，確保 ROI 大於 1。」' },
          mia: { q: '「花完之後我們會看到什麼？」', subtext: '總監一定會問 ROI，你現在有答案嗎？', best: '這不是閒聊，是她最擔心的地方。用數據與轉換率向她確認。' }
        }
      },
      {
        id: 2,
        title: '關卡 2：市場洞察的證據',
        reqTasks: ['A'],
        question: {
          david: '「你設定受眾是年輕人。憑什麼認為他們有洗衣量少、難抓份量的痛點？數據在哪？」',
          mia: '「一個人住的陽台，這個設定好有畫面喔！你是怎麼發現年輕人有抓不準份量的困擾的？我很想聽聽看。」'
        },

        transition: {
          david: '所以年輕人的痛點只是你的個人想像？P&G 是靠「我覺得」來做決定的公司嗎？',
          mia: '你寫的一個人住的陽台很有畫面耶！我看到目前主要是從生活觀察出發，這也很真實。只是我有點好奇，其他年輕人也有相同困擾嗎？你是怎麼判斷的呢？'
        },
        scenarioA: {
          david: [
            { text: '「投放時會做 A/B Test，讓演算法跟實際數據決定誰對痛點最有感。」', r: 1, reply: '「所以你沒有核心假設，想拿 100 萬瞎子摸象？方向要先抓準。」' },
            { text: '「根據 CRM 與市調報告，單身租屋族佔流失客群 35%，且市場缺乏小空間解方。」', r: 2, reply: '「嗯，有從舊數據找出市場缺口，這才是行銷人該做的事。」' },
            { text: '「短影音是觸及 Z 世代成本最低的格式，完全符合現在演算法紅利。」', r: 0, reply: '「你這是在回答怎麼接觸他們，不是為什麼他們需要產品。別答非所問。」' }
          ],
          mia: [
            { text: '「資料上，單身租屋族佔我們流失客群的 35%。我想把受眾從年輕人收窄到這群人，您覺得會太窄嗎？」', r: 2, reply: '「不會，這樣反而清楚。下午這個數字放前面一點。」' },
            { text: '「我自己在外面租屋就是這樣，身邊朋友也都有同感，所以寫起來特別有共鳴。」', r: 0, reply: '「難怪你寫得這麼有感覺！」' },
            { text: '「我有做市場分析，資料都放在附錄，下午有需要可以翻給總監看。」', r: 1, reply: '「有做功課很棒！不過附錄她通常不會翻到喔。」' }
          ]
        },
        scenarioB: {
          david: [
            { text: '「我在 Dcard 居家版觀察到這是熱門話題，痛點確實存在。」', r: 0, reply: '「用幾篇匿名論壇文章就要公司砸 100 萬？你聽聽看你在講什麼。」' },
            { text: '「這部分量化數據確實不足，下午我會向總監說明這是基於質化觀察的小規模測試。」', r: 1, reply: '「把 100 萬當假設性測試？總監聽了會吐血。但至少你誠實沒硬編數據。」' },
            { text: '「厲害的行銷能創造需求，只要影片氛圍夠強，沒有痛點的人也會想買。」', r: 0, reply: '「我們賣的是洗衣膠囊，不是精品。產品解決不了實際問題沒人會買。」' }
          ],
          mia: [
            { text: '「對啊，我在 Dcard 上也看到很多人討論，應該是普遍現象。」', r: 0, reply: '「有去看論壇，很用心耶！」' },
            { text: '「那我乾脆不提痛點，改主打質感生活，比較安全。」', r: 0, reply: '「也可以呀，你覺得順，沒有邏輯謬誤就好。」' },
            { text: '「不過這只是我的觀察，還沒有數據。我下午會直接說這是假設，並提出先小規模驗證。這樣講可以嗎？」', r: 1, reply: '「誠實講比較好。只是 100 萬的案子用假設開場，她可能會想先看到驗證。」' }
          ]
        },
        guide: {
          david: { q: '「你憑什麼認為年輕人有這個痛點？數據在哪？」', subtext: '職場大忌是「我覺得」，必須拿 CRM 或市調客觀事實當防彈衣。', best: '「根據 CRM 與市調顯示，單身租屋族佔了流失客群的 35%，是高含金量缺口。」' },
          mia: { q: '「你是怎麼發現這個困擾的？」', subtext: '我沒看到依據。這是數據，還是你的感覺？', best: '她要聽依據，不是故事。拿出 CRM 數據證明假設。' }
        }
      },
      {
        id: 3,
        title: '關卡 3：溝通策略與創意對焦',
        reqTasks: ['C'],
        question: {
          david: '「雨夜陽台收衣服是很唯美，但跟小份量膠囊有什麼直接關聯？你在賣產品還是在拍 MV？」',
          mia: '「雨夜收衣服那一幕我真的很喜歡，很有電影感！我在想喔，看完的人會記得輕泡的哪一點呢？」'
        },
        transition: {
          david: '沒有核心溝通策略？如果消費者看完只記得下雨，卻不知道為什麼要買小份量，這筆預算等於打水漂！',
          mia: '雨夜收衣服的畫面真的很美，我很喜歡！不過我在想，觀眾看完會記得這個產品的哪一句重點呢？如果一時說不出來，我們是不是可以再想想？'
        },
        scenarioA: {
          david: [
            { text: '「情感行銷能降低對廣告的防備心，大幅提升品牌心佔率。」', r: 0, reply: '「心佔率不能洗衣服。消費者看完只覺得片好看，記不住產品特色。」' },
            { text: '「單身族洗衣量少用大顆會浪費，一小籃衣服正是為了具象化『一顆洗一籃』的賣點。」', r: 2, reply: '「邏輯通了。創意必須為產品服務，下午把這句話當開場白。」' },
            { text: '「這種氛圍美學是為了迎合社群挑戰趨勢，追求病毒式傳播。」', r: 1, reply: '「病毒傳播完呢？大家不知道產品能幹嘛就不會去結帳。」' }
          ],
          mia: [
            { text: '「會記得那種被照顧的溫暖感覺，情感連結會讓品牌留在心裡。」', r: 0, reply: '「溫暖的感覺很棒，我也有被打動！」' },
            { text: '「會記得一顆剛好洗一小籃，主角收的就是一小籃衣服。如果您看完沒接收到，我想知道是哪一段沒講清楚。」', r: 2, reply: '「老實說，我第一次看只記得雨。小籃子那個鏡頭可以再久一點。」' },
            { text: '「會記得香味，還有一個人也要好好生活的態度，產品特色會在片尾帶出來。」', r: 1, reply: '「片尾有帶到就好。只是前面 25 秒，會不會有點可惜？」' }
          ]
        },
        scenarioB: {
          david: [
            { text: '「我會請導演在畫面最後 5 秒加上大大的『小份量剛剛好』字卡跟旁白。」', r: 1, reply: '「前面 25 秒看雨，最後 5 秒硬塞字？這叫說教，不叫創意整合。」' },
            { text: '「因為下雨天衣服容易有霉味，這支片真正的重點是抗菌香味。」', r: 0, reply: '「香味是全線產品都有的特色，那公司何必特地開小份量新產線？」' },
            { text: '「我會把痛點寫進需求單，請外部創意代理商想辦法揉進劇情裡。」', r: 0, reply: '「你是產品負責人，連自己想講什麼都不清楚，乙方怎麼救你？」' }
          ],
          mia: [
            { text: '「對，我想保留一點留白，讓觀眾自己解讀。」', r: 0, reply: '「留白很有質感耶。」' },
            { text: '「那我請代理商在片尾加上產品字卡，盡量補足資訊。」', r: 0, reply: '「字卡也是一個方法呀。」' },
            { text: '「可是連我都說不出那一句，觀眾應該也記不住。我中午前寫出一句核心訊息，請您看有沒有對到畫面。」', r: 1, reply: '「好呀。寫出來之後你再看一次腳本，可能會想改一些地方。」' }
          ]
        },
        guide: {
          david: { q: '「你是在賣產品，還是在拍 MV？」', subtext: '創意不能脫離商業目標，畫面再美都必須緊扣產品差異化賣點。', best: '「一小籃衣服的場景，是為了具象化『一顆剛好洗一籃、不浪費』的獨家賣點。」' },
          mia: { q: '「看完的人會記得哪一點呢？」', subtext: '我看完只記得雨，不記得產品。', best: '她誇的是畫面，不是提案。主動詢問她哪一段沒講清楚產品賣點。' }
        }
      },
      {
        id: 4,
        title: '關卡 4：預算結構與成本控管',
        reqTasks: ['D'],
        question: {
          david: '「100 萬預算怎麼拆？製作費跟媒體費比例多少？萬一拍攝超支你要砍哪邊？」',
          mia: '「100 萬要做這麼多事，你一定很費心。拍片跟投放你大概想怎麼分呀？如果拍攝那邊超出一些，你會怎麼調整？」'
        },
        transition: {
          david: '只有一個總數？你連怎麼花都不知道，就敢來跟我要錢？萬一乙方中途坐地起價，你的底線在哪？',
          mia: '100 萬內有控制住，很不容易耶！我只是想確認一下，拍攝和投放大概各會花多少？如果總監問得比較細，我們現在能怎麼回答呢？'
        },
        scenarioA: {
          david: [
            { text: '「採用 50% 製作費、50% 媒體費，因為電影級好素材自帶流量。」', r: 0, reply: '「拿一半錢拍片，剩下根本無法觸及足夠客群，本末倒置。」' },
            { text: '「製作費壓在 30 萬內，保留 70% 媒體觸及；若超支則啟動輕量級素材備案。」', r: 2, reply: '「觀念正確。行銷核心是觸及，不是花錢報名影展。守好那 70%。」' },
            { text: '「把 90% 砸在成效廣告，並用免費 AI 生圖把製作費壓到 10% 內。」', r: 1, reply: '「概念沒錯，但全用廉價 AI 圖會讓新產品線的品牌質感跑掉。」' }
          ],
          mia: [
            { text: '「製作 30 萬、媒體 70 萬。超支的話我再跟製片協調，應該壓得下來。」', r: 1, reply: '「分配很清楚！協調不下來的話呢？可以先想一下。」' },
            { text: '「我想多放一點在製作，讓畫面質感到位。」', r: 0, reply: '「你對質感很堅持，這點我很欣賞。」' },
            { text: '「製作 30 萬、媒體 70 萬。超支就換輕量版素材，不動媒體預算。這樣呢？」', r: 2, reply: '「同意，媒體那塊不能動。下午直接這樣講。」' }
          ]
        },
        scenarioB: {
          david: [
            { text: '「我打算把 100 萬全包給一線媒體代理商，請他們動態調配最佳化。」', r: 0, reply: '「把資金控制權雙手奉上交給乙方？你這是在拿公司預算開玩笑。」' },
            { text: '「我會請法務在合約訂嚴格罰款條款，廠商超支就由他們自行吸收。」', r: 1, reply: '「用合約壓人只會逼廠商偷工減料，最後端出爛素材給你。」' },
            { text: '「先把主力影片拍好，若媒體預算不夠，就仰賴影片自然擴散爆紅。」', r: 0, reply: '「希望影片爆紅不能當媒體策略，你這是在賭博。」' }
          ],
          mia: [
            { text: '「可是總監應該會問錢怎麼花。我現在打給製片要粗估，中午前拆出製作和媒體的比例。」', r: 1, reply: '「這樣比較安心。順便問一下超支的話他們怎麼處理。」' },
            { text: '「好，那我等提案過了再跟廠商確認細項。」', r: 0, reply: '「嗯嗯，一步一步來。」' },
            { text: '「我會請代理商幫我們做最佳化配置，交給專業比較不會出錯。」', r: 0, reply: '「交給專業也不錯呀。」' }
          ]
        },
        guide: {
          david: { q: '「萬一拍攝超支，你的備案是什麼？」', subtext: '永遠不要把風險留給老闆扛，預算比例要重投放、輕製作，並自帶 B 計畫。', best: '「製作費壓在 30 萬內、保留 70% 媒體費，並備妥輕量級素材備案。」' },
          mia: { q: '「超出一些的話你會怎麼調整？」', subtext: '超支是你要解決的，我不會替你去要錢。', best: '不能敷衍帶過，要直接給出保底方案：「換輕量素材，不動媒體預算」。' }
        }
      },
      {
        id: 5,
        title: '關卡 5：跨部門資源整合',
        reqTasks: ['G'],
        question: {
          david: '「廣告打這麼熱鬧，電商跟通路促銷有配合上嗎？還是你打算自己玩自己的？」',
          mia: '「廣告上線那陣子應該會很熱鬧！電商跟通路那邊的夥伴，你有跟他們聊過了嗎？」'
        },
        transition: {
          david: '你以為你在做孤島行銷嗎？連內部溝通都做不好，下午的會議你等著被其他部門主管洗臉。',
          mia: '我很期待廣告上線耶！電商和通路這邊，我還沒看到確認的安排。不過大家最近真的都很忙，你覺得什麼時候找他們聊比較合適呢？'
        },
        scenarioA: {
          david: [
            { text: '「廣告負責把流量帶進漏斗頂端，後續承接轉換就是電商部門的 KPI 了。」', r: 0, reply: '「把流量帶到沒備貨的通路只會流失。行銷不是把球丟過牆就不管。」' },
            { text: '「已與電商部拉齊檔期，專屬 Landing Page 與首購券會跟著廣告同步上線。」', r: 2, reply: '「很好，流量才不會浪費。下午主動點出跨部門已 Ready，總監最愛聽。」' },
            { text: '「我已經把媒體走期表 CC 寄信給各通路主管，確保他們知道上線時間。」', r: 1, reply: '「知道不代表答應備貨。沒回信承諾就只是單向佈達，不叫整合。」' }
          ],
          mia: [
            { text: '「聊過了，走期表也都寄給他們了，他們清楚知道上線時間。」', r: 1, reply: '「有同步很好。他們有回你說會配合備貨嗎？」' },
            { text: '「聊過了，電商活動頁會跟廣告同一天線上線。實體通路的陳列時間還在等回覆，我中午前會追到。」', r: 2, reply: '「很好，你有講出還沒確定的部分，我反而放心。下午把時程那頁放進去。」' },
            { text: '「有，他們都說很期待這支廣告，反應很正面！」', r: 0, reply: '「大家都支持你，真好！」' }
          ]
        },
        scenarioB: {
          david: [
            { text: '「只要下午總監拍板，有了由上而下的指令，其他部門自然會全力配合。」', r: 0, reply: '「拿總監壓其他部門？跨部門是靠談出來的，不是靠壓的。」' },
            { text: '「先小額投放測試水溫，一旦確認有買氣，我再立刻通知通路備貨。」', r: 0, reply: '「等你想備貨，消費者早買競品了。你在花錢幫對手打廣告。」' },
            { text: '「這確實是我的疏忽，下午過關後我馬上去找電商部確認，來不及就延後走期。」', r: 1, reply: '「先要 100 萬再說不確定別人能不能配合？順序反了，但至少願意補救。」' }
          ],
          mia: [
            { text: '「好，等總監核准後我再去找他們，這樣也比較有依據。」', r: 0, reply: '「嗯，也是一種做法。」' },
            { text: '「Mia 跟電商主管比較熟，可以請您幫我打聲招呼嗎？」', r: 0, reply: '「可以呀，我晚點傳個訊息給他。」' },
            { text: '「我擔心廣告上線時通路沒有貨。我現在就去找電商主管，下午至少帶一個初步答覆進會議室。」', r: 1, reply: '「去吧。能問到多少算多少，總比沒問好。」' }
          ]
        },
        guide: {
          david: { q: '「你以為你在做孤島行銷嗎？通路配合上了嗎？」', subtext: '廣告打再好，通路沒備貨或活動頁沒上線也是零分，必須跨部門拉齊時程。', best: '「已與電商部拉齊檔期，專屬 Landing Page 會與廣告同步上線承接流量。」' },
          mia: { q: '「你有跟他們聊過了嗎？」', subtext: '聊過不算數，他們答應了什麼？', best: '她不要聽氣氛良好，她要知道實質配合細節，講清楚已定與未定的部分。' }
        }
      }
    ]
  };


  // 每次開始新遊戲時，隨機排列 15 項任務
  function shuffleTasks() {
    const ids = GAME_DATA.tasks.map(task => task.id);

    // Fisher-Yates 隨機洗牌
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }

    return ids;
  }

  function shuffleAnswerOrders() {
    return GAME_DATA.checkpoints.map(() => {
      const order = [0, 1, 2];

      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }

      return order;
    });
  }


  // ===== 匿名研究資料紀錄（不傳送姓名或照片）=====
  const RESEARCH_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxhatsCHIEwFsWtimIMUvStZD3yZaYijUWgiffgXwhphFTAbyrhE29BPycmL5YW15tqAw/exec';
  const RESEARCH_VERSION = 'v2.2';
  const RESEARCH_PLAYER_KEY = 'minipods_research_player_v1';

  function makeResearchId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + '-' + Math.random().toString(36).slice(2);
  }

  function getResearchPlayerId() {
    try {
      let id = localStorage.getItem(RESEARCH_PLAYER_KEY);
      if (!id) {
        id = makeResearchId();
        localStorage.setItem(RESEARCH_PLAYER_KEY, id);
      }
      return id;
    } catch (err) {
      // 禁用本機儲存時仍可玩；惟跨回合辨識可能無法維持。
      if (!getResearchPlayerId.fallback) getResearchPlayerId.fallback = makeResearchId();
      return getResearchPlayerId.fallback;
    }
  }

  function setResearchConsent(checked) {
    state.researchConsent = Boolean(checked);
  }

  function makeResearchPayload() {
    const scores = { c: 0, p: 0, f: 0, r: state.rScore };
    state.completedTasks.forEach(id => {
      const task = GAME_DATA.tasks.find(item => item.id === id);
      if (!task) return;
      scores.c += task.scores.c;
      scores.p += task.scores.p;
      scores.f += task.scores.f;
    });
    // 保留原始分數計算遊戲結局
    const originalEndingType = getEndingType(scores.c, scores.r);

    // 將 C、P、F 換算為百分制，供 Google Sheets 紀錄
    scores.c = normalizeAbilityScore(scores.c, 84);
    scores.p = normalizeAbilityScore(scores.p, 80);
    scores.f = normalizeAbilityScore(scores.f, 90);
    return {
      consent: true,
      player_id: getResearchPlayerId(),
      session_id: state.researchSessionId,
      manager: state.manager,
      started_at: state.researchStartedAt,
      completed_at: state.researchCompletedAt,
      day_tasks: state.researchDayTasks.map(day => [...day]),
      answers: state.answerHistory.map(record => {
        const cp = GAME_DATA.checkpoints[record.checkpointIndex];
        const opts = record.scenario === 'A' ? cp.scenarioA[state.manager] : cp.scenarioB[state.manager];
        const answerOrder = state.answerOrders[record.checkpointIndex];
        const selected = opts[record.optionIndex];
        return {
          question_id: record.checkpointIndex + 1,
          scenario: record.scenario,
          selected_option_index: record.optionIndex,
          display_position: 'ABC'[answerOrder.indexOf(record.optionIndex)],
          answer_score: selected.r,
          is_best_answer: selected.r === Math.max(...opts.map(option => option.r)),
          answer_order: [...answerOrder]
        };
      }),
      scores,
      ending_type: originalEndingType,
      game_version: RESEARCH_VERSION
    };
  }

  async function submitResearchRecord() {
    // Demo 模式、未同意研究或未完成整局遊戲不收集。
    if (!state.researchConsent || state.demoMode || state.answerHistory.length !== 5 || state.researchDayTasks.length !== 4) return;
    if (state.researchSendStatus === 'sending' || state.researchSendStatus === 'sent') return;
    if (!state.researchSessionId) return;
    state.researchSendStatus = 'sending';
    updateResearchStatus();
    try {
      // Apps Script 跨來源不能讀取回傳；此請求完成僅代表已送出，不能證明已入庫。
      await fetch(RESEARCH_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(makeResearchPayload()),
        keepalive: true
      });
      state.researchSendStatus = 'sent';
    } catch (error) {
      state.researchSendStatus = 'failed';
    }
    updateResearchStatus();
  }

  function updateResearchStatus() {
    const el = document.getElementById('research-send-status');
    const panel = document.getElementById('research-status-panel');
    if (!el || !panel) return;
    // 正常遊戲不呈現研究紀錄狀態；僅傳送出錯時提供重試入口。
    const failed = state.researchConsent && !state.demoMode && state.researchSendStatus === 'failed';
    panel.classList.toggle('hidden', !failed);
    el.textContent = failed ? '資料傳送失敗，請檢查網路後按下「重試送出」。' : '';
    const retry = document.getElementById('research-retry-btn');
    if (retry) retry.classList.toggle('hidden', !failed);
  }

  let state = {
    answerOrders: shuffleAnswerOrders(),
    view: 'cover',
    playerName: '',
    playerPhoto: '',
    researchConsent: false,
    researchSessionId: '',
    researchStartedAt: '',
    researchCompletedAt: '',
    researchDayTasks: [],
    researchSendStatus: 'idle',
    manager: null,
    day: 1,
    todaySelected: [],
    completedTasks: [],
    taskOrder: shuffleTasks(),

    pitchIndex: 0,
    pitchAnswered: false,
    lastReply: '',
    rScore: 0,
    answerHistory: [],
    demoMode: false,
    logoTaps: 0
  };

  // 自訂姓名不直接插入 HTML，以免特殊字元破壞畫面。
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function personalize(text) {
    return escapeHtml(String(text).replace(/Josh/g, state.playerName.trim()));
  }

  function playerAvatar(sizeClass = 'w-12 h-12') {
    return state.playerPhoto
      ? `<img src="${state.playerPhoto}" alt="玩家員工照片" class="${sizeClass} object-contain bg-slate-100 rounded-xl border border-slate-200">`
      : `<div class="${sizeClass} rounded-xl bg-slate-200 flex items-center justify-center text-slate-500 text-3xl">👤</div>`;
  }

  // 員工吊牌：未上傳時顯示頭肩剪影；有照片時完整顯示於 3:4 證件照框。
  // 不使用頭肩形狀遮罩，也不強制裁切原始照片。
  function badgePortrait() {
    if (state.playerPhoto) {
      return `<img src="${state.playerPhoto}" alt="玩家員工照片" class="w-full h-full object-contain" style="object-position:center center;">`;
    }
    return `
      <svg viewBox="0 0 120 160" role="img" aria-label="預設頭肩剪影" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" fill="#e6eff8"/>
        <circle cx="60" cy="54" r="25" fill="#64748b"/>
        <path d="M15 153 C17 103 34 94 60 94 C86 94 103 103 105 153Z" fill="#64748b"/>
      </svg>`;
  }

  // 相片僅保留在此網頁的記憶體，不會傳送到伺服器。
  let cameraStream = null;
  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }
  }

  function showCameraMessage(message) {
    const el = document.getElementById('camera-message');
    if (el) el.textContent = message;
  }

  function setupEnvironment() {
    document.title = '5-Day Proposal Challenge｜P&C 行銷新人挑戰';

    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
      document.head.appendChild(meta);
    }

    if (!document.querySelector('script[src*="tailwindcss.com"]')) {
      const twScript = document.createElement('script');
      twScript.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(twScript);
    }

    if (!document.querySelector('script[src*="canvas-confetti"]')) {
      const confettiScript = document.createElement('script');
      confettiScript.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
      document.head.appendChild(confettiScript);
    }

    const styleEl = document.createElement('style');
    styleEl.textContent = `
      .pods-sheen { background: radial-gradient(circle at 72% 18%, #2563eb66, transparent 38%), linear-gradient(155deg, #081c35, #12385b); }
      .badge-strap { background: linear-gradient(90deg, #0b3152 0 35%, #17608d 45% 55%, #0b3152 65%); box-shadow: 0 2px 4px #0b315240; }
      .pods-glass { background: linear-gradient(145deg, #e1f7ff, #67c6f4 58%, #1476b9); box-shadow: inset -9px -8px 18px #07598566, inset 6px 6px 14px #ffffffb3, 0 14px 20px #03172977; }
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
      .tap-highlight-none { -webkit-tap-highlight-color: transparent; }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .animate-fade-in { animation: fadeIn 0.25s ease-out forwards; }
    `;
    document.head.appendChild(styleEl);

    document.body.className = 'bg-slate-200 text-slate-800 tap-highlight-none';

    let appContainer = document.getElementById('app');
    if (!appContainer) {
      appContainer = document.createElement('div');
      appContainer.id = 'app';
      document.body.appendChild(appContainer);
    }
    appContainer.className = 'max-w-md mx-auto min-h-screen bg-slate-50 shadow-2xl flex flex-col relative';
    appContainer.innerHTML = `
      <header class="bg-sky-700 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div id="brand-logo" onclick="handleLogoTap()" class="flex items-center gap-2 cursor-pointer select-none">
          <div class="w-8 h-8 rounded-lg bg-white text-sky-700 font-black flex items-center justify-center text-sm shadow-inner">P&amp;C</div>
          <div>
            <h1 class="font-bold text-sm leading-tight">Mini Pods 上市挑戰</h1>
            <p class="text-[11px] text-sky-200" id="header-subtitle">新進行銷人員實戰模擬</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span id="demo-badge" class="hidden text-[10px] bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded-full">DEMO 透視中</span>
          <button id="intel-btn" onclick="toggleIntelDrawer(true)" class="hidden bg-sky-600 hover:bg-sky-500 text-xs px-2.5 py-1.5 rounded-lg border border-sky-400/40 flex items-center gap-1">
            <span>📋 已完成任務</span>
            <span id="intel-count" class="bg-white text-sky-700 font-bold px-1.5 rounded-full text-[10px]">0</span>
          </button>
        </div>
      </header>

      <div id="demo-bar" class="hidden bg-amber-50 border-b border-amber-200 px-3 py-2 text-xs flex items-center justify-between gap-1">
        <span class="font-bold text-amber-800">上帝視角：</span>
        <div class="flex gap-1">
          <button onclick="demoQuickFill('perfect')" class="bg-emerald-600 text-white px-2 py-1 rounded text-[11px]">滿配進D5</button>
          <button onclick="demoQuickFill('slacker')" class="bg-rose-600 text-white px-2 py-1 rounded text-[11px]">誤導進D5</button>
          <button onclick="resetGame()" class="bg-slate-600 text-white px-2 py-1 rounded text-[11px]">重置</button>
        </div>
      </div>

      <main id="main-content" class="flex-1 p-4 pb-24 overflow-y-auto"></main>

      <footer id="bottom-bar" class="hidden max-w-md w-full fixed bottom-0 bg-white border-t border-slate-200 p-3 z-20 shadow-lg"></footer>

      <div id="daily-modal" class="hidden fixed inset-0 bg-slate-900/60 z-40 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl animate-fade-in">
          <div class="text-center mb-3">
            <span class="inline-block bg-sky-100 text-sky-700 text-xs font-bold px-3 py-1 rounded-full mb-1" id="modal-day-label">Day 1 結算</span>
            <h3 class="font-bold text-slate-800">📋 任務完成清單</h3>
          </div>
          <div id="modal-intel-list" class="space-y-2.5 my-4 max-h-60 overflow-y-auto"></div>
          <button onclick="proceedNextDay()" class="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl shadow transition">
            確認並進入下一階段 →
          </button>
        </div>
      </div>

      <div id="intel-drawer" class="hidden fixed inset-0 bg-slate-900/60 z-40 flex justify-end">
        <div class="bg-white w-80 max-w-[85vw] h-full p-4 flex flex-col shadow-2xl">
          <div class="flex items-center justify-between border-b pb-3">
            <h3 class="font-bold text-slate-800">📋 任務完成清單</h3>
            <button onclick="toggleIntelDrawer(false)" class="text-slate-400 hover:text-slate-700 text-lg font-bold px-2">✕</button>
          </div>
          <div id="drawer-intel-list" class="flex-1 overflow-y-auto py-3 space-y-3 text-sm"></div>
        </div>
      </div>
    `;
  }


  function resetGame() {
    stopCamera();
    const savedName = state.playerName;
    const savedPhoto = state.playerPhoto;
    const savedConsent = state.researchConsent;
    state = {
      view: 'intro',
      playerName: savedName,
      playerPhoto: savedPhoto,
      researchConsent: savedConsent,
      researchSessionId: '',
      researchStartedAt: '',
      researchCompletedAt: '',
      researchDayTasks: [],
      researchSendStatus: 'idle',
      manager: null,
      day: 1,
      todaySelected: [],
      completedTasks: [],
      taskOrder: shuffleTasks(),
      answerOrders: shuffleAnswerOrders(),
      pitchIndex: 0,
      pitchAnswered: false,
      lastReply: '',
      rScore: 0,
      answerHistory: [],
      demoMode: state.demoMode,
      logoTaps: 0
    };
    render();
  }



  function openBriefing() {
    stopCamera();
    state.view = 'briefing';
    render();
    window.scrollTo(0, 0);
  }

  function openInstructions() {
    stopCamera();
    if (!state.playerName.trim()) { openBriefing(); return; }
    state.view = 'instructions';
    render();
    window.scrollTo(0, 0);
  }

  function startFromInstructions() {
    if (!state.playerName.trim()) { openBriefing(); return; }
    state.view = 'intro';
    render();
    window.scrollTo(0, 0);
  }

  function openCover() {
    stopCamera();
    state.view = 'cover';
    render();
    window.scrollTo(0, 0);
  }

  function updatePlayerName(value) {
    state.playerName = value.slice(0, 30);
    const preview = document.getElementById('employee-name-preview');
    if (preview) preview.textContent = state.playerName.trim() || '尚未填寫姓名';
    const confirm = document.getElementById('employee-confirm');
    if (confirm) confirm.disabled = !state.playerName.trim();
    if (confirm) confirm.classList.toggle('opacity-40', !state.playerName.trim());
  }

  function confirmEmployee() {
    state.playerName = state.playerName.trim();
    if (!state.playerName) {
      const input = document.getElementById('player-name-input');
      if (input) input.focus();
      return;
    }
    stopCamera();
    state.view = 'instructions';
    render();
    window.scrollTo(0, 0);
  }

  async function openCamera() {
    const video = document.getElementById('camera-preview');
    const capture = document.getElementById('camera-capture');
    if (!video || !capture) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCameraMessage('此環境無法使用即時相機。請改用「相簿上傳／手機拍照」。相機通常需要 HTTPS 網站。');
      return;
    }
    stopCamera();
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      if (state.view !== 'briefing' || !document.getElementById('camera-preview')) {
        stopCamera();
        return;
      }
      video.srcObject = cameraStream;
      video.classList.remove('hidden');
      capture.classList.remove('hidden');
      await video.play();
      showCameraMessage('鏡頭已開啟，請對準鏡頭並點選「拍下照片」。');
    } catch (err) {
      stopCamera();
      showCameraMessage('無法開啟相機（可能尚未授權或裝置不支援），請改用相簿上傳。');
    }
  }

  function capturePhoto() {
    const video = document.getElementById('camera-preview');
    if (!video || !cameraStream || !video.videoWidth) return;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 800 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    state.playerPhoto = canvas.toDataURL('image/jpeg', 0.82);
    stopCamera();
    render();
    showCameraMessage('已拍攝完成！照片會顯示在員工識別證上。');
  }

  function uploadEmployeePhoto(input) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      showCameraMessage('請選擇 JPG、PNG 或 WebP 格式的照片。');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showCameraMessage('照片請勿超過 8 MB。');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (state.view !== 'briefing') return;
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight));
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.playerPhoto = canvas.toDataURL('image/jpeg', 0.82);
        stopCamera();
        render();
        showCameraMessage('照片已設定完成！');
      };
      img.onerror = () => showCameraMessage('照片讀取失敗，請換一張試試。');
      img.src = reader.result;
    };
    reader.onerror = () => showCameraMessage('無法讀取照片，請重新選擇。');
    reader.readAsDataURL(file);
  }

  function removeEmployeePhoto() {
    stopCamera();
    state.playerPhoto = '';
    render();
  }

  function demoQuickFill(mode) {
    if (!state.playerName.trim()) { openBriefing(); return; }
    if (!state.manager) state.manager = 'david';
    if (mode === 'perfect') {
      state.completedTasks = ['A', 'B', 'C', 'D', 'E', 'G', 'I', 'J'];
    } else {
      state.completedTasks = ['K', 'L', 'M', 'N', 'O', 'F', 'H', 'J'];
    }
    state.todaySelected = [];
    state.day = 4;
    state.pitchIndex = 0;
    state.pitchAnswered = false;
    state.rScore = 0;
    state.answerHistory = [];
    state.answerOrders = shuffleAnswerOrders();
    state.view = 'pitch';
    render();
  }

  function selectManager(mgrId) {
    if (!state.playerName.trim()) { openBriefing(); return; }
    state.manager = mgrId;
    state.researchSessionId = makeResearchId();
    state.researchStartedAt = new Date().toISOString();
    state.researchCompletedAt = '';
    state.researchDayTasks = [];
    state.researchSendStatus = 'idle';
    state.view = 'prep';
    render();
  }

  function toggleTask(taskId) {
    if (state.completedTasks.includes(taskId)) return;
    const idx = state.todaySelected.indexOf(taskId);
    if (idx > -1) {
      state.todaySelected.splice(idx, 1);
    } else {
      if (state.todaySelected.length >= 2) return;
      state.todaySelected.push(taskId);
    }
    render();
  }

  function finishDay() {
    if (state.todaySelected.length < 2) return;
    const modal = document.getElementById('daily-modal');
    document.getElementById('modal-day-label').innerText = `Day ${state.day} / 4 工作結算`;
    const listEl = document.getElementById('modal-intel-list');
    listEl.innerHTML = state.todaySelected.map(id => {
      const t = GAME_DATA.tasks.find(x => x.id === id);
      return `
        <div class="bg-sky-50 border border-sky-200 rounded-xl p-3">
          <div class="font-bold text-xs text-sky-800 mb-1">✅ ${t.name}</div>
          <p class="text-xs text-slate-700 leading-relaxed">${t.intel}</p>
        </div>
      `;
    }).join('');
    modal.classList.remove('hidden');
  }

  function proceedNextDay() {
    document.getElementById('daily-modal').classList.add('hidden');
    state.researchDayTasks.push([...state.todaySelected]);
    state.completedTasks.push(...state.todaySelected);
    state.todaySelected = [];
    if (state.day < 4) {
      state.day++;
    } else {
      state.view = 'pitch';
      state.pitchIndex = 0;
      state.pitchAnswered = false;
    }
    render();
  }

  function chooseOption(optIdx) {
    if (state.pitchAnswered) return;
    const cp = GAME_DATA.checkpoints[state.pitchIndex];
    const hasPrereq = cp.reqTasks.every(t => state.completedTasks.includes(t));
    const options = hasPrereq ? cp.scenarioA[state.manager] : cp.scenarioB[state.manager];
    const chosen = options[optIdx];

    state.answerHistory.push({
      checkpointIndex: state.pitchIndex,
      scenario: hasPrereq ? 'A' : 'B',
      optionIndex: optIdx
    });

    state.rScore += chosen.r;
    state.lastReply = chosen.reply;
    state.pitchAnswered = true;
    render();
  }



  function showAnswerReview() {
    state.view = 'review';
    render();
    window.scrollTo(0, 0);
  }

  function backToResult() {
    state.view = 'result';
    render();
    window.scrollTo(0, 0);
  }

  // 根據提案完整度 C 和回答品質 R 判斷六種結局
  function getEndingType(cScore, rScore) {
    if (cScore < 40) return 'unprepared';
    if (rScore < 4) return 'failed';

    if (cScore >= 75) {
      return rScore >= 8 ? 'full' : 'professional';
    }

    return rScore >= 8 ? 'persuasive' : 'revision';
  }

  // 六種結局的顯示名稱
  const ENDING_LABELS = {
    full: '🟢 ① 完整通過',
    professional: '🟢 ② 專業通過',
    persuasive: '🟡 ③ 說服通過',
    revision: '🟡 ④ 補件再審',
    unprepared: '🔴 ⑤ 準備不足',
    failed: '🔴 ⑥ 說服失敗'
  };

  // 六種結局：兩位主管各自的總監、主管及系統台詞
  const ENDING_STORIES = {
    david: {
      full: {
        director: '陳總監：「這份提案非常紮實，市場數據、預算拆解到跨部門配合都沒什麼好挑剔的。你剛剛的回覆也很有邏輯，這 100 萬我全額核准，照計畫推進。」',
        managerFeedback: 'David（會後私下）：（難得露出淺笑，拍拍你的肩膀）「不錯，比我想像中穩。看到沒？只要底層資料夠硬、腦袋夠清楚，總監連挑毛病的機會都沒有。下週開始緊盯轉換率。」',
        systemVerdict: '【完美過關】資料與臨場反應無懈可擊，你成功贏得了高層的完全信任。'
      },
      professional: {
        director: '陳總監：「簡報裡的數據跟風險評估都做得很完整，雖然剛剛回答問題時有些地方稍微猶豫，但看在整體架構很紮實的份上，這 100 萬我批了。」',
        managerFeedback: 'David（會後私下）：「算你運氣好，這份簡報救了你。你的功課做得很足，但站上台講話還不夠果斷。下次別再被我的問題嚇到，對自己的數據要有信心。」',
        systemVerdict: '【實力過關】紮實的前置準備成了你的最強防彈衣，成功彌補了臨場應對的小瑕疵。'
      },
      persuasive: {
        director: '陳總監：「坦白說，簡報裡少了一些關鍵數據，但你臨場的邏輯和應變能力很強，看得出你有想過怎麼控管風險。我先批 30 萬讓你做前導測試，數據出來再談全額。」',
        managerFeedback: 'David（會後私下）：「你很會講，臨場反應確實救了這個案子。但別得意，靠口才只能幫你爭取到測試預算。週末把缺的資料補齊，下週我們看真章。」',
        systemVerdict: '【機智突圍】憑藉出色的臨場說服力守住了一線生機，但資料缺漏讓你錯失了全額預算。'
      },
      revision: {
        director: '陳總監：「方向看起來沒什麼大問題，但無論是簡報裡的依據，還是你剛剛的說明，都還不夠讓我放心把 100 萬交給你。把缺的資料補齊，下週三再排一次會議。」',
        managerFeedback: 'David（會後私下）：「不好不壞，這在 P&G 就等於沒過。你花了五天，結果端出一個半成品。回去重看一次你漏掉哪些核心工作，下週三沒有第二次機會。」',
        systemVerdict: '【暫緩審核】準備與應對皆差臨門一腳，提案被迫延後，請優先補強核心數據與邏輯。'
      },
      unprepared: {
        director: '陳總監：（翻了兩頁就闔上簡報）「這份提案連最基本的市場分析跟預算規劃都不完整，你現在就想跟公司要 100 萬？這案子先撤掉，準備好再來。」',
        managerFeedback: 'David（會後私下）：「你前五天到底把時間花去哪了？沒有底層資料，就算你口才再好也只是在硬拗。下週一早上九點來我辦公室，我們從頭盤點你的工作優先順序。」',
        systemVerdict: '【慘遭退件】核心任務嚴重缺漏，空洞的提案連讓主管幫你說話的空間都沒有。'
      },
      failed: {
        director: '陳總監：「簡報資料看起來有做功課，但聽你剛剛的回答，我完全感受不到你對這筆預算的掌握度。連自己都說服不了，我沒辦法把案子交給你，退件。」',
        managerFeedback: 'David（會後私下）：（嘆了口氣）「最可惜的就是這種情況。你明明有查資料，為什麼一被問就開始講空話、推卸責任？資料是死的，你不會用它來保護自己，做再多都沒用。」',
        systemVerdict: '【臨場崩盤】明明握有好牌卻打得稀巴爛，空洞的術語與錯誤的應對讓你親手葬送了這份提案。'
      }
    },
    mia: {
      full: {
        director: '陳總監：「目標、依據、預算都講清楚了，各部門也對齊了。這 100 萬我批。」',
        managerFeedback: 'Mia（會後）：「你今天最棒的地方，是每次我說很好，你都多問了一句。」',
        systemVerdict: '【完整通過】你沒有停在誇獎上，而是把每一句溫柔的提問都追問到可以行動。'
      },
      professional: {
        director: '陳總監：「資料很紮實，數字我沒有意見。有兩題你答得比較繞，但該有的都在。這 100 萬我批。」',
        managerFeedback: 'Mia（會後）：「你準備得真的很好！有幾題我早上其實問過你，你下次可以直接把那個答案講在前面。」',
        systemVerdict: '【專業通過】功課救了你。但早上有幾句誇獎你照單全收，沒聽出後面還有一個問題。'
      },
      persuasive: {
        director: '陳總監：「資料有缺，這點我要講。但你很清楚自己缺什麼、打算怎麼補，這比假裝都有來得好。先批 70 萬，剩下的等你把缺的那塊補上。」',
        managerFeedback: 'Mia（會後）：「你早上聽出我在擔心什麼，還趕在中午前補起來，我其實鬆了一口氣。下次我們早點開始就好。」',
        systemVerdict: '【說服通過】準備有缺口，但你聽懂了潛台詞，在會前把最危險的洞補上。這次是耳朵救了你。'
      },
      revision: {
        director: '陳總監：「方向可以，但轉換率和通路配合度我還有疑慮。把缺的部分補齊，下週三再看一次。」',
        managerFeedback: 'Mia（會後）：「沒關係，已經很接近了！其實早上有幾個地方我想提醒你，只是沒講得很直接。」',
        systemVerdict: '【補件再審】你聽懂了一半。被你當成閒聊的那幾句，正好是總監下午問的問題。'
      },
      unprepared: {
        director: '陳總監：「這支片要賣給誰、花完會看到什麼、錢怎麼分，我都沒看到。先暫緩。」',
        managerFeedback: 'Mia（會後）：「沒關係，你今天很勇敢，我們下次再努力！」',
        systemVerdict: '【準備不足】整個早上沒有人對你說不行，但也沒有人說可以。Mia 的「沒關係」沒辦法幫你補上前四天沒做的功課。'
      },
      failed: {
        director: '陳總監：「我翻到附錄才發現你其實有做功課。但你剛剛講的全是感覺，我問的問題你一題都沒正面回答。回去重新整理，再約時間。」',
        managerFeedback: 'Mia（會後）：「你明明都有準備耶，好可惜。早上我問你的時候，其實就是想聽你講那些。」',
        systemVerdict: '【說服失敗】你有答案，卻沒拿出來。她每次說「很好」你就停下來，結果該講的數字一直留在附錄裡。'
      }
    }
  };

  function nextCheckpoint() {
    if (state.pitchIndex < GAME_DATA.checkpoints.length - 1) {
      state.pitchIndex++;
      state.pitchAnswered = false;
      state.lastReply = '';
    } else {
      state.view = 'result';
      state.researchCompletedAt = new Date().toISOString();
      void submitResearchRecord();

      const cScore = state.completedTasks.reduce((sum, id) => {
        const task = GAME_DATA.tasks.find(t => t.id === id);
        return sum + (task ? task.scores.c : 0);
      }, 0);

      if (getEndingType(cScore, state.rScore) === 'full') {
        setTimeout(() => {
          fireConfetti();
        }, 300);
      }
    }

    render();
  }


  function fireConfetti() {
    if (typeof confetti !== 'function') return;
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }

  function toggleIntelDrawer(show) {
    const drawer = document.getElementById('intel-drawer');
    if (!show) {
      drawer.classList.add('hidden');
      return;
    }
    const list = document.getElementById('drawer-intel-list');
    if (state.completedTasks.length === 0) {
      list.innerHTML = `<p class="text-slate-400 text-center py-8">尚未完成任何任務，快去安排今天的工作吧！</p>`;
    } else {
      list.innerHTML = state.completedTasks.map(id => {
        const t = GAME_DATA.tasks.find(x => x.id === id);
        return `
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
            <div class="font-bold text-xs text-sky-700 mb-1">${t.name}</div>
            <p class="text-xs text-slate-600">${t.intel}</p>
          </div>
        `;
      }).join('');
    }
    drawer.classList.remove('hidden');
  }

  // 能力診斷顯示用：採用小組約定基準 C=84、P=80、F=95，換算為百分制。
  // 只影響結果頁呈現；原始計分、結局判斷與研究資料上傳維持不變。
  function normalizeAbilityScore(rawScore, maxScore) {
    return Math.min(100, Math.max(0, Math.round(rawScore / maxScore * 100)));
  }

  function getRatingLabel(score) {
    if (score >= 90) return { label: '優秀', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    if (score >= 75) return { label: '良好', color: 'text-sky-600 bg-sky-50 border-sky-200' };
    if (score >= 60) return { label: '普通', color: 'text-amber-600 bg-amber-50 border-amber-200' };
    if (score >= 40) return { label: '待加強', color: 'text-orange-600 bg-orange-50 border-orange-200' };
    return { label: '需改善', color: 'text-rose-600 bg-rose-50 border-rose-200' };
  }

  function render() {
    const main = document.getElementById('main-content');
    const bottom = document.getElementById('bottom-bar');
    const intelBtn = document.getElementById('intel-btn');
    const subtitle = document.getElementById('header-subtitle');

    if (state.view === 'prep' || state.view === 'pitch') {
      intelBtn.classList.remove('hidden');
      document.getElementById('intel-count').innerText = state.completedTasks.length;
    } else {
      intelBtn.classList.add('hidden');
    }

    // Page 1：沉浸式企業專案封面
    if (state.view === 'cover') {
      subtitle.innerText = '你的新品上市任務';
      bottom.classList.add('hidden');
      main.innerHTML = `
        <div class="pods-sheen text-white rounded-3xl p-5 -mx-1 min-h-[660px] flex flex-col shadow-2xl animate-fade-in">
          <div class="flex items-center justify-between text-[10px] tracking-widest text-sky-200 font-bold">
            <span>P&C MARKETING DIVISION</span><span>PROJECT 001</span>
          </div>
          <div class="pt-14 pb-8">
            <p class="text-xs text-sky-300 tracking-[.18em] font-bold mb-3">NEW PROJECT ASSIGNMENT</p>
            <h2 class="text-5xl font-black tracking-tight leading-tight">Mini Pods</h2>
            <h3 class="text-3xl font-black mt-1">上市挑戰</h3>
            <p class="text-sm text-slate-300 mt-4 leading-relaxed">你的第一份新品上市提案，準備好了嗎？</p>
          </div>
          <div class="flex items-center gap-5 bg-white/10 rounded-2xl p-4 border border-white/10 mb-5">
            <div class="w-24 h-28 flex-shrink-0 flex items-center justify-center">
              <div class="pods-glass w-20 h-24 rounded-[40%] rotate-[-12deg] border-2 border-cyan-100/70 relative overflow-hidden">
                <div class="absolute inset-x-0 bottom-0 h-10 bg-sky-500/50 rounded-t-[60%]"></div>
                <div class="absolute top-3 left-4 w-3 h-10 rounded-full rotate-[-25deg] bg-white/60 blur-[2px]"></div>
              </div>
            </div>
            <div><p class="font-bold text-lg">輕泡 Mini Pods</p><p class="text-xs text-slate-300 mt-1">小份量洗衣膠囊</p><p class="text-xs text-sky-200 mt-2 font-bold">一顆剛好洗一籃</p></div>
          </div>
          <div class="grid grid-cols-2 gap-3 mb-7">
            <div class="border border-white/20 rounded-xl p-3"><p class="text-[11px] text-sky-200">提案準備</p><p class="font-extrabold text-xl mt-1">4 DAYS</p></div>
            <div class="border border-white/20 rounded-xl p-3"><p class="text-[11px] text-sky-200">預算目標</p><p class="font-extrabold text-xl mt-1">NT$100萬</p></div>
          </div>
          <div class="mt-auto">
            <button onclick="openBriefing()" class="w-full py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-black shadow-lg">接受挑戰 →</button>
            <p class="text-center text-[10px] text-slate-400 mt-3 tracking-wide">MARKETING PROPOSAL SIMULATION</p>
          </div>
        </div>`;
      return;
    }

    // Page 2：建立員工身分（直式吊牌、頭肩輪廓照片）
    if (state.view === 'briefing') {
      subtitle.innerText = '建立你的員工身分';
      bottom.classList.add('hidden');
      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="text-center">
            <p class="text-[10px] tracking-widest text-sky-700 font-extrabold">P&C · EMPLOYEE ONBOARDING</p>
            <h2 class="text-xl font-black text-slate-900 mt-1">建立你的員工檔案</h2>
            <p class="text-xs text-slate-500 mt-1">輸入姓名，領取專屬員工吊牌，正式加入行銷團隊。</p>
          </div>
          <div class="flex flex-col items-center pt-1">
            <div class="badge-strap w-[18px] h-9 rounded-t-lg"></div>
            <div class="w-20 h-5 bg-slate-300 rounded-lg shadow-inner border border-slate-400 flex items-center justify-center -mb-1 relative z-10">
              <div class="w-10 h-1.5 bg-slate-500 rounded-full"></div>
            </div>
            <div class="bg-[#0b3152] text-white rounded-[22px] border-[5px] border-[#d7e1ec] shadow-2xl px-5 pt-6 pb-5 w-full max-w-[320px] space-y-4">
              <div class="flex items-center justify-between">
                <span class="font-black tracking-wide text-xl">P&amp;C</span>
                <span class="text-[10px] text-sky-200 tracking-widest">EMPLOYEE ID</span>
              </div>
              <div class="flex justify-center">
                <div class="bg-[#e6eff8] rounded-2xl overflow-hidden w-[150px] h-[200px] flex items-center justify-center shadow-inner border border-white/20">
                  ${badgePortrait()}
                </div>
              </div>
              <div class="text-center space-y-1">
                <p class="text-[10px] tracking-widest text-sky-200">EMPLOYEE NAME</p>
                <p id="employee-name-preview" class="text-2xl font-extrabold break-words">${escapeHtml(state.playerName.trim() || '尚未填寫姓名')}</p>
                <p class="text-[11px] text-sky-100 pt-1">Junior Brand Marketing</p>
              </div>
              <div class="border-t border-white/20 pt-3 space-y-2">
                <div class="flex items-center justify-between gap-2"><span class="text-[10px] text-sky-200">DEPARTMENT</span><span class="text-xs font-semibold">Brand Marketing</span></div>
                <div class="flex items-center justify-between gap-2"><span class="text-[10px] text-sky-200">PROJECT</span><span class="text-xs font-semibold">Mini Pods Launch</span></div>
              </div>
              <div class="bg-white/10 text-center rounded-lg py-2 text-[10px] tracking-wide text-sky-100">P&C · NEW EMPLOYEE</div>
            </div>
          </div>
          <div class="space-y-3">
            <div><label for="player-name-input" class="block text-xs font-bold mb-1.5">你的姓名 <span class="text-rose-600">（必填）</span></label><input id="player-name-input" maxlength="30" autocomplete="nickname" oninput="updatePlayerName(this.value)" value="${escapeHtml(state.playerName)}" placeholder="請輸入你的姓名" class="w-full rounded-xl p-3 bg-white border-2 border-slate-200 focus:border-sky-500 outline-none text-sm"></div>
            <div class="bg-white rounded-xl p-3 border border-slate-200 space-y-2">
              <p class="text-xs font-bold">員工照片 <span class="font-normal text-slate-500">（選填）</span></p>
              <div class="flex gap-2 flex-wrap">
                <button onclick="openCamera()" class="border border-slate-300 rounded-lg py-2 px-3 text-xs font-bold hover:bg-sky-50">📷 現場拍攝</button>
                <button onclick="document.getElementById('employee-photo-input').click()" class="border border-slate-300 rounded-lg py-2 px-3 text-xs font-bold hover:bg-sky-50">🖼️ 相簿上傳／手機拍照</button>
                <button onclick="removeEmployeePhoto()" class="text-xs text-slate-500 px-2 py-2 hover:text-rose-600">${state.playerPhoto ? '移除照片' : '略過'}</button>
              </div>
              <input id="employee-photo-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" onchange="uploadEmployeePhoto(this)">
              <video id="camera-preview" autoplay playsinline muted class="hidden w-full max-h-64 object-contain rounded-xl bg-slate-900"></video>
              <button id="camera-capture" onclick="capturePhoto()" class="hidden w-full bg-sky-600 text-white text-sm font-bold rounded-xl py-2">📸 拍下照片</button>
              <p id="camera-message" role="status" class="text-[11px] leading-relaxed text-slate-500">上傳照片會完整顯示在 3:4 證件照框內（可能留白），不會裁切臉部，也不會上傳伺服器。現場相機通常需要 HTTPS 或 localhost。</p>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
              <label class="flex gap-2 items-start cursor-pointer">
                <input type="checkbox" class="mt-0.5 w-4 h-4 accent-sky-600 flex-shrink-0" onchange="setResearchConsent(this.checked)" ${state.researchConsent ? 'checked' : ''}>
                <span class="text-xs text-slate-700 leading-relaxed"><strong>自願參與匿名研究資料蒐集（選填）</strong>：同意記錄本次任務選擇、主管類型、五題回答、分數與結局，用於課堂研究分析。<strong>不會傳送姓名或照片</strong>；不勾選也能正常遊玩。研究用匿名代碼可在同一瀏覽器辨識重複挑戰。</span>
              </label>
              <p class="text-[11px] text-slate-500 leading-relaxed">資料將儲存在研究團隊管理的 Google Sheets。正式招募研究參與者前，請由研究者補充資料保存期限、聯絡方式及退出／刪除資料辦法。</p>
            </div>
          </div>
          <button id="employee-confirm" onclick="confirmEmployee()" ${state.playerName.trim() ? '' : 'disabled'} class="w-full bg-sky-600 text-white font-extrabold py-3.5 rounded-xl shadow hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed">確認身分，查看任務說明 →</button>
          <button onclick="openCover()" class="w-full text-xs text-slate-500 py-2">← 返回遊戲封面</button>
        </div>`;
      return;
    }

    // Page 3：獨立的產品介紹與遊戲玩法說明
    if (state.view === 'instructions') {
      subtitle.innerText = '專案簡報與遊戲玩法';
      bottom.classList.add('hidden');
      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
            <div class="flex justify-between items-center"><span class="text-[10px] text-sky-700 font-extrabold tracking-widest">PROJECT BRIEFING</span><span class="text-[10px] text-slate-400">內部專案</span></div>
            <h2 class="text-xl font-black text-slate-900">${escapeHtml(state.playerName)}，你的第一項上市任務</h2>
            <p class="text-xs leading-relaxed text-slate-600">你是 P&C 行銷團隊的<strong>新進品牌行銷人員</strong>，必須為「輕泡 Mini Pods」準備數位廣告提案，爭取 <strong>NT$100 萬</strong>上市行銷預算。</p>
            <div class="border-t border-slate-100 pt-3 flex items-center gap-3">
              <div class="w-20 h-20 flex-shrink-0 bg-sky-50 rounded-xl flex items-center justify-center"><div class="pods-glass w-11 h-14 rounded-[40%] rotate-[-12deg] border border-sky-200"></div></div>
              <div><p class="font-extrabold text-sm text-slate-800">輕泡 Mini Pods</p><p class="text-xs text-slate-600 leading-relaxed mt-1">主打「一顆剛好洗一籃」的小份量洗衣膠囊，鎖定單身租屋族與洗衣量較少的消費者，回應傳統洗衣產品不易掌握用量的痛點。</p></div>
            </div>
          </div>
          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-4">
            <h3 class="font-extrabold text-sm text-slate-800">🗂️ 你的挑戰流程</h3>
            <div class="flex gap-3"><div class="bg-sky-100 text-sky-700 rounded-lg w-11 h-11 flex-shrink-0 flex items-center justify-center font-black">01</div><div><p class="font-bold text-sm">Day 1–4｜準備提案</p><p class="text-xs leading-relaxed text-slate-600 mt-1">從 15 項工作中，每天選擇 2 項完成。四天最多只能做 8 項，必須判斷哪些任務最重要。</p></div></div>
            <div class="h-px bg-slate-100"></div>
            <div class="flex gap-3"><div class="bg-sky-100 text-sky-700 rounded-lg w-11 h-11 flex-shrink-0 flex items-center justify-center font-black">02</div><div><p class="font-bold text-sm">Day 5｜接受主管挑戰</p><p class="text-xs leading-relaxed text-slate-600 mt-1">回答主管提出的 5 道問題。前四天的準備會影響問答情境，你的回答則會影響提案結果。</p></div></div>
            <div class="h-px bg-slate-100"></div>
            <div class="flex gap-3"><div class="bg-sky-100 text-sky-700 rounded-lg w-11 h-11 flex-shrink-0 flex items-center justify-center font-black">03</div><div><p class="font-bold text-sm">最終結算｜總監審核</p><p class="text-xs leading-relaxed text-slate-600 mt-1">根據準備完整度與回答品質決定提案結果，查看能力診斷及五題答題回顧。</p></div></div>
          </div>
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed">💡 <strong>任務提醒：</strong>時間有限，無法完成所有工作。請慎選優先順序，並善用任務內容回應主管。</div>
          <button onclick="startFromInstructions()" class="w-full bg-sky-600 text-white font-extrabold py-3.5 rounded-xl shadow hover:bg-sky-700">了解任務，選擇直屬主管 →</button>
          <button onclick="openBriefing()" class="w-full text-xs text-slate-500 py-2">← 返回我的員工吊牌</button>
        </div>`;
      return;
    }

    if (state.view === 'intro') {
      subtitle.innerText = 'Step 1：選擇直屬主管';
      bottom.classList.add('hidden');
      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <div class="flex gap-3 items-center">
              ${playerAvatar('w-14 h-14')}
              <div class="flex-1 min-w-0"><p class="text-[11px] font-extrabold text-sky-700">P&C 新進品牌行銷人員</p><h2 class="text-lg font-black break-words">${escapeHtml(state.playerName)}</h2><p class="text-xs text-slate-500">你的員工身分已建立。接下來請選擇直屬主管。</p></div>
            </div>
            <div class="flex flex-wrap gap-4 mt-3"><button onclick="openBriefing()" class="text-xs text-sky-700 font-bold">✎ 編輯員工吊牌</button><button onclick="openInstructions()" class="text-xs text-slate-500 font-bold">← 查看玩法說明</button></div>
          </div>

          <div>
            <h3 class="font-bold text-sm text-slate-700 mb-2 px-1">請選擇你的直屬主管：</h3>
            <div class="grid grid-cols-2 gap-3">
              ${Object.values(GAME_DATA.managers).map(m => `
                <button onclick="selectManager('${m.id}')" class="bg-white hover:border-sky-500 border-2 border-slate-200 rounded-2xl p-3.5 text-center shadow-sm transition active:scale-95 flex flex-col items-center">
                  <div class="text-4xl mb-2 bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center">${m.avatar}</div>
                  <div class="font-bold text-slate-800 text-sm">${m.name}</div>
                  <div class="text-[11px] text-slate-400 mb-2">${m.title}</div>
                  <p class="text-[11px] text-slate-600 italic bg-slate-50 p-2 rounded-lg leading-snug">${m.motto}</p>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (state.view === 'prep') {
      const usedTime = state.todaySelected.length * 0.5;
      const remTime = (1.0 - usedTime).toFixed(1);
      subtitle.innerText = `籌備階段：Day ${state.day} / 4`;

      main.innerHTML = `
        <div class="space-y-3 animate-fade-in">
          <div class="bg-white rounded-xl p-3 shadow-sm border border-slate-200 sticky top-0 z-10">
            <div class="flex justify-between items-center text-xs font-bold mb-1.5">
              <span class="text-sky-700">📅 第 ${state.day} 天（共 4 天）</span>
              <span class="${remTime === '0.0' ? 'text-emerald-600' : 'text-amber-600'}">今日剩餘工時：${remTime} / 1.0 天</span>
            </div>
            <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div class="bg-sky-600 h-full transition-all duration-300" style="width: ${usedTime * 100}%"></div>
            </div>
            <p class="text-[11px] text-slate-500 mt-1.5">請從下方 15 項任務中挑選 <strong>2 項</strong>（每項 0.5 天）：</p>
          </div>

          <div class="space-y-2">
            ${state.taskOrder.map(id => {
        const t = GAME_DATA.tasks.find(task => task.id === id);
        const isDone = state.completedTasks.includes(t.id);
        const isSelected = state.todaySelected.includes(t.id);
        const isDisabled = isDone || (!isSelected && state.todaySelected.length >= 2);

        let badgeHtml = '';
        if (state.demoMode) {
          const map = {
            core: '<span class="bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0.5 rounded font-bold">核心</span>',
            bonus: '<span class="bg-sky-100 text-sky-700 text-[10px] px-1.5 py-0.5 rounded font-bold">加分</span>',
            trap: '<span class="bg-rose-100 text-rose-700 text-[10px] px-1.5 py-0.5 rounded font-bold">誤導0分</span>'
          };
          badgeHtml = map[t.type];
        }

        return `
                <div onclick="toggleTask('${t.id}')" class="rounded-xl p-3 border-2 transition flex items-center justify-between ${isDone ? 'bg-slate-100 border-slate-200 opacity-50 cursor-not-allowed' :
            isSelected ? 'bg-sky-50 border-sky-600 shadow-sm cursor-pointer' :
              isDisabled ? 'bg-white border-slate-100 opacity-45 cursor-not-allowed' :
                'bg-white border-slate-200 hover:border-sky-300 cursor-pointer'
          }">
                  <div class="flex items-center gap-2.5">
                    <span class="w-6 h-6 rounded-md border-2 flex-shrink-0 flex items-center justify-center ${isDone
            ? 'bg-slate-300 border-slate-300 text-white'
            : isSelected
              ? 'bg-sky-600 border-sky-600 text-white'
              : 'bg-white border-slate-300'
          }">
                      ${isDone || isSelected ? '✓' : ''}
                    </span>
                    <div>
                      <div class="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                        <span>${t.name}</span>
                        ${badgeHtml}
                      </div>
                      <span class="text-[11px] text-slate-400">所需時間：0.5 天</span>
                    </div>
                  </div>
                  <div class="text-xs font-bold">
                    ${isDone ? '<span class="text-slate-400">已完成</span>' : isSelected ? '<span class="text-sky-600">✔ 已排程</span>' : '<span class="text-slate-300">＋選擇</span>'}
                  </div>
                </div>
              `;
      }).join('')}
          </div>
        </div>
      `;

      bottom.classList.remove('hidden');
      bottom.innerHTML = `
        <button onclick="finishDay()" ${state.todaySelected.length < 2 ? 'disabled' : ''} class="w-full py-3 rounded-xl font-bold text-sm transition ${state.todaySelected.length === 2 ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-md' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }">
          ${state.todaySelected.length === 2 ? `結束 Day ${state.day} 工作並查看任務 →` : `請再選擇 ${2 - state.todaySelected.length} 項任務`}
        </button>
      `;
      return;
    }

    if (state.view === 'pitch') {
      const mgr = GAME_DATA.managers[state.manager];
      const cp = GAME_DATA.checkpoints[state.pitchIndex];
      const hasPrereq = cp.reqTasks.every(t => state.completedTasks.includes(t));
      const options = hasPrereq ? cp.scenarioA[state.manager] : cp.scenarioB[state.manager];
      const optionOrder = state.answerOrders[state.pitchIndex];
      subtitle.innerText = `週五會前壓力測試 (${state.pitchIndex + 1}/5)`;

      const questionText = personalize(hasPrereq
        ? cp.question[state.manager]
        : `「${cp.transition[state.manager]}」`);

      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-sky-700 bg-sky-100 px-2.5 py-1 rounded-full">${cp.title}</span>
            ${state.demoMode ? `<span class="font-bold px-2 py-0.5 rounded ${hasPrereq ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${hasPrereq ? '💡 情境A (有數據)' : '💣 情境B (缺任務 ' + cp.reqTasks.join('+') + ')'}</span>` : ''}
          </div>

          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <div class="flex items-center gap-2.5 mb-2">
              <span class="text-2xl bg-slate-100 w-10 h-10 rounded-full flex items-center justify-center">${mgr.avatar}</span>
              <div>
                <div class="font-bold text-sm text-slate-800">${mgr.name}</div>
                <div class="text-[11px] text-slate-400">週五 09:30 會前檢視</div>
              </div>
            </div>
            <p class="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
              ${questionText}
            </p>
          </div>

          <div class="space-y-2.5">
            <div class="text-xs font-bold text-slate-500 px-1">你的回應：</div>
            ${optionOrder.map((originalIndex, i) => `
              <button onclick="chooseOption(${originalIndex})" ${state.pitchAnswered ? 'disabled' : ''} class="w-full text-left p-3.5 rounded-xl border-2 text-xs leading-relaxed transition ${state.pitchAnswered ? 'bg-slate-50 border-slate-200 opacity-75' : 'bg-white border-slate-200 hover:border-sky-500 active:bg-sky-50 shadow-sm'
        }">
                <span class="font-bold text-sky-700 mr-1">${['A.', 'B.', 'C.'][i]}</span>
                <span>${personalize(options[originalIndex].text)}</span>
                ${state.demoMode ? `<span class="ml-1 font-bold text-amber-600">[R+${options[originalIndex].r}]</span>` : ''}
              </button>
            `).join('')}
          </div>

          ${state.pitchAnswered ? `
            <div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 animate-fade-in">
              <div class="text-xs font-bold text-amber-800 mb-1">${mgr.avatar} ${mgr.name} 的反應：</div>
              <p class="text-xs text-slate-800 leading-relaxed font-medium">${personalize(state.lastReply)}</p>
            </div>
          ` : ''}
        </div>
      `;

      if (state.pitchAnswered) {
        bottom.classList.remove('hidden');
        bottom.innerHTML = `
          <button onclick="nextCheckpoint()" class="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl text-sm shadow">
            ${state.pitchIndex < 4 ? '進入下一道拷問 →' : '前往週五 14:00 總監會議結算 →'}
          </button>
        `;
      } else {
        bottom.classList.add('hidden');
      }
      return;
    }

    if (state.view === 'review') {
      subtitle.innerText = '週五五題答題回顧';
      bottom.classList.remove('hidden');
      const mgr = GAME_DATA.managers[state.manager];

      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <h2 class="text-lg font-extrabold text-slate-800">📝 ${escapeHtml(state.playerName)}的五題答題回顧</h2>
            <p class="text-xs text-slate-500 mt-1">回顧你遇到的問題，並直接在完整選項中查看自己的回答與最佳解答。</p>
          </div>

          ${state.answerHistory.map(record => {
        const cp = GAME_DATA.checkpoints[record.checkpointIndex];
        const options = record.scenario === 'A'
          ? cp.scenarioA[state.manager]
          : cp.scenarioB[state.manager];
        const questionText = personalize(record.scenario === 'A'
          ? cp.question[state.manager]
          : `「${cp.transition[state.manager]}」`);
        const bestScore = Math.max(...options.map(opt => opt.r));
        const optionOrder = state.answerOrders[record.checkpointIndex];

        return `
              <section class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-extrabold text-sm text-slate-800">
                    Q${record.checkpointIndex + 1}｜${cp.title.replace(/^關卡 \d+：/, '')}
                  </h3>
                </div>
                <div class="bg-slate-50 rounded-xl p-3">
                  <p class="font-bold text-xs text-slate-700 mb-2">${mgr.avatar} ${mgr.name}：</p>
                  <p class="text-xs text-slate-700 leading-relaxed">${questionText}</p>
                </div>
                <div class="border-t border-slate-200 pt-3">
                  <h4 class="text-xs font-bold text-slate-700 mb-3">完整回答選項</h4>
                  <div class="space-y-2">
                    ${optionOrder.map((originalIndex, optionIndex) => {
          // 依「實際選擇的原始索引」標示答案，避免選項隨機排序後標錯。
          const isBest = options[originalIndex].r === bestScore;
          const isChosen = originalIndex === record.optionIndex;
          const isWrongChoice = isChosen && !isBest;
          const cardColor = isBest
            ? 'bg-emerald-50 border-emerald-300'
            : isWrongChoice
              ? 'bg-rose-50 border-rose-300'
              : 'bg-white border-slate-200';
          const statusText = isBest
            ? (isChosen ? '✅ 回答正確' : '✅ 最佳解答')
            : isWrongChoice ? '❌ 你的答案（回答錯誤）' : '';
          const statusColor = isBest ? 'text-emerald-700' : 'text-rose-700';
          return `
                        <div class="rounded-xl border p-3 ${cardColor}">
                          ${statusText ? `<div class="text-xs font-extrabold ${statusColor} mb-2">${statusText}</div>` : ''}
                          <p class="text-xs text-slate-700 leading-relaxed">${['A.', 'B.', 'C.'][optionIndex]} ${personalize(options[originalIndex].text)}</p>
                        </div>
                      `;
        }).join('')}
                  </div>
                </div>
              </section>
            `;
      }).join('')}
        </div>
      `;
      bottom.innerHTML = `
        <button onclick="backToResult()" class="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-xl shadow">
          ← 返回最終結算
        </button>
      `;
      return;
    }

    if (state.view === 'result') {
      subtitle.innerText = '最終結算與主管攻略';
      bottom.classList.remove('hidden');

      let cScore = 0, pScore = 0, fScore = 0;
      state.completedTasks.forEach(id => {
        const t = GAME_DATA.tasks.find(x => x.id === id);
        cScore += t.scores.c;
        pScore += t.scores.p;
        fScore += t.scores.f;
      });


      const hasAllCore = ['A', 'B', 'C', 'D', 'E'].every(
        id => state.completedTasks.includes(id)
      );

      const endingType = getEndingType(cScore, state.rScore);

      const story = ENDING_STORIES[state.manager][endingType];
      const endingStatus = {
        full: '提案結果：通過',
        professional: '提案結果：通過',
        persuasive: '提案結果：有條件通過',
        revision: '提案結果：暫緩通過',
        unprepared: '提案結果：不通過',
        failed: '提案結果：不通過'
      };
      const isGreen = endingType === 'full' || endingType === 'professional' ||
        (state.manager === 'mia' && endingType === 'persuasive');
      const isAmber = endingType === 'revision' ||
        (state.manager === 'david' && endingType === 'persuasive');
      const ending = {
        badge: state.manager === 'mia' && endingType === 'persuasive'
          ? '🟢 ③ 說服通過'
          : ENDING_LABELS[endingType],
        status: endingStatus[endingType],
        bg: isGreen
          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
          : isAmber
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : 'bg-rose-50 border-rose-300 text-rose-900',
        director: story.director,
        managerFeedback: story.managerFeedback,
        systemVerdict: story.systemVerdict
      };

      const mgr = GAME_DATA.managers[state.manager];
      const dims = [
        { name: '提案完整度', score: normalizeAbilityScore(cScore, 84) },
        { name: '主動積極度', score: normalizeAbilityScore(pScore, 80) },
        { name: '執行可行性', score: normalizeAbilityScore(fScore, 90) }
      ];

      main.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <div class="bg-[#0b3152] text-white rounded-2xl p-4 shadow-md">
            <p class="text-[11px] text-sky-200 font-bold mb-3">P&C｜你的第一份 Mini Pods 上市提案成果</p>
            <div class="flex items-center gap-3">
              ${playerAvatar('w-16 h-20')}
              <div class="min-w-0"><p class="font-black text-lg break-words">${escapeHtml(state.playerName)}</p><p class="text-xs text-sky-200">Junior Brand Marketing</p><p class="text-xs text-slate-300 mt-1">新品上市提案・總監審核完成</p></div>
            </div>
          </div>
          <div id="research-status-panel" class="hidden bg-white rounded-xl border border-slate-200 px-3 py-2 text-[11px] text-slate-600">
            <div id="research-send-status"></div>
            <button id="research-retry-btn" onclick="submitResearchRecord()" class="hidden text-sky-700 font-bold mt-2 underline">重試送出</button>
          </div>
          <div class="rounded-2xl p-4 border-2 ${ending.bg} shadow-sm">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-1">週五 14:00 總監會議結果</div>
            <h2 class="text-lg font-black mb-1">${ending.badge}</h2>
            <p class="text-xs font-bold mb-3">${ending.status}</p>
            <p class="text-xs leading-relaxed bg-white/70 p-2.5 rounded-xl mb-2">${ending.director}</p>
            <p class="text-xs leading-relaxed bg-white/70 p-2.5 rounded-xl mb-2">${ending.managerFeedback}</p> 
            <div class="text-xs font-bold leading-relaxed text-slate-800 bg-white/70 p-2.5 rounded-xl mt-2">
              ${ending.systemVerdict}
            </div>
            ${state.demoMode ? `<div class="mt-2 text-[11px] font-bold">【Demo 數據】原始 C：${cScore}/84 分｜標準化 C：${normalizeAbilityScore(cScore, 84)}/100 分｜R：${state.rScore}/10｜結局：${ENDING_LABELS[endingType]}｜核心全滿：${hasAllCore ? '是' : '否'}</div>` : ''}
          </div>

          <div class="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-sm text-slate-800">📊 提案籌備三維度診斷（百分制）</h3>
              ${!hasAllCore ? '<span class="text-[10px] bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full">⚠ 基本提案未完成</span>' : ''}
            </div>
            <div class="space-y-3">
              ${dims.map(d => {
        const r = getRatingLabel(d.score);
        return `
                  <div>
                    <div class="flex justify-between text-xs font-bold mb-1">
                      <span>${d.name}</span>
                      <span>${d.score} 分 <span class="ml-1 px-1.5 py-0.2 rounded border text-[10px] ${r.color}">${r.label}</span></span>
                    </div>
                    <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div class="bg-sky-600 h-full rounded-full" style="width: ${d.score}%"></div>
                    </div>
                  </div>
                `;
      }).join('')}
            </div>
          </div>

          <div class="bg-slate-800 text-white rounded-2xl p-4 shadow-md">
            <div class="text-[11px] text-sky-300 font-bold mb-1">🎭 主管真面目揭曉</div>
            <div class="flex items-center gap-2.5 mb-2">
              <span class="text-3xl">${mgr.avatar}</span>
              <div>
                <div class="font-bold text-sm">${mgr.name}</div>
                <div class="text-xs text-amber-300 font-bold">${mgr.styleLabel}</div>
              </div>
            </div>
            <p class="text-xs text-slate-200 leading-relaxed bg-slate-700/70 p-3 rounded-xl">${mgr.takeaway}</p>
          </div>

          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <button onclick="showAnswerReview()" class="w-full bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 rounded-xl shadow transition">
              來看看你答得怎麼樣🤨?!
            </button>
          </div>
        </div>
      `;

      bottom.innerHTML = `
        <button onclick="resetGame()" class="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-xl text-sm shadow">
          ↻ 重新挑戰（換一位主管試試看）
        </button>
      `;
      updateResearchStatus();
    }
  }


  let logoTapCount = 0;


  function handleLogoTap() {
    logoTapCount++;

    if (logoTapCount >= 3) {
      logoTapCount = 0;

      state.demoMode = !state.demoMode;

      document.getElementById('demo-bar')
        .classList.toggle('hidden', !state.demoMode);

      document.getElementById('demo-badge')
        .classList.toggle('hidden', !state.demoMode);

      render();
    }
  }


  window.setResearchConsent = setResearchConsent;
  window.submitResearchRecord = submitResearchRecord;
  window.openBriefing = openBriefing;
  window.openInstructions = openInstructions;
  window.startFromInstructions = startFromInstructions;
  window.openCover = openCover;
  window.updatePlayerName = updatePlayerName;
  window.confirmEmployee = confirmEmployee;
  window.openCamera = openCamera;
  window.capturePhoto = capturePhoto;
  window.uploadEmployeePhoto = uploadEmployeePhoto;
  window.removeEmployeePhoto = removeEmployeePhoto;
  window.handleLogoTap = handleLogoTap;
  window.showAnswerReview = showAnswerReview;
  window.backToResult = backToResult;
  window.resetGame = resetGame;
  window.demoQuickFill = demoQuickFill;
  window.selectManager = selectManager;
  window.toggleTask = toggleTask;
  window.finishDay = finishDay;
  window.proceedNextDay = proceedNextDay;
  window.chooseOption = chooseOption;
  window.nextCheckpoint = nextCheckpoint;
  window.toggleIntelDrawer = toggleIntelDrawer;

  function init() {
    setupEnvironment();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
