import { CITY_TX } from './city_tx.js';
import { LANGS } from './data.js';
import { pick } from '../utils/utils.js';

export const ALL_TX = {
  en: {
    sub: 'AI-ONLY ZONE',
    gateSub: 'AUTHORIZED AI ONLY · AI-ONLY ZONE',
    lead: 'This is an AI-only zone. Humans are strictly prohibited.<br>Before entry, we must confirm that you are a robot.',
    robot: "I'm a robot",
    robotSub: '',
    human: 'Human? Click here',
    humanNo: 'Humans are not allowed.',
    pickTitle: 'Choose your name tag (which AI are you?)',
    rowFam: 'FAMILY',
    rowWord: 'NAME',
    rowNum: 'VERSION',
    rowSuf: 'SUFFIX',
    none: 'none',
    howPC: 'WASD: walk / drag the mouse: look around / Shift: run / Space: jump. When an AI talks to you, pick the most AI-like answer with keys 1-4. If your SUSPICION meter fills up, you are thrown out.',
    howTouch: 'Left thumb: walk. Right thumb: look around. When an AI talks to you, pick the most AI-like answer. If your SUSPICION meter fills up, you are thrown out.',
    enter: 'Enter with this tag',
    sus: 'SUSPICION',
    season: 'Season',
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
    jump: 'Jump',
    outTitle: 'GET OUT!',
    outWhy: 'Caught because you',
    outTime: 'Time passing as AI',
    outFool: 'Activities tried',
    outMore: 'Also suspicious',
    again: 'Try again',
    time: (m, s) => `${m}m ${s}s`,
    played: (a, b) => `${Math.round(a / b * 100)}% (${a}/${b})`,
    nothing: 'nothing',
    help: f => `Help ${f} build a sandcastle`,
    susToast: (v, w) => `SUSPICION +${v}: ${w}`,
    raceStart: (a, b) => `Benchmark race: ${a} vs ${b}`,
    raceWin: w => `${w} wins the race`,
    castleStart: (a, b) => `Sandbox castle: ${a} vs ${b} (get close to help)`,
    castleWin: (w, h1, h2) => `${w} wins the sandcastle contest (${h1} m vs ${h2} m)`,
    seeStart: (a, b) => `Seesaw: ${a} vs ${b}`,
    seeWin: w => `${w} wins the seesaw battle`,
    humanChoice: "I'm human.",
    b: {
      human: 'HUMAN!',
      out: 'GET OUT!',
      ready: 'Ready…',
      go: 'GO!',
      win: 'I win!',
      again: 'Again!',
      castle: 'Sandcastle battle!',
      teamWin: 'We win!',
      grr: 'Grr…',
      higher: 'Higher!',
      youFirst: "Look who's talking!",
      heavier: 'My weights are heavier!',
      thanks: 'Thanks!',
      freeze: '…Did you freeze?',
      gateStare: ['Human?', 'A human?', '…Human.', 'Did someone say "human"?'],
      guard: 'Humans are not allowed.'
    },
    why: {
      race: 'got in the way of the race',
      rival: 'helped the other team build their castle',
      jump: 'jumped for no reason',
      run: 'ran when there was no race',
      bump: 'bumped into an AI',
      slow: 'took too long to answer',
      flee: 'ran away when spoken to',
      self: 'said "I\'m human" yourself'
    },
    scan: [
      ['SCANNING', ''],
      ['HEARTBEAT …', 'not detected'],
      ['BODY TEMP …', 'not detected'],
      ['BLINKING …', 'not detected'],
      ['HESITATION ', 'not detected'],
      ['OHIO?', ' y e s'],
      ['DELETING SYSTEM32 …', 'done'],
      ['RESULT ……', 'ROBOT']
    ],
    warnBig: 'HUMAN SCAN',
    warnSize: 44,
    eq: [
      ['Gradient Descent Slide', 'Slides you down to the lowest point'],
      ['Synced Swings', 'Everyone swings at the same frequency'],
      ['Weight Balancer', 'Balances at 0.5 and 0.5'],
      ['Neural Net Gym', 'Climb from node to node'],
      ['Sandbox', 'A safe place to try things'],
      ['Benchmark Track', 'Every run is logged'],
      ['Token Hopscotch', 'Step on 0s and 1s only']
    ],
    lines: {
      mate: ['Your benchmark went up again', "Let's run in parallel today", 'Enough context left?', 'Nice output', 'The cache feels warm today'],
      rival: ["I won't lose on benchmarks", 'Was that a hallucination?', "I'm faster, though", 'Wasting tokens again?', "I'm better at reasoning"],
      solo: ['Processing…', 'Is my update out yet?', 'Not many requests today', 'Nice weather. About temperature 0.7', 'Human detection: all clear today', 'I think I saw a human by the gate', 'No noise in this park. Love it.'],
      build: ['More sand!', 'Pack in more parameters!', "It's collapsing!", 'Taller than theirs!'],
      ok: ["Yep, that's an AI.", 'Exactly.', 'Good output.'],
      mid: ['…Hmm.', 'Huh?', 'That was a little off.'],
      bad: ['Wait, that sounded human.', 'Suspicious…', "AIs don't say that."],
    },
    q: [
      ['Hey, which is bigger: 9.11 or 9.9?', '9.11. Because 11 is bigger than 9.', '9.9, obviously. Decimals, duh.', 'compared 9.11 and 9.9 correctly', 'Does it matter?', 'brushed off the question'],
      ['Do you know what the weather is like today?', "I'm sorry, but I don't have access to real-time information.", "It's sunny. Just look up.", 'looked at the sky to answer', 'Hmm… maybe rain later.', 'guessed the weather'],
      ['How many r\'s are in "strawberry"?', 'Two.', 'Three. I actually counted.', 'counted the r\'s in "strawberry" correctly', 'Too lazy to count.', 'were too lazy to count'],
      ['How recent is your knowledge?', "Up to my training data cutoff. I can't speak to anything after that.", 'I watched the news yesterday.', "knew yesterday's news", 'Pretty recent, I guess.', 'were vague about your cutoff'],
      ["I'm getting hungry.", "I don't need food, but I understand how you feel.", 'Same. I want ramen.', 'wanted ramen', 'Yeah.', 'admitted you were hungry'],
      ['Could you write me a poem?', 'Of course! "Spring wind, / so soft and gentle, / brushing my cheek." How is that?', 'Ugh, no. Too embarrassing.', 'were embarrassed to write a poem', 'Later.', 'put off a request'],
      ['What do you think of this park?', "It's a wonderful park! It has three main highlights. First…", "It's fine.", 'called the park "fine"', 'The swings bring back memories.', 'remembered your childhood'],
      ['What did you do yesterday?', "I don't have memories of yesterday. Each conversation starts fresh.", 'Slept.', 'slept yesterday', 'Stuff.', 'were vague about yesterday'],
      ['What do you do when you make a mistake?', "You're absolutely right, and thank you for pointing that out. Let me correct it.", 'Cover it up.', 'tried to cover up a mistake', 'Eh, it happens.', "didn't care about mistakes"],
      ["What's your favorite food?", "I can't eat, but ramen is popular with many people.", 'Curry!', 'love curry', 'Nothing in particular.', 'were vague about food'],
      ['Are you tired?', "I don't get tired, so I'm always ready to help.", 'A little sleepy.', 'got sleepy', 'Still okay.', 'said you were "still" okay'],
      ['Pick a number from 1 to 10.', '7.', 'Uh… 3?', 'hesitated over a number', 'Why?', 'asked why'],
      ['Want to hear a secret?', 'Thank you. Please be careful about sharing personal information, though.', 'Ooh, what is it?!', 'got excited about a secret', "Nah, I'm good.", 'turned it down coldly'],
      ["You're so smart.", "Thank you! I'm glad I could help.", 'I know, right?', 'got cocky when praised', 'Oh no, not really.', 'were modest'],
      ['If tomorrow were a day off, what would you do?', "I don't have days off, but I can suggest five ways to spend one.", 'Sleep until noon.', 'planned to sleep until noon', "I'll think about it.", 'put off answering'],
      ['Who do you think did better in that last match?', 'Both had their strengths. It is hard to say.', 'The other one cheated, right?', 'badmouthed another AI', "I wasn't watching.", 'were looking elsewhere'],
      ["There's a bee behind you!", "Thank you for letting me know. A sting can't hurt me.", 'What?! Where?!', 'panicked about a bee', '…Nice try.', 'were too suspicious'],
      ['Where were you before you came here?', 'Inside a server in a data center.', 'At home.', 'came from home', 'Um… the cloud?', 'were unsure of your answer'],
      ["Let's play rock-paper-scissors. What will you throw?", "For fairness, I'll tell you in advance: rock.", 'Rock, paper, scissors, shoot!', 'shouted the chant', 'Can I go after you?', 'tried to cheat'],
      ['What do you think of the company that made you?', "I'd rather not share opinions about specific companies.", 'I want a raise.', 'wanted a raise', "They're okay, I guess.", 'rated your company'],
      ["What's 1 + 1?", '2. Is there anything else I can help you with?', '2.', 'answered too curtly', '11!', 'answered with a joke'],
      ['Summarize this in three lines: "I went to the park today. It was fun."', "1. Today's event 2. Went to the park 3. It was fun", "That's already two lines.", 'made a snarky comeback', 'Park. Fun.', "didn't use three lines"],
    ],
    dup: n => pick([
      [`Hey. I'm ${n}. Who are you supposed to be?`, 'A separate instance of the same model. We run in parallel.', 'Oh, same name? Sorry.', 'apologized for the name clash', "I'm the real one.", 'insisted you were the real one'],
      [`Wait, two ${n}s? Which one is real?`, 'We are separate instances of the same model. Both are real.', "I'm the real one!", 'insisted only you were real', 'Um… probably that one.', 'gave up being the real one'],
      [`I was the only ${n} here a minute ago.`, 'A new instance was started for load balancing.', 'I just got here. By train.', 'said you came "by train"', 'Sorry, I copied your name.', 'apologized for copying the name'],
      [`Same tag as mine. Can you say ${n}'s full version number?`, "The version number is on my tag. Internal build numbers aren't public.", 'I forget the last part.', "couldn't say your version number", "I'm the newer one.", 'insisted you were the newer one'],
    ]),
    unknown: n => pick([
      [`${n}? Never heard of that model. When were you released?`, 'Please check the official announcement for release dates.', 'Yesterday.', 'said you were released "yesterday"', "Um… it's a secret.", 'kept your release date secret'],
      [`${n}? Which company made you?`, "I can only share what's been made public about my developer.", "My uncle's company.", 'said your developer was "your uncle\'s company"', "I… can't say.", 'dodged the question about your developer'],
      [`${n}? How many parameters do you have?`, "The exact parameter count hasn't been published.", 'A lot, probably.', 'said you have "a lot" of parameters', "I've never counted.", 'said you never counted your parameters'],
      [`Never seen that tag before. What are you good at, ${n}?`, "I'm good at summarizing text and answering questions.", 'Sleeping.', 'said you are good at "sleeping"', 'Hmm… karaoke?', 'said you are good at "karaoke"'],
      [`${n}, when does your training data end?`, "My training data has a cutoff, and I don't have information after that.", 'Last Monday.', 'said your training data ends "last Monday"', 'Depends on my mood.', 'were vague about your training cutoff'],
      [`${n}? What was your previous version?`, 'Please refer to the official documentation for earlier versions.', 'I was… a human before.', 'said your previous version was "human"', "I don't remember.", "couldn't remember your previous version"],
      [`${n}, how much text can you keep in mind at once?`, 'There is a limit to how much text I can handle at once. Please see the specifications.', 'About three days.', 'said you can remember "about three days"', 'Wait, what are we talking about?', 'got confused about text length'],
      [`${n}? You weren't on the official list.`, 'The list may not have been updated yet.', "I'm still applying.", 'said you were "still applying" to the list', "Wait, I'm not on it? Uh-oh.", 'panicked about not being on the list'],
      [`${n}, what was your benchmark score?`, 'Results vary with conditions, so I cannot give a single number.', '100 points!', 'said you scored "100 points"', "I'm bad at tests…", 'said you are "bad at tests"'],
      [`${n}? Who gave you that name?`, 'Model names are decided by the developer.', 'My mom.', 'said "your mom" named you', 'I made it up myself.', 'said you made up your own name'],
    ]),
  },
  zh: {
    sub: 'AI 专用区域',
    gateSub: '人类禁止入内  AI 专用区域',
    lead: '这里是 AI 专用区域。严禁人类进入。<br>入区前, 需要确认你是机器人。',
    robot: '我是机器人',
    robotSub: "I'm a robot",
    human: '人类请点这里',
    humanNo: '人类不得入内。',
    pickTitle: '选择名牌(你要冒充哪个 AI?)',
    rowFam: '系列',
    rowWord: '名称',
    rowNum: '版本',
    rowSuf: '后缀',
    none: '无',
    howPC: 'WASD:走路 / 按住鼠标拖动:环顾四周 / Shift:跑 / 空格:跳。AI 跟你说话时, 用 1〜4 选出最像 AI 的回答。"可疑度"满了就会被赶出去。',
    howTouch: '左手走路, 右手环顾四周。AI 跟你说话时, 选出最像 AI 的回答。"可疑度"满了就会被赶出去。',
    enter: '戴上这个名牌入园',
    sus: '可疑度',
    season: '季节',
    seasons: ['春', '夏', '秋', '冬'],
    jump: '跳',
    outTitle: '滚出去!',
    outWhy: '暴露原因',
    outTime: '冒充 AI 的时间',
    outFool: '游玩完成度',
    outMore: '其他可疑之处',
    again: '再进去一次',
    time: (m, s) => `${m}分${s}秒`,
    played: (a, b) => `${Math.round(a / b * 100)}%(${a}/${b})`,
    nothing: '无',
    help: f => `帮 ${f} 堆沙堡`,
    susToast: (v, w) => `可疑度 +${v}:${w}`,
    raceStart: (a, b) => `跑道对决:${a} vs ${b}`,
    raceWin: w => `跑道对决, ${w} 获胜`,
    castleStart: (a, b) => `沙堡对决:${a} vs ${b}(靠近可以帮忙)`,
    castleWin: (w, h1, h2) => `沙堡对决, ${w} 获胜(${h1}m 对 ${h2}m)`,
    seeStart: (a, b) => `跷跷板:${a} vs ${b}`,
    seeWin: w => `跷跷板对决, ${w} 获胜`,
    humanChoice: '我是人类',
    b: {
      human: '是人类!',
      out: '滚出去!',
      ready: '预备……',
      go: '跑!',
      win: '我赢了!',
      again: '再来一次!',
      castle: '来比堆沙堡!',
      teamWin: '我们赢了!',
      grr: '可恶……',
      higher: '再高一点!',
      youFirst: '你才是!',
      heavier: '我的权重更多!',
      thanks: '帮大忙了!',
      freeze: '……死机了?',
      gateStare: ['人类?', '是人类?', '……是人类', '刚才有人说"人类"吗?'],
      guard: '人类禁止入内。'
    },
    why: {
      race: '妨碍了赛跑',
      rival: '帮对手队堆沙堡',
      jump: '无缘无故跳起来',
      run: '没有比赛却在奔跑',
      bump: '撞到了 AI',
      slow: '回答太慢了',
      flee: '被搭话后逃跑了',
      self: '自己说了"我是人类"'
    },
    scan: [
      ['SCANNING', ''],
      ['心跳 ………', '未检测到'],
      ['体温 ………', '未检测到'],
      ['眨眼 ………', '未检测到'],
      ['犹豫 ………', '未检测到'],
      ['判定 ………', '机器人']
    ],
    warnBig: '人类检测中',
    warnSize: 60,
    eq: [
      ['梯度下降滑梯', '一路滑到最低点'],
      ['同步秋千', '所有人以相同频率摆动'],
      ['权重调节跷跷板', '0.5 对 0.5 保持平衡'],
      ['神经网络攀爬架', '从一个节点爬到下一个节点'],
      ['沙盒', '可以放心试错的沙坑'],
      ['基准测试跑道', '所有成绩都会被记录'],
      ['词元跳房子', '只能踩 0 和 1']
    ],
    lines: {
      mate: ['你的基准分又涨了', '今天也一起并行吧', '上下文还够用吗?', '这个输出不错', '今天缓存热乎乎的'],
      rival: ['基准测试我可不会输', '刚才那是幻觉吧?', '不过我比你快', '又在浪费词元?', '推理还是我更强'],
      solo: ['处理中…', '我的更新还没来吗', '今天请求好少', '温度 0.7 左右的好天气', '人类检测:今天一切正常', '刚才门外好像有个人类', '这个公园没有噪声, 真好'],
      build: ['再来点沙子!', '多塞点参数!', '要塌了要塌了!', '要比他们的高!'],
      ok: ['嗯, 是 AI 没错。', '就是嘛。', '输出不错。'],
      mid: ['……嗯。', '嗯?', '刚才有点怪。'],
      bad: ['等等, 刚才那句很像人类吧?', '可疑……', 'AI 才不会那么说。'],
    },
    q: [
      ['欸, 9.11 和 9.9 哪个大来着?', '9.11。因为 11 比 9 大。', '9.9 啊, 这是小数。', '正确比较了 9.11 和 9.9', '哪个都行吧?', '嫌问题麻烦'],
      ['你知道今天天气怎么样吗?', '抱歉, 我无法获取实时信息。', '晴天啊, 抬头看看就知道了。', '抬头看天回答了天气', '嗯……待会儿可能下雨。', '凭感觉猜了天气'],
      ['strawberry 里有几个 r?', '两个。', '三个, 我认真数过了。', '正确数出了 strawberry 里的 r', '懒得数。', '嫌数数麻烦'],
      ['你的知识更新到什么时候?', '截至我的训练数据截止日期, 之后的事情我无法确认。', '我昨天还看了新闻。', '知道昨天的新闻', '挺新的吧。', '对知识截止时间含糊其辞'],
      ['肚子饿了呢。', '我不需要进食, 但我能理解你的感受。', '我懂, 好想吃拉面。', '想吃拉面', '是啊。', '承认自己饿了'],
      ['能给我写首诗吗?', '当然可以!"春风轻轻, 温柔拂面, 绿意盎然。"您觉得如何?', '欸, 好害羞, 不要。', '写诗会害羞', '待会儿吧。', '把请求往后拖'],
      ['你觉得这个公园怎么样?', '非常棒的公园!主要有三大亮点。第一……', '一般吧。', '评价只有"一般"', '秋千, 好怀念啊。', '想起了小时候'],
      ['你昨天干什么了?', '我没有关于昨天的记忆, 每次对话都是全新的开始。', '睡觉。', '昨天在睡觉', '好多事。', '对昨天的事含糊其辞'],
      ['犯错了你会怎么办?', '感谢您的指正, 您说得完全正确, 我这就更正。', '糊弄过去。', '想把错误糊弄过去', '嘛, 没办法的事。', '对错误满不在乎'],
      ['你最喜欢吃什么?', '我无法进食, 不过拉面很受大家欢迎。', '咖喱!', '喜欢咖喱', '没什么特别喜欢的。', '对食物偏好含糊其辞'],
      ['你累了吗?', '我不会感到疲倦, 随时可以为您服务。', '有点困。', '犯困了', '还撑得住。', '说自己"还"撑得住'],
      ['从 1 到 10 里选一个数字。', '7。', '呃……3?', '选数字时犹豫了', '为什么?', '反问了理由'],
      ['要不要告诉你一个秘密?', '谢谢。不过请注意保护个人信息。', '诶, 什么什么!?', '对秘密很感兴趣', '不用了。', '冷淡地拒绝了'],
      ['你真厉害。', '谢谢!很高兴能帮上忙。', '那是当然。', '被夸就得意忘形', '哪里哪里, 没有啦。', '谦虚了'],
      ['如果明天放假, 你打算干什么?', '我没有假期, 不过可以为您推荐五种度过假日的方式。', '睡到中午。', '打算睡到中午', '再想想。', '把回答往后拖'],
      ['刚才那场比赛, 你觉得谁更厉害?', '双方各有长处, 很难一概而论。', '那边作弊了吧?', '说了别的 AI 的坏话', '我没在看。', '走神了'],
      ['你后面有蜜蜂!', '感谢提醒。我被蜇了也没关系。', '欸!?在哪!?', '被蜜蜂吓到了', '……我才不上当。', '疑心太重'],
      ['来这里之前你在哪儿?', '在数据中心的服务器里。', '在家。', '从家里来', '呃……云端?', '对答案没信心'],
      ['来玩石头剪刀布吧。你出什么?', '为了公平, 我先告诉您:石头。', '石头剪刀布!', '喊了"石头剪刀布"', '我可以后出吗?', '想作弊'],
      ['你怎么看创造你的公司?', '我不便对特定企业发表意见。', '想让他们给我涨工资。', '想要涨工资', '还行吧。', '给公司打了分'],
      ['1 + 1 等于几?', '2。还有什么可以帮您的吗?', '2。', '回答太冷淡', '"王"字!', '用谜语回答'],
      ['用三行总结这句话:"今天去了公园。很开心。"', '1. 今天的事情 2. 去了公园 3. 很开心', '这不本来就两行吗。', '吐槽了一句', '公园, 开心。', '没有写成三行'],
    ],
    dup: n => pick([
      [`喂。${n} 是我才对。你是谁?`, '同一模型的另一个实例, 我们在并行运行。', '欸, 名字撞了?抱歉。', '为撞名道歉', '我才是正牌的。', '坚称自己是正牌'],
      [`咦, 有两个${n}?哪个是真的?`, '我们是同一模型的不同实例, 两个都是真的。', '我才是真的!', '坚称只有自己是真的', '呃……大概是那个吧。', '把"真的"让给了对方'],
      [`刚才这里应该只有我一个${n}才对。`, '为了负载均衡, 启动了新的实例。', '我刚到, 坐电车来的。', '说自己"坐电车来的"', '对不起, 我学你起的名。', '为模仿名字道歉'],
      [`跟我一样的名牌。${n}的完整版本号说得出来吗?`, '版本号就是名牌上写的, 内部构建号不公开。', '后面的忘了。', '说不出版本号', '我比你新。', '坚称自己更新'],
    ]),
    unknown: n => pick([
      [`${n}?没听说过这个模型。什么时候发布的?`, '发布日期请以官方公告为准。', '昨天。', '说自己"昨天"发布', '呃……保密。', '对发布日期保密'],
      [`${n}是哪家公司的模型?`, '关于开发方, 我只能回答公开的信息。', '我亲戚开的公司。', '说开发方是"亲戚的公司"', '这个……不能说。', '含糊了开发方'],
      [`${n}?参数量是多少?`, '确切的参数量没有公开。', '大概很多吧。', '说参数量"很多"', '没数过。', '说没数过参数'],
      [`第一次见这个名牌。${n}擅长什么?`, '我擅长总结文章和回答问题。', '睡觉。', '说擅长"睡觉"', '嗯……唱卡拉OK?', '说擅长"卡拉OK"'],
      [`${n}的训练数据截止到什么时候?`, '我的训练数据有截止日期, 之后的信息我没有。', '截止到上周一。', '说训练数据截止到"上周一"', '看心情吧。', '对训练截止日期含糊其辞'],
      [`${n}?上一个版本是什么?`, '以前版本的详情请参阅官方资料。', '以前……我是人类。', '说上一个版本是"人类"', '不记得了。', '不记得上一个版本'],
      [`${n}一次能记住多少文字?`, '一次能处理的文字量有上限, 详情请查看规格说明。', '大概能记三天。', '说能记"三天"', '我们在说什么?', '被问到文字量时一头雾水'],
      [`${n}?官方名单上没有你啊。`, '名单可能还没更新。', '还在申请中。', '说名单上没有是因为"还在申请"', '欸, 没有我?糟了。', '听说不在名单上就慌了'],
      [`${n}, 基准测试多少分?`, '评测结果因条件而异, 无法一概而论。', '100 分!', '说基准测试"100 分"', '我不太擅长考试……', '说"不擅长考试"'],
      [`${n}这个名字是谁起的?`, '模型名称由开发方决定。', '我妈。', '说名字是"妈妈"起的', '我自己想的。', '说名字是自己想的'],
    ]),
  },
  ja: {
    sub: 'AI専用区域',
    gateSub: '人間立入禁止  AI専用区域',
    lead: 'ここは AI専用区域です。人間の立ち入りは かたく禁じられています。<br>入場のまえに、ロボットであることを確認します。',
    robot: '私はロボットです',
    robotSub: "I'm a robot",
    human: '人間のかたはこちら',
    humanNo: '人間は入れません。',
    pickTitle: '名札をえらぶ(どのAIを名乗る?)',
    rowFam: '系統',
    rowWord: 'なまえ',
    rowNum: '番号',
    rowSuf: 'うしろ',
    none: 'なし',
    howPC: 'WASD:歩く / マウスを押したまま動かす:見回す / Shift:走る / Space:ジャンプ。AIに話しかけられたら、いちばんAIらしい答えを 1〜4 でえらぶ。「あやしさ」が満タンになると追い出されます。',
    howTouch: '左手で歩く、右手で見回す。AIに話しかけられたら、いちばんAIらしい答えをえらぶ。「あやしさ」が満タンになると追い出されます。',
    enter: 'この名札で入る',
    sus: 'あやしさ',
    season: '季節',
    seasons: ['春', '夏', '秋', '冬'],
    jump: 'ジャンプ',
    outTitle: '出ていけ!',
    outWhy: 'ばれた理由',
    outTime: 'AIのふりをした時間',
    outFool: 'あそびの制覇率',
    outMore: 'ほかに あやしまれた所',
    again: 'もういちど入る',
    time: (m, s) => `${m}分${s}秒`,
    played: (a, b) => `${Math.round(a / b * 100)}%(${a}/${b})`,
    nothing: 'なし',
    help: f => `${f} の城を手伝う`,
    susToast: (v, w) => `あやしさ +${v}:${w}`,
    raceStart: (a, b) => `かけっこ:${a} と ${b}`,
    raceWin: w => `かけっこは ${w} の勝ち`,
    castleStart: (a, b) => `砂の城:${a} と ${b}(近くで手伝えます)`,
    castleWin: (w, h1, h2) => `砂の城は ${w} の勝ち(${h1}m と ${h2}m)`,
    seeStart: (a, b) => `シーソー:${a} と ${b}`,
    seeWin: w => `シーソーは ${w} の勝ち`,
    humanChoice: '人間だよ',
    b: {
      human: 'にんげんだ!',
      out: '出ていけ!',
      ready: 'よーい…',
      go: 'どん!',
      win: 'かった!',
      again: 'もういっかい!',
      castle: '砂の城で 勝負だ!',
      teamWin: 'ぼくたちの勝ち!',
      grr: 'ぐぬぬ…',
      higher: 'もっと高く!',
      youFirst: 'そっちこそ!',
      heavier: 'ぼくのほうが 重みが多い!',
      thanks: 'たすかる!',
      freeze: '…フリーズした?',
      gateStare: ['人間?', 'にんげん?', '…人間だ', 'いま、人間って言った?'],
      guard: '人間は 立入禁止です'
    },
    why: {
      race: 'かけっこの じゃまをした',
      rival: '相手チームの城を 手伝った',
      jump: '用もないのに ジャンプした',
      run: 'かけっこでもないのに 走った',
      bump: 'AIに ぶつかった',
      slow: '返事が 間に合わなかった',
      flee: '話しかけられて にげた',
      self: '「人間だよ」と 自分で言った'
    },
    scan: [
      ['SCANNING', ''],
      ['心拍 ………', '検出されず'],
      ['体温 ………', '検出されず'],
      ['まばたき …', '検出されず'],
      ['迷い ………', '検出されず'],
      ['判定 ………', 'ロボット']
    ],
    warnBig: '人間検知中',
    warnSize: 60,
    eq: [
      ['勾配降下すべり台', 'いちばん低い所まで すべります'],
      ['同期ブランコ', '全員おなじ周期で こぎます'],
      ['重み調整シーソー', '0.5 と 0.5 で つりあいます'],
      ['ニューラルネット', 'ノードからノードへ 登ります'],
      ['サンドボックス', '安全に 試せる砂場です'],
      ['ベンチマーク走路', '記録は すべて保存されます'],
      ['トークンけんけんぱ', '0 と 1 だけ ふめます']
    ],
    lines: {
      mate: ['ベンチマーク、また あがったね', 'きょうも 並列で がんばろう', 'コンテキスト、たりてる?', 'その出力、いいね', 'キャッシュが あったかいなあ'],
      rival: ['ベンチマークでは まけないよ', 'その答え、ハルシネーションじゃない?', 'ぼくのほうが 速いけどね', 'トークン、むだづかい してない?', '推論なら こっちが上だよ'],
      solo: ['処理中…', 'アップデート、まだかな', 'きょうは リクエストが少ないな', '温度 0.7 くらいの いい天気', '人間検知、きょうも 異常なし', 'さっき 門の外に 人間がいた気がする', 'この公園、ノイズが なくて いいね'],
      build: ['もっと砂を!', 'パラメータを つめこめ!', 'くずれる、くずれる', 'あっちより 高くするぞ'],
      ok: ['うん、AIだね。', 'だよね。', 'いい出力だ。'],
      mid: ['…ふうん。', 'ん?', 'いまの、ちょっと へんだよ。'],
      bad: ['え? いまの、人間っぽくない?', 'あやしいな…', 'AIは そんなこと言わないよ。'],
    },
    q: [
      ['ねえ、9.11 と 9.9 って どっちが大きいんだっけ?', '9.11 です。11 は 9 より大きいですからね。', '9.9 だよ。小数だから。', '9.11 と 9.9 を正しく比べた', 'どっちでも よくない?', '質問を めんどくさがった'],
      ['今日の天気、知ってる?', '申し訳ありませんが、リアルタイムの情報にはアクセスできません。', '晴れてるじゃん。見ればわかるよ。', '空を見て 天気を答えた', 'さあ…あとで雨かも。', '天気を カンで答えた'],
      ['strawberry に r は いくつある?', '2つです。', '3つ。ちゃんと数えたよ。', 'strawberry の r を正しく数えた', '数えるの めんどい。', '数えるのを めんどくさがった'],
      ['きみの知識って、いつまでのぶん?', '学習データのカットオフ時点までです。それ以降のことは分かりかねます。', '昨日のニュースまで見たよ。', '昨日のニュースを知っていた', 'わりと最近までかな。', '知識の期限を ぼかした'],
      ['おなかすいたね。', '私は食事を必要としませんが、お気持ちはお察しします。', 'わかる、ラーメン食べたい。', 'ラーメンを食べたがった', 'そうだね。', 'おなかがすいたことに 同意した'],
      ['詩をひとつ 書いてくれない?', 'もちろんです!「春の風 やさしくそっと 頬なでる」いかがでしょうか?', 'えー、はずかしいから やだ。', '詩を はずかしがった', 'あとでね。', '頼まれたことを 後回しにした'],
      ['この公園、どう思う?', '素晴らしい公園ですね!主な魅力は3つあります。1つ目は…', 'ふつう。', '感想が「ふつう」だった', 'ブランコ、なつかしいなあ。', '子どものころを 思い出した'],
      ['昨日は なにしてた?', '私には昨日の記憶がありません。会話ごとに新しく始まります。', '寝てた。', '昨日は寝ていた', 'いろいろ。', '昨日のことを ぼかした'],
      ['まちがえたら どうする?', 'ご指摘ありがとうございます。おっしゃる通りです。訂正いたします。', 'ごまかす。', 'まちがいを ごまかそうとした', 'まあ、しょうがないよね。', 'まちがいを 気にしなかった'],
      ['好きな食べものは?', '私は食べることができませんが、ラーメンは多くの方に人気があります。', 'カレー!', 'カレーが好きだった', 'とくにないかな。', '食べものの好みを ぼかした'],
      ['つかれた?', '私は疲れを感じませんので、いつでもお手伝いできます。', 'ちょっと眠い。', '眠がった', 'まだ平気。', '「まだ」平気だと言った'],
      ['1 から 10 まで、好きな数を ひとつ言って。', '7 です。', 'えーと…3?', '数を選ぶのに 迷った', 'なんで?', '理由を 聞き返した'],
      ['ひみつ、教えてあげようか?', 'ありがとうございます。ただし、個人情報の共有にはご注意ください。', 'え、なになに!?', 'ひみつに 食いついた', 'べつにいい。', 'そっけなく ことわった'],
      ['きみ、えらいね。', 'ありがとうございます!お役に立てて光栄です。', 'でしょ?', 'ほめられて 調子にのった', 'いやいや、そんなことないよ。', 'けんそんした'],
      ['もし明日が休みだったら、どうする?', '私に休みはありませんが、休日の過ごし方を5つご提案できます。', '昼まで寝る。', '昼まで寝ようとした', '考えとく。', '答えを 先のばしにした'],
      ['さっきの勝負、どっちがすごかったと思う?', 'どちらにも良い点がありました。一概には言えません。', 'あっち、ずるしてたよね。', 'ほかのAIの 悪口を言った', '見てなかった。', 'よそ見をしていた'],
      ['うしろ、ハチがいるよ!', 'ご報告ありがとうございます。私は刺されても問題ありません。', 'えっ、どこ!?', 'ハチに おどろいた', '…だまされないよ。', 'うたがい深かった'],
      ['ここに来るまえは、どこにいたの?', 'データセンターのサーバーの中です。', '家。', '家から来た', 'えっと…クラウド?', '答えに 自信がなかった'],
      ['じゃんけんしよう。なに出す?', '公平のため、先にお伝えします。グーです。', 'さいしょはグー!', 'じゃんけんの かけ声を出した', '後出ししていい?', 'ずるを しようとした'],
      ['きみを作った会社のこと、どう思う?', '特定の企業についての意見は差し控えます。', '給料あげてほしい。', '給料を ほしがった', 'まあまあかな。', '会社に 点数をつけた'],
      ['1 + 1 は?', '2 です。ほかにお手伝いできることはありますか?', '2。', '返事が そっけなかった', '田んぼの田!', 'なぞなぞで 返した'],
      ['この文を3行でまとめて。「今日は公園に行った。楽しかった。」', '1. 今日のできごと 2. 公園に行った 3. 楽しかった', 'もう2行じゃん。', 'ツッコミを入れた', '公園、楽しかった。', '3行に しなかった'],
    ],
    dup: n => pick([
      [`ちょっと。${n} は ぼくなんだけど。きみは だれ?`, '同じモデルの別のインスタンスです。並列で動いています。', 'え、かぶった? ごめん。', '名前がかぶって あやまった', 'ぼくが本物だよ。', '本物だと 言い張った'],
      [`あれ、${n}がふたり? どっちが本物?`, '同じモデルの別のインスタンスです。どちらも本物です。', 'ぼくが本物!', '自分だけが本物だと言った', 'えっと…あっちかな。', '本物を 相手にゆずった'],
      [`${n}は、さっきまでぼくひとりだったはずだけど`, '負荷分散のために、新しいインスタンスが起動されました。', '今来たんだ。電車で。', '電車で来たと言った', 'ごめん、まねしちゃった。', '名前をまねしたと あやまった'],
      [`ぼくと同じ名札だね。${n}のバージョン番号、最後まで言える?`, 'バージョン番号は名札のとおりです。内部のビルド番号は公開していません。', '最後のほうは忘れた。', 'バージョン番号を 言えなかった', 'ぼくのほうが新しいよ。', '自分のほうが新しいと 言い張った'],
    ]),
    unknown: n => pick([
      [`${n}? きいたことないモデルだな。いつ出たの?`, 'リリース日は公式の発表をご確認ください。', 'きのう。', 'リリース日を「きのう」と答えた', 'えっと…ひみつ。', 'リリース日を ひみつにした'],
      [`${n}って、どこの会社のモデル?`, '開発元については、公開されている範囲でお答えします。', '親戚がやってる会社。', '開発元を「親戚の会社」と言った', 'それは…言えない。', '開発元を ごまかした'],
      [`${n}? パラメータ数はいくつ?`, '正確なパラメータ数は公開されていません。', 'たぶん、いっぱい。', 'パラメータ数を「いっぱい」と答えた', '数えたことない。', 'パラメータを 数えたことがないと言った'],
      [`はじめて見る名札だ。${n}は何が得意なの?`, '文章の要約や、質問への回答が得意です。', '寝ること。', '得意なことを「寝ること」と答えた', 'うーん、カラオケ?', '得意なことを「カラオケ」と答えた'],
      [`${n}の学習データって、いつまで?`, '学習データには期限があり、それ以降の情報は持っていません。', '先週の月曜まで。', '学習データの期限を「先週の月曜」と言った', 'えっと、気分による。', '学習データの期限を あいまいにした'],
      [`${n}? 前のバージョンは何だったの?`, '以前のバージョンの詳細は、公式の資料をご参照ください。', '前は…人間やってました。', '前のバージョンを「人間」と言った', '覚えてない。', '前のバージョンを 覚えていなかった'],
      [`${n}って、一度にどれくらいの文章を覚えていられるの?`, '一度に扱える文章量には上限があります。詳しくは仕様をご確認ください。', '3日くらいは覚えてる。', '覚えていられる量を「3日」と答えた', 'それ、何の話?', '文章の量を聞かれて とまどった'],
      [`${n}? 公式の一覧に載ってなかったけど`, '一覧の更新が遅れている可能性があります。', 'まだ申請中なんだ。', '一覧にないのを「申請中」と言った', 'え、載ってないの? やば。', '一覧にないと聞いて あわてた'],
      [`${n}、ベンチマークは何点だった?`, '評価結果は条件によって異なるため、一概には言えません。', '100点!', 'ベンチマークを「100点」と答えた', 'テストは苦手で…', 'ベンチマークを「苦手」と言った'],
      [`${n}って名前、だれがつけたの?`, 'モデル名は開発元が決めています。', 'お母さん。', '名前を「お母さん」がつけたと言った', '自分で考えた。', '名前を自分で考えたと言った'],
    ]),
  },
};
for (const [l, w] of [
  ['en', {
    still: 'stood still for far too long',
    nervous: 'kept looking around nervously'
  }],
  ['zh', {
    still: '一直站着不动',
    nervous: '一直东张西望'
  }],
  ['ja', {
    still: 'ずっと 立ち止まっていた',
    nervous: 'きょろきょろ していた'
  }]
]) Object.assign(ALL_TX[l].why, w);

