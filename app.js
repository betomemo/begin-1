const speakingPrompts = [
  '오늘 퇴근 후 무엇을 할 예정인가요? 일본어로 30초 이상 말해보세요.',
  '감기에 걸린 친구를 위로하며 조언하는 상황을 설명해보세요.',
  '주말에 가족과 외식 계획을 세우는 대화를 해보세요.',
  '일본 여행 중 길을 묻는 상황을 자연스럽게 말해보세요.',
  '회사에서 지각했을 때 사과하고 이유를 설명해보세요.'
];

const listeningItems = [
  { text: '明日は雨が降るそうなので、傘を持って行ったほうがいいですよ。', hint: '내일 비가 온다고 해서 우산을 챙기라는 내용' },
  { text: '会議の資料は昨日メールで送っておきました。確認していただけますか。', hint: '회의 자료를 어제 메일로 보냈다는 내용' },
  { text: '最近は忙しくて運動する時間がなかなか取れません。', hint: '요즘 바빠서 운동할 시간이 없다는 내용' },
  { text: 'このアプリを毎日使えば、会話力がだんだん上達します。', hint: '매일 쓰면 회화 실력이 향상된다는 내용' }
];

const vocabItems = [
  { jp: '調整する', kr: '조정하다' },
  { jp: '慣れる', kr: '익숙해지다' },
  { jp: '通勤', kr: '통근' },
  { jp: '省略', kr: '생략' },
  { jp: '念のため', kr: '만일을 위해' },
  { jp: '見積もり', kr: '견적' },
  { jp: '引き続き', kr: '계속해서' }
];

const speakingPromptEl = document.getElementById('speakingPrompt');
const newPromptBtn = document.getElementById('newPromptBtn');
const startRecBtn = document.getElementById('startRecBtn');
const stopRecBtn = document.getElementById('stopRecBtn');
const playNativeBtn = document.getElementById('playNativeBtn');
const speechResultEl = document.getElementById('speechResult');

const listeningSentenceEl = document.getElementById('listeningSentence');
const playSentenceBtn = document.getElementById('playSentenceBtn');
const listeningInput = document.getElementById('listeningInput');
const checkListeningBtn = document.getElementById('checkListeningBtn');
const listeningFeedback = document.getElementById('listeningFeedback');

const vocabWordEl = document.getElementById('vocabWord');
const nextWordBtn = document.getElementById('nextWordBtn');
const vocabAnswer = document.getElementById('vocabAnswer');
const checkVocabBtn = document.getElementById('checkVocabBtn');
const vocabFeedback = document.getElementById('vocabFeedback');

const speakCountEl = document.getElementById('speakCount');
const listenCorrectEl = document.getElementById('listenCorrect');
const vocabCorrectEl = document.getElementById('vocabCorrect');

let currentPrompt = 0;
let currentListening = 0;
let currentVocab = 0;

const progress = {
  speakCount: 0,
  listenCorrect: 0,
  vocabCorrect: 0
};

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

function setSpeakingPrompt() {
  currentPrompt = randomIndex(speakingPrompts.length);
  speakingPromptEl.textContent = speakingPrompts[currentPrompt];
}

function setListeningItem() {
  currentListening = randomIndex(listeningItems.length);
  listeningSentenceEl.textContent = '힌트: ' + listeningItems[currentListening].hint;
  listeningInput.value = '';
  listeningFeedback.textContent = '';
  listeningFeedback.className = 'feedback';
}

function setVocabItem() {
  currentVocab = randomIndex(vocabItems.length);
  vocabWordEl.textContent = `${vocabItems[currentVocab].jp} (발음까지 말해보기)`;
  vocabAnswer.value = '';
  vocabFeedback.textContent = '';
  vocabFeedback.className = 'feedback';
}

function updateProgress() {
  speakCountEl.textContent = String(progress.speakCount);
  listenCorrectEl.textContent = String(progress.listenCorrect);
  vocabCorrectEl.textContent = String(progress.vocabCorrect);
}

function speakJapanese(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

newPromptBtn.addEventListener('click', setSpeakingPrompt);
playNativeBtn.addEventListener('click', () => speakJapanese(speakingPrompts[currentPrompt]));

playSentenceBtn.addEventListener('click', () => {
  speakJapanese(listeningItems[currentListening].text);
});

checkListeningBtn.addEventListener('click', () => {
  const expected = listeningItems[currentListening].text.replace(/[。、]/g, '').trim();
  const actual = listeningInput.value.replace(/[。、]/g, '').trim();

  if (!actual) {
    listeningFeedback.textContent = '먼저 들은 문장을 입력해주세요.';
    listeningFeedback.className = 'feedback warn';
    return;
  }

  if (actual === expected) {
    progress.listenCorrect += 1;
    listeningFeedback.textContent = '정답입니다! 발음과 쉐도잉까지 해보세요.';
    listeningFeedback.className = 'feedback ok';
  } else {
    listeningFeedback.textContent = `아쉬워요. 정답: ${listeningItems[currentListening].text}`;
    listeningFeedback.className = 'feedback warn';
  }

  updateProgress();
  setListeningItem();
});

nextWordBtn.addEventListener('click', setVocabItem);

checkVocabBtn.addEventListener('click', () => {
  const expected = vocabItems[currentVocab].kr.trim();
  const actual = vocabAnswer.value.trim();

  if (!actual) {
    vocabFeedback.textContent = '뜻을 입력한 뒤 채점해주세요.';
    vocabFeedback.className = 'feedback warn';
    return;
  }

  if (actual.includes(expected) || expected.includes(actual)) {
    progress.vocabCorrect += 1;
    vocabFeedback.textContent = '좋아요! 예문으로 1문장 더 만들어보세요.';
    vocabFeedback.className = 'feedback ok';
  } else {
    vocabFeedback.textContent = `정답: ${expected}`;
    vocabFeedback.className = 'feedback warn';
  }

  updateProgress();
  setVocabItem();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ja-JP';
  recognition.interimResults = false;

  recognition.addEventListener('result', (event) => {
    const transcript = event.results[0][0].transcript;
    speechResultEl.value = transcript;
    progress.speakCount += 1;
    updateProgress();
  });

  recognition.addEventListener('end', () => {
    startRecBtn.disabled = false;
    stopRecBtn.disabled = true;
  });

  startRecBtn.addEventListener('click', () => {
    recognition.start();
    startRecBtn.disabled = true;
    stopRecBtn.disabled = false;
  });

  stopRecBtn.addEventListener('click', () => {
    recognition.stop();
  });
} else {
  startRecBtn.disabled = true;
  stopRecBtn.disabled = true;
  speechResultEl.value = '이 브라우저는 음성 인식을 지원하지 않습니다. Chrome 최신 버전을 권장합니다.';
}

setSpeakingPrompt();
setListeningItem();
setVocabItem();
updateProgress();
