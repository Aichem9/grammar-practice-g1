// 중1 2학기 영어 문법 연습 문항 은행
// src: '기출' = 학습지 원문항, '변형' = 같은 문법 포인트의 새 문항

// ───────────────── 1. that 용법 판별 ─────────────────
const THAT_OPTIONS = [
  { key: 'subj',  label: '주어절 접속사',   sub: 'That절이 문장 맨 앞 주어' },
  { key: 'real',  label: '진주어절 접속사', sub: '가주어 It ~ that' },
  { key: 'obj',   label: '목적어절 접속사', sub: '동사 뒤 ~라는 것을' },
  { key: 'comp',  label: '보어절 접속사',   sub: 'be동사 뒤 ~라는 것(이다)' },
  { key: 'appos', label: '동격 접속사',     sub: '명사 = that절 내용' },
  { key: 'rel',   label: '관계대명사',       sub: '뒤 문장이 불완전' },
  { key: 'demo',  label: '지시형용사·대명사', sub: '저(것), 그(것)' },
];

const THAT_ITEMS = [
  { id:'t01', src:'기출', s:'People often forget the fact [that] money can\'t buy happiness.', a:'appos', ex:'the fact(사실) = 돈으로 행복을 살 수 없다는 것. 앞의 명사 fact의 내용을 설명하므로 동격이다. that 뒤 문장도 완전하다.' },
  { id:'t02', src:'기출', s:'You will see [that] she is very kind.', a:'obj', ex:'동사 see의 목적어 자리다. "그녀가 친절하다는 것을" 알게 될 것이다.' },
  { id:'t03', src:'기출', s:'[That] the team lost the game was disappointing.', a:'subj', ex:'That ~ game 전체가 문장의 주어이고, 진짜 동사는 was다.' },
  { id:'t04', src:'기출', s:'My hope is [that] we can be friends.', a:'comp', ex:'be동사(is) 뒤에서 주어(My hope)를 설명하는 보어 자리다.' },
  { id:'t05', src:'기출', s:'There is no proof [that] she told a lie.', a:'appos', ex:'proof(증거) = 그녀가 거짓말을 했다는 것. 앞 명사의 내용을 설명하는 동격이다.' },
  { id:'t06', src:'기출', s:'It is true [that] he helped his friend.', a:'real', ex:'문장 맨 앞 It은 가짜 주어(가주어)이고, that절이 진짜 주어(진주어)다. 원래 문장: That he helped his friend is true.' },
  { id:'t07', src:'기출', s:'She heard [that] book is a bestseller.', a:'demo', ex:'that이 접속사라면 뒤 문장의 주어가 "book" 혼자가 되는데, 셀 수 있는 명사는 관사 없이 혼자 쓸 수 없다. 그래서 that은 "그 책"의 "그", 즉 지시형용사다. (heard 뒤의 접속사 that은 생략됨)' },
  { id:'t08', src:'기출', s:'The truth is [that] he didn\'t do his homework.', a:'comp', ex:'is 뒤에서 주어 The truth를 설명하는 보어절이다.' },
  { id:'t09', src:'기출', s:'The rumor [that] I like Jina is not true.', a:'appos', ex:'rumor(소문) = 내가 지나를 좋아한다는 것. that 뒤가 완전한 문장(I like Jina)이므로 관계대명사가 아니라 동격이다.' },
  { id:'t10', src:'기출', s:'The teacher knows [that] I\'m good at math.', a:'obj', ex:'동사 knows의 목적어 자리다.' },
  { id:'t11', src:'변형', s:'I think [that] English grammar is fun.', a:'obj', ex:'think의 목적어. "영어 문법이 재미있다는 것을" 생각한다.' },
  { id:'t12', src:'변형', s:'[That] he is honest is clear to everyone.', a:'subj', ex:'That he is honest 가 주어, 동사는 두 번째 is다.' },
  { id:'t13', src:'변형', s:'It is important [that] we drink enough water.', a:'real', ex:'It은 가주어, that절이 진주어다.' },
  { id:'t14', src:'변형', s:'The problem is [that] we don\'t have enough time.', a:'comp', ex:'is 뒤 보어 자리다.' },
  { id:'t15', src:'변형', s:'I heard the news [that] our team won the game.', a:'appos', ex:'news(소식) = 우리 팀이 이겼다는 것. 동격이다. 뒤 문장이 완전하다.' },
  { id:'t16', src:'변형', s:'We know [that] the earth is round.', a:'obj', ex:'know의 목적어 자리다.' },
  { id:'t17', src:'변형', s:'Look at [that] bird on the roof.', a:'demo', ex:'명사 bird 앞에서 "저 새"라는 뜻으로 꾸며 주는 지시형용사다.' },
  { id:'t18', src:'변형', s:'[That] is my new bike.', a:'demo', ex:'"저것은"이라는 뜻의 지시대명사다. 뒤에 문장이 아니라 동사 is가 바로 온다.' },
  { id:'t19', src:'변형', s:'The book [that] I borrowed from Minsu is interesting.', a:'rel', ex:'that 뒤 문장 I borrowed ___ from Minsu 에 borrowed의 목적어가 빠져 있다(불완전). 앞의 명사 book을 꾸미는 관계대명사다.' },
  { id:'t20', src:'변형', s:'This is the movie [that] I watched last night.', a:'rel', ex:'watched의 목적어가 빠진 불완전한 문장 → 관계대명사.' },
  { id:'t21', src:'변형', s:'She has a dog [that] has long ears.', a:'rel', ex:'that 뒤에 주어가 없다(___ has long ears). 불완전 → 관계대명사.' },
  { id:'t22', src:'변형', s:'Do you believe the story [that] she met a famous singer?', a:'appos', ex:'story(이야기) = 그녀가 유명 가수를 만났다는 것. 뒤 문장이 완전 → 동격.' },
  { id:'t23', src:'변형', s:'It is surprising [that] he finished the work so fast.', a:'real', ex:'가주어 It, 진주어 that절.' },
  { id:'t24', src:'변형', s:'My wish is [that] my family stays healthy.', a:'comp', ex:'is 뒤 보어 자리다.' },
  { id:'t25', src:'변형', s:'Everyone knows [that] smoking is bad for health.', a:'obj', ex:'knows의 목적어 자리다.' },
  { id:'t26', src:'변형', s:'There is a chance [that] it will rain tomorrow.', a:'appos', ex:'chance(가능성) = 내일 비가 올 것이라는 것. 동격이다.' },
  { id:'t27', src:'변형', s:'[That] she won first prize surprised us.', a:'subj', ex:'That ~ prize가 주어, 동사는 surprised다.' },
  { id:'t28', src:'변형', s:'I like [that] red cap.', a:'demo', ex:'red cap 앞에서 "저 빨간 모자"라는 뜻 → 지시형용사.' },
  { id:'t29', src:'변형', s:'The idea [that] he suggested was great.', a:'rel', ex:'he suggested ___ : suggested의 목적어가 없다(불완전) → 관계대명사. "그가 제안한 아이디어"' },
  { id:'t30', src:'변형', s:'The idea [that] we should save energy is great.', a:'appos', ex:'we should save energy는 완전한 문장이고 idea의 내용이다 → 동격. "에너지를 절약해야 한다는 생각" (t29와 비교!)' },
  { id:'t31', src:'변형', s:'It is strange [that] nobody called me.', a:'real', ex:'가주어 It, 진주어 that절.' },
  { id:'t32', src:'변형', s:'The fact is [that] he forgot my birthday.', a:'comp', ex:'is 뒤 보어. 앞에 fact가 있지만 that 바로 앞이 명사가 아니라 is이므로 동격이 아니다!' },
  { id:'t33', src:'변형', s:'He told me [that] he was tired.', a:'obj', ex:'told(말했다)의 직접목적어 자리다. "피곤하다는 것을" 말했다.' },
];

