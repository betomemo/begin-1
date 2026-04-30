const schedule = [
  {
    day: 1,
    title: "세트 A",
    goal: "주문 기본 5문장 자동으로 튀어나오게 만들기",
    phrases: [
      { zh: "你好。", pinyin: "Nǐ hǎo.", ko: "안녕하세요" },
      { zh: "我要这个。", pinyin: "Wǒ yào zhège.", ko: "이거 주세요" },
      { zh: "多少钱？", pinyin: "Duōshǎo qián?", ko: "얼마예요?" },
      { zh: "不要辣。", pinyin: "Bú yào là.", ko: "맵지 않게요" },
      { zh: "可以刷卡吗？", pinyin: "Kěyǐ shuākǎ ma?", ko: "카드 되나요?" },
    ],
    quiz: [
      { q: "한국어→중국어: 이거 주세요", a: "我要这个。" },
      { q: "한국어→중국어: 카드 되나요?", a: "可以刷卡吗？" },
      { q: "중국어 뜻: 多少钱？", a: "얼마예요?" },
      { q: "중국어 뜻: 不要辣。", a: "맵지 않게요" },
      { q: "빈칸: 我___这个。", a: "要" },
    ],
  },
  {
    day: 2,
    title: "세트 A 반복",
    goal: "어제 문장을 속도 올려 말하기",
    phrases: [
      { zh: "请给我菜单。", pinyin: "Qǐng gěi wǒ càidān.", ko: "메뉴 주세요" },
      { zh: "我要一杯咖啡。", pinyin: "Wǒ yào yì bēi kāfēi.", ko: "커피 한 잔 주세요" },
      { zh: "打包。", pinyin: "Dǎbāo.", ko: "포장해 주세요" },
      { zh: "请再说一遍。", pinyin: "Qǐng zài shuō yíbiàn.", ko: "다시 말해 주세요" },
      { zh: "请慢一点。", pinyin: "Qǐng màn yìdiǎn.", ko: "천천히 말해 주세요" },
    ],
    quiz: [
      { q: "한국어→중국어: 메뉴 주세요", a: "请给我菜单。" },
      { q: "한국어→중국어: 포장해 주세요", a: "打包。" },
      { q: "중국어 뜻: 请慢一点。", a: "천천히 말해 주세요" },
      { q: "중국어 뜻: 请再说一遍。", a: "다시 말해 주세요" },
      { q: "빈칸: 我要一___咖啡。", a: "杯" },
    ],
  },
  {
    day: 3,
    title: "업무 기본",
    goal: "회의에서 짧게 확인/요청하기",
    phrases: [
      { zh: "我先简单说明。", pinyin: "Wǒ xiān jiǎndān shuōmíng.", ko: "먼저 간단히 설명할게요" },
      { zh: "我确认一下。", pinyin: "Wǒ quèrèn yíxià.", ko: "확인하겠습니다" },
      { zh: "请发我邮件。", pinyin: "Qǐng fā wǒ yóujiàn.", ko: "메일로 보내 주세요" },
      { zh: "没问题。", pinyin: "Méi wèntí.", ko: "문제 없습니다" },
      { zh: "需要一点时间。", pinyin: "Xūyào yìdiǎn shíjiān.", ko: "시간이 조금 필요합니다" },
    ],
    quiz: [
      { q: "한국어→중국어: 확인하겠습니다", a: "我确认一下。" },
      { q: "한국어→중국어: 메일로 보내 주세요", a: "请发我邮件。" },
      { q: "중국어 뜻: 没问题。", a: "문제 없습니다" },
      { q: "중국어 뜻: 需要一点时间。", a: "시간이 조금 필요합니다" },
      { q: "빈칸: 我先简单___。", a: "说明" },
    ],
  },
];

let idx = 0;

const dayTitle = document.getElementById("dayTitle");
const dayGoal = document.getElementById("dayGoal");
const phraseList = document.getElementById("phraseList");
const quizBox = document.getElementById("quizBox");

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("브라우저 음성 기능을 지원하지 않습니다.");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function render() {
  const current = schedule[idx];
  dayTitle.textContent = `Day ${current.day} · ${current.title}`;
  dayGoal.textContent = current.goal;

  phraseList.innerHTML = "";
  current.phrases.forEach((p, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${i + 1}</strong>
      <div>
        <div>${p.zh}</div>
        <div class="phrase-sub">${p.pinyin} · ${p.ko}</div>
      </div>
      <button data-zh="${p.zh}">▶️</button>
    `;
    phraseList.appendChild(li);
  });

  quizBox.innerHTML = "";
  current.quiz.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "quiz-item";
    div.innerHTML = `
      <div>${i + 1}. ${q.q}</div>
      <input type="text" placeholder="정답을 말한 뒤, 메모로 입력(선택)" />
      <div class="answer" hidden>정답: ${q.a}</div>
    `;
    quizBox.appendChild(div);
  });
}

document.getElementById("prevDay").addEventListener("click", () => {
  idx = (idx - 1 + schedule.length) % schedule.length;
  render();
});

document.getElementById("nextDay").addEventListener("click", () => {
  idx = (idx + 1) % schedule.length;
  render();
});

document.getElementById("speakAll").addEventListener("click", () => {
  const current = schedule[idx];
  let delay = 0;
  window.speechSynthesis.cancel();
  current.phrases.forEach((p) => {
    setTimeout(() => speak(p.zh), delay);
    delay += 2200;
  });
});

phraseList.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    speak(e.target.getAttribute("data-zh"));
  }
});

document.getElementById("checkQuiz").addEventListener("click", () => {
  document.querySelectorAll(".answer").forEach((el) => {
    el.hidden = false;
  });
});

render();