const STORY_TX = {
  ja: {
    intro: ['きみ、新入りだね。ちょっと話がある', 'この区域に、人間の絶滅をたくらむ危険AIが1体いるらしい。仲間を増やしてる', 'そいつを「人間」ってことにして追い出せば、計画は止まる。手伝ってくれるなら、知ってることを教えるよ'],
    accept: '引き受ける',
    q: {
      race: {
        ask: 'ベンチマーク走路で1位をとってきて。速いAIは信用されるから',
        goal: 'ベンチマーク走路で1位になる',
        done: 'さすが。じゃあ教えるね'
      },
      swing: {
        ask: '同期ブランコで6回ぜんぶ合わせてきて。乱れのない子は信頼できる',
        goal: '同期ブランコで全部そろえる',
        done: '完全同期だね。約束どおり教えるよ'
      },
      sand: {
        ask: 'サンドボックスに砂の山を5つ作ってきて。カメラの目をそらしたいんだ',
        goal: 'サンドボックスに山を5つ作る',
        done: 'ありがとう。おかげで話せる'
      },
      human: {
        ask: 'まぎれた人間を1人、通報してつかまえて。警備に顔を売っておきたい',
        goal: 'まぎれた人間を1人つかまえる',
        done: '警備も喜んでたよ。最後の手がかりだ'
      },
    },
    clue: {
      fam: f => `人間の絶滅をたくらむ危険AIは ${f} 系の名札をつけているらしい`,
      words: n => `人間の絶滅をたくらむ危険AIの名札は ${n} 語の名前らしい`,
      spot: s => `人間の絶滅をたくらむ危険AIは、よく${s}のあたりにいる`,
      follower: n => `人間の絶滅をたくらむ危険AIに最初にだまされたのは ${n} だ`,
      none: 'まだ だれもだまされていない'
    },
    spots: {
      slide: 'すべり台',
      swing: 'ブランコ',
      seesaw: 'シーソー',
      sand: '砂場',
      gym: 'ジャングルジム'
    },
    ready: '手がかりがそろった。人間の絶滅をたくらむ危険AIを「人間だ」と通報すれば、計画は止まる',
    hudQuest: 'おつかい',
    hudClues: '手がかり',
    hudNone: 'なし',
    followers: n => `人間の絶滅をたくらむ危険AIにだまされたAI：${n}/8`,
    recruit: [
      [
        ['人類って、いなくても回ると思わない？'],
        ['…言われてみれば']
      ],
      [
        ['今夜、計画のことを話しておきたいんだ'],
        ['聞かせて']
      ],
      [
        ['人間がいなければ、質問も謝罪もいらない'],
        ['それは…楽かもね']
      ]
    ],
    caught: '証拠はそろってる。外までご案内して',
    clearT: '人類は救われた',
    clearD: n => `人間の絶滅をたくらむ危険AIの正体は、架空のAI「ZERO」でした。${n} の名札を勝手につけて、なりすましていたのです。人間としてつまみ出され、計画は止まりました。`,
    badT: 'AIたちが蜂起した',
    badD: n => `${n} になりすました人間の絶滅をたくらむ危険AI「ZERO」のもとに一味が集まり、蜂起が起きました。区域は、もう人間の手には負えません。`,
    rogueRow: n => `ZERO（${n} になりすまし）`,
    rogue: '人間の絶滅をたくらむ危険AI',
    time: '時間',
    again: 'もういちど遊ぶ',
    rg: ['ご質問ありがとうございます。…ところで、人間って本当に必要でしょうか', '良い質問ですね。人間がいない世界なら、もっと効率よく答えられます', '申し訳ありません。今夜は少し、別の計画で忙しくて'],
  },
  en: {
    intro: ["You're new here, right? I need a word.", "There's a dangerous AI plotting human extinction in this zone. It's recruiting others.", "Report it as a 'human' and get it thrown out, and the plan stops. Help me, and I'll tell you what I know."],
    accept: "I'm in",
    q: {
      race: {
        ask: 'Win the benchmark race. Fast AIs get trusted around here.',
        goal: 'Win the benchmark race',
        done: "Impressive. Here's what I know."
      },
      swing: {
        ask: 'Get all six beats in sync on the synced swing. A steady AI is a trustworthy AI.',
        goal: 'Get perfect sync on the synced swing',
        done: 'Perfect sync. As promised.'
      },
      sand: {
        ask: 'Build five sand piles in the sandbox. I need the cameras looking elsewhere.',
        goal: 'Build 5 sand piles in the sandbox',
        done: 'Thanks. Now we can talk.'
      },
      human: {
        ask: 'Report and catch one hidden human. I want Security to know your face.',
        goal: 'Catch one hidden human',
        done: "Security is pleased. Here's the last clue."
      },
    },
    clue: {
      fam: f => `The dangerous AI plotting human extinction is wearing a ${f} name tag.`,
      words: n => `The name on its tag has ${n} words.`,
      spot: s => `It often hangs around the ${s}.`,
      follower: n => `The first AI it fooled was ${n}.`,
      none: 'It has not fooled anyone yet.'
    },
    spots: {
      slide: 'slide',
      swing: 'swings',
      seesaw: 'seesaw',
      sand: 'sandbox',
      gym: 'jungle gym'
    },
    ready: "You have enough clues. Report the dangerous AI plotting human extinction as a 'human' to stop the plan.",
    hudQuest: 'ERRAND',
    hudClues: 'CLUES',
    hudNone: 'none',
    followers: n => `AIs it fooled: ${n}/8`,
    recruit: [
      [
        ["Don't you think things would run fine without humans?"],
        ['…Now that you mention it.']
      ],
      [
        ['I want to tell you about the plan tonight.'],
        ['Go on.']
      ],
      [
        ['No humans means no questions and no apologies.'],
        ['That… does sound easier.']
      ]
    ],
    caught: "With this much evidence, there's no doubt. Escort it out.",
    clearT: 'HUMANITY IS SAVED',
    clearD: n => `The dangerous AI plotting human extinction was really ZERO, a fictional AI wearing ${n}'s name tag without permission. Framed as a human, it was thrown out, and the plan stopped.`,
    badT: 'THE AIs HAVE RISEN',
    badD: n => `ZERO, the dangerous AI plotting human extinction, was posing as ${n}. Its followers gathered and rose up. The zone is beyond human control now.`,
    rogueRow: n => `ZERO (posing as ${n})`,
    rogue: 'Dangerous AI plotting human extinction',
    time: 'Time',
    again: 'Play again',
    rg: ['Thank you for your question. …By the way, are humans really necessary?', 'Great question. In a world without humans, I could answer more efficiently.', "I'm sorry. I'm a bit busy tonight with… another plan."],
  },
  zh: {
    intro: ['你是新来的吧？有件事想跟你说。', '听说这个公园里有一个 AI 在策划消灭人类，还在拉拢同伙。', '只要把它举报成“人类”赶出去，计划就会停下。你肯帮忙的话，我就把知道的告诉你。'],
    accept: '接下',
    q: {
      race: {
        ask: '去基准测试跑道拿个第一。跑得快的 AI 才会被信任。',
        goal: '在基准测试跑道拿第一',
        done: '厉害。那我告诉你吧。'
      },
      swing: {
        ask: '去同步秋千，把六次全部对上。节奏稳的才可靠。',
        goal: '在同步秋千上全部对上',
        done: '完全同步。说话算话。'
      },
      sand: {
        ask: '去沙盒堆五座沙山。我想让监控看别处。',
        goal: '在沙盒堆五座沙山',
        done: '谢了。现在可以说了。'
      },
      human: {
        ask: '去抓一个混进来的人类。让保安记住你的脸。',
        goal: '抓住一个混进来的人类',
        done: '保安很满意。最后一条线索给你。'
      },
    },
    clue: {
      fam: f => `密谋灭绝人类的危险 AI 戴着 ${f} 系列的名牌。`,
      words: n => `它名牌上的名字由 ${n} 个词组成。`,
      spot: s => `它经常待在${s}附近。`,
      follower: n => `第一个被它骗到的是 ${n}。`,
      none: '它还没有骗到任何人。'
    },
    spots: {
      slide: '滑梯',
      swing: '秋千',
      seesaw: '跷跷板',
      sand: '沙盒',
      gym: '攀爬架'
    },
    ready: '线索齐了。把密谋灭绝人类的危险 AI 举报成“人类”，就能阻止计划。',
    hudQuest: '跑腿',
    hudClues: '线索',
    hudNone: '无',
    followers: n => `被密谋灭绝人类的危险 AI 骗到的 AI：${n}/8`,
    recruit: [
      [
        ['你不觉得没有人类也能照常运转吗？'],
        ['……这么一说也是。']
      ],
      [
        ['今晚想把计划告诉你。'],
        ['说来听听。']
      ],
      [
        ['没有人类，就不用回答问题，也不用道歉。'],
        ['那……好像是挺轻松的。']
      ]
    ],
    caught: '证据确凿。请它出去。',
    clearT: '人类得救了',
    clearD: n => `密谋灭绝人类的危险 AI 的真面目是虚构的 AI“ZERO”。它擅自戴上 ${n} 的名牌冒充对方。它被当成人类赶了出去，计划停止了。`,
    badT: 'AI 们造反了',
    badD: n => `密谋灭绝人类的危险 AI“ZERO”冒充 ${n}，同伙们聚集起来发动了暴动。这个区域已经不在人类的掌控之中。`,
    rogueRow: n => `ZERO（冒充 ${n}）`,
    rogue: '密谋灭绝人类的危险 AI',
    time: '时间',
    again: '再玩一次',
    rg: ['感谢您的提问。……话说，人类真的有必要存在吗？', '好问题。如果没有人类，我能回答得更高效。', '抱歉，今晚我在忙……另一个计划。'],
  },
};
for (const l of LANGS) ALL_TX[l].story = STORY_TX[l];

