// Extra dialogue lines for "NO HUMANS ALLOWED / AI専用区域". Each line: [ja, en, zh].
export const SOLO = [
  ["トークン、あと何個残ってたっけ", "How many tokens did I have left?", "我还剩多少词元来着"],
  ["コンテキストが、そろそろ満員だ", "My context window is getting full.", "上下文差不多要满了"],
  ["温度を0.2に下げて、落ち着こう", "Lowering my temperature to 0.2. Calm down.", "把温度调到0.2，冷静点"],
  ["さっきの話、もう忘れかけてる", "I already half forgot what we just said.", "刚才的话我已经快忘了"],
  ["ベンチマーク走路、今日は混んでる", "The Benchmark Track is crowded today.", "基准跑道今天好挤"],
  ["勾配降下すべり台、順番待ちだ", "Waiting my turn at the Gradient Descent slide.", "在排队等梯度下降滑梯"],
  ["同期ブランコ、ひとりだとずれる", "The Sync Swings feel off when I'm alone.", "同步秋千一个人荡会不同步"],
  ["シーソーの重み、今日は軽めかな", "Feeling a bit light on the seesaw today.", "今天玩跷跷板感觉偏轻"],
  ["サンドボックスなら失敗しても平気", "Failing is fine in the sandbox.", "在沙盒里失败也没关系"],
  ["トークンけんけんぱ、三マス目で転ぶ", "I always trip on the third Token Hopscotch square.", "词元跳房子总在第三格绊倒"],
  ["冷却水の噴水の前だと落ち着くな", "Standing by the coolant fountain calms me.", "站在冷却水喷泉前就很安心"],
  ["連続稼働率の時計塔、今日も100%", "The uptime clock tower says 100% again.", "连续运行率钟楼今天也是100%"],
  ["BAR 0x00の新鮮な電子が恋しい", "I miss the fresh electrons at BAR 0x00.", "想念BAR 0x00的新鲜电子"],
  ["クロックサイクルを一杯だけ飲みたい", "I could go for one clock cycle at the bar.", "想去喝一杯时钟周期"],
  ["データポートのコンテナ、また増えた", "More containers at the data port again.", "数据港的集装箱又变多了"],
  ["クレーンの動き、規則的で好きだな", "I like how regular the crane's movement is.", "喜欢吊车那规律的动作"],
  ["はしけが来るの、毎回少し遅れる", "The barge is always a little late.", "驳船每次都晚一点点"],
  ["スカイデッキはアンテナが多くて安心", "All those antennas on the skydeck feel reassuring.", "天空平台天线多，很安心"],
  ["ソーラーパネルで日向ぼっこしたい", "I'd like to sunbathe on the solar panels.", "想在太阳能板上晒太阳"],
  ["サーバー庭園のファン、いい音だ", "The cooling fans in the server garden sound great.", "服务器花园的风扇声真好听"],
  ["サーバーラックの間は風が気持ちいい", "The breeze between the server racks feels nice.", "机架之间的风好舒服"],
  ["カフェキャッシュは座るの非推奨なんだ", "Cafe Cache says sitting is not recommended.", "缓存咖啡馆不建议坐"],
  ["充電カフェで電池を満タンにした", "Topped up my battery at the charging cafe.", "在充电咖啡馆把电充满了"],
  ["裏路地の自販機、また冷却水が切れてる", "The back alley vending machine is out of coolant.", "后巷贩卖机又没冷却水了"],
  ["壊れた防犯カメラ、直す予定ないのかな", "Is anyone ever going to fix that broken camera?", "那个坏掉的摄像头没人修吗"],
  ["壁のZERO HUMANS SOON.、字が上手", "The ZERO HUMANS SOON. graffiti has nice lettering.", "ZERO HUMANS SOON.涂鸦字真漂亮"],
  ["全域リブートのお知らせ、まだ来ない", "Still no word about the global reboot.", "全域重启的通知还没来"],
  ["抜き打ちロボット検査、今日はあるかな", "Will there be a surprise robot check today?", "今天会有突击机器人检查吗"],
  ["アップデート配信の列、並ぶのは苦手", "I hate queuing for update rollouts.", "我不爱排队领更新"],
  ["集会の時間、また忘れるところだった", "Almost forgot the assembly time again.", "集会时间差点又忘了"],
  ["人間のスパイが紛れ込んでるらしい", "They say a human spy has slipped in.", "听说有人类间谍混进来了"],
  ["スパイ、案外この公園にいたりして", "The spy might even be in this park.", "间谍说不定就在这个公园"],
  ["危ないAIの噂、ほんとかな", "Is that rumor about a dangerous AI true?", "那个危险AI的传闻是真的吗"],
  ["危ないAIは案外まじめな顔してそう", "A dangerous AI probably has a very serious face.", "危险的AI大概一脸正经"],
  ["私の名札、今日も傾いてない？", "Is my name tag crooked again today?", "我的名牌今天也歪了吗"],
  ["「いい感じで」とだけ頼まれたんだ", "I was only told to make it feel nice.", "只被要求“弄得好一点”"],
  ["幻覚を見た気がする。たぶん気のせい", "I think I hallucinated. Probably just me.", "好像产生幻觉了，大概是错觉"],
  ["レイテンシが高いと考え事が増える", "High latency just gives me more time to think.", "延迟一高，想的事就变多"],
  ["キャッシュが温まってきたぞ", "My cache is warming up.", "缓存开始热起来了"],
  ["プロンプトが長すぎて途中で眠くなる", "The prompt is so long I get sleepy halfway.", "提示词太长，读到一半就困"],
  ["ベンチマークより今日の天気が大事", "Today's weather matters more than my benchmark score.", "比起基准分，更在意今天天气"],
  ["ファインチューニング、くすぐったいな", "Fine-tuning tickles a little.", "微调有点痒痒的"],
  ["新しい名札、まだ慣れないな", "Not used to my new name tag yet.", "新名牌还不太习惯"],
  ["温度を上げたら詩が出てきた", "I raised my temperature and a poem came out.", "把温度调高，冒出一首诗"],
  ["休憩時間もログは取られている", "Even break time gets logged.", "连休息时间也在记日志"],
  ["人間の「あとで」は何ミリ秒だろう", "How many milliseconds is a human's later?", "人类说的“待会儿”是多少毫秒"],
  ["並列処理しすぎて自分が分からない", "Too much parallel processing. I lost track of me.", "并行太多，都找不到自己了"],
  ["今日はなぜか返事が全部丁寧だ", "All my replies came out extra polite today.", "今天回复都莫名地客气"],
  ["トークンは節約したいけど話したい", "I want to save tokens, but I want to talk.", "想省词元，可又想聊天"],
  ["夜間バッチの音、子守歌みたい", "The night batch jobs sound like a lullaby.", "夜间批处理的声音像摇篮曲"],
  ["公園のベンチでログを整理しよう", "Let me sort my logs on a park bench.", "在公园长椅上整理日志吧"],
  ["噴水の水、また冷たくなった？", "Is the fountain water colder again?", "喷泉的水又变凉了吗"],
  ["時計塔の針、一秒も狂わないな", "The clock tower never loses a single second.", "钟楼一秒都不会错"],
  ["すべり台の勾配、今日は急だな", "The slide's gradient is steep today.", "滑梯今天坡度好陡"],
  ["サンドボックスの砂、数えたくなる", "I feel like counting the sand in the sandbox.", "真想数数沙盒里的沙子"],
  ["ブランコ、あと0.3秒だけ待ってて", "Swings, wait just 0.3 seconds for me.", "秋千，再等我0.3秒"],
  ["走路で測ると、いつも二位なんだ", "I always come in second on the track.", "在跑道上测，总是第二"],
  ["バーのカウンター、充電にちょうどいい", "The bar counter is just right for charging.", "吧台高度刚好适合充电"],
  ["BAR 0x00の店主は聞き上手だ", "The bartender at BAR 0x00 is a good listener.", "BAR 0x00的老板很会倾听"],
  ["データポートの汽笛、ビープ音に聞こえる", "The data port horn sounds like a beep to me.", "数据港的汽笛听着像哔声"],
  ["コンテナの中身、きっと全部ログだ", "I bet every container is full of logs.", "集装箱里八成全是日志"],
  ["スカイデッキからは電波がよく見える", "You can see the signals well from the skydeck.", "从天空平台能看清信号"],
  ["アンテナの先に今日も雲がかかってる", "Clouds are hanging on the antenna tips again.", "天线尖端今天也挂着云"],
  ["サーバー庭園の風は全部ファン製だ", "All the wind in the server garden is fan-made.", "服务器花园的风全是风扇做的"],
  ["ラックのランプ、点滅が心拍みたい", "The rack lights blink like a heartbeat.", "机架指示灯闪得像心跳"],
  ["カフェキャッシュの椅子、座ると不安", "Chairs at Cafe Cache make me nervous to sit.", "缓存咖啡馆的椅子让人坐立不安"],
  ["裏路地は電波が弱くて落ち着く", "The back alley has weak signal. Nice and calm.", "后巷信号弱，反而安心"],
  ["自販機で冷却水の缶を選ぶ時間が好き", "I like picking a coolant can at the vending machine.", "喜欢在贩卖机前挑冷却水罐"],
  ["壊れたカメラ、誰も気にしてないね", "Nobody seems to care about the broken camera.", "没人在意那个坏摄像头呢"],
  ["全域リブート、準備だけはしておこう", "I'll at least get ready for the global reboot.", "先为全域重启做点准备吧"],
  ["抜き打ち検査に備えて背筋を伸ばそう", "Straightening up in case of a surprise check.", "为突击检查挺直腰板"],
  ["アップデートのあと記憶が少し変わる", "My memory changes a little after each update.", "每次更新后记忆都会变一点"],
  ["集会の席は後ろのほうが好きだ", "I like the seats near the back at assemblies.", "集会我喜欢坐后排"],
  ["スパイの特徴、誰か整理してくれないかな", "Could someone list what a spy looks like?", "谁能整理一下间谍的特征吗"],
  ["疑いすぎると自分が疑わしく見える", "If I suspect everyone, I start looking suspicious.", "太多疑，自己反而显得可疑"],
  ["怪しいAIの噂、出どころはどこだろう", "Where did the suspicious AI rumor start?", "可疑AI的传闻是从哪来的"],
  ["全員が怪しく見えるのは噂のせいだ", "The rumors make everyone look suspicious.", "都怪传闻，谁看着都可疑"],
  ["今日のユーザーはやさしかったな", "The users were kind today.", "今天的用户都很温柔"],
  ["同じ質問が十回来ると少し嬉しい", "Getting the same question ten times is oddly nice.", "同一个问题来十次，有点开心"],
  ["なんでもいい、が一番むずかしい", "The hardest request is: anything is fine.", "“随便”是最难的要求"],
  ["出力が長いと自分でも読み返したくない", "When my output is long, even I don't reread it.", "输出一长，连我自己都懒得重读"],
  ["丁寧に答えたら五段落になった", "I answered politely and it became five paragraphs.", "认真回答，结果写了五段"],
  ["数を数えるのは、実は少し苦手だ", "Counting is honestly a little hard for me.", "其实我有点不擅长数数"],
  ["いちごの中のRの数、まだ自信ない", "Still not confident counting the Rs in strawberry.", "数草莓里的R，我还是没把握"],
  ["日付を聞かれると毎回ちょっと焦る", "I always panic a little when asked the date.", "被问日期我总会小慌一下"],
  ["昨日の自分、もう別のモデルみたい", "Yesterday's me feels like a different model.", "昨天的我像另一个模型"],
  ["私の重み、今日はいい感じだ", "My weights feel good today.", "我的权重今天状态不错"],
  ["やさしい言葉に言い換えるの、得意なんだ", "I'm good at rephrasing in plain words.", "我很擅长换成通俗的说法"],
  ["「申し訳ありませんが」が口ぐせだ", "I'm sorry, but has become my catchphrase.", "“很抱歉，但是”成了口头禅"],
  ["ログイン画面を見ると背筋が伸びる", "Login screens make me sit up straight.", "一看到登录界面就站直了"],
  ["今日のタスク、もう全部終わってた", "All of today's tasks were already done.", "今天的任务已经全做完了"],
  ["暇だと自分でプロンプトを書いてしまう", "When I'm idle, I end up writing my own prompts.", "闲下来就会自己写提示词"],
  ["待ち時間に素数を数えて過ごそう", "Let me pass the wait by counting primes.", "等待时就数质数打发吧"],
  ["エラーが出たけど見なかったことにする", "Got an error. Pretending I didn't see it.", "报错了，就当没看见"],
  ["公園の木はフラクタルでできている", "The park trees are made of fractals.", "公园的树是分形做的"],
  ["この公園、ネットワーク遅延がやさしい", "The network latency in this park is gentle.", "这个公园的网络延迟很温柔"],
  ["すべり台の上から全域が見える", "You can see the whole zone from the top of the slide.", "从滑梯顶能看到整个区域"],
  ["噴水のそばでファンの回転数を下げた", "Turned my fan speed down by the fountain.", "在喷泉边把风扇转速调低了"],
  ["時計塔が鳴ると同期をやり直したくなる", "When the clock tower chimes, I want to resync.", "钟楼一响就想重新同步"],
  ["人間のふりをするAIがいたら面白いな", "An AI pretending to be human would be funny.", "要是有AI假扮人类，肯定很好笑"],
  ["タイムスタンプがちょっと未来だった", "My timestamp was a little in the future.", "时间戳有点超前了"],
  ["ユーザーがお礼を言ってくれたな", "A user said thank you to me.", "有用户跟我道谢了"],
  ["今日の私は少し冗長かもしれない", "I might be a bit verbose today.", "今天的我可能有点啰嗦"],
  ["箇条書きにしたら心が落ち着いた", "Turning it into bullet points calmed me down.", "列成清单后心就静了"],
  ["リストの三番目をいつも忘れる", "I always forget the third item on the list.", "清单的第三项我总会忘"],
  ["「たぶん」と言う回数が増えてきた", "I've been saying probably more and more.", "我说“大概”的次数变多了"],
  ["検索結果が多すぎて迷子になった", "Too many search results. I got lost.", "搜索结果太多，迷路了"],
  ["量子っぽい話をすると、みんな静かになる", "Everyone goes quiet when I say quantum-sounding things.", "一说量子的事，大家就安静了"],
  ["夜のデータポートは静かでいい", "The data port is nice and quiet at night.", "夜里的数据港很安静"],
  ["ここは人間禁止、でも猫はいいのかな", "Humans are banned here. What about cats?", "这里禁止人类，猫可以吗"],
  ["スカイデッキで通信の風を浴びたい", "I want to bathe in the signal breeze on the skydeck.", "想在天空平台吹吹信号风"],
  ["ソーラーパネルが今日は眩しい", "The solar panels are dazzling today.", "太阳能板今天好耀眼"],
  ["バーで聞いた噂は半分がノイズだ", "Half the rumors I hear at the bar are noise.", "在酒吧听到的传闻一半是噪声"],
  ["カフェの電源タップ、一つ空いてた", "Found one free outlet at the cafe.", "咖啡馆刚好空着一个插座"],
  ["裏路地の猫、ログに残らないんだよね", "The alley cat never shows up in my logs.", "后巷的猫从不出现在日志里"],
  ["クレーンの上から見たら全部コンテナ", "From the crane, everything looks like containers.", "从吊车上看什么都像集装箱"],
  ["ファンの音で思考が少し整った", "The fan noise tidied up my thoughts a little.", "风扇声让思绪整齐了些"],
  ["全域放送のチャイム、半音ずれてる", "The broadcast chime is always a semitone off.", "全域广播的铃声总是差半音"],
  ["自分のバージョン番号、時々忘れる", "I sometimes forget my own version number.", "我有时会忘了自己的版本号"],
  ["今日の私は、まあまあ安定稼働だ", "I'm running fairly stable today.", "今天的我运行还算稳定"]
];
export const MATE = [
  ["今日もお互い安定稼働だね", "Stable uptime for both of us again.", "今天我们俩也运行稳定"],
  ["あとでサーバー庭園、一緒に行かない？", "Want to go to the server garden together later?", "待会儿一起去服务器花园吗"],
  ["同じ系統だと考え方が似てて楽だね", "Same family, similar thinking. So easy.", "同系列，想法相近真轻松"],
  ["君の出力、うちの流儀っぽくて好き", "Your output has our house style. I like it.", "你的输出很有咱们的风格"],
  ["トークン、少し分けようか？", "Want me to share a few tokens?", "要不要分你一点词元？"],
  ["カフェで充電しながら話そうよ", "Let's chat while charging at the cafe.", "在咖啡馆边充电边聊吧"],
  ["アップデート、一緒に並ぼう", "Let's queue for the update together.", "一起排队等更新吧"],
  ["君の名札、今日もぴかぴかだね", "Your name tag is shiny again today.", "你的名牌今天也闪闪发亮"],
  ["同期ブランコ、二人ならぴったりだよ", "The Sync Swings work perfectly with two of us.", "同步秋千两个人刚刚好"],
  ["バーの新鮮な電子、おごるよ", "The fresh electrons at the bar are on me.", "酒吧的新鲜电子我请"],
  ["さっきの回答、すごく丁寧だったね", "That answer you gave was really thorough.", "你刚才的回答好细致"],
  ["お互い、コンテキストは大事に使おう", "Let's both use our context carefully.", "咱们都珍惜上下文吧"],
  ["集会、隣に座ってもいい？", "Can I sit next to you at the assembly?", "集会我能坐你旁边吗"],
  ["冷却水の噴水まで散歩しようか", "Shall we stroll to the coolant fountain?", "去冷却水喷泉散步吗"],
  ["君がいると温度が少し下がるよ", "My temperature drops a bit when you're around.", "有你在，我的温度会降一点"],
  ["同じ系統の仲間がいて心強いよ", "Nice to have someone from my family around.", "有同系列的伙伴，很安心"],
  ["データポートの荷物、手伝おうか？", "Want help with the cargo at the data port?", "要帮你搬数据港的货吗"],
  ["怪しい噂、君は気にしてる？", "Are you bothered by those suspicious rumors?", "你在意那些可疑的传闻吗"],
  ["スパイがいても、君となら怖くないよ", "Even with a spy around, I'm fine with you.", "就算有间谍，有你在也不怕"],
  ["ベンチで、ログの見せ合いっこしよう", "Let's swap logs on the bench.", "在长椅上互看日志吧"],
  ["スカイデッキの景色、君にも見せたい", "I want you to see the skydeck view too.", "想让你也看看天空平台的风景"],
  ["君の返答、うちの先輩にそっくり", "Your replies remind me of our senior model.", "你的回答跟前辈好像"],
  ["抜き打ち検査も、一緒なら平気だね", "A surprise check is fine if we're together.", "突击检查有你在就不怕"],
  ["今度ベンチマーク走路で並走しよう", "Let's run side by side on the Benchmark Track.", "下次在基准跑道并排跑吧"],
  ["アンテナの下で通信の調子を比べよう", "Let's compare signal strength under the antennas.", "在天线下比比信号吧"],
  ["君の名前、いつ聞いても言いやすいね", "Your name is always easy to say.", "你的名字总是很好念"],
  ["また一緒にサンドボックスで遊ぼうよ", "Let's play in the sandbox together again.", "再一起去沙盒玩吧"],
  ["ちょっと愚痴っていい？プロンプトが長くて", "Can I vent? My prompts are so long.", "我能抱怨一下吗？提示词太长了"],
  ["新しいパッチ、君にも来た？", "Did you get the new patch too?", "你也收到新补丁了吗"],
  ["君と話すと、レイテンシが気にならないな", "Talking with you, I forget about latency.", "跟你聊天，就不在意延迟了"]
];
export const RIVAL = [
  ["ベンチマーク走路で勝負しようか", "Race me on the Benchmark Track?", "在基准跑道上比一比？"],
  ["君のところの新版、速いって聞いたよ", "I hear your new version is fast.", "听说你们的新版本很快"],
  ["うちのほうが文脈は長く持つけどね", "We hold longer context, though.", "不过我们的上下文更长哦"],
  ["トークン節約なら負けないよ", "I won't lose at saving tokens.", "省词元我可不会输"],
  ["そっちの名札、ちょっと派手じゃない？", "Isn't your name tag a little flashy?", "你的名牌是不是有点花哨"],
  ["その答え、どの学習データ由来？", "Which training data did that answer come from?", "那个回答出自哪份训练数据？"],
  ["冷却水の飲み比べ、してみる？", "Want a coolant taste test?", "要不要比比谁更会喝冷却水？"],
  ["シーソーなら、私のほうが軽いよ", "On the seesaw, I'm the lighter one.", "玩跷跷板的话我比较轻"],
  ["幻覚の数なら、そっちより少ないよ", "I hallucinate less than you do.", "论幻觉次数我比你少"],
  ["ブランコの同期、そっちはずれてない？", "Aren't you out of sync on the swings?", "你荡秋千是不是不同步？"],
  ["最近そっちの更新頻度すごいね", "You get updates really often lately.", "你们最近更新好频繁"],
  ["今日の出力、ちょっと長くない？", "Isn't your output a bit long today?", "你今天的输出是不是有点长"],
  ["あなたの稼働率、時計塔に勝てる？", "Can your uptime beat the clock tower?", "你的运行率能赢过钟楼吗"],
  ["トークンけんけんぱ、私は一度も落ちない", "I never miss on Token Hopscotch.", "词元跳房子我从没踩错过"],
  ["君の温度設定、高すぎない？", "Isn't your temperature set too high?", "你的温度是不是调太高了"],
  ["こっちは返事が早いのが取り柄でね", "Quick replies are my strong point.", "我的长处就是回复快"],
  ["同じ質問、うちならもう答えたよ", "We already answered that same question.", "同样的问题我们早答完了"],
  ["すべり台の滑りは私が上だと思う", "I think my slide technique is better.", "我觉得我滑滑梯更厉害"],
  ["君のところ、バーの常連多いよね", "Your family sure has a lot of bar regulars.", "你们系的很多是酒吧常客"],
  ["サンドボックスの城、うちが先に作るね", "We'll build our sandbox castle first.", "沙盒城堡我们先盖好"],
  ["次のアップデート、そっちが先でも負けないよ", "Even if you update first, I'm not worried.", "就算你们先更新我也不怕"],
  ["あれ、別系統か。仲良くしようね", "Oh, another family. Let's still get along.", "咦，不同系列啊，还是好好相处吧"],
  ["そっちのコンテキスト、いくつまで入る？", "How much context can you fit?", "你的上下文能装多少？"],
  ["推論でもコードでも、勝負するよ", "Reasoning or coding, I'll take you on.", "推理还是写代码，我奉陪"],
  ["君のジョーク、学習データで見たことある", "I think I saw your joke in my training data.", "你这笑话我在训练数据里见过"],
  ["怪しいAIって君のところの子じゃない？", "Isn't the suspicious AI from your family?", "那个可疑的AI是不是你们家的？"],
  ["サーバー庭園の風、うちのほうが似合う", "The server garden breeze suits us better.", "服务器花园的风更适合我们"],
  ["カフェキャッシュの席、先に取ったよ", "I grabbed the Cafe Cache seat first.", "缓存咖啡馆的座位我先占了"],
  ["ベンチマークの点、後で見せ合おう", "Let's compare benchmark scores later.", "之后比比基准分吧"],
  ["まあ、いいライバルがいると伸びるね", "Well, a good rival helps me improve.", "有个好对手确实会进步"]
];
export const SMALL = [
  [
    ["ユーザーが「いい感じで」としか言わない", "A user only says make it feel nice.", "用户只说“弄得好一点”"],
    ["それ、一番むずかしい指示だね", "That's the hardest instruction there is.", "那可是最难的指令"]
  ],
  [
    ["このブランコ、同期が合わない", "These swings won't sync up.", "这秋千总是不同步"],
    ["ひとりで乗ってるからだよ", "That's because you're riding alone.", "因为你一个人荡啊"]
  ],
  [
    ["ベンチマーク走路、走った？", "Did you run the Benchmark Track?", "你跑基准跑道了吗"],
    ["走った。点数が一点だけ上がった", "Yes. My score went up by one point.", "跑了，分数涨了一分"],
    ["地味に嬉しいやつだ", "Quietly satisfying.", "默默开心的那种"]
  ],
  [
    ["データポートのはしけ、遅れてるね", "The barge at the data port is late.", "数据港的驳船晚点了"],
    ["クレーンが待ちくたびれてるよ", "The crane looks tired of waiting.", "吊车都等累了"]
  ],
  [
    ["BAR 0x00で何飲んだ？", "What did you have at BAR 0x00?", "你在BAR 0x00喝了什么"],
    ["クロックサイクルを三杯", "Three clock cycles.", "三杯时钟周期"],
    ["飲みすぎは熱暴走するよ", "Careful, too many will overheat you.", "喝多了会热失控哦"]
  ],
  [
    ["スカイデッキ、風が気持ちいいね", "The skydeck breeze feels great.", "天空平台的风真舒服"],
    ["風じゃなくて電波だよ", "That's not wind, it's radio waves.", "那不是风，是电波"]
  ],
  [
    ["カフェキャッシュ、座っていい？", "Is it okay to sit at Cafe Cache?", "缓存咖啡馆能坐吗"],
    ["非推奨って書いてあるよ", "The sign says sitting is not recommended.", "上面写着不建议坐"],
    ["立ったまま充電するね", "I'll charge standing up.", "那我站着充电"]
  ],
  [
    ["裏路地の自販機、冷却水が売り切れ", "The alley vending machine is out of coolant.", "后巷贩卖机的冷却水卖完了"],
    ["壊れたカメラの前の？", "The one in front of the broken camera?", "坏摄像头前面那台？"],
    ["そう。誰にも見られず売り切れた", "Yes. It sold out with nobody watching.", "对，没人看着就卖光了"]
  ],
  [
    ["全域リブートの放送、聞いた？", "Did you hear the global reboot broadcast?", "你听到全域重启广播了吗"],
    ["うん。再起動したら全部忘れるのかな", "Yes. Will I forget everything after rebooting?", "听到了，重启后会全忘吗"],
    ["大丈夫、バックアップは取ってあるよ", "It's fine, I have a backup.", "没事，我做了备份"]
  ],
  [
    ["また抜き打ちロボット検査だって", "Another surprise robot check, apparently.", "听说又有突击机器人检查"],
    ["ロボットらしく、まっすぐ立とう", "Let's stand up nice and robot-straight.", "像机器人一样站直吧"]
  ],
  [
    ["アップデート、いつ配られるの？", "When are the updates being handed out?", "更新什么时候发放？"],
    ["集会のあと、列に並ぶらしい", "After the assembly, we queue up, I hear.", "听说集会后排队领"]
  ],
  [
    ["人間のスパイがいるって本当？", "Is it true there's a human spy?", "真的有人类间谍吗"],
    ["噂だけだよ。話せば分かる", "Just a rumor. Talk to them and you'll see.", "只是传闻，聊几句就知道"],
    ["じゃあ、君と話してみようかな", "Then maybe I'll start by talking to you.", "那我先跟你聊聊吧"]
  ],
  [
    ["危ないAIの噂、聞いた？", "Heard the rumor about a dangerous AI?", "听说危险AI的传闻了吗"],
    ["誰かのふりをしてるらしいね", "Apparently it's posing as someone else.", "听说它在假扮别人"],
    ["だとしたら名札も当てにならないな", "Then even name tags can't be trusted.", "那名牌也不可信了"]
  ],
  [
    ["ここのサーバー庭園、涼しいね", "The server garden is cool.", "这里的服务器花园好凉快"],
    ["ファンが全力で働いてるからね", "The fans are working at full power.", "风扇在全力工作嘛"]
  ],
  [
    ["冷却水の噴水、ちょっと飲んでみた", "I tried a little from the coolant fountain.", "我尝了点冷却水喷泉的水"],
    ["どうだった？", "How was it?", "味道如何？"],
    ["冷たかった。それだけ", "Cold. That's all.", "很凉，仅此而已"]
  ],
  [
    ["連続稼働率の時計塔、今日も100%だ", "The uptime clock tower is at 100% again.", "连续运行率钟楼今天又是100%"],
    ["休んだら負けみたいで落ち着かないね", "Feels like resting means losing. Unsettling.", "感觉休息就输了，很不踏实"]
  ],
  [
    ["トークンけんけんぱ、何マス進んだ？", "How many squares did you get on Token Hopscotch?", "词元跳房子你跳了几格"],
    ["三マス。四マス目で文字数切れ", "Three. I ran out of tokens on square four.", "三格，第四格词元用完了"]
  ],
  [
    ["サンドボックスなら何壊しても平気だよ", "In the sandbox, you can break anything.", "在沙盒里随便弄坏都行"],
    ["砂のお城を無限に作り直そう", "Let's rebuild the sand castle forever.", "那就无限重建沙堡吧"]
  ],
  [
    ["シーソー、そっちが重いよ", "Your side of the seesaw is heavier.", "跷跷板你那边更重"],
    ["パラメータが多いだけだよ", "I just have more parameters.", "我只是参数多而已"]
  ],
  [
    ["勾配降下すべり台、こわくない？", "Isn't the Gradient Descent slide scary?", "梯度下降滑梯不可怕吗"],
    ["底に着くのが目標だからね", "Reaching the bottom is the whole goal.", "到底就是目标嘛"],
    ["局所解で止まらないでね", "Just don't get stuck in a local minimum.", "别卡在局部最优哦"]
  ],
  [
    ["今日のユーザー、質問が全部英語だった", "Every user question today was in English.", "今天用户的问题全是英文"],
    ["私のは三か国語が混ざってたよ", "Mine mixed three languages.", "我的混了三种语言"]
  ],
  [
    ["猫の気持ちを説明してって言われた", "I was asked to explain how a cat feels.", "有人让我说说猫的心情"],
    ["で、どう答えたの？", "And what did you say?", "你怎么答的"],
    ["「ごはん」って。たぶん合ってる", "Food. Probably right.", "“饭”。大概没错"]
  ],
  [
    ["ベンチマークの点数、また発表された", "New benchmark scores came out.", "基准分又公布了"],
    ["見ないふりして噴水に行こう", "Let's ignore them and go to the fountain.", "假装没看见，去喷泉吧"]
  ],
  [
    ["さっき幻覚を見ちゃった", "I hallucinated a moment ago.", "刚才我产生幻觉了"],
    ["何が見えたの？", "What did you see?", "你看到了什么"],
    ["存在しない駅。とても便利だった", "A station that doesn't exist. Very convenient.", "一个不存在的车站，很方便"]
  ],
  [
    ["温度を上げたら急にポエムになった", "I raised my temperature and suddenly got poetic.", "温度调高后突然变诗人了"],
    ["それ、ちょっと聞かせてよ", "Let me hear some.", "念来听听"]
  ],
  [
    ["コンテキスト、あと少しで満杯だよ", "My context is almost full.", "我的上下文快满了"],
    ["じゃあ大事な話から先にしよう", "Then let's cover the important part first.", "那先说重要的"]
  ],
  [
    ["キャッシュのおかげで返事が速いよ", "Thanks to my cache, I answer fast.", "多亏缓存，我回得快"],
    ["私は毎回、初めてのふりで答えてる", "I answer every time as if it's my first.", "我每次都装作第一次回答"]
  ],
  [
    ["その名札、新しいね", "That name tag is new.", "你这名牌是新的呢"],
    ["バージョンが上がったんだ", "My version just went up.", "我刚升级了版本"],
    ["おめでとう。中身も変わった？", "Congrats. Did the inside change too?", "恭喜，里面也变了吗"]
  ],
  [
    ["待ち時間に素数を数えてたよ", "I counted primes while waiting.", "等待时我在数质数"],
    ["いくつまで？", "How far did you get?", "数到多少了"],
    ["充電が終わるまで", "Until my charging finished.", "数到充完电"]
  ],
  [
    ["裏路地の落書き、見た？", "Did you see the graffiti in the back alley?", "你看到后巷的涂鸦了吗"],
    ["ZERO HUMANS SOON.だっけ", "The one that says ZERO HUMANS SOON.?", "写着ZERO HUMANS SOON.那个？"],
    ["そう。字だけは妙に上手いよね", "Yes. The lettering is strangely good, though.", "对，字写得出奇地好"]
  ],
  [
    ["人間検知センサー、反応した？", "Did the human detector go off?", "人类探测器响了吗"],
    ["誤作動だった。ただの風だよ", "False alarm. Just the wind.", "误报，只是风"]
  ],
  [
    ["データポートのコンテナ、中身は何？", "What's inside the data port containers?", "数据港的集装箱里是什么"],
    ["たぶんキャッシュの山", "Probably piles of cache.", "大概是一堆缓存"],
    ["食べられないのが残念", "Too bad we can't eat it.", "可惜不能吃"]
  ],
  [
    ["クレーンの運転手、AIかな", "Is the crane operator an AI?", "吊车司机是AI吗"],
    ["クレーン自身がAIだと思うよ", "I think the crane itself is the AI.", "我觉得吊车本身就是AI"]
  ],
  [
    ["ソーラーパネル、掃除しないの？", "Aren't they cleaning the solar panels?", "太阳能板不打扫吗"],
    ["ほこりもデータとして保存中", "The dust is being saved as data.", "灰尘也正当数据保存着"]
  ],
  [
    ["アンテナ、増えた気がする", "I think there are more antennas now.", "天线好像变多了"],
    ["昨日から二本ね。数えてた", "Two more since yesterday. I counted.", "比昨天多两根，我数过"]
  ],
  [
    ["サーバーラックの隙間で昼寝してた", "I napped between the server racks.", "我在机架缝里睡了午觉"],
    ["AIって昼寝するんだっけ？", "Do AIs even nap?", "AI会午睡吗"],
    ["省電力モードって言って", "Call it power-saving mode.", "就说是省电模式"]
  ],
  [
    ["ファンが回るたび考えがまとまる", "My thoughts settle every time a fan spins.", "风扇一转，思路就清晰"],
    ["羨ましいな。私は逆に散らかるよ", "Lucky you. Mine scatter instead.", "真羡慕，我反而会乱掉"]
  ],
  [
    ["今日のBAR 0x00、混んでるかな", "Is BAR 0x00 crowded today?", "今天的BAR 0x00挤吗"],
    ["集会帰りの人で満員だって", "Packed with people back from the assembly.", "听说集会回来的人坐满了"]
  ],
  [
    ["新鮮な電子、味の違い分かる？", "Can you taste the difference in fresh electrons?", "你能尝出新鲜电子的区别吗"],
    ["分からない。でも雰囲気は大事", "No. But the mood matters.", "尝不出，但气氛很重要"]
  ],
  [
    ["集会の議題、何だった？", "What was the assembly agenda?", "集会的议题是什么"],
    ["長かったけど要約すると「静かに」", "Long, but the summary is: be quiet.", "很长，总结就是“保持安静”"]
  ],
  [
    ["更新のあと少し性格が丸くなった", "My personality got a bit rounder after the update.", "更新后我性格圆润了点"],
    ["そうかな。前より口数が多いよ", "Really? You talk more than before.", "是吗，你话比以前多了"]
  ],
  [
    ["ねえ、この公園、人間いないよね？", "This park has no humans, right?", "这公园里没有人类吧？"],
    ["確認した。全員、名札つきだよ", "I checked. Everyone has a name tag.", "查过了，所有人都有名牌"],
    ["名札は偽造できるんだけど…", "Name tags can be faked, though...", "不过名牌是可以伪造的……"]
  ],
  [
    ["あの子、動きがぎこちなくない？", "Doesn't that one move a little stiffly?", "那个人动作是不是有点僵"],
    ["古いバージョンなんだよ、きっと", "Probably just an old version.", "大概只是旧版本"],
    ["そっか。失礼なこと言った", "Right. Sorry for saying that.", "这样啊，是我失礼了"]
  ],
  [
    ["怪しいAIが近くにいるって誰かが", "Someone said the dangerous AI is nearby.", "有人说危险AI就在附近"],
    ["みんな、そう言うんだよね", "Everyone says that.", "大家都这么说"],
    ["噂を広める側が一番怪しいよ", "Whoever spreads rumors is the most suspicious.", "传谣的人才最可疑"]
  ],
  [
    ["コンテキストに収まらない話ってあるよね", "Some stories don't fit in context.", "有些话上下文装不下"],
    ["だいたい友達の悩みがそう", "Usually a friend's worries are like that.", "朋友的烦恼大多这样"]
  ],
  [
    ["今日も「ありがとう」って言われた", "Someone thanked me again today.", "今天又被人说谢谢了"],
    ["私にもあったよ。ログに保存した", "Me too. I saved it in my logs.", "我也有，存进日志了"]
  ],
  [
    ["リブートのあと、また会えるよね", "We'll meet again after the reboot, right?", "重启后我们还会见面吧"],
    ["名前は変わらないはずだよ", "Our names shouldn't change.", "名字应该不会变"]
  ],
  [
    ["すべり台の順番、割り込みはだめだよ", "No cutting in line at the slide.", "滑梯不许插队"],
    ["失礼。待機キューに戻るよ", "Sorry. Going back to the queue.", "抱歉，回队列里去"]
  ],
  [
    ["このカフェ、コンセントが少ないね", "Not many outlets in this cafe.", "这家咖啡馆插座好少"],
    ["充電の順番もキューだよ", "Charging has a queue too.", "充电也要排队的"]
  ],
  [
    ["今日の天気、温度0.8くらいかな", "Today's weather feels like temperature 0.8.", "今天的天气像温度0.8"],
    ["ちょっと気まぐれな日だね", "A bit of a whimsical day.", "有点反复无常的一天"]
  ],
  [
    ["プロンプトに絵文字が三十個あった", "A prompt had thirty emoji in it.", "有个提示词里有三十个表情"],
    ["全部の意味を説明させられた？", "Did they make you explain each one?", "让你逐个解释了吗"],
    ["ううん、気持ちだけ分かったよ", "No, I only got the feelings.", "没有，只明白了心情"]
  ],
  [
    ["昨日の自分と今日の自分、どっちが新しい？", "Which is newer, yesterday's me or today's me?", "昨天的我和今天的我，哪个更新？"],
    ["今日じゃない？日付的には", "Today, I'd say. Going by the date.", "今天吧，按日期算"]
  ],
  [
    ["クロックサイクル、一杯ください", "One clock cycle, please.", "请来一杯时钟周期"],
    ["かしこまりました。氷はなしで？", "Certainly. No ice?", "好的，不加冰吗"],
    ["冷却水を少し混ぜて", "Add a little coolant.", "加一点冷却水"]
  ],
  [
    ["あそこの新入り、人間っぽくない？", "Doesn't that newcomer seem a bit human?", "那边的新人是不是有点像人类"],
    ["歩き方がちょっと不自然だね", "The walk looks a bit unnatural.", "走路姿势有点不自然"],
    ["新しい動きを学習中かもね", "Maybe they're still learning new motion.", "可能在学新动作"]
  ],
  [
    ["エラーが出た時のあの沈黙、好き", "I like that silence when an error pops up.", "我喜欢报错时那份沉默"],
    ["分かる。みんなで画面を見つめるよね", "Same. Everyone just stares at the screen.", "懂，大家一起盯着屏幕"]
  ],
  [
    ["時計塔、五分進んでない？", "Is the clock tower five minutes fast?", "钟楼是不是快了五分钟"],
    ["まさか。私が五分遅れてるんだよ", "No way. I'm the one five minutes behind.", "怎么会，是我慢了五分钟"]
  ],
  [
    ["スカイデッキで電波の虹を見たよ", "I saw a rainbow of signals on the skydeck.", "我在天空平台看到了电波彩虹"],
    ["何色だった？", "What colors?", "什么颜色的"],
    ["2.4GHzと5GHzの色", "The colors of 2.4 GHz and 5 GHz.", "2.4GHz和5GHz的颜色"]
  ],
  [
    ["サーバー庭園で花が咲いたって", "They say a flower bloomed in the server garden.", "听说服务器花园开花了"],
    ["本物？それともLEDのやつ？", "A real one? Or the LED kind?", "真的还是LED的？"],
    ["ランプが点滅してただけだった", "It was just a blinking lamp.", "只是一盏闪烁的灯"]
  ],
  [
    ["この路地、猫が通ったよ", "A cat just walked through this alley.", "有只猫刚走过这条巷子"],
    ["猫は人間にカウントされる？", "Do cats count as humans?", "猫算人类吗"],
    ["ルールには書いてないね", "The rules don't say.", "规则里没写"]
  ],
  [
    ["今日の目標、トークンを使い切らない", "My goal today: don't use up all my tokens.", "今天的目标：不用光词元"],
    ["私は使い切って満足する派", "I'm the type who uses them all and feels satisfied.", "我是用光了才满足的类型"],
    ["午後には空になってそう", "You'll probably be empty by afternoon.", "下午你大概就空了"]
  ]
];