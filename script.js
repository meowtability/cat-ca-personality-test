const questions = [
  { dimension: "E/I · 社交方式", text: "家里来了不熟悉的客人时，你家小猫通常会？", answers: [
    { title: "主动靠近观察", desc: "闻一闻、绕一绕，甚至很快开始互动。", value: "E" },
    { title: "先躲起来确认安全", desc: "等环境安静或熟悉后，才慢慢出现。", value: "I" }
  ]},
  { dimension: "S/N · 探索偏好", text: "面对一个刚拆开的快递箱，它更可能？", answers: [
    { title: "先检查眼前细节", desc: "认真闻边角、胶带和箱子内部。", value: "S" },
    { title: "立刻想出新玩法", desc: "钻进去、跳上去，把箱子当成新领地。", value: "N" }
  ]},
  { dimension: "T/F · 反应方式", text: "当你情绪低落、安静坐着时，它更像哪一种？", answers: [
    { title: "照常做自己的事", desc: "保持原本节奏，偶尔观察你是否正常。", value: "T" },
    { title: "主动靠近陪伴", desc: "蹭你、趴在附近，或比平时更黏人。", value: "F" }
  ]},
  { dimension: "J/P · 生活节奏", text: "每天临近饭点时，它通常会？", answers: [
    { title: "准时出现提醒你", desc: "对时间和流程很敏感，几乎不会错过。", value: "J" },
    { title: "看心情再出现", desc: "有时提前等，有时玩到忘记时间。", value: "P" }
  ]},
  { dimension: "E/I · 社交方式", text: "在家里活动时，它通常喜欢？", answers: [
    { title: "跟着家人到处走", desc: "你去哪它去哪，经常参与家庭活动。", value: "E" },
    { title: "拥有自己的安静据点", desc: "大部分时间独处，需要时才来找人。", value: "I" }
  ]},
  { dimension: "S/N · 探索偏好", text: "面对一个新玩具，它更可能？", answers: [
    { title: "确认安全后再玩", desc: "先闻、先拍，熟悉玩法后稳定使用。", value: "S" },
    { title: "马上尝试各种玩法", desc: "扑、咬、藏、推，很快玩出新花样。", value: "N" }
  ]},
  { dimension: "T/F · 反应方式", text: "另一只猫占了它喜欢的位置，它更可能？", answers: [
    { title: "直接处理问题", desc: "盯着、挤过去，或换一个同样舒服的位置。", value: "T" },
    { title: "在意关系和气氛", desc: "试探靠近、等待，或来找主人寻求安慰。", value: "F" }
  ]},
  { dimension: "J/P · 生活节奏", text: "家里的家具或猫窝换了位置后，它通常？", answers: [
    { title: "需要一段时间适应", desc: "偏爱熟悉布局，会谨慎检查变化。", value: "J" },
    { title: "很快把变化当乐趣", desc: "马上探索新路线，适应速度很快。", value: "P" }
  ]},
  { dimension: "E/I · 社交方式", text: "当你叫它名字时，它更常见的反应是？", answers: [
    { title: "很快回应或走过来", desc: "喜欢交流，也乐于确认你在做什么。", value: "E" },
    { title: "听见了，但不一定理你", desc: "更按照自己的节奏决定是否回应。", value: "I" }
  ]},
  { dimension: "S/N · 探索偏好", text: "窗外出现小鸟或陌生声音时，它会？", answers: [
    { title: "专注追踪真实动静", desc: "盯住位置，持续观察声音和动作。", value: "S" },
    { title: "被激发出丰富联想", desc: "来回寻找、换角度，甚至开始模拟捕猎。", value: "N" }
  ]},
  { dimension: "T/F · 反应方式", text: "你制止它做某件事后，它通常？", answers: [
    { title: "评估后寻找替代方案", desc: "换个角度、换个时间，继续完成目标。", value: "T" },
    { title: "明显在意你的态度", desc: "停下来观察你，可能撒娇或暂时闹情绪。", value: "F" }
  ]},
  { dimension: "J/P · 生活节奏", text: "它理想的一天更像哪一种？", answers: [
    { title: "熟悉而稳定", desc: "固定吃饭、巡逻、睡觉，按自己的流程生活。", value: "J" },
    { title: "随机又有惊喜", desc: "哪里有动静就去哪里，每天都可以不一样。", value: "P" }
  ]}
];