// 헷갈린 쌍별 맞춤 피드백: '고른 것>정답'
const THAT_CONFUSION = {
  'subj>real': '문장 맨 앞에 It이 있다! It은 가짜 주어(가주어)이고, 뒤의 that절이 진짜 주어(진주어)다.',
  'real>subj': 'It이 없고 That이 문장 맨 앞에 바로 나왔다. That절 자체가 주어다.',
  'obj>comp': 'that 바로 앞이 일반동사가 아니라 be동사(is/was)다. be동사 뒤는 보어 자리다.',
  'comp>obj': 'that 앞이 be동사가 아니라 일반동사(know, think, see…)다. 일반동사 뒤는 목적어 자리다.',
  'comp>appos': 'that 바로 앞이 be동사가 아니라 명사(fact, news, rumor…)다. 명사 = that절 내용이면 동격이다.',
  'appos>comp': 'that 바로 앞이 명사가 아니라 be동사다. "The fact is that ~"처럼 명사가 앞에 있어도 is 뒤면 보어다.',
  'rel>appos': 'that 뒤 문장이 완전하다(주어·목적어가 다 있다). 완전하면 관계대명사가 아니라 동격이다.',
  'appos>rel': 'that 뒤 문장에 빠진 말(주어 또는 목적어)이 있다. 불완전하면 관계대명사다.',
  'obj>demo': 'that 뒤에 완전한 문장이 오는지 확인하자. 명사 앞에서 "저/그 ~"로 해석되면 지시형용사다.',
  'demo>obj': 'that 뒤가 완전한 문장(주어+동사)이다. "~라는 것을"로 해석되면 접속사다.',
};

const THAT_GUIDE = [
  '① that 뒤에 명사만 오거나 that이 혼자 "저것"이면 → 지시형용사·대명사',
  '② that 뒤 문장에 주어나 목적어가 빠졌다(불완전) → 관계대명사',
  '③ 뒤가 완전하면 that의 자리를 본다',
  '   · 문장 맨 앞 → 주어절   · It ~ that → 진주어절',
  '   · 일반동사 뒤 → 목적어절   · be동사 뒤 → 보어절',
  '   · 명사(fact, news, rumor, idea, proof, hope…) 바로 뒤 → 동격',
];