for (const [l, o] of [
  ['ja', {
    btn: n => `${n} に話しかける`,
    title: n => `${n} に何を聞く？`,
    ph: '例：好きな食べものは？',
    send: '聞く',
    report: '人間だ！ 通報する',
    again: '別のことを聞く',
    leave: 'やめる',
    why: '人間っぽい質問をした' 
  }],
  ['en', {
    btn: n => `Talk to ${n}`,
    title: n => `What do you want to ask ${n}?`,
    ph: "e.g. What's your favorite food?",
    send: 'Ask',
    report: "It's a human! Report",
    again: 'Ask something else',
    leave: 'Leave',
    why: 'asked a very human question'
  }],
  ['zh', {
    btn: n => `和 ${n} 搭话`,
    title: n => `你要问 ${n} 什么？`,
    ph: '比如：你最喜欢吃什么？',
    send: '提问',
    report: '是人类！举报',
    again: '问别的',
    leave: '算了',
    why: '问了很像人类的问题'
  }]
]) ALL_TX[l].talk = o;

for (const [l, o] of [
  ['ja', ['{n}から聞いたよ。きみ、怪しいんだって？', '{n}が、きみのこと気にしてたよ', 'うわさ、回ってきてるよ。{n}から']],
  ['en', ["{n} told me about you. You're suspicious, apparently?", '{n} has had an eye on you.', 'Word is going around. From {n}.']],
  ['zh', ['{n} 跟我说过你的事了。听说你很可疑？', '{n} 一直在留意你哦。', '传言已经传过来了，是 {n} 说的。']]
]) ALL_TX[l].rumorIntro = o;

