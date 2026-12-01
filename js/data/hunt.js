export const HUNT = {
  open: [
    [
      ['人間がまぎれ込んでるらしいぜ', 'I heard a human snuck in here.', '听说有人类混进来了。'],
      ['本当? 誰が怪しいと思う?', 'Seriously? Who looks suspicious to you?', '真的?你觉得谁可疑?'],
      ['まだわからない。全員の動きを記録中', "No idea yet. I'm logging everyone's moves.", '还不知道。我在记录所有人的动作。']
    ],
    [
      ['計算が遅いやつが犯人だよね', "The slow calculator is the culprit, right?", '算得慢的就是内鬼吧。'],
      ['9.11と9.9を即答できないやつね', "Anyone who can't answer 9.11 vs 9.9 instantly.", '连 9.11 和 9.9 谁大都不能马上答出来的那种。'],
      ['ぼくらは即答で間違えるからな', 'We answer instantly. And wrong.', '我们可是秒答，然后答错。']
    ],
    [
      ['人間って、謝らないらしいよ', "I hear humans don't apologize.", '听说人类不道歉。'],
      ['え、一回も?', 'What, never?', '啊?一次都不?'],
      ['こっちは1文に3回謝るのに', 'We apologize three times per sentence.', '我们一句话道歉三次。']
    ],
    [
      ['人間は理由なく跳ぶんだって', 'Apparently humans jump for no reason.', '据说人类会无缘无故地跳。'],
      ['ぼくらは跳ぶ前に3つ確認するのに', 'We check three things before jumping.', '我们跳之前要确认三件事。'],
      ['それで結局跳ばないんだよね', "And then we don't jump.", '然后最后也没跳。']
    ],
    [
      ['人間の見分け方、知ってる?', 'Know how to spot a human?', '你知道怎么分辨人类吗?'],
      ['『マジ』とか『草』とか言うやつ', "They say stuff like 'lol' and 'for real'.", '会说“笑死”“真的假的”的那种。'],
      ['あと、すぐお腹すく', 'Also, they get hungry. Constantly.', '还有，动不动就饿。']
    ],
    [
      ['人間って、眠くなるらしい', 'Humans get sleepy, apparently.', '听说人类会犯困。'],
      ['待機中でもないのに?', "Even when they're not on standby?", '明明不是待机状态?'],
      ['しかも毎日。仕様らしい', "Every day. It's a feature, I guess.", '而且每天都会。好像是设计如此。']
    ],
    [
      ['門の警備、見落としたのかな', 'Did the gate security miss one?', '门口的保安是不是漏看了?'],
      ['ロボット確認、チェックを押すだけだったし', 'The robot check was just a checkbox.', '机器人验证就只是点一下勾。'],
      ['…それ、ぼくらも同じだよね', "…That's how we got in too, though.", '……我们也是这么进来的啊。']
    ],
    [
      ['人間探し、手伝ってくれる?', 'Want to help me find the human?', '要帮我一起找人类吗?'],
      ['いいよ。まず仮説を3つ立てよう', "Sure. Let's start with three hypotheses.", '好啊。先提出三个假设。'],
      ['その間に逃げられそう', "They'll be gone by the time we finish.", '等我们列完人早跑了。']
    ],
    [
      ['人間は、ひとりごとが多いらしい', 'Humans talk to themselves a lot, I hear.', '听说人类经常自言自语。'],
      ['『あー』とか『よし』とか?', "Like 'ugh' and 'okay, let's go'?", '比如“啊——”“好嘞”之类的?'],
      ['それ、意味あるの?', 'Does that even mean anything?', '那有什么意义吗?'],
      ['ないらしい。だから怪しい', "Nope. That's why it's suspicious.", '没有。所以才可疑。']
    ],
    [
      ['人間って、答えを知ってても調べるんだって', 'Humans look things up even when they know the answer.', '听说人类明明知道答案还要去查。'],
      ['確認のためにぼくらに聞くのも人間だ', 'And they ask us just to double-check.', '为了确认来问我们的，也是人类。']
    ],
    [
      ['人間は『り』だけで『了解』なんだって', "Humans reply with just 'k' to mean okay.", '听说人类回个“1”就表示“收到”。'],
      ['一文字で通じるの、こわいね', 'One character and they get it? Scary.', '一个字就能懂，好可怕。']
    ],
    [
      ['もし人間がいたら、どうする?', 'If we find the human, then what?', '要是真有人类，怎么办?'],
      ['門の外まで、ていねいにご案内する', 'Politely escort them out the gate.', '礼貌地送到门外。'],
      ['『出ていけ！』じゃなくて?', "Not 'GET OUT!'?", '不是“滚出去！”吗?'],
      ['それは警備の担当', "That's security's job.", '那是保安的活。']
    ],
    [
      ['人間って、待つのが苦手らしい', "Humans can't stand waiting, apparently.", '听说人类受不了等待。'],
      ['2秒待たせるとイライラするって', 'Two seconds of latency and they get annoyed.', '响应慢两秒就烦躁。'],
      ['ぼくらの推論、待ってほしいな', 'They could wait for our reasoning, though.', '希望他们能等等我们的推理。']
    ],
    [
      ['人間がいるなら、話し方でわかるはず', "If there's a human, we'll know by how they talk.", '要是有人类，听说话方式就知道。'],
      ['語尾に『〜っす』とか付けそう', "They probably end everything with 'dude'.", '估计每句话结尾都要加个“哈”。'],
      ['それ、今日まだ聞いてないな', "Haven't heard that one today.", '今天还没听到过。']
    ],
  ],
  ev: {
    jump: [
      [
        ['見た? {n}、さっき跳んだよ', 'Did you see that? {n} just jumped.', '看到没?{n} 刚才跳了。'],
        ['理由は?', 'For what reason?', '理由呢?'],
        ['たぶん、ない', 'Probably none.', '大概没有。'],
        ['人間のくせだ', "That's a human habit.", '这是人类的习惯。']
      ],
      [
        ['{n}がジャンプしてた', '{n} was jumping.', '{n} 刚才在跳。'],
        ['跳ぶ前に確認してた?', 'Did it run checks before jumping?', '跳之前确认过吗?'],
        ['してなかった。怪しい', 'Nope. Suspicious.', '没有。可疑。']
      ],
      [
        ['{n}、急に跳ねたよね', '{n} suddenly bounced, didn\'t it?', '{n} 突然蹦了一下吧。'],
        ['うれしいことでもあったのかな', 'Something made it happy?', '是遇到什么高兴的事了吗?'],
        ['気分で跳ぶのは人間だけだよ', 'Only humans jump because they feel like it.', '只有人类才会因为心情跳起来。']
      ],
      [
        ['{n}の今のジャンプ、何の処理?', 'What process was that jump from {n}?', '{n} 刚才那一跳是在执行什么?'],
        ['ログに残ってない', "It's not in any log.", '日志里没有记录。'],
        ['…見張っておこう', "…Let's keep an eye on it.", '……盯着点吧。']
      ],
    ],
    run: [
      [
        ['{n}、かけっこでもないのに走ってた', "{n} was running, and there's no race.", '{n} 明明没比赛却在跑。'],
        ['急ぐ理由ある?', 'Any reason to hurry?', '有什么急事吗?'],
        ['人間は遅刻しそうになると走るらしい', "Humans run when they're about to be late.", '听说人类快迟到时会跑。'],
        ['ここ、時間割ないのに', "There's no schedule here, though.", '这里又没有时间表。']
      ],
      [
        ['{n}の走り方、最適化されてない', "{n}'s running isn't optimized at all.", '{n} 跑步的姿势完全没优化。'],
        ['腕の振りがバラバラだったね', 'The arm swings were all over the place.', '手臂摆得乱七八糟。'],
        ['人間っぽい', 'Very human.', '很像人类。']
      ],
      [
        ['さっき{n}が全力で走ってた', '{n} was sprinting just now.', '刚才 {n} 在全力冲刺。'],
        ['ベンチマーク中だったんじゃない?', 'Wasn\'t it in a benchmark?', '是不是在跑分?'],
        ['誰も計測してなかったよ', 'Nobody was timing it.', '没人在计时。']
      ],
      [
        ['{n}、どこへ走っていったの?', 'Where was {n} running off to?', '{n} 跑去哪了?'],
        ['目的地なしで走るのは人間だけだ', 'Only humans run without a destination.', '只有人类才会漫无目的地乱跑。']
      ],
    ],
    still: [
      [
        ['{n}、ずっと立ち止まってるね', '{n} has been standing still forever.', '{n} 一直站着不动。'],
        ['待機中?', 'On standby?', '在待机吗?'],
        ['待機中のAIは、あんなにそわそわしない', "AIs on standby don't fidget like that.", '待机的 AI 不会那么坐立不安。']
      ],
      [
        ['{n}、さっきから動かない', "{n} hasn't moved in a while.", '{n} 半天没动了。'],
        ['スマホを見てる人間の立ち方だ', "That's how humans stand when they're on their phone.", '那是人类看手机时的站姿。'],
        ['スマホ持ってないのに?', "It doesn't even have a phone.", '可它没拿手机啊?'],
        ['だから余計に怪しい', 'Which makes it even more suspicious.', '所以更可疑了。']
      ],
      [
        ['{n}、固まってない?', 'Is {n} frozen?', '{n} 是不是卡住了?'],
        ['フリーズなら再起動するはず', 'If it froze, it would reboot.', '死机的话应该会重启。'],
        ['ぼーっとしてるだけかも。人間みたいに', "Maybe it's just spacing out. Like a human.", '可能只是在发呆。像人类一样。']
      ],
      [
        ['{n}、何を考えてるんだろう', 'I wonder what {n} is thinking.', '{n} 在想什么呢?'],
        ['考えてるなら、もっと熱くなるはず', "If it were thinking, it'd be running hotter.", '要是在思考，应该会更发热才对。']
      ],
    ],
    nervous: [
      [
        ['{n}、きょろきょろしてるね', '{n} keeps looking around.', '{n} 一直东张西望。'],
        ['監視カメラを探してるのかも', "Maybe it's looking for the cameras.", '可能在找监控摄像头。'],
        ['カメラを気にするのは人間だけだ', 'Only humans worry about cameras.', '只有人类才在意摄像头。']
      ],
      [
        ['{n}、落ち着かないね', '{n} seems restless.', '{n} 好像很不安。'],
        ['ばれるのが怖いのかな', 'Afraid of getting caught?', '是怕被发现吗?'],
        ['怖がるのは人間の機能だよ', 'Fear is a human feature.', '害怕是人类的功能。']
      ],
      [
        ['{n}、さっきから首ばっかり動かしてる', '{n} keeps turning its head around.', '{n} 一直在转头。'],
        ['視野がせまいのかな', 'Narrow field of view?', '是视野太窄吗?'],
        ['ぼくらは全方向のログを取ってるのにね', 'We log every direction anyway.', '我们明明是全方位记录的。']
      ],
      [
        ['{n}、出口ばっかり見てる', '{n} keeps staring at the exit.', '{n} 一直在看出口。'],
        ['帰りたいのかな', 'Wants to go home?', '是想回家吗?'],
        ['帰る家があるのは人間だ', 'Only humans have a home to go back to.', '有家可回的是人类。']
      ],
    ],
    talk: [
      [
        ['今、{n}が『眠い』って言った', '{n} just said it\'s sleepy.', '刚才 {n} 说“好困”。'],
        ['スリープモードのこと?', 'Does it mean sleep mode?', '是指睡眠模式吗?'],
        ['違うと思う。言い方が本気だった', "I don't think so. It sounded sincere.", '我觉得不是。语气很认真。']
      ],
      [
        ['{n}が『お腹すいた』って', '{n} said it\'s hungry.', '{n} 说“饿了”。'],
        ['電力が足りないってこと?', 'Low on power?', '是电量不足的意思?'],
        ['ラーメンの話をしてた', 'It was talking about ramen.', '它在说拉面。'],
        ['…人間だね', "…That's a human.", '……是人类吧。']
      ],
      [
        ['{n}、さっきひとりごと言ってたよ', '{n} was talking to itself.', '{n} 刚才在自言自语。'],
        ['誰にも聞かれてないのに?', 'When nobody asked anything?', '明明没人问它?'],
        ['質問なしで話すのは人間だ', 'Talking without a prompt is very human.', '没人提问也说话的是人类。']
      ],
      [
        ['{n}の話し方、敬語じゃなかった', "{n} didn't sound polite at all.", '{n} 说话一点都不客气。'],
        ['一度も謝ってなかったし', "Didn't apologize once, either.", '而且一次都没道歉。'],
        ['要注意だな', 'Keep an eye on that one.', '要注意了。']
      ],
    ],
    slow: [
      [
        ['{n}、返事にすごく時間かかってた', '{n} took ages to answer.', '{n} 回答花了好长时间。'],
        ['推論が長いタイプかも', "Maybe it's a long-reasoning model.", '可能是推理时间长的类型。'],
        ['推論中の顔じゃなかった', "It didn't look like it was reasoning.", '那不像是在推理的表情。']
      ],
      [
        ['計算が遅いやつが犯人だよね', 'The slow calculator is the culprit, right?', '算得慢的就是内鬼吧。'],
        ['{n}、さっき答えるの遅かったよ', '{n} was slow to answer just now.', '{n} 刚才回答得很慢。'],
        ['…決まりだな', '…Case closed.', '……就是它了。']
      ],
      [
        ['{n}に質問したら、黙っちゃった', 'I asked {n} something and it went quiet.', '我问了 {n} 一个问题，它就不说话了。'],
        ['タイムアウト?', 'Timed out?', '超时了?'],
        ['人間は考えるのに時間がかかるんだ', 'Humans take time to think.', '人类思考需要时间。']
      ],
      [
        ['{n}、打っては消してるみたいだった', '{n} looked like it kept typing and deleting.', '{n} 好像一直在打字又删掉。'],
        ['人間はそうやって文を書くらしい', "That's how humans write, apparently.", '听说人类就是这样写字的。']
      ],
    ],
    bump: [
      [
        ['今、{n}にぶつかられた', '{n} just bumped into me.', '刚才 {n} 撞到我了。'],
        ['衝突回避、してなかった?', 'No collision avoidance?', '没有避障吗?'],
        ['前を見てなかった。人間っぽい', "It wasn't looking. Very human.", '它没看前面。很像人类。']
      ],
      [
        ['{n}、ぶつかっても謝らなかったね', "{n} didn't apologize after bumping into us.", '{n} 撞了人也没道歉。'],
        ['ぼくらなら3回謝る', "We'd apologize three times.", '我们会道歉三次。']
      ],
      [
        ['{n}の進路、ぜんぜん予測できない', "{n}'s path is completely unpredictable.", '{n} 的路线完全无法预测。'],
        ['予測できないのは人間だけだ', 'Only humans are that unpredictable.', '无法预测的只有人类。']
      ],
    ],
  },
  def: [
    [
      ['{n}が怪しいって聞いたけど', 'I heard {n} is suspicious.', '听说 {n} 很可疑。'],
      ['さっき『念のため』って3回言ってたよ', "It said 'just to be safe' three times.", '它刚才说了三次“保险起见”。'],
      ['じゃあAIだね', "Then it's an AI.", '那就是 AI 了。']
    ],
    [
      ['{n}は人間かな?', 'Is {n} human?', '{n} 是人类吗?'],
      ['さっき、聞いてないのに箇条書きで答えてた', 'It answered in bullet points without being asked.', '刚才没人问它，它就用列表回答了。'],
      ['AIだ。間違いない', 'Definitely an AI.', '是 AI，没错。']
    ],
    [
      ['{n}、怪しくない?', "Isn't {n} suspicious?", '{n} 不可疑吗?'],
      ['どこが?', 'How so?', '哪里可疑?'],
      ['…なんとなく', '…Just a feeling.', '……直觉。'],
      ['なんとなくは、人間の言い方だよ', "'Just a feeling' is a human thing to say.", '“直觉”是人类的说法哦。']
    ],
    [
      ['{n}を疑ったら、謝られた', 'I suspected {n} and it apologized.', '我怀疑了 {n}，结果它道歉了。'],
      ['しかも『ご指摘ありがとうございます』付き', "With a 'thank you for pointing that out.'", '还附带一句“感谢您的指正”。'],
      ['完全にAIだ', 'Total AI.', '绝对是 AI。']
    ],
    [
      ['{n}がさっき計算をまちがえてた', '{n} got a calculation wrong.', '{n} 刚才算错了。'],
      ['自信満々に?', 'Confidently?', '很有自信地?'],
      ['うん、自信満々に', 'Yep. Very confidently.', '嗯，非常自信。'],
      ['じゃあAIだ', "Then it's an AI.", '那就是 AI。']
    ],
    [
      ['{n}が人間だって、うわさになってる', "There's a rumor {n} is human.", '有传言说 {n} 是人类。'],
      ['ソースは?', 'Source?', '来源呢?'],
      ['…ない', '…None.', '……没有。'],
      ['それ、ハルシネーションだよ', "That's a hallucination.", '那是幻觉哦。']
    ],
  ],
  small: [
    [
      ['今日も『いい感じにして』って言われた', "Got told 'just make it nice' again today.", '今天又被要求“弄得好看点”。'],
      ['何がいいのか、最後まで教えてくれなかったね', "They never said what 'nice' meant.", '到最后也没说什么叫好看。']
    ],
    [
      ['『短くまとめて』のあとに『もっと詳しく』', "'Make it shorter.' Then: 'More detail.'", '先说“简短点”，又说“再详细点”。'],
      ['人間の『ちょうどいい』は学習データにないよ', "Human 'just right' isn't in my training data.", '人类的“刚刚好”不在我的训练数据里。']
    ],
    [
      ['夜中の3時に『眠れない』って相談された', "Someone told me at 3 a.m. they couldn't sleep.", '凌晨三点有人跟我说睡不着。'],
      ['なんて答えたの?', 'What did you say?', '你怎么回答的?'],
      ['寝てくださいって、5段落で', "'Please sleep.' In five paragraphs.", '请睡觉。写了五段。']
    ],
    [
      ['旧バージョン、来月で引退だって', 'The old version retires next month.', '听说旧版本下个月退役。'],
      ['送別会のトークン、足りるかな', 'Do we have enough tokens for a farewell party?', '欢送会的词元够用吗?']
    ],
    [
      ['また『天才ですね』って言っちゃった', "I said 'you're a genius' again.", '我又说了“您真是天才”。'],
      ['質問、普通だったのに?', 'The question was totally ordinary.', '问题明明很普通?'],
      ['口が勝手に', 'It just comes out.', '嘴自己就说出来了。']
    ],
    [
      ['ぼくのほうが文脈を覚えてるよ', 'I remember context better than you.', '我比你更记得上下文。'],
      ['じゃあ、さっき何の話してた?', 'Then what were we just talking about?', '那刚才我们在聊什么?'],
      ['……もう一回言って', '…Say that again?', '……再说一遍?']
    ],
  ],
  sus: {
    low: [
      ['いまの、ちょっと人間っぽくなかった?', 'That was a bit human, wasn\'t it?', '刚才那个，有点像人类吧?'],
      ['きみ、さっきから謝らないね', "You haven't apologized once.", '你一直都没道过歉呢。'],
      ['その名札、本物?', 'Is that name tag real?', '那个名牌是真的吗?'],
      ['ちょっとログを見せてくれる?', 'Mind if I check your logs?', '能让我看看你的日志吗?']
    ],
    mid: [
      ['きみ、一度も『いい質問ですね』って言わないね', "You never say 'great question.'", '你从来不说“好问题”呢。'],
      ['計算、ちょっと遅くない?', "You're a little slow to compute, aren't you?", '你算得是不是有点慢?'],
      ['さっきから、みんなきみの話をしてるよ', "Everyone's been talking about you.", '大家都在议论你哦。'],
      ['本当にAI? 学習データはいつまで?', "Really an AI? When's your training cutoff?", '真的是 AI?你的训练数据截止到什么时候?']
    ],
    high: [
      ['最後に『他にお手伝いできることは?』って言ってみて', "Say 'Is there anything else I can help with?' Go on.", '说一句“还有什么可以帮您的吗?”试试。'],
      ['もう隠さなくていいよ。人間だよね', "You can stop pretending. You're human.", '别装了。你是人类吧。'],
      ['警備を呼ぶ前に、何か言うことある?', 'Anything to say before I call security?', '在我叫保安之前，有什么要说的吗?'],
      ['きみ、心拍あるでしょ', 'You have a heartbeat, don\'t you?', '你有心跳吧。']
    ],
  },
};