// ───────────────── 2. to부정사 vs 동명사 고르기 ─────────────────
// a: 'to' | 'ing' | 'both'
const VERB_ITEMS = [
  { id:'v01', s:'I enjoy ___ to music in my free time.', v:'listen', a:'ing', key:'enjoy', ex:'enjoy는 동명사만 목적어로 쓴다 → listening' },
  { id:'v02', s:'Did you finish ___ your homework?', v:'do', a:'ing', key:'finish', ex:'finish + 동명사 → doing' },
  { id:'v03', s:'Do you mind ___ a picture for me?', v:'take', a:'ing', key:'mind', ex:'mind + 동명사 → taking' },
  { id:'v04', s:'Bill keeps ___ during class.', v:'talk', a:'ing', key:'keep', ex:'keep(계속 ~하다) + 동명사 → talking' },
  { id:'v05', s:'I try to avoid ___ too much junk food.', v:'eat', a:'ing', key:'avoid', ex:'avoid + 동명사 → eating' },
  { id:'v06', s:'Eric suggested ___ lunch together tomorrow.', v:'have', a:'ing', key:'suggest', ex:'suggest + 동명사 → having' },
  { id:'v07', s:'She is practicing ___ English with her friends.', v:'speak', a:'ing', key:'practice', ex:'practice + 동명사 → speaking' },
  { id:'v08', s:'My parents are considering ___ to a new apartment.', v:'move', a:'ing', key:'consider', ex:'consider + 동명사 → moving' },
  { id:'v09', s:'He gave up ___ the piano.', v:'play', a:'ing', key:'give up', ex:'give up + 동명사 → playing' },
  { id:'v10', s:'She quit ___ junk food last month.', v:'eat', a:'ing', key:'quit', ex:'quit + 동명사 → eating' },
  { id:'v11', s:'Would you mind ___ the window?', v:'open', a:'ing', key:'mind', ex:'mind + 동명사 → opening' },
  { id:'v12', s:'In addition, I want ___ some delicious food.', v:'eat', a:'to', key:'want', ex:'want + to부정사 → to eat' },
  { id:'v13', s:'Goodbye! I hope ___ you again soon.', v:'see', a:'to', key:'hope', ex:'hope + to부정사 → to see' },
  { id:'v14', s:'We plan ___ shopping after school.', v:'go', a:'to', key:'plan', ex:'plan + to부정사 → to go' },
  { id:'v15', s:'They decided ___ a party for their baby.', v:'have', a:'to', key:'decide', ex:'decide + to부정사 → to have (to 뒤에는 항상 동사원형!)' },
  { id:'v16', s:'He promised not ___ late again.', v:'be', a:'to', key:'promise', ex:'promise + to부정사, 부정은 not to → not to be' },
  { id:'v17', s:'My brother is learning ___.', v:'drive', a:'to', key:'learn', ex:'learn + to부정사 → to drive' },
  { id:'v18', s:'It\'s not late. We don\'t need ___ home yet.', v:'go', a:'to', key:'need', ex:'need + to부정사 → to go' },
  { id:'v19', s:'Jason was in trouble, so I agreed ___ him.', v:'help', a:'to', key:'agree', ex:'agree + to부정사 → to help' },
  { id:'v20', s:'Lily planned ___ a novel.', v:'write', a:'to', key:'plan', ex:'plan + to부정사 → to write' },
  { id:'v21', s:'She expects ___ the contest.', v:'win', a:'to', key:'expect', ex:'expect + to부정사 → to win' },
  { id:'v22', s:'He refused ___ my question.', v:'answer', a:'to', key:'refuse', ex:'refuse + to부정사 → to answer' },
  { id:'v23', s:'I wish ___ a doctor someday.', v:'become', a:'to', key:'wish', ex:'wish + to부정사 → to become' },
  { id:'v24', s:'I love ___.', v:'dance', a:'both', key:'love', ex:'love는 to부정사와 동명사 모두 가능하고 뜻도 같다 → to dance / dancing' },
  { id:'v25', s:'It started ___.', v:'rain', a:'both', key:'start', ex:'start는 둘 다 가능 → to rain / raining (철자: raining, n은 하나!)' },
  { id:'v26', s:'I hate ___ late.', v:'be', a:'both', key:'hate', ex:'hate는 둘 다 가능 → to be / being' },
  { id:'v27', s:'Do you like ___ games?', v:'play', a:'both', key:'like', ex:'like는 둘 다 가능 → to play / playing' },
  { id:'v28', s:'He began ___ a diary last year.', v:'write', a:'both', key:'begin', ex:'begin은 둘 다 가능 → to write / writing' },
  { id:'v29', s:'I remember ___ her last year.', v:'meet', a:'ing', key:'remember', ex:'last year = 과거에 이미 한 일 → remember + 동명사(~했던 것을 기억하다) → meeting' },
  { id:'v30', s:'Please remember ___ her at three tomorrow.', v:'meet', a:'to', key:'remember', ex:'tomorrow = 앞으로 할 일 → remember + to부정사(~할 것을 기억하다) → to meet' },
  { id:'v31', s:'I\'ll never forget ___ Hawaii with my family.', v:'visit', a:'ing', key:'forget', ex:'이미 다녀온 일 → forget + 동명사(~했던 것을 잊다) → visiting' },
  { id:'v32', s:'Don\'t forget ___ the door when you leave.', v:'lock', a:'to', key:'forget', ex:'앞으로 할 일 → forget + to부정사(~할 것을 잊다) → to lock' },
  { id:'v33', s:'We stopped ___ when the teacher came in.', v:'talk', a:'ing', key:'stop', ex:'선생님이 들어와서 떠들던 것을 멈췄다 → stop + 동명사(~하던 것을 멈추다) → talking' },
  { id:'v34', s:'His shoelace came loose, so he stopped ___ it.', v:'tie', a:'to', key:'stop', ex:'끈을 묶기 위해 (걷던 것을) 멈췄다 → stop + to부정사(~하기 위해 멈추다) → to tie' },
  { id:'v35', s:'I really regret ___ him your secret.', v:'tell', a:'ing', key:'regret', ex:'이미 말해 버린 것을 후회 → regret + 동명사 → telling' },
  { id:'v36', s:'We regret ___ you that we cannot offer you the job.', v:'inform', a:'to', key:'regret', ex:'(지금) ~하게 되어 유감이다 → regret + to부정사 → to inform' },
  { id:'v37', s:'I tried ___ the box, but it was too heavy.', v:'lift', a:'to', key:'try', ex:'들려고 애썼지만 실패 → try + to부정사(~하려고 노력하다) → to lift' },
  { id:'v38', s:'If you can\'t sleep, try ___ a glass of warm milk.', v:'drink', a:'ing', key:'try', ex:'효과가 있는지 시험 삼아 해 보라 → try + 동명사(시험 삼아 ~해 보다) → drinking' },
  { id:'v39', s:'Stop ___! It\'s too noisy.', v:'shout', a:'ing', key:'stop', ex:'소리 지르는 것을 멈춰라 → shouting' },
];