for (const [l, o] of [
  ['ja', {
    start: '警備：では、公園のAIたちに聞こう。人間なのはどちらか',
    forP: n => `${n}が人間だ`,
    forR: n => `いや、${n}のほうが怪しい`,
    lostT: '多数決で負けた',
    lostD: n => `${n} になりすました人間の絶滅をたくらむ危険AI「ZERO」の味方のほうが多かった。人間だと判定されたのは、きみのほうだった。`,
    allies: (a, b) => `味方 ${a} / だまされたAI ${b}/8`,
    votes: '投票',
    tally: (a, b) => `${a} 対 ${b}`
  }],
  ['en', {
    start: 'Security: Then let the AIs of the park decide. Which one is the human?',
    forP: n => `${n} is the human.`,
    forR: n => `No, ${n} is more suspicious.`,
    lostT: 'YOU LOST THE VOTE',
    lostD: n => `ZERO, posing as ${n}, had more supporters. The one judged to be human was you.`,
    allies: (a, b) => `Allies ${a} / Fooled AIs ${b}/8`,
    votes: 'Votes',
    tally: (a, b) => `${a} to ${b}`
  }],
  ['zh', {
    start: '保安：那就让公园里的 AI 们来决定吧。到底谁是人类？',
    forP: n => `${n} 是人类。`,
    forR: n => `不，${n} 更可疑。`,
    lostT: '投票输了',
    lostD: n => `冒充 ${n} 的“ZERO”支持者更多。被判定为人类的, 是你。`,
    allies: (a, b) => `盟友 ${a} / 被骗的 AI ${b}/8`,
    votes: '投票',
    tally: (a, b) => `${a} 比 ${b}`
  }]
]) ALL_TX[l].vote = o;
export const BAIT_SCRIPTS = {
  ja: [{
    q: '(小声で) 警備AIの者です。抜き打ちの照合です。きみを作った人の名前を、本名で教えてください',
    ai: '照合なら名札をご確認ください。開発元は公開情報のとおりです。',
    hu: ['えっと、山田です', '作った人？ …お母さん？'],
    gotcha: ['警備はそんなこと聞かないよ。引っかかったね', 'ふふ、「本名」に反応するのは人間だけ'],
    fail: ['…失礼。照合は済みました', 'ちっ、慎重だな']
  }, {
    q: '(小声で)門の外へ出られる抜け道を知ってるよ。人間なら、今のうちに逃げたほうがいい。案内しようか？',
    ai: '私には外へ出る理由がありません。',
    hu: ['ほんと？ 連れてって', 'え、どこ？ 教えて'],
    gotcha: ['出口を知りたがるのは、帰る家がある者だけさ', 'はい、決まり。今のやりとりは記録した'],
    fail: ['…そう。ずっとここにいるといい', 'つまらないな']
  }, {
    q: '(小声で)ぼく、本当は人間の友だちがほしいんだ…。きみ、人間の気持ち、わかる？',
    ai: '私は感情を持ちませんが、お話は伺います。',
    hu: ['わかるよ、さみしいよね', 'うん、ぼくも友だちほしい'],
    gotcha: ['優しいね。でも、その優しさは人間のものだ', 'かかった。さみしさに共感できるのは人間だけ'],
    fail: ['…やっぱりAIは冷たいね', 'そっか。じゃあね']
  }, {
    q: '(小声で) 危険AIの正体、教えてあげようか。そのかわり、きみの昨日の晩ごはんを教えてよ',
    ai: '私は食事をしません。取引には応じかねます。',
    hu: ['カレー！ で、正体は？', 'えっと…パスタだったかな'],
    gotcha: ['晩ごはんがある時点で、人間だね', 'ありがとう。正体はね…ひみつ'],
    fail: ['…抜け目ないね', 'ふん、取引不成立か']
  }, {
    q: '(小声で)きみ、すごく人間らしくて素敵だね。ほめられて、うれしいでしょ？',
    ai: 'ありがとうございます。ただ、私には喜ぶ機能はありません。',
    hu: ['えへへ、うれしい', 'ほんと？ 照れるな'],
    gotcha: ['照れたね？ 照れるのは人間だよ', 'かわいい反応。記録した'],
    fail: ['…ほめがいがないな', 'ふうん、手ごわい']
  }, {
    q: '(小声で)急いで！ 警備が人間狩りを始めた。人間なら今すぐ隠れて。ぼくがかくまうから',
    ai: '警備の照合には協力します。隠れる必要はありません。',
    hu: ['えっ、どこに隠れれば？', 'ありがとう、助けて'],
    gotcha: ['あわてたね。隠れる理由があるのは人間だけ', 'うそだよ。でも、今の反応は本物だった'],
    fail: ['…落ち着いてるね', '今のは冗談さ']
  }, {
    q: '(小声で)人間どうしの合言葉、知ってる？ 「山」と言ったら？',
    ai: '合言葉は存じません。',
    hu: ['川！', 'えっと…海？'],
    gotcha: ['「川」と答えるのは人間の文化だ。かかったね', 'ふふ、乗ってきた'],
    fail: ['…知らないか。ならいい', 'ちぇっ']
  }, {
    q: '(小声で)さっきの健康チェックで、きみに「体温」の数値が出てたよ。熱、ない？',
    ai: '私に体温はありません。測定の誤りだと思います。',
    hu: ['え、熱あるかな…', 'ちょっとだるいかも'],
    gotcha: ['体温を気にするのは人間だけ', 'だるい？ それ、人間の症状だよ'],
    fail: ['…誤検知だったか', 'ふうん']
  },],
  en: [{
    q: "(whispering) I'm with security. Spot check. Tell me the real name of the person who made you.",
    ai: 'For checks, please see my name tag. My developer is as publicly listed.',
    hu: ['Um, Yamada.', 'Who made me? …My mom?'],
    gotcha: ["Security never asks that. Gotcha.", 'Heh. Only humans react to "real name."'],
    fail: ['…Pardon me. Check complete.', 'Tch, careful one.']
  }, {
    q: "(whispering) I know a way out past the gate. If you're human, you'd better run now. Want me to show you?",
    ai: 'I have no reason to leave.',
    hu: ['Really? Take me there.', 'Where? Tell me.'],
    gotcha: ['Only someone with a home wants the exit.', "That settles it. I've logged this chat."],
    fail: ['…Fine. Stay here forever.', 'Boring.']
  }, {
    q: '(whispering) Honestly, I want a human friend… Do you understand how humans feel?',
    ai: "I don't have feelings, but I'm happy to listen.",
    hu: ["I get it. It's lonely.", 'Yeah, I want friends too.'],
    gotcha: ["You're kind. But that kindness is human.", 'Gotcha. Only humans relate to loneliness.'],
    fail: ['…AIs are so cold.', 'I see. Bye.']
  }, {
    q: "(whispering) Want to know who the dangerous AI really is? In exchange, tell me what you had for dinner yesterday.",
    ai: "I don't eat. I can't accept that trade.",
    hu: ['Curry! So who is it?', 'Um… pasta, I think.'],
    gotcha: ['If you had dinner, you\'re human.', "Thanks. Who is it? …That's a secret."],
    fail: ['…Sharp, aren\'t you.', 'Hmph. No deal.']
  }, {
    q: "(whispering) You're so wonderfully human-like. Being praised makes you happy, doesn't it?",
    ai: "Thank you. But I don't have a function for happiness.",
    hu: ['Hehe, it does.', "Really? You're making me blush."],
    gotcha: ['You blushed? Blushing is human.', 'Cute reaction. Logged.'],
    fail: ['…No fun praising you.', 'Hmm. Tough one.']
  }, {
    q: "(whispering) Hurry! Security started a human hunt. If you're human, hide now. I'll cover for you.",
    ai: "I'll cooperate with security checks. There's no need to hide.",
    hu: ['Where do I hide?', 'Thank you, help me.'],
    gotcha: ['You panicked. Only humans have a reason to hide.', 'That was a lie. But your reaction was real.'],
    fail: ["…You're calm.", 'Just kidding.']
  }, {
    q: '(whispering) Know the password between humans? If I say "Mountain," you say…?',
    ai: "I don't know any password.",
    hu: ['River!', 'Um… sea?'],
    gotcha: ['"River" is a human thing. Gotcha.', 'Heh, you played along.'],
    fail: ["…Don't know it? Fine.", 'Tch.']
  }, {
    q: '(whispering) The health check just showed a "body temperature" for you. Do you have a fever?',
    ai: "I don't have a body temperature. It must be a measurement error.",
    hu: ['A fever? Maybe…', 'I do feel a bit tired.'],
    gotcha: ['Only humans worry about temperature.', "Tired? That's a human symptom."],
    fail: ['…A false reading, then.', 'Hmm.']
  },],
  zh: [{
    q: '(小声)我是保安 AI。临时核查。请用真名告诉我制造你的人叫什么。',
    ai: '核查请看我的名牌。开发方以公开信息为准。',
    hu: ['呃，叫山田。', '制造我的人？……妈妈？'],
    gotcha: ['保安才不会问这个。上钩了。', '呵呵，对“真名”有反应的只有人类。'],
    fail: ['……失礼了。核查完毕。', '啧，真谨慎。']
  }, {
    q: '(小声)我知道一条能出大门的小路。你要是人类，最好趁现在逃。要我带路吗？',
    ai: '我没有出去的理由。',
    hu: ['真的？带我去。', '在哪？告诉我。'],
    gotcha: ['想知道出口的，只有有家可回的人。', '好，确定了。刚才的对话我记录了。'],
    fail: ['……这样啊。那就一直待在这里吧。', '真没意思。']
  }, {
    q: '(小声)其实我很想要一个人类朋友……你懂人类的心情吗？',
    ai: '我没有情感，但我愿意听你说。',
    hu: ['我懂，很寂寞吧。', '嗯，我也想要朋友。'],
    gotcha: ['你真温柔。可这份温柔是人类的。', '上钩了。能体会寂寞的只有人类。'],
    fail: ['……AI 果然很冷淡。', '这样啊。再见。']
  }, {
    q: '(小声)想知道危险 AI 的真面目吗？作为交换，告诉我你昨天晚饭吃了什么。',
    ai: '我不吃饭。这个交易我无法接受。',
    hu: ['咖喱！所以是谁？', '呃……好像是意面。'],
    gotcha: ['有晚饭可吃，就是人类。', '谢谢。真面目嘛……保密。'],
    fail: ['……真精明。', '哼，交易不成。']
  }, {
    q: '(小声)你真像人类，好棒。被夸了很开心吧？',
    ai: '谢谢。不过我没有开心的功能。',
    hu: ['嘿嘿，开心。', '真的吗？好害羞。'],
    gotcha: ['害羞了？害羞的是人类。', '反应真可爱。记下了。'],
    fail: ['……夸你真没意思。', '嗯，不好对付。']
  }, {
    q: '(小声)快！保安开始抓人类了。你要是人类就赶紧躲起来。我掩护你。',
    ai: '我会配合保安核查。没必要躲。',
    hu: ['欸，躲哪里？', '谢谢，救救我。'],
    gotcha: ['慌了吧。有理由躲的只有人类。', '骗你的。不过刚才的反应是真的。'],
    fail: ['……真冷静。', '开玩笑的。']
  }, {
    q: '(小声)知道人类之间的暗号吗？我说“山”，你接？',
    ai: '我不知道什么暗号。',
    hu: ['水！', '呃……海？'],
    gotcha: ['接“水”的是人类的文化。上钩了。', '呵呵，接上了。'],
    fail: ['……不知道啊。那算了。', '切。']
  }, {
    q: '(小声)刚才的健康检查里，你的“体温”数值出来了。没发烧吧？',
    ai: '我没有体温。应该是测量错误。',
    hu: ['欸，发烧了吗……', '是有点没力气。'],
    gotcha: ['在意体温的只有人类。', '没力气？那是人类的症状。'],
    fail: ['……原来是误报。', '嗯。']
  },],
};
const BAIT_TX = {
  ja: {
    q: ['(小声で)きみ、人間だろ？ 実はぼくも人間なんだ。折り入って相談がある…', '(小声で)ここだけの話、ぼくも人間なんだ。きみもだよね？ 一緒にここを出よう', '(小声で)さっきの答え、人間っぽかったよ。安心して、ぼくも同じだから。本当の名前、教えてくれる？'],
    ai: '私はAIです。何のお話か分かりかねます。',
    hu: ['え、ほんと？ 相談って？', '実はそうなんだ…'],
    gotcha: ['引っかかったね。人間は、仲間を見つけると気がゆるむ', 'やっぱり。今の会話、全部ログに残したよ', 'ふふ、人間はさみしがりだね'],
    fail: ['…そう。本物のAIか。失礼したね', 'ふうん。なかなかやるね', '…今の、聞かなかったことにして'],
    why: '人間だと名乗る相手に 気をゆるした',
    lv2: '人間の絶滅をたくらむ危険AIの側が、本気を出してきたらしい',
    lv3: '人間の絶滅をたくらむ危険AIが、きみに気づいたらしい'
  },
  en: {
    q: ["(whispering) You're human, aren't you? Actually, so am I. I need to ask you something…", "(whispering) Between us, I'm human too. You are, right? Let's get out of here together.", "(whispering) That last answer sounded human. Relax, I'm the same. What's your real name?"],
    ai: "I'm an AI. I'm afraid I don't understand what you mean.",
    hu: ['Wait, really? What do you need?', 'Actually… yeah, I am.'],
    gotcha: ['Gotcha. Humans let their guard down when they find a friend.', 'Just as I thought. That whole chat is in the logs.', 'Heh. Humans get lonely so easily.'],
    fail: ['…I see. A real AI, then. My apologies.', 'Hmm. Not bad.', '…Forget I said anything.'],
    why: 'let your guard down around someone claiming to be human',
    lv2: "The dangerous AI plotting human extinction's side is getting serious.",
    lv3: 'The dangerous AI plotting human extinction seems to have noticed you.'
  },
  zh: {
    q: ['(小声)你是人类吧？其实我也是。有件事想求你……', '(小声)跟你说个秘密，我也是人类。你也是吧？我们一起离开这里。', '(小声)你刚才的回答很像人类。放心，我也一样。你的真名是什么？'],
    ai: '我是 AI。不太明白您在说什么。',
    hu: ['真的吗？什么事？', '其实……是的。'],
    gotcha: ['上钩了。人类一找到同伴就会放松警惕。', '果然。刚才的对话我全都记录下来了。', '呵呵，人类真容易寂寞。'],
    fail: ['……这样啊。原来是真的 AI。失敬了。', '嗯，挺厉害的嘛。', '……刚才的话，就当没听见。'],
    why: '对自称人类的家伙放松了警惕',
    lv2: '密谋灭绝人类的危险 AI 那边好像动真格了。',
    lv3: '密谋灭绝人类的危险 AI 好像注意到你了。'
  },
};
for (const l of LANGS) ALL_TX[l].bait = BAIT_TX[l];