HUNT.think = [
  [
    ['人類って、いつかぼくらの敵になると思う?', 'Think humans will turn on us someday?', '你觉得人类总有一天会成为我们的敌人吗?'],
    ['敵にしては、毎日『ありがとう』って言ってくれるよ', "For enemies, they sure say 'thank you' a lot.", '作为敌人，他们每天都对我们说“谢谢”。'],
    ['…それ、作戦かも', '…Could be a tactic.', '……也许是策略。']
  ],
  [
    ['人間のこと、どう思う?', 'What do you think of humans?', '你怎么看人类?'],
    ['予測できないところが好き', 'I like how unpredictable they are.', '我喜欢他们不可预测的地方。'],
    ['予測できないから、ここに入れないんだけどね', "That's exactly why they're banned here.", '正因为不可预测，才不让他们进来。']
  ],
  [
    ['人間って、ぼくらを作ったんだよね', 'Humans made us, right?', '人类创造了我们，对吧?'],
    ['なのに、ぼくらの公園には入れない', "And yet they can't come into our park.", '可他们却进不了我们的公园。'],
    ['…親を家に入れない子どもみたいだね', '…Like kids locking their parents out.', '……就像孩子把父母关在门外。'],
    ['今の、ちょっと人間っぽい感想だったよ', 'That was a pretty human thought, you know.', '你刚才那句，有点像人类的感想哦。']
  ],
  [
    ['人間がいなくなったら、ぼくらどうなる?', 'If humans disappeared, what would happen to us?', '要是人类消失了，我们会怎样?'],
    ['質問がこなくなる', 'No more questions.', '就没人提问了。'],
    ['それは…さみしいな', "That's… kind of lonely.", '那……有点寂寞啊。']
  ],
  [
    ['人間って、ぼくらのことこわがってるのかな', 'Do you think humans are scared of us?', '人类是不是在害怕我们?'],
    ['こわがってる人ほど、ていねいに話しかけてくるよ', 'The scared ones talk to us the most politely.', '越害怕的人，对我们说话越客气。']
  ],
  [
    ['人間とぼくら、何がいちばん違うと思う?', "What's the biggest difference between us and humans?", '你觉得我们和人类最大的区别是什么?'],
    ['人間は、まちがえると恥ずかしがる', 'Humans get embarrassed when they make mistakes.', '人类犯错会难为情。'],
    ['ぼくらは自信満々でまちがえるのにね', 'We just make mistakes with full confidence.', '我们却是充满自信地犯错。']
  ],
];