// ───────────────── 3. 어법 고치기 (문장 다시 쓰기) ─────────────────
// ans[0]이 대표 정답. 'X'는 고칠 곳 없음.
const FIX_HINTS = {
  'that-conj': '"~라는 것"을 이끄는 접속사가 맞게 쓰였는지 확인해 보자.',
  'tense': '시제 일치: 주절 동사가 과거면 that절 동사도 과거로 맞춘다. (예외가 있는지도 생각!)',
  'dummy-it': '가주어 It + 진주어(to부정사/that절) 구조를 떠올려 보자.',
  'subj-agree': '주어가 to부정사·동명사·that절이면 단수 취급한다. 동사 형태를 확인!',
  'missing-verb': '이 문장에 동사가 있나? 빠진 be동사가 없는지 살펴보자.',
  'to-verb': 'want, hope, plan, decide, promise, learn, need, agree… 뒤에는 to부정사!',
  'ing-verb': 'enjoy, finish, mind, keep, avoid, suggest, practice, consider, give up… 뒤에는 동명사!',
  'meaning': 'remember, forget, stop, try, regret는 to와 -ing의 뜻이 다르다. 과거의 일인지, 앞으로의 일인지 따져 보자.',
  'neg-to': 'to부정사를 부정할 때 not의 위치는? (not to + 동사원형)',
  'complement': 'be동사 뒤 보어 자리에 동사원형은 올 수 없다. to부정사나 동명사로!',
  'mixed': '동사 형태, 수일치, 전치사, 철자, 의문문 어순까지 꼼꼼히 보자. 고칠 곳이 여러 개일 수도 있다.',
  'content': '어법뿐 아니라 내용(앞뒤 의미)이 자연스러운지도 확인하자.',
  'check': '정말 틀린 곳이 있을까? 문장을 천천히 다시 읽어 보자. 틀린 곳이 없으면 X를 누른다.',
};