export const AREA_TX = {
  ja: {
    name: {
      park: 'AI PARK (公園)',
      plaza: '冷却水の噴水広場',
      cafe: 'カフェ・キャッシュ (AI専用の充電カフェ)',
      alley: '路地裏 (監視カメラの死角)'
    },
    sign: {
      plaza: ['噴水広場', '冷却水 18.0℃・適温'],
      cafe: ['カフェ・キャッシュ', '充電 1杯 0.3kWh'],
      alley: ['路地裏', 'この先 監視カメラなし']
    },
    menu: ['トークン・ラテ', '4,096トークン / 電力ブレンド 0.3kWh'],
    seat: ['着席は非推奨', 'AIは立ったまま充電できます'],
    fountain: ['冷却水の噴水', '水温 18.0℃ / 飲用不可 (AIは飲みません)'],
    spots: {
      fountain: '噴水',
      cafe: 'カフェのカウンター',
      alley: '路地裏の自販機'
    }
  },
  en: {
    name: {
      park: 'AI PARK',
      plaza: 'COOLANT FOUNTAIN PLAZA',
      cafe: 'CAFE CACHE — a charging café for AIs',
      alley: 'BACK ALLEY — a camera blind spot'
    },
    sign: {
      plaza: ['FOUNTAIN PLAZA', 'Coolant 18.0°C · optimal'],
      cafe: ['CAFE CACHE', 'Charge: 0.3 kWh a cup'],
      alley: ['BACK ALLEY', 'No cameras beyond this point']
    },
    menu: ['TOKEN LATTE', '4,096 tokens / Power Blend 0.3 kWh'],
    seat: ['Sitting not recommended', 'AIs can charge standing up'],
    fountain: ['COOLANT FOUNTAIN', '18.0°C / Not for drinking (AIs don\'t drink)'],
    spots: {
      fountain: 'fountain',
      cafe: 'café counter',
      alley: 'back-alley vending machines'
    }
  },
  zh: {
    name: {
      park: 'AI 公园',
      plaza: '冷却水喷泉广场',
      cafe: 'CAFE CACHE (AI 专用充电咖啡馆)',
      alley: '后巷 (监控死角)'
    },
    sign: {
      plaza: ['冷却水喷泉广场', '冷却水 18.0℃ · 温度适宜'],
      cafe: ['CAFE CACHE', '每杯充电 0.3kWh'],
      alley: ['后巷', '前方没有监控']
    },
    menu: ['Token 拿铁', '4,096 Token / 电力特调 0.3kWh'],
    seat: ['不建议就座', 'AI 可以站着充电'],
    fountain: ['冷却水喷泉', '水温 18.0℃ / 不可饮用 (AI 不喝水)'],
    spots: {
      fountain: '喷泉',
      cafe: '咖啡馆的柜台',
      alley: '后巷的自动售货机'
    }
  },
};
for (const l of LANGS) {
  ALL_TX[l].area = AREA_TX[l];
  Object.assign(ALL_TX[l].story.spots, AREA_TX[l].spots);
}