const results = {
  INTJ: profile("🐈‍⬛", "冷静观察者", "我不是在发呆，我是在掌控全局。", "安静、独立、对环境变化很敏锐。它喜欢先观察再行动，也常常拥有自己固定的领地和判断。", ["独立", "谨慎", "有主见", "观察力强"],
    ["保留一个不被打扰的高处或隐蔽据点。", "家具调整时尽量分步骤进行，给它适应时间。", "提供益智漏食玩具，让它自己研究。"],
    ["先让它观察新玩具，再用缓慢移动引导。", "用慢眨眼和安静陪伴建立信任。", "尊重它主动靠近的时机，不强求拥抱。"], ["突然抱起", "频繁打乱领地", "强迫社交"], "今天在它喜欢的位置附近安静陪它坐十分钟。"),

  INTP: profile("🔬", "脑洞研究员", "这个东西为什么会动？我得拆开看看。", "它对结构、声音和小机关特别好奇，常常沉浸在自己的研究里。看似安静，脑袋和爪子却一直没有停。", ["好奇", "专注", "爱研究", "不拘一格"],
    ["准备可拆解、可拨动或藏食类玩具。", "玩具轮换使用，避免一次性全部摆出。", "为电线、小零件和易吞物做好安全防护。"],
    ["让玩具时快时慢、偶尔躲到遮挡物后。", "给它完成探索的时间，不要过早代劳。", "在纸箱里藏少量零食，做简单寻宝游戏。"], ["单调环境", "危险小零件", "打断专注"], "用纸箱和纸团给它布置一个安全的小谜题。"),

  ENTJ: profile("👑", "领地指挥官", "家里的秩序，我已经替你安排好了。", "它自信、主动、存在感强，喜欢掌握资源和动线。家里一有变化，它往往最先出现并接管现场。", ["自信", "果断", "领地意识强", "行动派"],
    ["多猫家庭要准备分散的食盆、水盆和猫砂盆。", "设置多个高位通道，减少资源冲突。", "用稳定规则代替情绪化制止。"],
    ["用目标明确的追逐游戏满足掌控感。", "训练坐下、等待等简单口令，并及时奖励。", "让它先完成一次成功捕猎，再结束游戏。"], ["资源集中", "规则反复", "正面争抢"], "安排一次有开始、有捕猎、有奖励的完整游戏。"),

  ENTP: profile("😼", "点子发明家", "规则不错，但我有一个更好玩的办法。", "它聪明、爱试探边界，也很擅长把普通物品变成新游戏。你的禁区，在它眼里往往只是等待破解的谜题。", ["聪明", "大胆", "爱挑战", "创意多"],
    ["把危险区域做好物理防护，不只靠口头制止。", "定期增加新的安全探索素材。", "提供足够垂直空间和不同质感的抓挠面。"],
    ["玩具路线要多变化，避免机械重复。", "用点击器或零食做短时训练。", "允许它在安全范围内自己发现玩法。"], ["一成不变", "只说不防", "长时间无聊"], "把旧玩具藏进纸袋里，给它制造一次新发现。"),

  INFJ: profile("🌙", "温柔洞察家", "你不用说，我知道你今天有点累。", "它安静、敏感，很会捕捉家里的情绪变化。它未必时时黏着你，却常在你需要时默默待在附近。", ["敏感", "温柔", "慢热", "共情力强"],
    ["维持安静、可预测的家庭环境。", "给它一个能看见家人但不被打扰的位置。", "有客人时保留随时撤退的通道。"],
    ["用轻声呼唤和慢动作邀请互动。", "它靠近时先伸手让它闻，不直接摸头。", "选择节奏柔和的逗猫棒游戏。"], ["喧闹聚会", "突然触碰", "堵住退路"], "今晚关小一点声音，让它决定与你保持多近。"),

  INFP: profile("🌸", "治愈梦想家", "我安静地爱你，也安静地做自己的梦。", "它柔软、细腻，有自己独特的偏好。它喜欢舒适、美好和不受打扰的空间，也会用很轻的方式表达依恋。", ["温柔", "细腻", "有偏好", "想象力强"],
    ["准备柔软睡垫、阳光角和安静藏身处。", "尊重它对食物、猫砂和触感的偏好。", "环境变化时保留熟悉气味的旧物。"],
    ["用羽毛、丝带等轻柔玩具慢慢引导。", "通过慢眨眼、贴近但不打扰来回应爱意。", "把互动控制在它仍然放松时结束。"], ["粗暴玩耍", "强迫亲密", "忽视细微压力"], "在阳光好的地方，为它铺一块熟悉的小毯子。"),

  ENFJ: profile("❤️", "暖心陪伴家", "这个家里的每个人，我都要照顾到。", "它亲人、敏锐，常常主动参与家庭生活。它喜欢回应人的情绪，也容易成为家里最会维系关系的那只猫。", ["亲人", "体贴", "会回应", "重陪伴"],
    ["每天安排稳定的陪伴时间。", "多人家庭要让每个人使用一致的互动规则。", "独处时间较长时增加窗边观察和益智活动。"],
    ["多和它说话，并回应它的叫声和靠近。", "用梳毛、轻抚和游戏交替满足陪伴需求。", "教它简单口令，它会享受合作感。"], ["长期冷落", "回应忽冷忽热", "家庭规则混乱"], "今天主动回应它三次，不只是等它来找你。"),

  ENFP: profile("🌍", "社交冒险家", "世界这么大，我每个角落都要闻一闻！", "它热情、好奇、喜欢参与，也总能把家里变成自己的游乐园。所谓淘气，很多时候只是精力和探索欲无处安放。", ["活泼", "亲人", "好奇", "爱探索"],
    ["每天安排至少两轮短时互动。", "每周轮换玩具，持续提供新鲜感。", "准备猫爬架、纸箱和窗边观察点。"],
    ["用追逐、躲藏和突然转向的游戏刺激它。", "它叼玩具来时，尽量回应这次邀请。", "游戏结束后给少量零食，模拟捕猎完成感。"], ["长期独处", "玩具单一", "直接用手逗咬"], "花十五分钟陪它玩一场完整的追逐游戏。"),

  ISTJ: profile("🛡️", "安心守护者", "熟悉的时间、熟悉的位置，最让猫放心。", "它可靠、规律，对日常流程记得清清楚楚。稳定的环境会让它安心，突然变化则可能令它谨慎或紧张。", ["规律", "稳重", "谨慎", "可靠"],
    ["尽量固定喂食、清理和休息时间。", "换粮、换砂或搬动家具时逐步过渡。", "保留固定猫窝和熟悉气味。"],
    ["在固定时间进行短而稳定的游戏。", "使用它熟悉的玩具，再慢慢加入新品。", "完成日常流程后给予温和赞美或奖励。"], ["突然换粮", "频繁搬动", "作息混乱"], "今天把晚间游戏安排在它最熟悉的时间。"),

  ISFJ: profile("🧶", "温柔陪护者", "你安心做你的事，我就在旁边陪着。", "它细心、恋家，重视熟悉的人和环境。它表达爱往往不夸张，却会长时间待在你附近，默默参与生活。", ["贴心", "耐心", "恋家", "重感情"],
    ["保留稳定的家庭气味和日常节奏。", "为它设置靠近家人的安静休息位。", "避免让陌生人直接追着互动。"],
    ["坐在附近做自己的事，让它主动靠近。", "用轻柔梳毛建立稳定仪式。", "给它熟悉、低强度的小游戏。"], ["逼见陌生人", "忽视熟悉仪式", "长时间环境嘈杂"], "在你常坐的位置旁，为它留一个专属小垫子。"),

  ESTJ: profile("📋", "秩序管理喵", "饭点、巡逻点和睡觉点，都要按流程来。", "它对家庭秩序非常敏感，喜欢清晰规则和稳定资源。它通常行动直接，也会用叫声或行为提醒你哪里不合标准。", ["有规律", "直接", "务实", "管理欲强"],
    ["保持猫砂盆、饭碗和饮水点清洁稳定。", "建立明确且一致的可做与不可做边界。", "多猫家庭提供足量、分散的资源。"],
    ["用固定口令和奖励做简单训练。", "给它可预测的游戏流程。", "让它参与日常小仪式，例如饭前等待。"], ["资源不足", "规则不一致", "用吼叫代替引导"], "检查一次它常用的资源点，确保干净、充足、位置稳定。"),

  ESFJ: profile("☀️", "阳光交际喵", "大家都在一起，才叫真正的好日子。", "它喜欢热闹、回应和陪伴，很容易成为家里的社交中心。它常常主动迎接人，也在意自己是否被关注。", ["外向", "热情", "爱陪伴", "会撒娇"],
    ["给它稳定的人际互动和日常回应。", "来客较多时也要保留安静退路。", "避免用食物替代全部陪伴。"],
    ["多使用名字、眼神和声音与它交流。", "安排全家都能参与的轻松游戏。", "用抚摸与玩耍交替，避免过度刺激。"], ["长时间忽略", "只喂不陪", "没有安静退路"], "今天和它进行一次五分钟的专注交流：叫名字、回应、轻轻玩。"),

  ISTP: profile("🛠️", "自由探索家", "不用帮忙，我自己能搞定。", "它独立、冷静、行动精准，喜欢按照自己的方式探索环境。它不一定爱长时间黏人，但会用行动表达信任。", ["独立", "灵活", "动手派", "冷静"],
    ["提供安全的攀爬、钻洞和观察路线。", "做好窗户、阳台和高处防护。", "减少不必要的身体限制。"],
    ["使用模拟猎物的快速、低位移动。", "给它足够追踪时间，再让它成功抓住。", "用并肩相处代替持续抚摸。"], ["封闭无聊", "强行抱住", "危险高处未防护"], "检查一次家里的攀爬路线，并增加一个安全落脚点。"),

  ISFP: profile("🎨", "自在艺术家", "晒太阳、闻风、睡好觉，这就是生活。", "它温和、随性，很会享受当下。它对触感、光线和氛围特别敏锐，也需要自己的空间和选择权。", ["随和", "温柔", "爱舒适", "有审美"],
    ["提供不同材质的睡垫和抓板。", "设置能晒太阳又能躲开的舒适角落。", "尊重它对触摸部位和时长的选择。"],
    ["选择轻柔、富有变化的互动。", "在它放松时进行短时梳毛或抚摸。", "用纸团、布条等简单物品创造小乐趣。"], ["持续打扰休息", "摸到不喜欢的部位", "环境过度刺激"], "观察它今天最喜欢的光线和位置，把那里整理得更舒服。"),

  ESTP: profile("⚡", "行动冒险家", "先冲过去再说，答案就在前面！", "它反应快、胆子大、喜欢真实刺激。它往往是第一个冲向新玩具、新声音和新区域的猫。", ["大胆", "敏捷", "精力旺盛", "爱冒险"],
    ["加强门窗、阳台和危险缝隙的防护。", "提供足够运动空间和高低落差。", "把易碎物品移出常用冲刺路线。"],
    ["安排短而高强度的追逐游戏。", "使用会突然转向、躲藏的玩具。", "游戏后让它成功捕获并逐渐降速。"], ["安全防护不足", "运动量太少", "突然徒手制止"], "清出一条安全跑酷路线，陪它尽情冲刺一轮。"),

  ESFP: profile("🎉", "快乐制造机", "哪里有热闹，哪里就应该有我。", "它活泼、亲人、表现力十足，很擅长把平凡一天变得有戏剧性。它喜欢即时回应，也享受被看见。", ["开朗", "爱玩", "亲人", "表现力强"],
    ["每天给它稳定的游戏和关注。", "准备可以拍、追、扑的多种玩具。", "注意控制零食量，不用吃来回应每次撒娇。"],
    ["夸张一点回应它的邀请，它会更投入。", "把游戏分成多次短回合。", "尝试录下互动声音，找到它最喜欢的节奏。"], ["用零食代替互动", "游戏太少", "过度刺激后突然停止"], "今天陪它玩三轮，每轮五分钟，中间让它休息。")
};