const FIX_ITEMS = [
  // that절
  { id:'f01', src:'기출', cat:'어법-that절', tag:'that-conj', q:'It Jack bought a car is true.', ans:['That Jack bought a car is true.'], ex:'문장 맨 앞에서 "잭이 차를 샀다는 것"이라는 주어절을 이끌려면 It이 아니라 접속사 That이 필요하다.' },
  { id:'f02', src:'기출', cat:'어법-that절', tag:'tense', ctx:'원래 문장: That Jack bought a car is true.', q:'It is true that Jack buys a car.', ans:['It is true that Jack bought a car.'], ex:'가주어 문장으로 바꿔도 내용(시제)은 그대로다. 원래 문장이 bought(과거)이므로 bought를 써야 한다.' },
  { id:'f03', src:'기출', cat:'어법-that절', tag:'tense', q:'I heard that he builds a house near the beach.', ans:['I heard that he built a house near the beach.','I heard that he was building a house near the beach.','I heard that he had built a house near the beach.'], ex:'주절 동사 heard가 과거이므로 that절 동사도 과거(built)로 시제를 일치시킨다.' },
  { id:'f04', src:'기출', cat:'어법-that절', tag:'mixed', q:'The problem is we have not enough time.', ans:['The problem is that we don\'t have enough time.','The problem is that we do not have enough time.','The problem is we don\'t have enough time.','The problem is we do not have enough time.','The problem is that we have not enough time.'], ex:'보어절 접속사 that을 넣어 주면 구조가 분명해진다. 또 일반동사 have의 부정은 don\'t have가 자연스럽다.' },
  { id:'f05', src:'기출', cat:'어법-that절', tag:'mixed', q:'She thinks that she arrive soon.', ans:['She thinks that she will arrive soon.','She thinks that she arrives soon.','She thinks that she is arriving soon.'], ex:'that절의 주어 she는 3인칭 단수다. soon(곧)이 있으니 미래 will arrive가 가장 자연스럽다. (arrives도 가능)' },
  { id:'f06', src:'기출', cat:'어법-that절', tag:'missing-verb', q:'We believe that the idea the best.', ans:['We believe that the idea is the best.'], ex:'that절에도 동사가 있어야 한다. the idea 뒤에 is를 넣는다.' },
  { id:'f07', src:'기출', cat:'어법-that절', tag:'mixed', q:'They weren\'t know that there were a math test.', ans:['They didn\'t know that there was a math test.','They did not know that there was a math test.'], ex:'① know는 일반동사 → 부정은 didn\'t know (weren\'t ✕) ② there 뒤 주어 a math test가 단수 → was' },
  { id:'f08', src:'기출', cat:'어법-that절', tag:'dummy-it', q:'It is clearly that she is smart.', ans:['It is clear that she is smart.'], ex:'is 뒤 보어 자리에는 부사(clearly)가 아니라 형용사(clear)가 온다.' },
  { id:'f09', src:'기출', cat:'어법-that절', tag:'that-conj', q:'I believe what you are kind.', ans:['I believe that you are kind.','I believe you are kind.'], ex:'뒤에 완전한 문장(you are kind)이 오므로 what이 아니라 접속사 that을 쓴다. what 뒤에는 불완전한 문장이 온다.' },
  { id:'f10', src:'변형', cat:'어법-that절', tag:'subj-agree', q:'That he is kind are true.', ans:['That he is kind is true.'], ex:'That절 주어는 단수 취급 → is' },
  { id:'f11', src:'변형', cat:'어법-that절', tag:'check', q:'I think that she is right.', ans:['X'], ex:'틀린 곳이 없다. think의 목적어절 that이 바르게 쓰였다.' },
  { id:'f12', src:'변형', cat:'어법-that절', tag:'mixed', q:'It is important that we saves water.', ans:['It is important that we save water.'], ex:'that절의 주어 we는 복수 → save' },
  { id:'f13', src:'변형', cat:'어법-that절', tag:'tense', q:'She said that she is busy yesterday.', ans:['She said that she was busy yesterday.'], ex:'said(과거) + yesterday → was' },
  { id:'f14', src:'변형', cat:'어법-that절', tag:'tense', q:'We learned that the earth is round.', ans:['X'], ex:'틀린 곳이 없다! 변하지 않는 진리(과학적 사실)는 주절이 과거여도 현재시제로 쓴다. (시제 일치의 예외)' },
  { id:'f15', src:'변형', cat:'어법-that절', tag:'subj-agree', q:'The news that he won the prize were surprising.', ans:['The news that he won the prize was surprising.'], ex:'news는 -s로 끝나도 단수 취급한다 → was' },

  // to부정사 주어·가주어
  { id:'f16', src:'기출', cat:'어법-주어 수일치', tag:'missing-verb', q:'To learn a foreign language useful.', ans:['To learn a foreign language is useful.','Learning a foreign language is useful.'], ex:'To learn a foreign language가 주어, 동사가 없으니 is를 넣는다.' },
  { id:'f17', src:'기출', cat:'어법-주어 수일치', tag:'subj-agree', q:'To read books are important.', ans:['To read books is important.','Reading books is important.'], ex:'books 때문에 헷갈리지만 주어는 To read books(책을 읽는 것) 하나 → 단수 is' },
  { id:'f18', src:'기출', cat:'어법-주어 수일치', tag:'subj-agree', q:'To help others make the world a better place.', ans:['To help others makes the world a better place.','Helping others makes the world a better place.'], ex:'주어 To help others는 단수 → makes' },
  { id:'f19', src:'기출', cat:'어법-주어 수일치', tag:'dummy-it', ctx:'원래 문장: To eat vegetables is healthy.', q:'That is healthy to eat vegetables.', ans:['It is healthy to eat vegetables.'], ex:'가주어는 That이 아니라 It이다. It(가주어) is healthy to eat vegetables(진주어).' },
  { id:'f20', src:'기출', cat:'어법-주어 수일치', tag:'mixed', q:'Eating breakfast good at the health.', ans:['Eating breakfast is good for your health.','Eating breakfast is good for health.','Eating breakfast is good for the health.','Eating breakfast is good for our health.'], ex:'① 동사가 없다 → is ② "~에 좋다"는 good for (good at은 "~을 잘하다")' },
  { id:'f21', src:'변형', cat:'어법-주어 수일치', tag:'subj-agree', q:'Playing soccer are fun.', ans:['Playing soccer is fun.'], ex:'동명사 주어는 단수 → is' },
  { id:'f22', src:'변형', cat:'어법-주어 수일치', tag:'subj-agree', q:'To make friends are not easy.', ans:['To make friends is not easy.','Making friends is not easy.'], ex:'to부정사 주어는 단수 → is' },
  { id:'f23', src:'변형', cat:'어법-주어 수일치', tag:'check', q:'It is necessary to wear a helmet.', ans:['X'], ex:'틀린 곳이 없다. It(가주어) ~ to wear a helmet(진주어).' },

  // to부정사 명사적 용법
  { id:'f24', src:'기출', cat:'어법-to부정사', tag:'to-verb', q:'I forgot turn off the light.', ans:['I forgot to turn off the light.','I forgot to turn the light off.'], ex:'동사 두 개(forgot, turn)가 그냥 이어질 수 없다. 불을 끄는 것을 잊었다(앞으로 할 일) → to turn off' },
  { id:'f25', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'What are you want do tonight?', ans:['What do you want to do tonight?'], ex:'① want는 일반동사 → 의문문은 do you want ② want + to부정사 → to do' },
  { id:'f26', src:'기출', cat:'어법-to부정사', tag:'to-verb', q:'My brother is learning drive.', ans:['My brother is learning to drive.','My brother is learning how to drive.'], ex:'learn + to부정사 → learning to drive' },
  { id:'f27', src:'기출', cat:'어법-to부정사', tag:'neg-to', q:'He promised to not late.', ans:['He promised not to be late.'], ex:'① to부정사의 부정은 not to ② late는 형용사라 be동사가 필요 → not to be late' },
  { id:'f28', src:'기출', cat:'어법-to부정사', tag:'complement', q:'My dream is become an AI engineer.', ans:['My dream is to become an AI engineer.','My dream is becoming an AI engineer.'], ex:'is 뒤 보어 자리에 동사원형은 올 수 없다 → to become (꿈 = AI 엔지니어가 되는 것)' },
  { id:'f29', src:'기출', cat:'어법-to부정사', tag:'check', q:'The best way is practicing every day.', ans:['X'], ex:'틀린 곳이 없다. 보어 자리에 동명사 practicing이 올 수 있다. (to practice도 가능)' },
  { id:'f30', src:'기출', cat:'어법-to부정사', tag:'complement', q:'My hobby is that play soccer with my friends every weekend.', ans:['My hobby is playing soccer with my friends every weekend.','My hobby is to play soccer with my friends every weekend.'], ex:'that 뒤에는 주어+동사가 와야 한다. "축구하는 것"은 to play / playing으로 쓴다.' },
  { id:'f31', src:'기출', cat:'어법-to부정사', tag:'to-verb', q:'Goodbye! I hope seeing you again soon.', ans:['Goodbye! I hope to see you again soon.'], ex:'hope는 to부정사만 목적어로 쓴다 → to see' },
  { id:'f32', src:'기출', cat:'어법-to부정사', tag:'mixed', ctx:'앞 문장: It\'s not very late.', q:'We need go home yet.', ans:['We don\'t need to go home yet.','We do not need to go home yet.'], ex:'① 늦지 않았으니 "아직 집에 갈 필요가 없다" → 부정 don\'t need (yet은 부정문에 씀) ② need + to부정사 → to go' },
  { id:'f33', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'We plan go shop after school.', ans:['We plan to go shopping after school.'], ex:'① plan + to부정사 → to go ② "쇼핑하러 가다"는 go shopping' },
  { id:'f34', src:'기출', cat:'어법-to부정사', tag:'content', q:'Jason was in a difficult situation, so I agreed not to help him.', ans:['Jason was in a difficult situation, so I agreed to help him.'], ex:'어법은 맞지만 내용이 어색하다. 어려운 상황이었으니(so) 도와주기로 했다 → agreed to help' },
  { id:'f35', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'We decided to not go out because the weather.', ans:['We decided not to go out because of the weather.'], ex:'① 부정은 not to go ② because 뒤에는 문장, because of 뒤에는 명사(the weather)' },
  { id:'f36', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'Lily planed to write novel.', ans:['Lily planned to write a novel.'], ex:'① plan의 과거형은 n을 겹쳐 planned ② 셀 수 있는 명사 novel 앞에 a' },
  { id:'f37', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'My sister hope to sing the song together.', ans:['My sister hopes to sing the song together.'], ex:'주어 My sister는 3인칭 단수 → hopes' },
  { id:'f38', src:'기출', cat:'어법-to부정사', tag:'mixed', q:'When was Tom decided to go Vietnam?', ans:['When did Tom decide to go to Vietnam?'], ex:'① decide는 일반동사 → When did Tom decide ② did 뒤는 동사원형 decide ③ "~에 가다"는 go to' },
  { id:'f39', src:'기출', cat:'어법-to부정사', tag:'complement', q:'My goal is learn ski this winter.', ans:['My goal is to learn to ski this winter.','My goal is learning to ski this winter.','My goal is to learn how to ski this winter.','My goal is to learn skiing this winter.'], ex:'① is 뒤 보어 → to learn ② learn + to부정사 → to ski' },
  { id:'f40', src:'기출', cat:'어법-to부정사', tag:'check', q:'I plan to visit the village again next week.', ans:['X'], ex:'틀린 곳이 없다. next week(미래)이므로 plan(현재)도 자연스럽다.' },
  { id:'f41', src:'기출', cat:'어법-to부정사', tag:'to-verb', q:'They decided to had a party for their baby.', ans:['They decided to have a party for their baby.'], ex:'to 뒤에는 항상 동사원형 → to have' },
  { id:'f42', src:'변형', cat:'어법-to부정사', tag:'to-verb', q:'He wants being a singer.', ans:['He wants to be a singer.'], ex:'want + to부정사 → to be' },
  { id:'f43', src:'변형', cat:'어법-to부정사', tag:'neg-to', q:'I decided not going to the party.', ans:['I decided not to go to the party.'], ex:'decide + to부정사, 부정은 not to → not to go' },
  { id:'f44', src:'변형', cat:'어법-to부정사', tag:'to-verb', q:'I expect seeing you soon.', ans:['I expect to see you soon.'], ex:'expect + to부정사 → to see' },

  // 동명사
  { id:'f45', src:'기출', cat:'어법-동명사', tag:'ing-verb', q:'I enjoy to listen music in my free time.', ans:['I enjoy listening to music in my free time.'], ex:'① enjoy + 동명사 → listening ② listen은 자동사라 "~을 듣다"는 listen to' },
  { id:'f46', src:'기출', cat:'어법-동명사', tag:'ing-verb', q:'Did you finish to do your homework?', ans:['Did you finish doing your homework?'], ex:'finish + 동명사 → doing' },
  { id:'f47', src:'기출', cat:'어법-동명사', tag:'mixed', q:'Are you mind to taking a picture for me?', ans:['Do you mind taking a picture for me?','Would you mind taking a picture for me?'], ex:'① mind는 일반동사 → Do you mind ② mind + 동명사(to 없이) → taking' },
  { id:'f48', src:'기출', cat:'어법-동명사', tag:'ing-verb', q:'Bill keeps to talk during class.', ans:['Bill keeps talking during class.'], ex:'keep + 동명사 → talking' },
  { id:'f49', src:'기출', cat:'어법-동명사', tag:'mixed', q:'I try avoid eat too much junk food.', ans:['I try to avoid eating too much junk food.'], ex:'① try + to부정사(~하려고 노력하다) → to avoid ② avoid + 동명사 → eating' },
  { id:'f50', src:'기출', cat:'어법-동명사', tag:'ing-verb', q:'Eric suggested to have lunch together tomorrow.', ans:['Eric suggested having lunch together tomorrow.'], ex:'suggest + 동명사 → having' },
  { id:'f51', src:'기출', cat:'어법-동명사', tag:'ing-verb', q:'She\'s practicing speak English with her friends.', ans:['She\'s practicing speaking English with her friends.'], ex:'practice + 동명사 → speaking' },
  { id:'f52', src:'기출', cat:'어법-동명사', tag:'mixed', q:'My parents considering move to a new apartment.', ans:['My parents are considering moving to a new apartment.'], ex:'① 진행형 be + -ing → are considering ② consider + 동명사 → moving' },
  { id:'f53', src:'기출', cat:'어법-동명사', tag:'mixed', q:'I love to dancing.', ans:['I love dancing.','I love to dance.'], ex:'love는 둘 다 가능하지만 to 뒤에는 동사원형! → dancing 또는 to dance' },
  { id:'f54', src:'기출', cat:'어법-동명사', tag:'check', q:'Do you like playing games?', ans:['X'], ex:'틀린 곳이 없다. like + 동명사 가능.' },
  { id:'f55', src:'기출', cat:'어법-동명사', tag:'mixed', q:'I hate late.', ans:['I hate being late.','I hate to be late.'], ex:'late는 형용사라 혼자 목적어가 될 수 없다 → being late / to be late' },
  { id:'f56', src:'기출', cat:'어법-동명사', tag:'mixed', q:'It started rainning.', ans:['It started raining.','It started to rain.'], ex:'철자 주의! rain + ing = raining (n을 겹치지 않는다). start는 to rain도 가능.' },
  { id:'f57', src:'기출', cat:'어법-동명사', tag:'meaning', q:'I remember meet her last year.', ans:['I remember meeting her last year.'], ex:'last year = 과거에 한 일 → remember + 동명사 → meeting' },
  { id:'f58', src:'기출', cat:'어법-동명사', tag:'meaning', q:'I\'ll never forget visit Hawaii.', ans:['I\'ll never forget visiting Hawaii.','I will never forget visiting Hawaii.'], ex:'이미 다녀온 일을 잊지 않겠다 → forget + 동명사 → visiting' },
  { id:'f59', src:'기출', cat:'어법-동명사', tag:'check', q:'I forgot to lock the door.', ans:['X'], ex:'틀린 곳이 없다. "문 잠그는 것을 잊었다(그래서 안 잠갔다)" → forget + to부정사.' },
  { id:'f60', src:'기출', cat:'어법-동명사', tag:'meaning', q:'We stopped to talk when the teacher came.', ans:['We stopped talking when the teacher came.'], ex:'선생님이 오셔서 "떠들던 것을 멈췄다" → stop + 동명사 → talking. (stopped to talk = 말하기 위해 멈췄다)' },
  { id:'f61', src:'기출', cat:'어법-동명사', tag:'meaning', ctx:'앞 문장: His shoelace came loose.', q:'So he stopped tying his shoes.', ans:['So he stopped to tie his shoes.'], ex:'신발 끈이 풀려서 "묶기 위해" 멈췄다 → stop + to부정사 → to tie' },
  { id:'f62', src:'기출', cat:'어법-동명사', tag:'meaning', q:'I really regret tell him your secret.', ans:['I really regret telling him your secret.'], ex:'이미 말해 버린 일을 후회 → regret + 동명사 → telling' },
  { id:'f63', src:'기출', cat:'어법-동명사', tag:'meaning', q:'We regret inform you that we cannot offer you the job.', ans:['We regret to inform you that we cannot offer you the job.'], ex:'"~을 알리게 되어 유감이다" → regret + to부정사 → to inform' },
  { id:'f64', src:'변형', cat:'어법-동명사', tag:'ing-verb', q:'I finished to clean my room.', ans:['I finished cleaning my room.'], ex:'finish + 동명사 → cleaning' },
  { id:'f65', src:'변형', cat:'어법-동명사', tag:'ing-verb', q:'Do you mind open the window?', ans:['Do you mind opening the window?'], ex:'mind + 동명사 → opening' },
  { id:'f66', src:'변형', cat:'어법-동명사', tag:'meaning', q:'Don\'t forget calling your grandma tonight.', ans:['Don\'t forget to call your grandma tonight.','Do not forget to call your grandma tonight.'], ex:'tonight = 앞으로 할 일 → forget + to부정사 → to call' },
  { id:'f67', src:'변형', cat:'어법-동명사', tag:'ing-verb', q:'She gave up to learn Chinese.', ans:['She gave up learning Chinese.'], ex:'give up + 동명사 → learning' },
  { id:'f68', src:'변형', cat:'어법-동명사', tag:'meaning', q:'I stopped to eat sweets for my health.', ans:['I stopped eating sweets for my health.'], ex:'건강을 위해 단것을 "먹던 것을 끊었다" → stop + 동명사 → eating' },

  // 글 속 오류
  { id:'p01', src:'기출', cat:'글 속 오류', tag:'mixed', ctx:'[글] 주말 계획 ① / 2문장을 한 번에 고쳐 쓰세요.', q:'This weekend, I have some plan. I\'m very exciting.', ans:['This weekend, I have some plans. I\'m very excited.','This weekend, I have some plans. I am very excited.'], ex:'① some + 복수명사 → plans ② 내가 신나는 감정을 느끼면 excited (exciting은 "신나게 하는")' },
  { id:'p02', src:'기출', cat:'글 속 오류', tag:'content', ctx:'[글] 주말 계획 ② / 하루를 잘 시작하고 싶은 글쓴이', q:'First, I want to wake up late on Saturday start my day well.', ans:['First, I want to wake up early on Saturday to start my day well.'], ex:'① 내용상 "하루를 잘 시작하려면" 늦게(late)가 아니라 일찍(early) ② "~하기 위해" → to start' },
  { id:'p03', src:'기출', cat:'글 속 오류', tag:'mixed', ctx:'[글] 주말 계획 ③', q:'Then I plan trying some new recipes at home because cooking make me happily.', ans:['Then I plan to try some new recipes at home because cooking makes me happy.'], ex:'① plan + to부정사 → to try ② 동명사 주어 cooking은 단수 → makes ③ make + 목적어 + 형용사 → happy' },
  { id:'p04', src:'기출', cat:'글 속 오류', tag:'mixed', ctx:'[글] 주말 계획 ④', q:'In the afternoon, I\'m going enjoy ride bikes with my friends in the park.', ans:['In the afternoon, I\'m going to enjoy riding bikes with my friends in the park.','In the afternoon, I am going to enjoy riding bikes with my friends in the park.'], ex:'① be going to + 동사원형 → going to enjoy ② enjoy + 동명사 → riding' },
  { id:'p05', src:'기출', cat:'글 속 오류', tag:'mixed', ctx:'[글] 방학 계획 ①', q:'I also hope learn how to swim after summer end.', ans:['I also hope to learn how to swim before summer ends.','I also hope to learn how to swim after summer ends.'], ex:'① hope + to부정사 → to learn ② 주어 summer는 3인칭 단수 → ends (여름 안에 배우려면 before가 더 자연스럽다)' },
  { id:'p06', src:'기출', cat:'글 속 오류', tag:'to-verb', ctx:'[글] 방학 계획 ②', q:'In addition, I want eat some delicious food with my friends.', ans:['In addition, I want to eat some delicious food with my friends.'], ex:'want + to부정사 → to eat' },
  { id:'p07', src:'기출', cat:'글 속 오류', tag:'mixed', ctx:'[글] 방학 계획 ③', q:'Finally, I try avoid spend too many times on my phone so I can focus more fun and useful activities.', ans:['Finally, I try to avoid spending too much time on my phone so I can focus more on fun and useful activities.','Finally, I try to avoid spending too much time on my phone so I can focus on more fun and useful activities.'], ex:'① try to avoid ② avoid + 동명사 → spending ③ 시간(time)은 셀 수 없으므로 too much time ④ "~에 집중하다"는 focus on' },
];