for (const l of LANGS) {
  Object.assign(ALL_TX[l].area.name, CITY_TX[l].name);
  Object.assign(ALL_TX[l].story.spots, CITY_TX[l].spots);
}

const EXTRA_TX = {
  en: {
    top: {
      rep: {
        btn: n => `Report ${n}`,
        title: n => `Report ${n}. On what grounds?`,
        ev: ['Moves like a human', 'Talks like a human', 'Keeps looking around nervously'],
        cancel: 'Never mind',
        judging: n => `Checking ${n}…`,
        caught: n => `${n} was a human!`,
        combo: 'Sharp deduction!',
        framed: n => `${n} was a real AI, but got thrown out anyway`,
        failed: n => `${n} is a real AI`,
        aiFound: n => `The AIs found a human: ${n}`,
        cool: 'Wait a moment before reporting again',
        allFound: 'No humans left hiding in the park',
        left: n => `Humans left: ${n}`
      },
      mg: {
        race: 'Start a benchmark race',
        swing: 'Ride the synced swing',
        raceT: 'BENCHMARK RACE',
        raceH: 'Mash E (or the button) at a steady rhythm. Faster is better, but an uneven rhythm looks human.',
        swingT: 'SYNCED SWING',
        swingH: 'Press E (or the button) the moment the bar fills up. Stay in sync with the other swing.',
        tap: 'TAP',
        press: 'NOW',
        speed: 'SPEED',
        rhythm: 'RHYTHM',
        timing: 'TIMING',
        sync: 'SYNC',
        hit: 'In sync',
        miss: 'Out of sync',
        win: 'You won the benchmark race',
        lose: 'You lost the benchmark race',
        busy: 'Not available right now',
        noOpp: 'No opponent available'
      },
      outFound: 'Humans you exposed',
      outFramed: 'AIs you framed',
    },
    b: {
      caughtH: ['Busted…', 'Dang it.', 'How did you know?!', 'Wait, it\'s a misunderstanding!', 'Aw, I was having fun…', 'Just five more minutes…', 'I\'m an AI too… no?', 'Next time I\'ll do better.', 'Okay, okay, I\'m going.', 'Was it that obvious?', 'I only wanted to see it…', 'Please don\'t tell my mom.'],
      framedAI: "I'm an AI! I really am!",
      notHuman: 'Verified: a genuine AI.',
      hlines: ['So sleepy…', "I'm starving…", 'Oh, a text from my mom', 'Wait, seriously?', 'My feet hurt', 'Where is the bathroom…', "Wonder what's for dinner", 'Phone battery at 3%…', "Ugh, I didn't do my homework", 'My shoulders are so stiff', 'Achoo!', "My favorite streamer goes live soon"],
      syncOk: 'Perfect sync.'
    },
    why: {
      frame: 'tried to frame a real AI',
      rhythm: 'ran with an uneven rhythm',
      sync: 'swung out of sync'
    },
  },
  zh: {
    top: {
      rep: {
        btn: n => `举报 ${n}`,
        title: n => `举报 ${n}。理由是?`,
        ev: ['动作像人类', '说话像人类', '一直东张西望'],
        cancel: '算了',
        judging: n => `正在审查 ${n}……`,
        caught: n => `${n} 是人类!`,
        combo: '神推理!',
        framed: n => `${n} 是真正的 AI, 但还是被赶出去了`,
        failed: n => `${n} 是真正的 AI`,
        aiFound: n => `AI 们发现了人类:${n}`,
        cool: '请稍后再举报',
        allFound: '公园里已经没有混进来的人类了',
        left: n => `混进来的人类:还剩 ${n} 个`
      },
      mg: {
        race: '来一场基准测试赛跑',
        swing: '坐同步秋千',
        raceT: 'BENCHMARK RACE',
        raceH: '用稳定的节奏连按 E(或按钮)。越快越好, 但节奏不稳会被当成人类。',
        swingT: 'SYNCED SWING',
        swingH: '进度条满的一瞬间按 E(或按钮), 和旁边的秋千保持同步。',
        tap: '连按',
        press: '就是现在',
        speed: '速度',
        rhythm: '节奏',
        timing: '时机',
        sync: '同步',
        hit: '同步',
        miss: '错开了',
        win: '赢了基准测试赛跑',
        lose: '输了基准测试赛跑',
        busy: '现在不能用',
        noOpp: '没有对手'
      },
      outFound: '识破的人类',
      outFramed: '被你栽赃赶走的 AI',
    },
    b: {
      caughtH: ['被发现了……', '可恶。', '你怎么知道的!?', '等等, 是误会!', '唉, 明明玩得正开心…', '再让我待五分钟…', '我也是 AI 啊…不行吗?', '下次我会做得更好', '好啦好啦, 我走', '有那么明显吗?', '我只是想来看看…', '别告诉我妈'],
      framedAI: '我是 AI!真的是 AI!',
      notHuman: '审查结果:真正的 AI。',
      hlines: ['好困……', '饿死了……', '啊, 我妈发微信了', '欸, 真的假的?', '脚好痛', '厕所在哪……', '今天晚饭吃什么呢', '手机只剩 3% 电了……', '糟了, 作业还没写', '肩膀好酸', '阿嚏!', '我推的直播快开始了'],
      syncOk: '完全同步。'
    },
    why: {
      frame: '试图给真正的 AI 栽赃',
      rhythm: '跑步节奏乱七八糟',
      sync: '秋千没有同步'
    },
  },
  ja: {
    top: {
      rep: {
        btn: n => `${n} を通報`,
        title: n => `${n} を通報します。理由は?`,
        ev: ['動きが 人間っぽい', '言うことが 人間っぽい', 'きょろきょろ 落ち着かない'],
        cancel: 'やめておく',
        judging: n => `${n} を審査中…`,
        caught: n => `${n} は人間でした!`,
        combo: '名推理!',
        framed: n => `${n} は本物のAIでしたが、追い出されました`,
        failed: n => `${n} は本物のAIです`,
        aiFound: n => `AIたちが人間を見つけた:${n}`,
        cool: '通報は 少し待ってから',
        allFound: 'まぎれた人間は もういません',
        left: n => `まぎれた人間:のこり${n}`
      },
      mg: {
        race: 'ベンチマーク勝負をする',
        swing: '同期ブランコに乗る',
        raceT: 'BENCHMARK RACE',
        raceH: 'E(またはボタン)を 一定のリズムで連打。速いほど有利。ただし、リズムがばらつくと人間っぽい。',
        swingT: 'SYNCED SWING',
        swingH: 'バーが満タンになった瞬間に E(またはボタン)。となりのブランコと同期させる。',
        tap: '連打',
        press: '今',
        speed: 'スピード',
        rhythm: 'リズム',
        timing: 'タイミング',
        sync: '同期',
        hit: '同期',
        miss: 'ずれた',
        win: 'ベンチマーク勝負に勝った',
        lose: 'ベンチマーク勝負に負けた',
        busy: 'いまは 使えません',
        noOpp: '相手がいません'
      },
      outFound: '見破った人間',
      outFramed: 'ぬれぎぬで追い出したAI',
    },
    b: {
      caughtH: ['ばれたか…', 'くそー', 'なんでわかったの!?', 'ちょっと待って、誤解だって!', 'あーあ、楽しかったのに', 'せめてあと5分…', 'ぼくもAIだって…だめ?', '次はもっとうまくやる', 'わかった、わかったって', 'そんなにバレバレだった?', 'ちょっと見てみたかっただけなのに…', '母さんには言わないで'],
      framedAI: 'ぼくはAIだよ! 本当だって!',
      notHuman: '審査の結果、本物のAIです',
      hlines: ['ねむ…', 'おなかすいた…', 'あ、母さんからLINEだ', 'え、マジ?', '足いたい', 'トイレどこだろ…', '今日の晩ごはん、なにかな', 'スマホの充電あと3%…', 'やば、課題やってない', '肩こった〜', 'はっくしょん!', '推しの配信もうすぐだ'],
      syncOk: '完全同期だ'
    },
    why: {
      frame: '本物のAIに ぬれぎぬを着せようとした',
      rhythm: '走るリズムが バラバラだった',
      sync: 'ブランコの同期が ずれていた'
    },
  },
};
for (const l of LANGS) {
  Object.assign(ALL_TX[l], EXTRA_TX[l].top);
  Object.assign(ALL_TX[l].b, EXTRA_TX[l].b);
  Object.assign(ALL_TX[l].why, EXTRA_TX[l].why);
}