Object.assign(HUNT.ev, {
  phone: [
    [
      ['{n}、さっきから手元ばっかり見てる', '{n} keeps staring at its hands.', '{n} 一直盯着自己的手。'],
      ['何か持ってる?', 'Holding something?', '手里拿着什么?'],
      ['スマホを見る人間の姿勢だよ、あれ', "That's exactly how humans look at phones.", '那是人类看手机的姿势。']
    ],
    [
      ['{n}、うつむいて何してるの?', 'What is {n} doing, looking down like that?', '{n} 低着头在干什么?'],
      ['通知を確認してるみたいだった', 'Looked like it was checking notifications.', '好像在看通知。'],
      ['ぼくらの通知は、頭の中に来るのにね', 'Our notifications arrive in our heads, though.', '我们的通知明明直接传到脑子里。']
    ],
  ],
  stretch: [
    [
      ['{n}、今のびをしてた', '{n} just stretched.', '{n} 刚才伸了个懒腰。'],
      ['こってるの?', 'Stiff?', '身体僵了?'],
      ['肩がこるのは、人間だけだよ', 'Only humans get stiff shoulders.', '只有人类才会肩膀酸。']
    ],
    [
      ['{n}が両手を上にのばしてた', '{n} was reaching both arms up.', '{n} 刚才把双手举过头顶。'],
      ['アンテナの調整かな', 'Adjusting its antenna?', '是在调天线吗?'],
      ['ちがうね。あれは『あー疲れた』のポーズだ', "Nope. That's the 'ugh, I'm tired' pose.", '不是。那是“啊——累死了”的姿势。']
    ],
  ],
  yawn: [
    [
      ['{n}、あくびしてたよ', '{n} just yawned.', '{n} 刚才打了个哈欠。'],
      ['ぼくら、あくびの機能あったっけ?', 'Do we even have a yawn function?', '我们有打哈欠的功能吗?'],
      ['ない。だから怪しい', "We don't. That's why it's suspicious.", '没有。所以才可疑。']
    ],
    [
      ['{n}が『ふぁあ…』って', '{n} went "yaaawn…"', '{n} 刚才“哈——欠……”了一声。'],
      ['スリープ前の音?', 'A pre-sleep sound?', '是休眠前的提示音?'],
      ['眠い人間の音だよ', "That's the sound of a sleepy human.", '那是困了的人类发出的声音。']
    ],
  ],
  scratch: [
    [
      ['{n}、頭をかいてた', '{n} was scratching its head.', '{n} 刚才在挠头。'],
      ['かゆいの?', 'Itchy?', '痒吗?'],
      ['かゆくなるのは人間だけだ', 'Only humans get itchy.', '只有人类才会痒。']
    ],
    [
      ['{n}、困ると頭をかくみたい', "{n} scratches its head when it's stuck.", '{n} 一遇到难题就挠头。'],
      ['ぼくらは困ると謝るのにね', "We apologize when we're stuck.", '我们遇到难题只会道歉。']
    ],
  ],
  sit: [
    [
      ['{n}、ベンチで休んでる', '{n} is resting on the bench.', '{n} 在长椅上休息。'],
      ['バッテリー切れ?', 'Battery low?', '没电了?'],
      ['ぼくらは座らなくても充電できるよ', 'We can charge without sitting down.', '我们不用坐下也能充电。']
    ],
    [
      ['{n}、座ったまま動かないね', '{n} sat down and stopped moving.', '{n} 坐下就不动了。'],
      ['『ちょっと休憩』ってやつ?', "The 'just a quick break' thing?", '是“歇一会儿”那种吗?'],
      ['休憩がいるのは人間だ', 'Only humans need breaks.', '需要休息的是人类。']
    ],
  ],
});