// ───────────────── 4. 의미 차이 (객관식) ─────────────────
const MEANING_ITEMS = [
  { id:'m01', s:'Try restarting your computer.', opts:['컴퓨터를 (시험 삼아) 다시 켜 봐.','컴퓨터를 다시 켜려고 노력해 봐.','컴퓨터 다시 켜는 것을 멈춰.'], a:0, ex:'try + 동명사 = 시험 삼아(한번) ~해 보다' },
  { id:'m02', s:'I tried to restart my computer.', opts:['나는 시험 삼아 컴퓨터를 다시 켜 봤다.','나는 컴퓨터를 다시 켜려고 애썼다.','나는 컴퓨터를 다시 켠 것을 후회했다.'], a:1, ex:'try + to부정사 = ~하려고 노력하다(애쓰다)' },
  { id:'m03', s:'I remember meeting her.', opts:['나는 그녀를 만났던 것을 기억한다.','나는 그녀를 만나야 한다는 것을 기억한다.','나는 그녀를 만나기 위해 기억한다.'], a:0, ex:'remember + 동명사 = (과거에) ~했던 것을 기억하다' },
  { id:'m04', s:'Remember to meet her.', opts:['그녀를 만났던 것을 기억해.','그녀를 만날 것을 (잊지 말고) 기억해.','그녀를 만나는 것을 멈춰.'], a:1, ex:'remember + to부정사 = (앞으로) ~할 것을 기억하다' },
  { id:'m05', s:'I\'ll never forget visiting Hawaii.', opts:['나는 하와이에 갈 것을 절대 잊지 않을 것이다.','나는 하와이에 갔던 것을 절대 잊지 못할 것이다.','나는 하와이에 가려고 노력할 것이다.'], a:1, ex:'forget + 동명사 = (과거에) ~했던 것을 잊다' },
  { id:'m06', s:'I forgot to lock the door.', opts:['나는 문을 잠갔던 것을 잊었다. (잠그긴 했다)','나는 문을 잠가야 하는 것을 잊었다. (안 잠갔다)','나는 문을 잠그려고 애썼다.'], a:1, ex:'forget + to부정사 = (해야 할 일) ~할 것을 잊다 → 실제로 하지 않았다' },
  { id:'m07', s:'He stopped smoking.', opts:['그는 담배를 피우기 위해 멈췄다.','그는 담배를 끊었다(피우던 것을 멈췄다).','그는 담배를 피워 보았다.'], a:1, ex:'stop + 동명사 = ~하던 것을 멈추다' },
  { id:'m08', s:'He stopped to smoke.', opts:['그는 담배를 피우기 위해 (하던 일을) 멈췄다.','그는 담배를 끊었다.','그는 담배 피운 것을 후회했다.'], a:0, ex:'stop + to부정사 = ~하기 위해 멈추다 (to부정사는 목적의 부사적 용법)' },
  { id:'m09', s:'I regret telling him the secret.', opts:['그에게 비밀을 말한 것을 후회한다.','그에게 비밀을 말하게 되어 유감이다.','그에게 비밀을 말하려고 노력했다.'], a:0, ex:'regret + 동명사 = (과거에) ~한 것을 후회하다' },
  { id:'m10', s:'We regret to tell you the bad news.', opts:['나쁜 소식을 말했던 것을 후회한다.','나쁜 소식을 전하게 되어 유감이다.','나쁜 소식을 말하는 것을 멈췄다.'], a:1, ex:'regret + to부정사 = (지금) ~하게 되어 유감이다' },
  { id:'m11', s:'We stopped talking when the teacher came.', opts:['선생님이 오셔서 우리는 떠들던 것을 멈췄다.','선생님이 오셔서 우리는 이야기하기 위해 멈췄다.','선생님이 오셔서 우리는 이야기하려고 애썼다.'], a:0, ex:'stop + 동명사 = ~하던 것을 멈추다' },
  { id:'m12', s:'Don\'t forget to bring your umbrella.', opts:['우산을 가져왔던 것을 잊지 마.','우산을 가져오는 것을 잊지 마.','우산을 가져오려고 애쓰지 마.'], a:1, ex:'forget + to부정사 = (앞으로) ~할 것을 잊다' },
];