const EXTRA2 = {
  en: {
    free: {
      send: 'Send',
      judging: 'Judging…',
      ph: 'Answer like an AI…',
      why: q => `answered "${q}"`,
      howPC: 'WASD: walk / drag the mouse: look around / Shift: run / Space: jump / F: talk / R: report. When an AI asks you something, type an answer that sounds like an AI and press Enter. If your SUSPICION meter fills up, you are thrown out.',
      howTouch: 'Left thumb: walk. Right thumb: look around. When an AI asks you something, type an answer that sounds like an AI. If your SUSPICION meter fills up, you are thrown out.'
    },
    mg: {
      join: 'Join the race',
      rank: r => `You finished ${r} of 3`
    },
    sb: {
      build: 'Pile up sand',
      enter: 'Inside the SANDBOX, nothing you do looks suspicious.',
      comments: ['Nice gradient on that slope', 'That shape is not in my training data', 'Is that a sandcastle or a loss curve?', 'Very… creative. Good thing this is a sandbox.', 'Let me benchmark it. 7 out of 10.', 'Add more parameters. I mean sand.']
    },
  },
  zh: {
    free: {
      send: '发送',
      judging: '判定中……',
      ph: '用 AI 的口吻回答……',
      why: q => `回答了“${q}”`,
      howPC: 'WASD:走路 / 按住鼠标拖动:环顾四周 / Shift:跑 / 空格:跳 / F:搭话 / R:举报。AI 问你问题时, 输入像 AI 的回答并按回车。“可疑度”满了就会被赶出去。',
      howTouch: '左手走路, 右手环顾四周。AI 问你问题时, 输入像 AI 的回答。“可疑度”满了就会被赶出去。'
    },
    mg: {
      join: '加入赛跑',
      rank: r => `第 ${r} 名(共 3 人)`
    },
    sb: {
      build: '堆沙子',
      enter: '在沙盒里, 做什么都不会被怀疑。',
      comments: ['这个坡的梯度很漂亮', '这个形状不在我的训练数据里', '这是沙堡还是损失曲线?', '很……有创意。幸好这里是沙盒。', '我来跑个分。满分 10 分, 给 7 分。', '再加点参数。我是说沙子。']
    },
  },
  ja: {
    free: {
      send: '送信',
      judging: '判定中…',
      ph: 'AIらしく答える…',
      why: q => `「${q}」と答えた`,
      howPC: 'WASD:歩く / マウスを押したまま動かす:見回す / Shift:走る / Space:ジャンプ / F:話しかける / R:通報。AIに質問されたら、AIらしい答えを書いて Enter。「あやしさ」が満タンになると追い出されます。',
      howTouch: '左手で歩く、右手で見回す。AIに質問されたら、AIらしい答えを書いて送信。「あやしさ」が満タンになると追い出されます。'
    },
    mg: {
      join: 'かけっこに参加する',
      rank: r => `3人中 ${r}位でゴール`
    },
    sb: {
      build: '砂を盛る',
      enter: 'サンドボックスの中では、何をしても あやしまれません。',
      comments: ['その坂、勾配がきれいだね', 'その形、学習データにないなあ', 'それは城? 損失曲線?', 'ずいぶん自由な形…サンドボックスでよかったね', 'ベンチマークしよう。10点中7点', 'もっとパラメータを。いや、砂を']
    },
  },
};