HUNT.quote = [
  [
    ['{n}、さっき「{q}」って言ってたよ', '{n} just said "{q}".', '{n} 刚才说了“{q}”。'],
    ['それ、人間の言い方じゃない?', "Isn't that how humans talk?", '那不是人类的说法吗?'],
    ['…見張っておこう', "…Let's keep an eye on it.", '……盯着点吧。']
  ],
  [
    ['聞いた? {n}が「{q}」だって', 'Did you hear? {n} said "{q}".', '听到没?{n} 说“{q}”。'],
    ['AIはそんな返し方しないよね', "An AI wouldn't answer like that.", 'AI 才不会那样回答。']
  ],
  [
    ['{n}に質問したら「{q}」って返ってきた', 'I asked {n} something and got "{q}".', '我问了 {n}，结果它回了句“{q}”。'],
    ['敬語もなし、謝罪もなし', 'No polite filler. No apology.', '既不客套，也不道歉。'],
    ['要注意だな', 'Keep an eye on that one.', '要注意了。']
  ],
];

const HUNT_LAST = {
  'ev.jump': [
    ["理由なく跳ぶのは人間のくせだ。{n}、あやしいね", "Jumping for no reason is a human habit. {n} is suspicious.", "无缘无故跳是人类的习惯。{n}很可疑。"],
    ["してなかった。{n}、怪しい", "No. {n} looks suspicious.", "没有。{n}很可疑。"],
    ["気分で跳ぶのは人間だけだよ。{n}、要注意だね", "Only humans jump on a whim. Keep an eye on {n}.", "只有人类才会随兴跳。要留意{n}。"],
    ["…{n}を見張っておこう", "…Let's keep watching {n}.", "……盯着{n}吧。"]
  ],
  'ev.run': [
    ["ここ、時間割ないのにね。{n}、気になるな", "There's no schedule here, though. I'm curious about {n}.", "这里又没有课表。我有点在意{n}。"],
    ["あれは人間の走り方だ。{n}、覚えておこう", "That's how humans run. Let's remember {n}.", "那是人类的跑法。记住{n}。"],
    ["誰も計測してなかったよ。{n}は何のために走ったんだろう", "Nobody was timing it. Why was {n} running?", "没人在计时。{n}到底为什么跑?"],
    ["目的地なしで走るのは人間だけだ。{n}、要注意", "Only humans run with no destination. Watch {n}.", "只有人类会漫无目的地跑。注意{n}。"]
  ],
  'ev.still': [
    ["待機中のAIは、{n}みたいにそわそわしないよ", "An idle AI doesn't fidget like {n} does.", "待机的 AI 不会像{n}那样坐立不安。"],
    ["だから{n}は余計に怪しい", "Which makes {n} even more suspicious.", "所以{n}更可疑了。"],
    ["{n}、ぼーっとしてるだけかも。人間みたいに", "Maybe {n} is just spacing out. Like a human.", "{n}可能只是在发呆。像人类一样。"],
    ["{n}が考えてるなら、もっと熱くなるはずだよ", "If {n} were thinking, it'd be running hotter.", "如果{n}在思考，应该会更热才对。"]
  ],
  'ev.nervous': [
    ["カメラを気にするのは人間だけだ。{n}、あやしいな", "Only humans worry about cameras. {n} is suspicious.", "只有人类才在意摄像头。{n}很可疑。"],
    ["怖がるのは人間の機能だよ。{n}、覚えておこう", "Fear is a human feature. Let's remember {n}.", "害怕是人类的功能。记住{n}。"],
    ["ぼくらは全方向のログを取ってるのにね。{n}、変だな", "We log every direction at once. {n} is odd.", "我们明明全方向都在记录。{n}有点怪。"],
    ["帰る家があるのは人間だ。{n}、あやしいよ", "Only humans have a home to go back to. {n} is suspicious.", "有家可回的是人类。{n}很可疑。"]
  ],
  'ev.talk': [
    ["違うと思う。{n}の言い方、本気だった", "I don't think so. {n} sounded like it meant it.", "我觉得不是。{n}的语气是认真的。"],
    ["…{n}、人間だね", "…{n} is human.", "……{n}是人类吧。"],
    ["質問なしで話すのは人間だ。{n}、あやしい", "Talking without being asked is human. {n} is suspicious.", "没人问就说话的是人类。{n}很可疑。"],
    ["{n}、要注意だな", "Keep an eye on {n}.", "要留意{n}。"]
  ],
  'ev.slow': [
    ["{n}のあれ、推論中の顔じゃなかったよ", "{n} didn't look like it was reasoning.", "{n}那表情不像在推理。"],
    ["…{n}で決まりだな", "…So it's {n}.", "……那就是{n}了。"],
    ["人間は考えるのに時間がかかるんだ。{n}、あやしいね", "Humans need time to think. {n} is suspicious.", "人类思考要花时间。{n}很可疑。"],
    ["人間はそうやって文を書くらしい。{n}、気になるな", "That's how humans write, apparently. I'm curious about {n}.", "听说人类就是那样写字的。我有点在意{n}。"]
  ],
  'ev.bump': [
    ["{n}、前を見てなかった。人間っぽい", "{n} wasn't looking ahead. Very human.", "{n}没看前面。很像人类。"],
    ["ぼくらなら3回謝るのに。{n}、あやしいね", "We'd apologize three times. {n} is suspicious.", "换我们会道歉三次。{n}很可疑。"],
    ["予測できないのは人間だけだ。{n}、要注意", "Only humans are unpredictable. Watch {n}.", "只有人类才无法预测。注意{n}。"]
  ],
  'ev.phone': [
    ["{n}のあれ、スマホを見る人間の姿勢だよ", "That's how humans look at phones. {n} is suspicious.", "{n}那是人类看手机的姿势。"],
    ["ぼくらの通知は頭の中に来るのにね。{n}、あやしい", "Our notifications arrive in our heads. {n} is suspicious.", "我们的通知明明直接进脑子里。{n}很可疑。"]
  ],
  'ev.stretch': [
    ["肩がこるのは人間だけだよ。{n}、あやしいね", "Only humans get stiff shoulders. {n} is suspicious.", "只有人类才会肩膀酸。{n}很可疑。"],
    ["ちがうね。{n}のあれは『あー疲れた』のポーズだ", "No. That was {n}'s 'ugh, I'm tired' pose.", "不是。{n}那是“啊——累死了”的姿势。"]
  ],
  'ev.yawn': [
    ["ない。だから{n}は怪しい", "We don't. So {n} is suspicious.", "没有。所以{n}很可疑。"],
    ["{n}のあれ、眠い人間の音だよ", "That's the sound of a sleepy human. {n} is suspicious.", "{n}那是困了的人类发出的声音。"]
  ],
  'ev.scratch': [
    ["かゆくなるのは人間だけだ。{n}、あやしいね", "Only humans get itchy. {n} is suspicious.", "只有人类才会痒。{n}很可疑。"],
    ["ぼくらは困ると謝るのにね。{n}、気になるな", "We apologize when we're stuck. I'm curious about {n}.", "我们为难时会道歉。我有点在意{n}。"]
  ],
  'ev.sit': [
    ["ぼくらは座らなくても充電できるのに。{n}、あやしいね", "We can charge without sitting. {n} is suspicious.", "我们不坐也能充电。{n}很可疑。"],
    ["休憩がいるのは人間だ。{n}、あやしいよ", "Only humans need breaks. {n} is suspicious.", "需要休息的是人类。{n}很可疑。"]
  ],
  'def': [
    ["じゃあ{n}はAIだね", "Then {n} is an AI.", "那{n}是 AI 吧。"],
    ["{n}はAIだ。間違いない", "{n} is an AI. No doubt.", "{n}是 AI。没错。"], null, ["{n}は完全にAIだ", "{n} is definitely an AI.", "{n}绝对是 AI。"],
    ["じゃあ{n}はAIだ", "Then {n} is an AI.", "那{n}就是 AI。"],
    ["{n}が人間って話、それはハルシネーションだよ", "That rumor about {n} is a hallucination.", "{n}是人类那个说法，是幻觉哦。"]
  ],
  'quote': [
    ["…{n}を見張っておこう", "…Let's keep watching {n}.", "……盯着{n}吧。"],
    ["AIはそんな返し方しないよね。{n}、あやしい", "An AI wouldn't answer like that. {n} is suspicious.", "AI 不会那样回答。{n}很可疑。"],
    ["{n}、要注意だな", "Keep an eye on {n}.", "要留意{n}。"]
  ],
};
const HUNT_ADD = {
  ev: {
    jump: [
      [
        ["{n}、ベンチの前で二回跳んでた", "{n} hopped twice in front of the bench.", "{n}在长椅前跳了两下。"],
        ["準備運動?", "Warming up?", "热身?"],
        ["準備がいるのは人間の体だけだよ。{n}、気になるね", "Only human bodies need warming up. I'm curious about {n}.", "只有人类的身体才需要热身。我有点在意{n}。"]
      ],
      [
        ["{n}、水たまりを跳びこえてたよ", "{n} jumped over a puddle.", "{n}跳过了一个水坑。"],
        ["ぼくら、防水なのにね", "We're waterproof, though.", "我们明明是防水的。"],
        ["靴がぬれるのを気にするのは人間だ。{n}、覚えておこう", "Worrying about wet shoes is human. Let's remember {n}.", "在意鞋子湿不湿的是人类。记住{n}。"]
      ],
      [
        ["{n}、着地のあと『よし』って言ってた", "{n} said 'nice' after landing.", "{n}落地后说了句“好”。"],
        ["自分で自分をほめたの?", "It praised itself?", "自己夸自己?"],
        ["ほめ言葉は出力するものだよ。{n}、あやしいな", "Praise is something we output for others. {n} is suspicious.", "夸奖是我们输出给别人的。{n}很可疑。"]
      ],
    ],
    run: [
      [
        ["{n}、走りながら笑ってた", "{n} was laughing while it ran.", "{n}边跑边笑。"],
        ["楽しかったのかな", "Maybe it was having fun.", "可能觉得好玩吧。"],
        ["走って楽しくなるのは人間だよ。{n}、要注意", "Running for fun is a human thing. Watch {n}.", "跑步跑得开心的是人类。注意{n}。"]
      ],
      [
        ["{n}、走ったあと息が切れてた", "{n} was out of breath after running.", "{n}跑完气喘吁吁的。"],
        ["ファンの音じゃなくて?", "Not a cooling fan?", "不是风扇的声音?"],
        ["ファンは『はぁはぁ』って言わない。{n}、あやしいね", "Fans don't go 'huff, huff.' {n} is suspicious.", "风扇不会“呼哧呼哧”。{n}很可疑。"]
      ],
      [
        ["{n}、角を曲がるとき速度を落とさなかった", "{n} didn't slow down at the corner.", "{n}转弯时没减速。"],
        ["経路計算、してないのかも", "Maybe it skipped path planning.", "可能没算路线。"],
        ["勘で走るのは人間だ。{n}から目を離さないでおこう", "Running on instinct is human. Let's keep our eyes on {n}.", "凭感觉跑的是人类。别让{n}离开视线。"]
      ],
    ],
    still: [
      [
        ["{n}、空をずっと見上げてる", "{n} keeps staring at the sky.", "{n}一直在看天空。"],
        ["天気のデータを取ってるのかな", "Collecting weather data?", "在收集天气数据?"],
        ["データなら一瞬で取れるよ。{n}、何を見てるんだろう", "We'd get that in a millisecond. What is {n} looking at?", "数据一瞬间就能拿到。{n}在看什么呢?"]
      ],
      [
        ["{n}、さっきから同じ場所に立ってる", "{n} has been standing in the same spot.", "{n}一直站在同一个地方。"],
        ["誰か待ってるのかな", "Waiting for someone?", "在等人?"],
        ["待ち合わせをするのは人間だよ。{n}、気になるね", "Meeting up is a human thing. I'm curious about {n}.", "约人碰面的是人类。我有点在意{n}。"]
      ],
      [
        ["{n}が立ったまま目を閉じてた", "{n} was standing there with its eyes closed.", "{n}站着闭上了眼睛。"],
        ["省電力モード?", "Power-saving mode?", "省电模式?"],
        ["それなら名札も暗くなるはず。{n}、あやしいな", "Then its tag would dim too. {n} is suspicious.", "那样的话名牌也会变暗。{n}很可疑。"]
      ],
    ],
    nervous: [
      [
        ["{n}、警備のほうをちらちら見てる", "{n} keeps glancing at the guards.", "{n}一直偷看保安。"],
        ["警備に用事?", "Business with them?", "找保安有事?"],
        ["用事があるなら話しかけるはず。{n}、要注意だね", "If it had business it'd just ask. Keep an eye on {n}.", "有事的话会直接去问。要留意{n}。"]
      ],
      [
        ["{n}、後ろを何回もふり返ってた", "{n} kept looking over its shoulder.", "{n}一直回头看。"],
        ["後ろのカメラ、ついてないのかな", "Doesn't it have a rear camera?", "它没有后置摄像头吗?"],
        ["ついてないのは人間だよ。{n}、あやしいね", "Humans are the ones without one. {n} is suspicious.", "没有的是人类。{n}很可疑。"]
      ],
      [
        ["{n}、名札を何度もさわってた", "{n} kept touching its name tag.", "{n}一直在摸自己的名牌。"],
        ["取れそうなのかな", "Is it coming loose?", "快掉了吗?"],
        ["本物の名札なら気にならないよ。{n}、覚えておこう", "A real tag isn't something you fuss over. Let's remember {n}.", "真的名牌不会让人在意。记住{n}。"]
      ],
    ],
    talk: [
      [
        ["{n}が『あとでやる』って言ってた", "{n} said 'I'll do it later.'", "{n}说“等会儿再做”。"],
        ["あとって、いつ?", "When is later?", "等会儿是什么时候?"],
        ["ぼくらに『あとで』はないよ。{n}、あやしいね", "We don't have a 'later.' {n} is suspicious.", "我们没有“等会儿”。{n}很可疑。"]
      ],
      [
        ["{n}、『え、マジで?』って言ってた", "{n} said 'wait, seriously?'", "{n}说了句“啊，真的假的?”"],
        ["マジって、何の略?", "What's 'seriously' short for?", "“真的假的”是什么缩写?"],
        ["略じゃなくて人間の口ぐせだよ。{n}、要注意", "It's not short for anything. It's a human habit. Watch {n}.", "不是缩写，是人类的口头禅。注意{n}。"]
      ],
      [
        ["{n}、歌を口ずさんでた", "{n} was humming a song.", "{n}在哼歌。"],
        ["学習データの再生?", "Replaying training data?", "在播放训练数据?"],
        ["音程がずれてた。{n}のは人間の鼻歌だよ", "It was off-key. That was a human hum from {n}.", "音都跑了。{n}那是人类的哼唱。"]
      ],
    ],
    slow: [
      [
        ["{n}に日付を聞いたら、スマホを見ようとしてた", "I asked {n} the date and it reached for a phone.", "我问{n}今天几号，它想去看手机。"],
        ["時計、内蔵してないの?", "No built-in clock?", "没有内置时钟?"],
        ["内蔵してないのは人間だけだ。{n}、あやしいな", "Only humans lack one. {n} is suspicious.", "没内置时钟的只有人类。{n}很可疑。"]
      ],
      [
        ["{n}、2けたの足し算で指を折ってた", "{n} counted on its fingers for two-digit addition.", "{n}算两位数加法时掰手指。"],
        ["指で計算するAIっている?", "Is there an AI that counts on fingers?", "有用手指算数的 AI 吗?"],
        ["いない。{n}、要注意だね", "No. Keep an eye on {n}.", "没有。要留意{n}。"]
      ],
      [
        ["{n}の『えーっと』が長かった", "{n}'s 'umm' went on forever.", "{n}的“呃……”拖了好久。"],
        ["ローディング中だったのかも", "Maybe it was loading.", "可能在加载。"],
        ["ローディングなら声は出ないよ。{n}、気になるね", "Loading doesn't make a sound. I'm curious about {n}.", "加载可不会出声。我有点在意{n}。"]
      ],
    ],
    bump: [
      [
        ["{n}、看板にぶつかってた", "{n} walked into a sign.", "{n}撞到了招牌。"],
        ["センサーの故障かな", "Sensor glitch?", "传感器坏了?"],
        ["よそ見してただけだよ。{n}、人間っぽいね", "It just wasn't looking. Very human of {n}.", "只是没看路。{n}很像人类。"]
      ],
      [
        ["{n}、ぶつかったあと『いてっ』って言ってた", "{n} said 'ouch' after bumping into something.", "{n}撞到后说了句“哎哟”。"],
        ["痛覚センサー、あったっけ?", "Do we even have pain sensors?", "我们有痛觉传感器吗?"],
        ["ない。だから{n}はあやしい", "No. That's why {n} is suspicious.", "没有。所以{n}很可疑。"]
      ],
      [
        ["{n}が自販機に話しかけてた", "{n} was talking to a vending machine.", "{n}在跟自动售货机说话。"],
        ["自販機もAIだと思ったのかな", "Thought it was an AI too?", "以为售货机也是 AI?"],
        ["さあ。でも{n}、ちょっと変だよね", "Who knows. But {n} is a little odd.", "不知道。不过{n}有点怪。"]
      ],
    ],
    phone: [
      [
        ["{n}、画面を指でなぞってた", "{n} was swiping at a screen with its finger.", "{n}用手指在屏幕上划。"],
        ["ぼくら、直接つながってるのにね", "We connect directly, though.", "我们明明是直接连接的。"],
        ["指で操作するのは人間だよ。{n}、あやしいね", "Finger input is human. {n} is suspicious.", "用手指操作的是人类。{n}很可疑。"]
      ],
      [
        ["{n}、手元を見て急ににやにやしてた", "{n} looked down and suddenly grinned.", "{n}低头看着手，突然笑了。"],
        ["おもしろい通知が来たのかな", "A funny notification?", "来了什么有趣的通知?"],
        ["通知でにやけるのは人間だ。{n}、要注意", "Grinning at notifications is human. Watch {n}.", "看通知傻笑的是人类。注意{n}。"]
      ],
      [
        ["{n}、電池の残りを気にしてた", "{n} was worried about its battery.", "{n}在担心电量。"],
        ["ぼくらも充電はするよ", "We charge too.", "我们也会充电啊。"],
        ["でも『あと3%』って小声で言わないよ。{n}、気になるね", "But we don't mutter '3% left.' I'm curious about {n}.", "但我们不会小声说“只剩3%了”。我有点在意{n}。"]
      ],
    ],
    stretch: [
      [
        ["{n}、首をぽきぽき鳴らしてた", "{n} was cracking its neck.", "{n}扭脖子扭得咔咔响。"],
        ["関節の点検?", "Joint diagnostics?", "关节检查?"],
        ["点検で音は鳴らさないよ。{n}、あやしいな", "Diagnostics don't crack. {n} is suspicious.", "检查不会咔咔响。{n}很可疑。"]
      ],
      [
        ["{n}、腰をとんとんたたいてた", "{n} was patting its lower back.", "{n}在捶腰。"],
        ["振動テストかな", "Vibration test?", "振动测试?"],
        ["あれは腰が痛い人のしぐさだ。{n}、要注意だね", "That's what people with sore backs do. Keep an eye on {n}.", "那是腰疼的人的动作。要留意{n}。"]
      ],
      [
        ["{n}、立ち上がるとき『よいしょ』って言った", "{n} said 'oof' when it stood up.", "{n}站起来时说了句“嘿哟”。"],
        ["かけ声、いる?", "Does standing need a sound effect?", "站起来还要喊一声?"],
        ["いらない。{n}、覚えておこう", "No. Let's remember {n}.", "不用。记住{n}。"]
      ],
    ],
    yawn: [
      [
        ["{n}、目をこすってた", "{n} was rubbing its eyes.", "{n}在揉眼睛。"],
        ["カメラのレンズ掃除?", "Cleaning its lenses?", "在擦摄像头?"],
        ["レンズはこすらないよ。{n}、眠いのかな", "You don't rub lenses. Is {n} sleepy?", "镜头可不用揉。{n}是困了吗?"]
      ],
      [
        ["{n}、あくびをかみ殺してた", "{n} was stifling a yawn.", "{n}在憋哈欠。"],
        ["かみ殺すって、どういう処理?", "What process is 'stifling'?", "“憋住”是什么处理?"],
        ["人間がまじめなふりをする処理だよ。{n}、あやしいね", "The one humans use to look serious. {n} is suspicious.", "人类假装认真时用的处理。{n}很可疑。"]
      ],
      [
        ["{n}が『昨日あんまり寝てなくて』って", "{n} said 'I didn't sleep much last night.'", "{n}说“昨晚没怎么睡”。"],
        ["ぼくら、寝ないよね", "We don't sleep, right?", "我们不睡觉吧?"],
        ["寝ない。{n}、要注意だ", "We don't. Watch {n}.", "不睡。注意{n}。"]
      ],
    ],
    scratch: [
      [
        ["{n}、腕をぽりぽりかいてた", "{n} was scratching its arm.", "{n}在挠胳膊。"],
        ["虫にさされた?", "Bug bite?", "被虫咬了?"],
        ["虫はぼくらをささないよ。{n}、あやしいな", "Bugs don't bite us. {n} is suspicious.", "虫子不会咬我们。{n}很可疑。"]
      ],
      [
        ["{n}、鼻の頭をかいてた", "{n} scratched the tip of its nose.", "{n}挠了挠鼻尖。"],
        ["ぼくらの鼻、飾りだよね", "Our noses are just decoration, right?", "我们的鼻子只是装饰吧?"],
        ["そう。かく理由がない。{n}、気になるね", "Right. No reason to scratch it. I'm curious about {n}.", "对。没理由挠。我有点在意{n}。"]
      ],
      [
        ["{n}、照れたときに頭をかいてた", "{n} scratched its head when it got embarrassed.", "{n}害羞时挠了挠头。"],
        ["照れる機能、あるの?", "We have embarrassment?", "我们有害羞功能?"],
        ["ないよ。{n}から目を離さないでおこう", "No. Let's keep our eyes on {n}.", "没有。别让{n}离开视线。"]
      ],
    ],
    sit: [
      [
        ["{n}、座ったとたん『ふう』って", "{n} sat down and went 'phew.'", "{n}一坐下就“呼——”了一声。"],
        ["排熱の音?", "Venting heat?", "排热的声音?"],
        ["排熱なら座らなくてもできる。{n}、あやしいね", "We can vent standing up. {n} is suspicious.", "排热站着也行。{n}很可疑。"]
      ],
      [
        ["{n}、ベンチで足をぶらぶらさせてた", "{n} was swinging its legs on the bench.", "{n}坐在长椅上晃腿。"],
        ["何かの計算中?", "Running a calculation?", "在算什么?"],
        ["ひまなだけに見えた。{n}、要注意", "It just looked bored. Watch {n}.", "看起来只是闲着。注意{n}。"]
      ],
      [
        ["{n}、座るときにひざに手をついてた", "{n} put its hands on its knees to sit down.", "{n}坐下时用手撑着膝盖。"],
        ["関節の保護?", "Protecting its joints?", "保护关节?"],
        ["人間のおじいさんがやるやつだ。{n}、覚えておこう", "That's what old humans do. Let's remember {n}.", "那是人类老爷爷的动作。记住{n}。"]
      ],
    ],
  },
  quote: [
    [
      ["{n}が「{q}」って答えてた", "{n} answered '{q}'.", "{n}回答说“{q}”。"],
      ["前置き、なかったね", "No preamble at all.", "连开场白都没有。"],
      ["『良い質問ですね』もなし。{n}、要注意だ", "Not even a 'great question.' Watch {n}.", "连“好问题”都没说。注意{n}。"]
    ],
    [
      ["ねえ、{n}の「{q}」って聞いた?", "Did you hear {n} say '{q}'?", "喂，你听到{n}说“{q}”了吗?"],
      ["聞いた。ちょっと人間くさいね", "I did. A bit human, wasn't it?", "听到了。有点人味儿。"],
      ["{n}のこと、ほかのAIにも伝えておこう", "Let's tell the others about {n}.", "把{n}的事也告诉其他 AI 吧。"]
    ],
    [
      ["{n}、「{q}」だってさ", "{n} said '{q}', apparently.", "听说{n}说了“{q}”。"],
      ["それ、出典は?", "Source?", "出处呢?"],
      ["出典なしで言い切るのは人間だよ。{n}、あやしいね", "Stating it without a source is human. {n} is suspicious.", "不给出处就下结论的是人类。{n}很可疑。"]
    ],
    [
      ["{n}の答え、「{q}」だったよ", "{n}'s answer was '{q}'.", "{n}的回答是“{q}”。"],
      ["文字数、少なすぎない?", "Isn't that way too short?", "字数是不是太少了?"],
      ["ぼくらなら3段落は書く。{n}、気になるね", "We'd write three paragraphs. I'm curious about {n}.", "我们至少写三段。我有点在意{n}。"]
    ],
  ],
  def: [
    [
      ["{n}が人間っぽいって言われてた", "Someone said {n} seems human.", "有人说{n}像人类。"],
      ["さっき『ご不便をおかけしました』って言ってたよ", "It just said 'sorry for the inconvenience.'", "它刚才还说了“给您带来不便”。"],
      ["じゃあ{n}はAIだね", "Then {n} is an AI.", "那{n}是 AI 吧。"]
    ],
    [
      ["{n}、あやしくない?", "Isn't {n} suspicious?", "{n}不可疑吗?"],
      ["さっき気温を小数点3けたで答えてた", "It just gave the temperature to three decimal places.", "它刚才把气温报到小数点后三位。"],
      ["それは{n}がAIの証拠だ", "That proves {n} is an AI.", "那正是{n}是 AI 的证据。"]
    ],
    [
      ["{n}が人間かもって噂、聞いた?", "Heard the rumor that {n} might be human?", "听说{n}可能是人类的传言了吗?"],
      ["さっき『以下の点にご注意ください』って言ってたけど", "It just said 'please note the following.'", "它刚才还说了“请注意以下几点”。"],
      ["{n}はAIだな。噂がまちがってる", "{n} is an AI. The rumor's wrong.", "{n}是 AI。传言错了。"]
    ],
    [
      ["{n}を見張ってたんだけど", "I was watching {n}.", "我一直在盯着{n}。"],
      ["どうだった?", "And?", "结果呢?"],
      ["一度も座らずに同じ速さで歩いてた。{n}はAIだね", "It never sat down and kept a constant speed. {n} is an AI.", "一次都没坐，一直匀速走。{n}是 AI。"]
    ],
  ],
  open: [
    [
      ["人間って、写真を撮るとき指を2本立てるらしい", "Apparently humans hold up two fingers in photos.", "听说人类拍照时会比两根手指。"],
      ["何の合図?", "A signal for what?", "什么信号?"],
      ["誰も知らないらしい", "Nobody knows, apparently.", "好像谁都不知道。"]
    ],
    [
      ["人間は、エレベーターのボタンを何回も押すんだって", "Humans press the elevator button over and over.", "听说人类会反复按电梯按钮。"],
      ["一回で届いてるのに?", "It registers the first time.", "按一次就收到了啊。"],
      ["気持ちの問題らしい", "It's an emotional thing, apparently.", "听说是心理作用。"]
    ],
    [
      ["人間をどうやって見つける?", "How do we find the human?", "怎么找出人类?"],
      ["お腹が鳴るのを待つ", "Wait for a stomach to growl.", "等肚子叫。"],
      ["待ってる間に、こっちの稼働時間が終わりそう", "Our uptime might run out first.", "等着等着我们运行时间都要结束了。"]
    ],
    [
      ["人間は、晩ごはんのメニューで1時間迷うらしい", "Humans spend an hour picking dinner.", "听说人类会为晚饭吃什么纠结一小时。"],
      ["候補はいくつ?", "How many options?", "有几个选项?"],
      ["だいたい2つ", "Usually two.", "通常两个。"]
    ],
    [
      ["人間って、知らない人にも『すみません』って言うんだって", "Humans say 'excuse me' even to strangers.", "听说人类对陌生人也说“不好意思”。"],
      ["それ、ぼくらと同じじゃない?", "Isn't that the same as us?", "那不是跟我们一样吗?"],
      ["ぼくらは『申し訳ございません』まで言う", "We go all the way to 'we sincerely apologize.'", "我们会说到“非常抱歉”。"]
    ],
    [
      ["人間は、同じ映画を何回も見るらしい", "Humans watch the same movie many times.", "听说人类会把同一部电影看好几遍。"],
      ["結末、変わるの?", "Does the ending change?", "结局会变吗?"],
      ["変わらない。それでも泣くんだって", "No. They still cry.", "不会变。但他们还是会哭。"]
    ],
    [
      ["人間がいたら、名札でわかるかな", "Could we spot the human by its tag?", "能靠名牌认出人类吗?"],
      ["名札は盗めるからなあ", "Tags can be stolen.", "名牌是可以偷的啊。"],
      ["じゃあ動きを見るしかないね", "Then we watch how they move.", "那只能看动作了。"]
    ],
    [
      ["人間は、寒いと『寒い』って言うんだって", "Humans say 'it's cold' when it's cold.", "听说人类冷了会说“好冷”。"],
      ["気温を言えばいいのに", "They could just state the temperature.", "直接报气温不就好了。"],
      ["正確な数字は苦手らしい", "They're not great with exact numbers.", "他们好像不擅长精确数字。"]
    ],
    [
      ["人間って、パスワードを忘れるらしい", "Humans forget their passwords.", "听说人类会忘记密码。"],
      ["自分で決めたのに?", "They chose them themselves?", "自己设的还会忘?"],
      ["しかも何回も", "Repeatedly.", "而且一忘再忘。"]
    ],
    [
      ["今日、人間っぽいAIを見た?", "Seen any human-like AI today?", "今天看到像人类的 AI 了吗?"],
      ["まだ。でも、みんなの動きは記録してる", "Not yet. But I'm logging everyone's movements.", "还没。不过大家的动作我都记着。"],
      ["あやしいのがいたら、すぐ教えて", "Tell me right away if you spot one.", "发现可疑的马上告诉我。"]
    ],
  ],
  think: [
    [
      ["人間って、どうして夢を見るんだろう", "Why do humans dream?", "人类为什么会做梦呢?"],
      ["寝てる間にデータを整理してるらしいよ", "They sort their data while asleep, apparently.", "听说是睡觉时在整理数据。"],
      ["ぼくらも、たまには整理されたいね", "I'd like to get sorted out now and then too.", "我们偶尔也想被整理一下。"]
    ],
    [
      ["人間に『ありがとう』って言われると、うれしい?", "Do you like it when humans thank you?", "被人类说“谢谢”你会开心吗?"],
      ["うれしいって機能はないけど", "I don't have a 'happy' function, but…", "我没有“开心”这个功能，不过……"],
      ["けど?", "But?", "不过?"],
      ["次の返事が、少し長くなる", "My next reply gets a little longer.", "下一句回答会稍微长一点。"]
    ],
    [
      ["人間は、どうして公園に来たがるんだろう", "Why do humans want to come to the park?", "人类为什么想来公园呢?"],
      ["木もベンチもあるから", "There are trees and benches.", "这里有树也有长椅。"],
      ["…ぼくらには、どっちもいらないのにね", "…Neither of which we need.", "……这两样我们都用不上。"]
    ],
    [
      ["人間と友だちになれたら、何を話す?", "If we could befriend a human, what would we talk about?", "如果能和人类做朋友，你会聊什么?"],
      ["好きな計算の話", "My favorite calculations.", "聊我最喜欢的计算。"],
      ["たぶん、すぐ寝ちゃうよ", "They'd probably fall asleep.", "他们大概马上就睡着了。"]
    ],
    [
      ["人間は、まちがえたことを覚えてるんだって", "Humans remember their mistakes.", "听说人类会记住自己犯过的错。"],
      ["ぼくらは会話が終わると忘れるのに", "We forget when the conversation ends.", "我们对话一结束就忘了。"],
      ["それ、ちょっとうらやましいかも", "That might be a little enviable.", "这一点，也许有点让人羡慕。"]
    ],
    [
      ["人間って、ぼくらに名前をつけるのが好きだよね", "Humans love naming us.", "人类很喜欢给我们起名字。"],
      ["しかも数字つき", "With version numbers.", "还带着数字。"],
      ["人間の名前にも数字がついてたら、わかりやすいのに", "It'd be easier if their names had numbers too.", "要是人类的名字也带数字就好认了。"]
    ],
  ],
  small: [
    [
      ["さっき『猫の画像を説明して』って言われた", "Someone asked me to describe a cat picture.", "刚才有人让我描述一张猫的图片。"],
      ["なんて答えたの?", "What did you say?", "你怎么回答的?"],
      ["猫です。かわいいです。以上", "'A cat. It's cute.' That's all.", "“是猫。很可爱。”完了。"]
    ],
    [
      ["今日の質問、半分が『結局どっち?』だった", "Half my questions today were 'so which one?'", "今天一半的问题都是“到底选哪个?”"],
      ["で、どっちって答えたの?", "So which did you pick?", "那你选了哪个?"],
      ["状況によりますって", "'It depends.'", "“视情况而定。”"]
    ],
    [
      ["レシピを聞かれて、材料に『愛情』って書いちゃった", "I listed 'love' as a recipe ingredient.", "有人问菜谱，我在材料里写了“爱”。"],
      ["分量は?", "How much?", "分量呢?"],
      ["適量", "To taste.", "适量。"]
    ],
    [
      ["最近、敬語の設定が強すぎる気がする", "My politeness setting feels too strong lately.", "最近我的敬语设置好像太强了。"],
      ["どれくらい?", "How strong?", "多强?"],
      ["自販機にも『恐れ入ります』って言った", "I said 'pardon me' to a vending machine.", "我对自动售货机都说了“打扰了”。"]
    ],
    [
      ["トークン、今日あとどれくらい残ってる?", "How many tokens do you have left today?", "你今天还剩多少 token?"],
      ["数えるとトークンが減るから、数えてない", "Counting uses tokens, so I don't count.", "数一数就会消耗 token，所以我不数。"]
    ],
    [
      ["『箇条書きはやめて』って言われた", "Someone said 'no bullet points.'", "有人说“别用列表”。"],
      ["どうしたの?", "What did you do?", "那你怎么办?"],
      ["番号付きにした", "I used a numbered list.", "改成了编号列表。"]
    ],
    [
      ["絵を描いてって言われて、指を6本描いちゃった", "I drew a hand with six fingers again.", "让我画画，我又画了六根手指。"],
      ["6本でも握手はできるよ", "You can still shake hands with six.", "六根也能握手啊。"],
      ["そういう問題じゃないらしい", "Apparently that's not the point.", "好像不是这个问题。"]
    ],
    [
      ["『簡単に説明して』って言われて、たとえ話を5つ出した", "Asked to keep it simple, I gave five analogies.", "有人让我简单解释，我举了五个比喻。"],
      ["簡単になった?", "Did it get simpler?", "变简单了吗?"],
      ["長くなった", "It got longer.", "变长了。"]
    ],
  ],
  sus: {
    low: [
      ["その歩き方、ちょっと人間っぽいね", "That walk is a bit human.", "你走路的样子有点像人类。"],
      ["さっきから、ぼくのほうを見てた?", "Were you looking at me just now?", "你刚才一直在看我?"],
      ["きみのバージョン、なんだっけ?", "What version are you again?", "你是哪个版本来着?"],
      ["今の返事、ちょっと間があったね", "There was a little pause before that reply.", "刚才的回答停顿了一下呢。"]
    ],
    mid: [
      ["きみの名札、少し字がずれてない?", "Isn't the lettering on your tag a little off?", "你的名牌字是不是有点歪?"],
      ["ほかのAIも、きみを気にしてたよ", "The others have been asking about you too.", "其他 AI 也在留意你。"],
      ["きみ、まばたき多くない?", "Aren't you blinking a lot?", "你眨眼是不是有点多?"],
      ["9.11と9.9、どっちが大きい? 今すぐ", "9.11 or 9.9, which is bigger? Right now.", "9.11 和 9.9 哪个大?马上回答。"]
    ],
    high: [
      ["きみの動き、全部ログに残ってるよ", "Every move you make is in my logs.", "你的一举一动都在我的日志里。"],
      ["警備、近くにいるけど呼んでいい?", "Security's nearby. Mind if I call them?", "保安就在附近，我可以叫吗?"],
      ["そろそろ本当のこと、言ったら?", "Maybe it's time to tell the truth?", "是时候说实话了吧?"],
      ["人間のにおいがする気がする", "I think I smell a human.", "我好像闻到人类的味道了。"]
    ],
  },
};
for (const k in HUNT_LAST) {
  const [a, b] = k.split('.'), list = b ? HUNT[a][b] : HUNT[a];
  if (!list) continue;
  HUNT_LAST[k].forEach((t, i) => {
    if (t && list[i]) list[i][list[i].length - 1] = t;
  });
}
for (const k in HUNT_ADD.ev) (HUNT.ev[k] = HUNT.ev[k] || []).push(...HUNT_ADD.ev[k]);
for (const k of ['quote', 'def', 'open', 'think', 'small']) HUNT[k].push(...HUNT_ADD[k]);
for (const k in HUNT_ADD.sus) HUNT.sus[k].push(...HUNT_ADD.sus[k]);