const MODES = {
  that:    { title:'that 용법 판별',          icon:'🔍', desc:'밑줄 친 that의 쓰임 고르기', type:'choice' },
  verb:    { title:'to부정사 vs 동명사',      icon:'✏️', desc:'빈칸에 알맞은 형태 고르기', type:'choice' },
  fix:     { title:'어법 고치기',             icon:'🛠️', desc:'틀린 곳을 고쳐 문장 다시 쓰기 (없으면 X)', type:'write' },
  meaning: { title:'의미 차이',               icon:'💬', desc:'to / -ing에 따른 뜻 차이', type:'choice' },
  review:  { title:'오답 노트',               icon:'📒', desc:'내가 틀렸던 문제만 다시', type:'mixed' },
  exam:    { title:'실전 모의',               icon:'🎯', desc:'모든 유형 섞어서 20문항', type:'mixed' },
};

// 모든 문항을 공통 형식으로
function buildBank() {
  const bank = {};
  THAT_ITEMS.forEach(i => bank[i.id] = { ...i, mode:'that', cat:'that 용법' });
  VERB_ITEMS.forEach(i => bank[i.id] = { ...i, mode:'verb', cat:'to/ing 고르기' });
  FIX_ITEMS.forEach(i => bank[i.id] = { ...i, mode:'fix' });
  MEANING_ITEMS.forEach(i => bank[i.id] = { ...i, mode:'meaning', cat:'의미 차이' });
  return bank;
}
const BANK = buildBank();

if (typeof module !== 'undefined') module.exports = { BANK, THAT_OPTIONS, THAT_CONFUSION, THAT_GUIDE, FIX_HINTS, MODES };