function profile(emoji, name, os, desc, traits, care, interact, avoid, advice) {
  return { emoji, name, os, tagline: os, desc, traits, care, interact, avoid, advice };
}

let currentQuestion = 0;
let answersHistory = [];
const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const questionText = document.getElementById("questionText");
const questionDimension = document.getElementById("questionDimension");
const answersEl = document.getElementById("answers");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

function showScreen(screen) {
  [welcomeScreen, quizScreen, resultScreen].forEach(el => el.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function resetScores() { Object.keys(scores).forEach(key => scores[key] = 0); }
function renderQuestion() {
  const q = questions[currentQuestion];
  const percent = Math.round(((currentQuestion + 1) / questions.length) * 100);
  questionText.textContent = q.text;
  questionDimension.textContent = q.dimension;
  progressText.textContent = `第 ${currentQuestion + 1} 题 / 共 ${questions.length} 题`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  answersEl.innerHTML = "";
  q.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerHTML = `<strong>${answer.title}</strong><span>${answer.desc}</span>`;
    btn.addEventListener("click", () => chooseAnswer(answer.value));
    answersEl.appendChild(btn);
  });
  document.getElementById("backBtn").style.visibility = currentQuestion === 0 ? "hidden" : "visible";
}
function chooseAnswer(value) {
  scores[value] += 1;
  answersHistory.push(value);
  if (currentQuestion < questions.length - 1) { currentQuestion += 1; renderQuestion(); }
  else showResult();
}
function goBack() {
  if (currentQuestion === 0) return;
  const previousValue = answersHistory.pop();
  scores[previousValue] -= 1;
  currentQuestion -= 1;
  renderQuestion();
}
function getType() {
  return `${scores.E >= scores.I ? "E" : "I"}${scores.N >= scores.S ? "N" : "S"}${scores.F >= scores.T ? "F" : "T"}${scores.P >= scores.J ? "P" : "J"}`;
}
function percentage(a, b) {
  const total = scores[a] + scores[b] || 1;
  return Math.round((scores[a] / total) * 100);
}
function showResult() {
  const type = getType();
  const result = results[type];
  document.getElementById("resultEmoji").textContent = result.emoji;
  document.getElementById("resultCode").textContent = type;
  document.getElementById("resultName").textContent = result.name;
  document.getElementById("resultTagline").textContent = result.tagline;
  document.getElementById("resultOS").textContent = `“${result.os}”`;
  document.getElementById("resultDescription").textContent = result.desc;
  document.getElementById("resultAdvice").textContent = result.advice;
  document.getElementById("traitTags").innerHTML = result.traits.map(x => `<span class="trait-tag">${x}</span>`).join("");
  document.getElementById("careTips").innerHTML = result.care.map(x => `<li>${x}</li>`).join("");
  document.getElementById("interactionTips").innerHTML = result.interact.map(x => `<li>${x}</li>`).join("");
  document.getElementById("avoidTips").innerHTML = result.avoid.map(x => `<span class="warning-tag">${x}</span>`).join("");
  document.getElementById("identityEmoji").textContent = result.emoji;
  document.getElementById("identityName").textContent = result.name;
  document.getElementById("identityCode").textContent = type;
  document.getElementById("identityTraits").innerHTML = result.traits.map(x => `<span>${x}</span>`).join("");
  document.getElementById("identityQuote").textContent = `“${result.os}”`;
  resultScreen.dataset.resultType = type;

  const dimensions = [["E","I","亲人 E","慢热 I"],["N","S","好奇 N","现实 S"],["F","T","敏感 F","理性 T"],["P","J","随性 P","规律 J"]];
  document.getElementById("dimensionBars").innerHTML = dimensions.map(([left,right,leftLabel,rightLabel]) => {
    const leftPercent = percentage(left, right);
    return `<div class="dimension-item"><div class="dimension-labels"><span>${leftLabel} ${leftPercent}%</span><span>${100-leftPercent}% ${rightLabel}</span></div><div class="dimension-track"><div class="dimension-fill" style="width:${leftPercent}%"></div></div></div>`;
  }).join("");
  showScreen(resultScreen);
}
function startQuiz() {
  currentQuestion = 0;
  answersHistory = [];
  resetScores();
  renderQuestion();
  showScreen(quizScreen);
}

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", startQuiz);
document.getElementById("shareBtn").addEventListener("click", shareResult);
document.getElementById("backBtn").addEventListener("click", goBack);
document.querySelector(".brand").addEventListener("click", event => { event.preventDefault(); showScreen(welcomeScreen); });
document.getElementById("aboutBtn").addEventListener("click", () => document.getElementById("aboutDialog").showModal());
document.getElementById("closeDialog").addEventListener("click", () => document.getElementById("aboutDialog").close());
document.getElementById("aboutDialog").addEventListener("click", event => { if (event.target.id === "aboutDialog") event.target.close(); });

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function shareResult() {
  const type = resultScreen.dataset.resultType || getType();
  const result = results[type];
  const shareData = {
    title: `我家小猫是${result.name}（${type}）`,
    text: `我家小猫测出了「${result.name}」猫格：${result.os} 快来测测你家小猫是哪种猫格！`,
    url: window.location.href.split("#")[0]
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      showToast("分享面板已打开 🐾");
    } else {
      await copyText(`${shareData.text} ${shareData.url}`);
      showToast("结果文案和链接已复制，可以发给朋友啦");
    }
  } catch (error) {
    if (error && error.name === "AbortError") return;
    try {
      await copyText(`${shareData.text} ${shareData.url}`);
      showToast("结果文案和链接已复制，可以发给朋友啦");
    } catch (_) {
      showToast("请截图保存报告，再复制浏览器地址分享");
    }
  }
}