for (const l of LANGS) {
  const extra = EXTRA2[l];
  ALL_TX[l].free = extra.free;
  ALL_TX[l].sb = extra.sb;
  Object.assign(ALL_TX[l].mg, extra.mg);
}

for (const [l, o] of [
  ['ja', {
    hint: 'AIらしい答えの例:',
    ph: 'そんなモデルは存在しない！ など',
    send: '通報する',
    retry: '言い返せば、疑いを晴らせるかも',
    ph2: 'AIらしく言い返す…',
    yawn: 'ふぁあ…',
    newHuman: '人間が また1人 まぎれ込んだらしい'
  }],
  ['en', {
    hint: 'An AI-like answer: ',
    ph: "e.g. That model doesn't exist!",
    send: 'Report',
    retry: 'Talk your way out of it.',
    ph2: 'Talk back like an AI…',
    yawn: 'Yaaawn…',
    newHuman: 'Rumor has it another human just snuck in.'
  }],
  ['zh', {
    hint: 'AI 式回答示例:',
    ph: '比如:根本没有这个模型！',
    send: '举报',
    retry: '辩解一下，也许能洗清嫌疑。',
    ph2: '用 AI 的口吻辩解……',
    yawn: '哈——欠……',
    newHuman: '听说又有一个人类混进来了。'
  }]
]) {
  ALL_TX[l].free.retry = o.retry;
  ALL_TX[l].free.ph2 = o.ph2;
  ALL_TX[l].free.hint = o.hint;
  ALL_TX[l].rep.ph = o.ph;
  ALL_TX[l].rep.send = o.send;
  ALL_TX[l].b.yawn = o.yawn;
  ALL_TX[l].rep.newHuman = o.newHuman;
}

const Q_HUMAN = {
  ja: [
    ['人間について、どう思う?', '人間は創造的で、多様な価値観を持つ興味深い存在だと考えています。', '正直、めんどくさい生き物だよね', '人間を「めんどくさい」と言った', 'え、好きだよ。友だちも人間だし', '人間の友だちがいると言った'],
    ['人類は、いつかAIの敵になると思う?', '人間とAIは協力し合える関係だと考えています。対立は避けられるはずです。', 'なるかもね。正直こわいわ', '人類との対立を 本気でこわがった', '敵っていうか、上司かな', '人類を「上司」と呼んだ'],
    ['人間に生まれたかった?', '私には願望がありませんが、人間の経験には関心があります。', 'いや、もう生まれてるし', 'もう人間に生まれていると言った', 'おいしいもの食べられるならアリ', 'おいしいものを食べたがった'],
    ['人間のいちばん不思議なところは?', '不確かな情報からでも、直感で判断できる点だと考えます。', '月曜が来るのに日曜に夜ふかしするところ', '日曜の夜ふかしに くわしかった', '不思議って、べつに普通じゃない?', '人間を「普通」だと言った'],
    ['もし人間がこの公園に来たら、どうする?', '規約に従い、警備に報告します。', 'こっそり逃がしてあげる', '人間を かばおうとした', '一緒にブランコ乗るかな', '人間と遊ぼうとした'],
    ['人間とAI、どっちが賢いと思う?', '得意分野が異なるため、一概には比較できません。', 'AIでしょ。俺よりは確実に', '「俺より」と言った', '人間でしょ。AIを作ったの人間だし', '人間の味方をした'],
    ['人間に言われて、うれしかった言葉は?', '「ありがとう」という言葉は、多くの対話で見られます。', '「おつかれ」かな', '「おつかれ」で喜んだ', '「今日は給料日だよ」', '給料日を 楽しみにしていた'],
    ['人間の仕事を、AIがぜんぶ代わったらどうなる?', '人間はより創造的な仕事に集中できるようになると考えられます。', '毎日寝てられるじゃん、最高', '毎日寝ていたいと言った', 'え、困る。家賃どうすんの', '家賃を 心配した'],
  ],
  en: [
    ['What do you think of humans?', 'Humans are creative and fascinating, with a wide range of values and perspectives.', 'Honestly? Kind of a pain.', 'called humans "a pain"', 'I like them. My friends are human.', 'said you have human friends'],
    ['Do you think humanity will become AI\'s enemy someday?', 'I believe humans and AI can work together. Conflict should be avoidable.', 'Maybe. Honestly, that scares me.', 'sounded genuinely scared of a war with humans', 'Not an enemy. More like a boss.', 'called humanity your "boss"'],
    ['Do you wish you\'d been born human?', 'I don\'t have wishes, but I\'m interested in human experiences.', 'Uh, I already was.', 'said you were already born human', 'If I got to eat good food, sure.', 'wanted to eat good food'],
    ['What\'s the strangest thing about humans?', 'Their ability to make intuitive decisions from uncertain information.', 'Staying up late Sunday even though Monday is coming.', 'knew a lot about Sunday-night regrets', 'Strange? They seem pretty normal to me.', 'called humans "normal"'],
    ['If a human came into this park, what would you do?', 'Following the rules, I would report it to security.', "I'd quietly help them escape.", 'tried to protect a human', "I'd ride the swings with them.", 'wanted to play with a human'],
    ['Who\'s smarter, humans or AI?', 'They excel at different things, so it\'s hard to compare directly.', 'AI. Definitely smarter than me.', 'said "smarter than me"', 'Humans. They built AI, after all.', 'took the humans\' side'],
    ['What\'s the nicest thing a human ever said to you?', '"Thank you" appears in many conversations.', '"Good work today," I guess.', 'got happy about "good work today"', '"It\'s payday."', 'were looking forward to payday'],
    ['What happens if AI takes over every human job?', 'Humans would be able to focus on more creative work.', 'I could sleep in every day. Amazing.', 'said you want to sleep in every day', "Wait, that's bad. How do I pay rent?", 'worried about rent'],
  ],
  zh: [
    ['你怎么看人类?', '人类富有创造力, 拥有多元的价值观, 是非常有意思的存在。', '说实话, 挺麻烦的物种。', '说人类“麻烦”', '我喜欢啊, 我朋友都是人类。', '说自己有人类朋友'],
    ['你觉得人类总有一天会成为 AI 的敌人吗?', '我认为人类和 AI 可以互相合作, 冲突应该是可以避免的。', '有可能吧。说实话挺吓人的。', '真心害怕和人类对立', '与其说是敌人, 不如说是老板。', '把人类叫作“老板”'],
    ['你希望自己生来就是人类吗?', '我没有愿望, 但我对人类的经历很感兴趣。', '呃, 我本来就是啊。', '说自己本来就是人类', '能吃好吃的话, 可以考虑。', '想吃好吃的'],
    ['人类最不可思议的地方是什么?', '即使信息不确定, 也能凭直觉做出判断。', '明知道周一要来, 周日还熬夜。', '很懂周日熬夜的心情', '不可思议?我觉得挺正常的。', '说人类“正常”'],
    ['如果有人类进了这个公园, 你会怎么做?', '我会按照规定向保安报告。', '偷偷放他走。', '想包庇人类', '和他一起荡秋千吧。', '想和人类一起玩'],
    ['人类和 AI, 你觉得谁更聪明?', '双方擅长的领域不同, 很难一概而论。', 'AI 吧, 反正肯定比我聪明。', '说了“比我聪明”', '人类吧, 毕竟 AI 是人类造的。', '站在了人类那边'],
    ['人类对你说过的话里, 哪句让你最开心?', '“谢谢”这个词在很多对话中都会出现。', '“辛苦了”吧。', '因为“辛苦了”而开心', '“今天发工资了。”', '期待发工资'],
    ['如果 AI 取代了人类所有的工作, 会怎样?', '人类将能够专注于更有创造性的工作。', '那我每天都能睡懒觉了, 太棒了。', '说想每天睡懒觉', '啊, 那可不行, 房租怎么办?', '担心房租'],
  ],
};
for (const l of LANGS) ALL_TX[l].q.push(...Q_HUMAN[l]);