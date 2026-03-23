
const CONFIG = {
  storageKey: 'interval-trainer-mobile-v6',
  defaultMode: 'handsfree',
  defaultInstrument: 'piano',
  defaultAnswerDelay: 2.0,
  defaultVoiceRate: 1.0,
  defaultQuizCount: 10,
  defaultProblemVolume: 155,
  defaultIntervals: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5'],
  randomStartMin: 48, // C3
  randomStartMax: 72, // C5
  quizBottomMidi: 48,
  quizTopMidi: 72,
  leadInSeconds: 0.55, // 문제음이 나오기 전 공백
  noteGapSeconds: 1.48, // 첫 음 시작부터 둘째 음 시작까지 간격
  notePlaybackSeconds: 1.28, // 각 문제음을 더 길게 유지
  previewTapSeconds: 1.18,
  defaultNoteLength: 'normal',
  revealPaddingSeconds: 0.12,
  quizAutoNextCorrectMs: 1100,
  quizAutoNextWrongMs: 1800,
  preloadInBackground: false,
  maxProblemGain: 2.95,
  referenceNoteBoost: 1.16,
  correctReviewBoost: 1.08,
  lowNoteBoostPerSemitone: 0.024,
  maxLowNoteBoost: 0.34,
  pianoSamplePeakTarget: 0.86,
  guitarSamplePeakTarget: 0.90,
  pianoSampleMaxBoost: 1.35,
  guitarSampleMaxBoost: 1.55,
  problemBusMakeupGain: 1.18,
  randomModeGainBoost: 1.08,
  randomQuizGainBoost: 1.22,
  randomQuizReferenceBoost: 1.10,
  randomQuizLowNoteExtraPerSemitone: 0.014,
  randomQuizMaxLowNoteExtra: 0.22,
};

const INTERVALS = [
  { id: 'm2', label: '단2도', semitones: 1, speak: '단이도' },
  { id: 'M2', label: '장2도', semitones: 2, speak: '장이도' },
  { id: 'm3', label: '단3도', semitones: 3, speak: '단삼도' },
  { id: 'M3', label: '장3도', semitones: 4, speak: '장삼도' },
  { id: 'P4', label: '완전4도', semitones: 5, speak: '완전 사도' },
  { id: 'TT', label: '증4도/감5도', semitones: 6, speak: '증 사도 또는 감 오도' },
  { id: 'P5', label: '완전5도', semitones: 7, speak: '완전 오도' },
  { id: 'm6', label: '단6도', semitones: 8, speak: '단육도' },
  { id: 'M6', label: '장6도', semitones: 9, speak: '장육도' },
  { id: 'm7', label: '단7도', semitones: 10, speak: '단칠도' },
  { id: 'M7', label: '장7도', semitones: 11, speak: '장칠도' },
  { id: 'P8', label: '완전8도', semitones: 12, speak: '완전 팔도' },
];


const ROUTINES = [
  {
    id: 'beginner10',
    title: '초급 10분 루틴',
    description: '3도와 5도를 먼저 귀에 익힌 뒤, 같은 범위를 피아노 건반 퀴즈로 확인하고 마지막에 가까운 음 구분까지 짧게 진행해요.',
    steps: [
      {
        title: '1단계 · 듣기 익히기',
        note: '상승 장3도, 단3도, 완전5도를 반복해서 듣고 음색과 간격을 귀에 익혀요.',
        mode: 'handsfree',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['m3', 'M3', 'P5'],
        handsfreeCount: 6,
        answerDelay: 1.8,
        voiceRate: 0.95,
      },
      {
        title: '2단계 · 피아노 건반 퀴즈',
        note: '방금 들은 같은 세트를 직접 눌러 맞혀 보세요.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['m3', 'M3', 'P5'],
        quizCount: 8,
      },
      {
        title: '3단계 · 가까운 음 재정리',
        note: '헷갈리기 쉬운 작은 인터벌을 짧게 다시 구분해요.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['m2', 'M2', 'm3', 'M3'],
        quizCount: 6,
      }
    ],
  },
  {
    id: 'secondsThirds',
    title: '2도/3도 구분 루틴',
    description: '반음, 온음, 단3도, 장3도처럼 서로 가까운 인터벌을 집중해서 분리해 들어요.',
    steps: [
      {
        title: '1단계 · 듣기 익히기',
        note: '가까운 인터벌만 반복해서 들으며 차이를 느껴 보세요.',
        mode: 'handsfree',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['m2', 'M2', 'm3', 'M3'],
        handsfreeCount: 6,
        answerDelay: 1.7,
        voiceRate: 0.95,
      },
      {
        title: '2단계 · 피아노 건반 퀴즈',
        note: '같은 범위를 직접 눌러 맞히며 차이를 고정합니다.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['m2', 'M2', 'm3', 'M3'],
        quizCount: 10,
      }
    ],
  },
  {
    id: 'fourthFifth',
    title: '4도/5도 구분 루틴',
    description: '완전4도, 증4도/감5도, 완전5도를 따로 모아 안정감 차이를 훈련해요.',
    steps: [
      {
        title: '1단계 · 듣기 익히기',
        note: '4도/5도 계열만 모아서 안정감과 넓이를 비교해 보세요.',
        mode: 'handsfree',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['P4', 'TT', 'P5'],
        handsfreeCount: 6,
        answerDelay: 2.0,
        voiceRate: 0.95,
      },
      {
        title: '2단계 · 피아노 건반 퀴즈',
        note: '가장 자주 헷갈리는 4도/5도 계열만 눌러 맞혀요.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ['P4', 'TT', 'P5'],
        quizCount: 10,
      }
    ],
  },
  {
    id: 'randomStarter',
    title: '랜덤 시작음 입문 루틴',
    description: '가운데 도 고정에서 벗어나 랜덤 시작음에서도 간격을 잡는 연습이에요.',
    steps: [
      {
        title: '1단계 · 랜덤 시작음 듣기',
        note: '시작음이 바뀌어도 같은 간격을 느끼는 연습을 해요.',
        mode: 'handsfree',
        direction: 'ascending',
        startMode: 'random',
        instrument: 'piano',
        intervals: ['m3', 'M3', 'P5'],
        handsfreeCount: 6,
        answerDelay: 1.8,
        voiceRate: 0.95,
      },
      {
        title: '2단계 · 랜덤 시작음 퀴즈',
        note: '이제 랜덤 시작음에서 두 번째 음을 눌러 맞혀 보세요.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'random',
        instrument: 'piano',
        intervals: ['m3', 'M3', 'P5'],
        quizCount: 8,
      }
    ],
  },
];

const SAMPLE_CDN = {
  pianoBase: 'https://cdn.jsdelivr.net/npm/@audio-samples/piano-velocity8@1.0.5/audio/',
  guitarBase: 'https://cdn.jsdelivr.net/npm/tonejs-instrument-guitar-acoustic-ogg@1.1.0/',
};

const SAMPLE_MAP = {
  // 피아노는 실제 샘플이 있는 기준음만 불러오고,
  // 중간 음은 가장 가까운 샘플을 playbackRate로 보정해서 재생합니다.
  piano: {
    48: `${SAMPLE_CDN.pianoBase}C3v8.ogg`,
    51: `${SAMPLE_CDN.pianoBase}D%233v8.ogg`,
    54: `${SAMPLE_CDN.pianoBase}F%233v8.ogg`,
    57: `${SAMPLE_CDN.pianoBase}A3v8.ogg`,
    60: `${SAMPLE_CDN.pianoBase}C4v8.ogg`,
    63: `${SAMPLE_CDN.pianoBase}D%234v8.ogg`,
    66: `${SAMPLE_CDN.pianoBase}F%234v8.ogg`,
    69: `${SAMPLE_CDN.pianoBase}A4v8.ogg`,
    72: `${SAMPLE_CDN.pianoBase}C5v8.ogg`,
  },
  // 기타는 중음역 샘플이 촘촘해서 C3~C5 범위에서 거의 원음을 바로 재생할 수 있어요.
  guitar: {
    48: `${SAMPLE_CDN.guitarBase}C3.ogg`,
    49: `${SAMPLE_CDN.guitarBase}Cs3.ogg`,
    50: `${SAMPLE_CDN.guitarBase}D3.ogg`,
    51: `${SAMPLE_CDN.guitarBase}Ds3.ogg`,
    52: `${SAMPLE_CDN.guitarBase}E3.ogg`,
    53: `${SAMPLE_CDN.guitarBase}F3.ogg`,
    54: `${SAMPLE_CDN.guitarBase}Fs3.ogg`,
    55: `${SAMPLE_CDN.guitarBase}G3.ogg`,
    56: `${SAMPLE_CDN.guitarBase}Gs3.ogg`,
    57: `${SAMPLE_CDN.guitarBase}A3.ogg`,
    58: `${SAMPLE_CDN.guitarBase}As3.ogg`,
    59: `${SAMPLE_CDN.guitarBase}B3.ogg`,
    60: `${SAMPLE_CDN.guitarBase}C4.ogg`,
    61: `${SAMPLE_CDN.guitarBase}Cs4.ogg`,
    62: `${SAMPLE_CDN.guitarBase}D4.ogg`,
    63: `${SAMPLE_CDN.guitarBase}Ds4.ogg`,
    64: `${SAMPLE_CDN.guitarBase}E4.ogg`,
    65: `${SAMPLE_CDN.guitarBase}F4.ogg`,
    66: `${SAMPLE_CDN.guitarBase}Fs4.ogg`,
    67: `${SAMPLE_CDN.guitarBase}G4.ogg`,
    68: `${SAMPLE_CDN.guitarBase}Gs4.ogg`,
    69: `${SAMPLE_CDN.guitarBase}A4.ogg`,
    70: `${SAMPLE_CDN.guitarBase}As4.ogg`,
    71: `${SAMPLE_CDN.guitarBase}B4.ogg`,
    72: `${SAMPLE_CDN.guitarBase}C5.ogg`,
  },
};

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const BLACK_KEYS = new Set([1, 3, 6, 8, 10]);

const els = {
  body: document.body,
  modeHandsfree: document.getElementById('modeHandsfree'),
  modeQuiz: document.getElementById('modeQuiz'),
  direction: document.getElementById('direction'),
  startMode: document.getElementById('startMode'),
  instrument: document.getElementById('instrument'),
  noteLength: document.getElementById('noteLength'),
  problemVolume: document.getElementById('problemVolume'),
  problemVolumeValue: document.getElementById('problemVolumeValue'),
  quizCount: document.getElementById('quizCount'),
  answerDelay: document.getElementById('answerDelay'),
  answerDelayValue: document.getElementById('answerDelayValue'),
  voiceRate: document.getElementById('voiceRate'),
  voiceRateValue: document.getElementById('voiceRateValue'),
  autoLoop: document.getElementById('autoLoop'),
  keepAwake: document.getElementById('keepAwake'),
  intervalList: document.getElementById('intervalList'),
  selectAllBtn: document.getElementById('selectAllBtn'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  easySetBtn: document.getElementById('easySetBtn'),
  fifthSetBtn: document.getElementById('fifthSetBtn'),
  playBtn: document.getElementById('playBtn'),
  repeatBtn: document.getElementById('repeatBtn'),
  stopBtn: document.getElementById('stopBtn'),
  statusTitle: document.getElementById('statusTitle'),
  statusText: document.getElementById('statusText'),
  debugText: document.getElementById('debugText'),
  settingsSummary: document.getElementById('settingsSummary'),
  rollGrid: document.getElementById('rollGrid'),
  quizPrompt: document.getElementById('quizPrompt'),
  keyboardModeBadge: document.getElementById('keyboardModeBadge'),
  startNoteBadge: document.getElementById('startNoteBadge'),
  selectedNoteBadge: document.getElementById('selectedNoteBadge'),
  keyboardStatus: document.getElementById('keyboardStatus'),
  keyboardReplayStartBtn: document.getElementById('keyboardReplayStartBtn'),
  quizNextBtn: document.getElementById('quizNextBtn'),
  answerFeedbackCard: document.getElementById('answerFeedbackCard'),
  answerFeedbackBadge: document.getElementById('answerFeedbackBadge'),
  answerFeedbackTitle: document.getElementById('answerFeedbackTitle'),
  answerFeedbackText: document.getElementById('answerFeedbackText'),
  scoreCorrect: document.getElementById('scoreCorrect'),
  scoreTotal: document.getElementById('scoreTotal'),
  scoreStreak: document.getElementById('scoreStreak'),
  sampleLoadState: document.getElementById('sampleLoadState'),
  installBtn: document.getElementById('installBtn'),
  installHint: document.getElementById('installHint'),
  routineBeginnerBtn: document.getElementById('routineBeginnerBtn'),
  routineSecondsBtn: document.getElementById('routineSecondsBtn'),
  routineFourthBtn: document.getElementById('routineFourthBtn'),
  routineRandomBtn: document.getElementById('routineRandomBtn'),
  routineWeakBtn: document.getElementById('routineWeakBtn'),
  routineSummary: document.getElementById('routineSummary'),
  routineStepInfo: document.getElementById('routineStepInfo'),
  routineNextBtn: document.getElementById('routineNextBtn'),
  routineStopBtn: document.getElementById('routineStopBtn'),
  resultCard: document.getElementById('resultCard'),
  statusBox: document.getElementById('statusBox'),
  weakReviewBtn: document.getElementById('weakReviewBtn'),
  finalScore: document.getElementById('finalScore'),
  finalCorrectCount: document.getElementById('finalCorrectCount'),
  finalBestStreak: document.getElementById('finalBestStreak'),
  finalSummary: document.getElementById('finalSummary'),
  weaknessSummary: document.getElementById('weaknessSummary'),
  intervalStatsList: document.getElementById('intervalStatsList'),
};

const state = {
  mode: CONFIG.defaultMode,
  audioCtx: null,
  problemBus: null,
  problemCompressor: null,
  problemMakeupGain: null,
  currentQuestion: null,
  pendingTimeouts: [],
  activeNodes: [],
  availableVoices: [],
  deferredPrompt: null,
  wakeLock: null,
  keepLooping: false,
  busy: false,
  lastQuizStats: null,
  previewMidi: null,
  questionPlaybackEndsAt: 0,
  samples: {
    piano: { loaded: false, loadingPromise: null, map: new Map(), gainMap: new Map() },
    guitar: { loaded: false, loadingPromise: null, map: new Map(), gainMap: new Map() },
  },
  quiz: {
    active: false,
    finished: false,
    targetCount: CONFIG.defaultQuizCount,
    total: 0,
    correct: 0,
    streak: 0,
    bestStreak: 0,
    answered: false,
    selectedMidi: null,
    canAnswer: false,
    lastCorrectMidi: null,
    lastWasCorrect: null,
    pendingAutoNext: false,
    history: [],
    answerStartAt: 0,
  },
  routine: {
    active: false,
    waitingNext: false,
    routineId: null,
    title: '',
    description: '',
    steps: [],
    stepIndex: -1,
    questionProgress: 0,
    targetQuestions: 0,
    completedSteps: [],
    summaryText: '',
    detailText: '',
  },
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function midiToFrequency(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToNoteName(midi) {
  const octave = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES[midi % 12]}${octave}`;
}

function intervalById(id) {
  return INTERVALS.find(item => item.id === id) || null;
}

function intervalBySemitones(semitones) {
  return INTERVALS.find(item => item.semitones === semitones) || null;
}

function getCheckedBoxes() {
  return Array.from(els.intervalList.querySelectorAll('input[type="checkbox"]'));
}

function getSelectedIntervals() {
  const checkedIds = getCheckedBoxes().filter(el => el.checked).map(el => el.value);
  return INTERVALS.filter(item => checkedIds.includes(item.id));
}

function setCheckedByIds(ids) {
  const set = new Set(ids);
  getCheckedBoxes().forEach(el => { el.checked = set.has(el.value); });
  onSettingChanged();
}

function getConfiguredQuizCount() {
  return Number(els.quizCount.value) || CONFIG.defaultQuizCount;
}


function getLengthProfile() {
  const mode = els.noteLength?.value || CONFIG.defaultNoteLength || 'normal';
  if (mode === 'short') {
    return {
      notePlaybackSeconds: 0.95,
      noteGapSeconds: 1.18,
      previewTapSeconds: 0.90,
    };
  }
  if (mode === 'long') {
    return {
      notePlaybackSeconds: 1.75,
      noteGapSeconds: 1.95,
      previewTapSeconds: 1.55,
    };
  }
  return {
    notePlaybackSeconds: CONFIG.notePlaybackSeconds,
    noteGapSeconds: CONFIG.noteGapSeconds,
    previewTapSeconds: CONFIG.previewTapSeconds,
  };
}


function renderIntervals() {
  els.intervalList.innerHTML = '';
  INTERVALS.forEach(item => {
    const wrapper = document.createElement('label');
    wrapper.className = 'check';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = item.id;
    checkbox.checked = CONFIG.defaultIntervals.includes(item.id);
    checkbox.addEventListener('change', onSettingChanged);
    const text = document.createElement('span');
    text.textContent = item.label;
    wrapper.appendChild(checkbox);
    wrapper.appendChild(text);
    els.intervalList.appendChild(wrapper);
  });
}



function isBlackMidi(midi) {
  return BLACK_KEYS.has(midi % 12);
}

function countWhiteKeysInRange(startMidi = CONFIG.quizBottomMidi, endMidi = CONFIG.quizTopMidi) {
  let count = 0;
  for (let midi = startMidi; midi <= endMidi; midi += 1) {
    if (!isBlackMidi(midi)) count += 1;
  }
  return count;
}

function getWhiteIndexForMidi(midi) {
  let index = 0;
  for (let current = CONFIG.quizBottomMidi; current <= CONFIG.quizTopMidi; current += 1) {
    if (current === midi) return index;
    if (!isBlackMidi(current)) index += 1;
  }
  return index;
}

function createPianoKeyButton(midi, kind) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `pianoKey ${kind === 'black' ? 'blackKey' : 'whiteKey'}`;
  button.dataset.midi = String(midi);
  button.setAttribute('aria-label', `${midiToNoteName(midi)} 건반`);
  if (kind === 'black') {
    button.style.setProperty('--white-index', String(getWhiteIndexForMidi(midi)));
  }
  const label = document.createElement('span');
  label.className = 'pianoKeyLabel';
  label.textContent = midiToNoteName(midi);
  button.appendChild(label);
  return button;
}

function renderRollGrid() {
  const keyboard = document.createElement('div');
  keyboard.className = 'pianoKeyboard';
  keyboard.style.setProperty('--white-count', String(countWhiteKeysInRange()));

  const whiteLayer = document.createElement('div');
  whiteLayer.className = 'pianoWhiteLayer';

  const blackLayer = document.createElement('div');
  blackLayer.className = 'pianoBlackLayer';

  for (let midi = CONFIG.quizBottomMidi; midi <= CONFIG.quizTopMidi; midi += 1) {
    if (!isBlackMidi(midi)) {
      whiteLayer.appendChild(createPianoKeyButton(midi, 'white'));
    }
  }
  for (let midi = CONFIG.quizBottomMidi; midi <= CONFIG.quizTopMidi; midi += 1) {
    if (isBlackMidi(midi)) {
      blackLayer.appendChild(createPianoKeyButton(midi, 'black'));
    }
  }

  keyboard.appendChild(whiteLayer);
  keyboard.appendChild(blackLayer);
  els.rollGrid.replaceChildren(keyboard);
}

function scrollKeyboardToMidi(midi, behavior = 'smooth') {
  if (!els.rollGrid) return;
  const key = els.rollGrid.querySelector(`button[data-midi="${midi}"]`);
  if (!key) return;
  key.scrollIntoView({ block: 'nearest', inline: 'center', behavior });
}

function getDisplayedSelectedMidi() {
  if (state.mode === 'quiz' && state.quiz.selectedMidi !== null) return state.quiz.selectedMidi;
  return state.previewMidi;
}

function isQuestionPlaybackBusy() {
  return !!state.questionPlaybackEndsAt && performance.now() < state.questionPlaybackEndsAt;
}

function updateKeyboardInfo() {
  const selectedMidi = getDisplayedSelectedMidi();

  if (els.keyboardModeBadge) {
    let modeText = '자유 연습';
    if (state.mode === 'quiz' && state.currentQuestion && state.quiz.canAnswer && !state.quiz.answered && !state.quiz.pendingAutoNext && !state.quiz.finished) {
      modeText = '퀴즈 답안 입력';
    } else if (state.mode === 'quiz') {
      modeText = '퀴즈 / 자유 연습';
    }
    els.keyboardModeBadge.textContent = modeText;
  }

  if (els.startNoteBadge) {
    if (state.currentQuestion) {
      els.startNoteBadge.textContent = `기준음 ${state.currentQuestion.firstNote}`;
      els.startNoteBadge.classList.add('active');
    } else {
      els.startNoteBadge.textContent = '기준음 없음';
      els.startNoteBadge.classList.remove('active');
    }
  }

  if (els.selectedNoteBadge) {
    if (selectedMidi !== null) {
      els.selectedNoteBadge.textContent = `선택한 음 ${midiToNoteName(selectedMidi)}`;
      els.selectedNoteBadge.classList.add('active');
    } else {
      els.selectedNoteBadge.textContent = '선택한 음 없음';
      els.selectedNoteBadge.classList.remove('active');
    }
  }

  if (els.keyboardStatus) {
    if (state.mode === 'quiz' && state.currentQuestion && state.quiz.canAnswer && !state.quiz.answered && !state.quiz.pendingAutoNext && !state.quiz.finished) {
      els.keyboardStatus.innerHTML = '이제 답할 수 있어요. <strong>파란 건반</strong>이 기준음입니다. 정답이라고 생각하는 두 번째 음 건반을 눌러 보세요. 건반을 누르면 실제 음도 함께 들립니다.';
    } else if (state.mode === 'quiz' && state.currentQuestion && !state.quiz.answered && isQuestionPlaybackBusy()) {
      els.keyboardStatus.innerHTML = '지금은 문제 재생 중이에요. 두 음이 끝나면 같은 건반으로 바로 답할 수 있어요.';
    } else if (state.mode === 'quiz' && state.quiz.answered && state.currentQuestion) {
      els.keyboardStatus.innerHTML = '이제 <strong>초록 건반</strong>이 정답 음입니다. 틀렸다면 네가 누른 음은 빨간색으로 남아요. 정답 건반을 다시 눌러 음을 복습하고, 준비되면 <strong>다음 문제</strong>를 눌러 주세요.';
    } else {
      els.keyboardStatus.innerHTML = '지금은 자유 연습 상태예요. 퀴즈 전후나 핸즈프리 모드에서도 건반을 눌러 직접 음을 들어볼 수 있어요.';
    }
  }

  if (els.keyboardReplayStartBtn) {
    els.keyboardReplayStartBtn.disabled = !state.currentQuestion || isQuestionPlaybackBusy();
  }
}

function setStatusTone(kind = 'info') {
  if (!els.statusBox) return;
  els.statusBox.classList.remove('info', 'correct', 'wrong');
  els.statusBox.classList.add(kind);
}

function hideAnswerFeedback() {
  if (!els.answerFeedbackCard) return;
  els.answerFeedbackCard.classList.add('hidden');
  els.answerFeedbackCard.classList.remove('correct', 'wrong');
  if (els.answerFeedbackBadge) els.answerFeedbackBadge.textContent = '정답 확인';
  if (els.answerFeedbackTitle) els.answerFeedbackTitle.textContent = '건반 색으로 결과를 확인해 보세요';
  if (els.answerFeedbackText) els.answerFeedbackText.innerHTML = '정답을 맞히면 초록색, 틀리면 내가 누른 음은 빨간색으로 표시됩니다.';
}

function showAnswerFeedback(isCorrect, question, guessedMidi) {
  if (!els.answerFeedbackCard || !question) return;
  const directionKorean = question.direction === 'ascending' ? '상승' : '하강';
  const guessedNote = guessedMidi !== null && guessedMidi !== undefined ? midiToNoteName(guessedMidi) : '-';
  els.answerFeedbackCard.classList.remove('hidden', 'correct', 'wrong');
  els.answerFeedbackCard.classList.add(isCorrect ? 'correct' : 'wrong');
  if (els.answerFeedbackBadge) els.answerFeedbackBadge.textContent = isCorrect ? '정답' : '오답';
  if (els.answerFeedbackTitle) {
    els.answerFeedbackTitle.textContent = isCorrect
      ? `${question.secondNote}를 맞혔어요`
      : `정답은 ${question.secondNote}였어요`;
  }
  if (els.answerFeedbackText) {
    els.answerFeedbackText.innerHTML = isCorrect
      ? `초록색 건반이 이번 문제의 정답 음입니다. 기준음 <strong>${question.firstNote}</strong>에서 <strong>${directionKorean} ${question.interval.label}</strong>를 정확히 골랐어요.`
      : `네가 누른 음은 <strong>${guessedNote}</strong>이고, 초록색으로 남아 있는 정답 음은 <strong>${question.secondNote}</strong>입니다. 기준음 <strong>${question.firstNote}</strong>에서 <strong>${directionKorean} ${question.interval.label}</strong>를 다시 비교해 보세요.`;
  }
}

function updateAnswerFeedbackReviewHint() {
  if (!els.answerFeedbackCard || els.answerFeedbackCard.classList.contains('hidden') || !state.currentQuestion || !state.quiz.answered) return;
  const correctName = state.currentQuestion.secondNote;
  if (els.answerFeedbackText) {
    const guessed = state.quiz.selectedMidi !== null ? midiToNoteName(state.quiz.selectedMidi) : '-';
    if (state.quiz.lastWasCorrect) {
      els.answerFeedbackText.innerHTML = `초록색 건반 <strong>${correctName}</strong>이 이번 문제의 정답 음입니다. 같은 건반을 다시 눌러 음을 복습하고, 준비되면 <strong>다음 문제</strong>를 눌러 주세요.`;
    } else {
      els.answerFeedbackText.innerHTML = `네가 누른 음은 <strong>${guessed}</strong>, 정답은 초록색 건반 <strong>${correctName}</strong>입니다. 초록 건반을 다시 눌러 정답 음을 충분히 들어보고, 준비되면 <strong>다음 문제</strong>를 눌러 주세요.`;
    }
  }
}

function updateRollGrid() {
  const keys = Array.from(els.rollGrid.querySelectorAll('button[data-midi]'));
  const answerable = state.mode === 'quiz' && !!state.currentQuestion && state.quiz.canAnswer && !state.quiz.answered && !state.quiz.pendingAutoNext && !state.quiz.finished;
  els.rollGrid.classList.toggle('answerable', answerable);

  keys.forEach(key => {
    const midi = Number(key.dataset.midi);
    key.classList.remove('start', 'selected', 'correct', 'wrong', 'revealed', 'practice');

    if (state.currentQuestion && midi === state.currentQuestion.firstMidi) {
      key.classList.add('start');
    }

    if (state.mode === 'quiz') {
      if (!state.quiz.answered && state.quiz.selectedMidi === midi) {
        key.classList.add('selected');
      }

      if (state.quiz.answered && state.quiz.selectedMidi === midi) {
        key.classList.add(state.quiz.lastWasCorrect ? 'correct' : 'wrong');
      }

      if (state.quiz.answered && state.currentQuestion && midi === state.currentQuestion.secondMidi) {
        key.classList.add('correct', 'revealed');
      }
    } else if (state.previewMidi === midi) {
      key.classList.add('practice');
    }

    if (state.mode === 'quiz' && !state.currentQuestion && state.previewMidi === midi) {
      key.classList.add('practice');
    }
  });

  updateKeyboardInfo();
}

function routineById(id) {
  return ROUTINES.find(item => item.id === id) || null;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function getWeakRoutineIntervalIds() {
  const ids = state.lastQuizStats?.weakIntervals?.map(item => item.id).filter(Boolean) || [];
  return ids.length ? ids.slice(0, 3) : ['m3', 'M3', 'P5'];
}

function buildWeaknessRoutine() {
  const ids = getWeakRoutineIntervalIds();
  const labels = ids.map(id => intervalById(id)?.label).filter(Boolean);
  const hasStats = !!(state.lastQuizStats && state.lastQuizStats.wrongCount);
  return {
    id: 'weaknessReview',
    title: '약점 복습 루틴',
    description: hasStats
      ? `마지막 퀴즈에서 약했던 ${labels.join(', ')} 중심으로 다시 듣고 다시 눌러요.`
      : '아직 약점 통계가 없어서 기본 초급 세트(단3도, 장3도, 완전5도)로 시작해요.',
    steps: [
      {
        title: '1단계 · 약점 다시 듣기',
        note: '약했던 인터벌만 따로 모아 귀를 다시 맞춥니다.',
        mode: 'handsfree',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ids,
        handsfreeCount: 5,
        answerDelay: 1.7,
        voiceRate: 0.95,
      },
      {
        title: '2단계 · 약점 퀴즈',
        note: '방금 다시 들은 인터벌만 눌러 보세요.',
        mode: 'quiz',
        direction: 'ascending',
        startMode: 'fixed',
        instrument: 'piano',
        intervals: ids,
        quizCount: Math.max(5, Math.min(12, ids.length * 4)),
      }
    ],
  };
}

function resolveRoutineDefinition(routineId) {
  if (routineId === 'weaknessReview') return buildWeaknessRoutine();
  const base = routineById(routineId);
  return base ? cloneData(base) : null;
}

function getActiveRoutineStep() {
  if (!state.routine.active) return null;
  return state.routine.steps[state.routine.stepIndex] || null;
}

function highlightRoutineButtons() {
  const pairs = [
    ['beginner10', els.routineBeginnerBtn],
    ['secondsThirds', els.routineSecondsBtn],
    ['fourthFifth', els.routineFourthBtn],
    ['randomStarter', els.routineRandomBtn],
    ['weaknessReview', els.routineWeakBtn],
  ];
  pairs.forEach(([id, btn]) => {
    if (!btn) return;
    btn.classList.toggle('active', state.routine.active && state.routine.routineId === id);
  });
}

function getRoutineProgressText(step) {
  if (!step) return '';
  if (step.mode === 'handsfree') {
    return `현재 진행: ${state.routine.questionProgress}/${state.routine.targetQuestions}문제`;
  }
  return `현재 진행: ${state.quiz.total}/${state.quiz.targetCount}문제 · 정답 ${state.quiz.correct}개`;
}

function updateRoutineUI() {
  highlightRoutineButtons();

  if (state.routine.active) {
    const step = getActiveRoutineStep();
    const stepTitle = step ? `${state.routine.stepIndex + 1}/${state.routine.steps.length}. ${step.title}` : '루틴 준비 중';
    els.routineSummary.innerHTML = `<strong>${state.routine.title}</strong><br>${state.routine.description}`;
    if (state.routine.waitingNext) {
      if (state.routine.stepIndex >= state.routine.steps.length - 1) {
        els.routineStepInfo.innerHTML = `<strong>${stepTitle}</strong><br>모든 단계를 마쳤어요. 아래 결과와 통계를 확인해 보세요.`;
      } else {
        els.routineStepInfo.innerHTML = `<strong>${stepTitle}</strong><br>이 단계를 마쳤어요. <strong>다음 루틴 단계</strong>를 누르면 이어서 진행합니다.`;
      }
    } else if (step) {
      els.routineStepInfo.innerHTML = `<strong>${stepTitle}</strong><br>${step.note || ''}<br>${getRoutineProgressText(step)}`;
    } else {
      els.routineStepInfo.innerHTML = '루틴 단계를 준비 중입니다.';
    }
  } else {
    els.routineSummary.innerHTML = state.routine.summaryText || '루틴을 고르면 추천 설정이 자동으로 적용되고, 단계별로 연습을 이어서 진행할 수 있어요.';
    els.routineStepInfo.innerHTML = state.routine.detailText || '초급 10분 루틴은 듣기 익히기 → 피아노 건반 퀴즈 → 헷갈리는 구간 재정리 순서로 구성되어 있어요.';
  }

  els.routineNextBtn.disabled = !(state.routine.active && state.routine.waitingNext && state.routine.stepIndex < state.routine.steps.length - 1);
  els.routineStopBtn.disabled = !state.routine.active;
}

function resetRoutineState() {
  state.routine.active = false;
  state.routine.waitingNext = false;
  state.routine.routineId = null;
  state.routine.title = '';
  state.routine.description = '';
  state.routine.steps = [];
  state.routine.stepIndex = -1;
  state.routine.questionProgress = 0;
  state.routine.targetQuestions = 0;
  state.routine.completedSteps = [];
}

function stopRoutine(message = '루틴을 종료했어요. 다시 버튼을 누르면 새로 시작할 수 있어요.') {
  if (!state.routine.active) {
    state.routine.summaryText = '루틴을 고르면 추천 설정이 자동으로 적용되고, 단계별로 연습을 이어서 진행할 수 있어요.';
    state.routine.detailText = '초급 10분 루틴은 듣기 익히기 → 피아노 건반 퀴즈 → 헷갈리는 구간 재정리 순서로 구성되어 있어요.';
    updateRoutineUI();
    return;
  }
  state.keepLooping = false;
  stopEverything();
  releaseWakeLock();
  resetRoutineState();
  state.routine.summaryText = '루틴이 종료되었습니다.';
  state.routine.detailText = message;
  updateRoutineUI();
  updateSummary();
  updateActionButtons();
}

function applyStepSettings(step) {
  setMode(step.mode, { fromRoutine: true });
  if (step.direction) els.direction.value = step.direction;
  if (step.startMode) els.startMode.value = step.startMode;
  if (step.instrument) els.instrument.value = step.instrument;
  if (typeof step.answerDelay === 'number') els.answerDelay.value = String(step.answerDelay);
  if (typeof step.voiceRate === 'number') els.voiceRate.value = String(step.voiceRate);
  if (typeof step.quizCount === 'number') els.quizCount.value = String(step.quizCount);
  els.autoLoop.checked = false;
  if (Array.isArray(step.intervals) && step.intervals.length) {
    setCheckedByIds(step.intervals);
  } else {
    onSettingChanged();
  }
  refreshInstrumentHint();
  state.quiz.targetCount = getConfiguredQuizCount();
  updateRoutineUI();
}

async function launchRoutineStep(index, autoStart = true) {
  const step = state.routine.steps[index];
  if (!step) return;
  state.routine.stepIndex = index;
  state.routine.waitingNext = false;
  state.routine.questionProgress = 0;
  state.routine.targetQuestions = step.mode === 'handsfree'
    ? (step.handsfreeCount || 5)
    : (step.quizCount || getConfiguredQuizCount());
  hideResultCard();
  applyStepSettings(step);

  els.statusTitle.textContent = `${state.routine.title} · ${step.title}`;
  els.statusText.textContent = step.mode === 'handsfree'
    ? '짧은 공백 뒤에 두 음이 나오고, 정답을 자동으로 읽어줍니다. 정해진 횟수만큼 끝나면 다음 단계로 넘어갈 수 있어요.'
    : '두 음이 끝나면 피아노 건반에서 두 번째 음을 눌러 주세요. 정해진 문제 수를 다 풀면 다음 단계로 넘어갈 수 있어요.';
  els.debugText.textContent = '';
  if (step.mode === 'quiz') {
    els.quizPrompt.innerHTML = `${step.note || ''} 문제를 듣고 <strong>두 번째 음</strong>을 눌러 보세요.`;
  }
  updateRoutineUI();
  if (autoStart) await startSession(false);
}

async function startRoutine(routineId) {
  const routine = resolveRoutineDefinition(routineId);
  if (!routine) return;
  stopEverything();
  releaseWakeLock();
  resetQuizSession();
  resetRoutineState();
  state.keepLooping = false;
  state.routine.active = true;
  state.routine.waitingNext = false;
  state.routine.routineId = routine.id;
  state.routine.title = routine.title;
  state.routine.description = routine.description;
  state.routine.steps = routine.steps;
  state.routine.summaryText = '';
  state.routine.detailText = '';
  updateRoutineUI();
  await launchRoutineStep(0, true);
}

function routineStepSummaryLine(stepInfo) {
  if (stepInfo.kind === 'quiz' && stepInfo.stats) {
    return `${stepInfo.title}: ${stepInfo.stats.correct}/${stepInfo.stats.total} (${stepInfo.stats.accuracy}%)`;
  }
  return `${stepInfo.title}: ${stepInfo.questionCount || 0}문제 청취 완료`;
}

function finishRoutine() {
  const quizSteps = state.routine.completedSteps.filter(item => item.kind === 'quiz' && item.stats);
  const totalQuestions = quizSteps.reduce((sum, item) => sum + item.stats.total, 0);
  const totalCorrect = quizSteps.reduce((sum, item) => sum + item.stats.correct, 0);
  const accuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const weaknessMap = new Map();
  quizSteps.forEach(item => {
    item.stats.intervalStats.forEach(stat => {
      weaknessMap.set(stat.id, (weaknessMap.get(stat.id) || 0) + stat.wrong);
    });
  });
  const weakLabels = Array.from(weaknessMap.entries())
    .filter(([, wrong]) => wrong > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, wrong]) => `${intervalById(id)?.label || id} ${wrong}회`);

  const stepLines = state.routine.completedSteps.map(routineStepSummaryLine).join('<br>');
  state.routine.summaryText = `<strong>${state.routine.title}</strong> 완료<br>${state.routine.description}`;
  state.routine.detailText = totalQuestions
    ? `루틴 전체 퀴즈 정답률은 <strong>${accuracy}%</strong>였어요.<br>${stepLines}${weakLabels.length ? `<br><br>루틴 전체에서 약했던 인터벌: <strong>${weakLabels.join(', ')}</strong>` : ''}`
    : `루틴 단계를 모두 마쳤어요.<br>${stepLines}`;
  resetRoutineState();
  updateRoutineUI();
  updateSummary();
  els.statusTitle.textContent = '루틴 완료';
  els.statusText.textContent = '루틴 단계를 모두 마쳤어요. 아래 결과 카드와 루틴 요약에서 부족한 부분을 확인해 보세요.';
  updateActionButtons();
}

function completeRoutineStep(meta = {}) {
  const step = getActiveRoutineStep();
  if (!step || state.routine.waitingNext) return;
  state.routine.completedSteps.push({
    title: step.title,
    mode: step.mode,
    kind: step.mode,
    questionCount: step.mode === 'handsfree' ? state.routine.targetQuestions : state.quiz.total,
    ...meta,
  });
  state.routine.waitingNext = true;
  updateRoutineUI();
  updateActionButtons();

  if (state.routine.stepIndex >= state.routine.steps.length - 1) {
    finishRoutine();
    return;
  }

  els.statusTitle.textContent = `${state.routine.title} · ${step.title} 완료`;
  els.statusText.textContent = '이 단계를 마쳤어요. 아래의 다음 루틴 단계 버튼을 눌러 이어서 진행하세요.';
}

async function startNextRoutineStep() {
  if (!(state.routine.active && state.routine.waitingNext)) return;
  const nextIndex = state.routine.stepIndex + 1;
  if (nextIndex >= state.routine.steps.length) return;
  await launchRoutineStep(nextIndex, true);
}

function isRoutineHandsfreeStep() {
  const step = getActiveRoutineStep();
  return !!(state.routine.active && step && step.mode === 'handsfree' && state.mode === 'handsfree');
}


function updateLegacyRollGridUnused() {
  const rows = Array.from(els.rollGrid.querySelectorAll('.rollRow'));
  rows.forEach(row => {
    const midi = Number(row.dataset.midi);
    const startBlock = row.querySelector('.block');
    const button = row.querySelector('button');
    startBlock.className = 'block';
    button.className = '';
    button.disabled = state.mode !== 'quiz' || !state.currentQuestion || !state.quiz.canAnswer || state.quiz.answered || state.quiz.pendingAutoNext || state.quiz.finished;
    button.textContent = '누르기';

    if (state.currentQuestion && midi === state.currentQuestion.firstMidi) {
      startBlock.classList.add('active');
    }

    if (state.quiz.selectedMidi === midi) {
      button.classList.add('selected');
      button.textContent = '선택함';
      if (state.quiz.answered) {
        button.classList.remove('selected');
        button.classList.add(state.quiz.lastWasCorrect ? 'correct' : 'wrong');
        button.textContent = state.quiz.lastWasCorrect ? '정답' : '내 답';
      }
    }

    if (state.quiz.answered && state.currentQuestion && midi === state.currentQuestion.secondMidi) {
      button.classList.add('revealed');
      button.classList.add('correct');
      button.textContent = '정답';
    }
  });
}

function updateRangeLabels() {
  if (els.answerDelayValue) els.answerDelayValue.textContent = `${Number(els.answerDelay.value).toFixed(1)}초`;
  if (els.voiceRateValue) els.voiceRateValue.textContent = `${Number(els.voiceRate.value).toFixed(1)}배`;
  if (els.problemVolumeValue) els.problemVolumeValue.textContent = `${Number(els.problemVolume.value).toFixed(0)}%`;
}

function updateScoreBoxes() {
  els.scoreCorrect.textContent = String(state.quiz.correct);
  els.scoreTotal.textContent = `${state.quiz.total} / ${state.quiz.targetCount}`;
  els.scoreStreak.textContent = String(state.quiz.streak);
}


function updateSummary() {
  const directionText = els.direction.value === 'ascending' ? '상승 인터벌' : '하강 인터벌';
  const startText = els.startMode.value === 'fixed' ? '가운데 도(C4) 고정' : '랜덤 시작음';
  const instrumentText = els.instrument.options[els.instrument.selectedIndex].text;
  const noteLengthText = els.noteLength.options[els.noteLength.selectedIndex].text;
  const problemVolumeText = `${Number(els.problemVolume.value).toFixed(0)}%`;
  const selectedNames = getSelectedIntervals().map(i => i.label);
  const preview = selectedNames.length > 5
    ? `${selectedNames.slice(0, 5).join(', ')} 외 ${selectedNames.length - 5}개`
    : (selectedNames.join(', ') || '선택 없음');
  const modeText = state.mode === 'handsfree' ? '핸즈프리' : '퀴즈';
  const routineLine = state.routine.active
    ? `<strong>루틴:</strong> ${state.routine.title} (${state.routine.stepIndex + 1}/${state.routine.steps.length})<br>`
    : '';
  const answerLine = state.mode === 'handsfree'
    ? `<strong>정답 대기:</strong> ${Number(els.answerDelay.value).toFixed(1)}초<br><strong>음성 속도:</strong> ${Number(els.voiceRate.value).toFixed(1)}배<br><strong>연속 재생:</strong> ${els.autoLoop.checked ? '켜짐' : '꺼짐'}<br>`
    : `<strong>퀴즈 길이:</strong> ${state.quiz.active ? state.quiz.targetCount : getConfiguredQuizCount()}문제<br><strong>진행:</strong> 정답 확인 뒤 직접 다음 문제로 이동<br>`;
  els.settingsSummary.innerHTML = `
    ${routineLine}
    <strong>모드:</strong> ${modeText}<br>
    <strong>방향:</strong> ${directionText}<br>
    <strong>시작음:</strong> ${startText}<br>
    <strong>악기:</strong> ${instrumentText}<br>
    <strong>음 길이:</strong> ${noteLengthText}<br>
    <strong>문제 음량:</strong> ${problemVolumeText}<br>
    ${answerLine}
    <strong>인터벌:</strong> ${preview}
  `;
}

function saveSettings() {
  const data = {
    mode: state.mode,
    direction: els.direction.value,
    startMode: els.startMode.value,
    instrument: els.instrument.value,
    noteLength: els.noteLength.value,
    problemVolume: els.problemVolume.value,
    quizCount: els.quizCount.value,
    answerDelay: els.answerDelay.value,
    voiceRate: els.voiceRate.value,
    autoLoop: els.autoLoop.checked,
    keepAwake: els.keepAwake.checked,
    checkedIds: getCheckedBoxes().filter(el => el.checked).map(el => el.value),
  };
  localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.mode === 'quiz' || data.mode === 'handsfree') state.mode = data.mode;
    if (data.direction) els.direction.value = data.direction;
    if (data.startMode) els.startMode.value = data.startMode;
    if (data.instrument) els.instrument.value = data.instrument;
    if (data.noteLength) els.noteLength.value = data.noteLength;
    if (data.problemVolume !== undefined) els.problemVolume.value = String(data.problemVolume);
    if (data.quizCount) els.quizCount.value = String(data.quizCount);
    if (data.answerDelay !== undefined) els.answerDelay.value = data.answerDelay;
    if (data.voiceRate !== undefined) els.voiceRate.value = data.voiceRate;
    els.autoLoop.checked = !!data.autoLoop;
    els.keepAwake.checked = data.keepAwake !== false;
    if (Array.isArray(data.checkedIds) && data.checkedIds.length) setCheckedByIds(data.checkedIds);
  } catch (error) {
    console.warn('설정 불러오기 실패', error);
  }
}


function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getProblemVolumeGain() {
  const raw = Number(els.problemVolume?.value ?? CONFIG.defaultProblemVolume);
  if (!Number.isFinite(raw)) return 1.6;
  const clamped = clamp(raw, 0, 260);
  if (clamped <= 100) return (clamped / 100) * 1.6;
  return 1.6 + ((clamped - 100) / 160) * (CONFIG.maxProblemGain - 1.6);
}

function getContextualProblemBoost(midi, role = 'normal') {
  const isRandomStart = els.startMode && els.startMode.value === 'random';
  if (!isRandomStart) return 1;
  let gain = CONFIG.randomModeGainBoost;
  if (state.mode === 'quiz') {
    gain *= CONFIG.randomQuizGainBoost;
    if (midi < 64) {
      gain *= 1 + Math.min(CONFIG.randomQuizMaxLowNoteExtra, (64 - midi) * CONFIG.randomQuizLowNoteExtraPerSemitone);
    }
    if (role === 'reference') gain *= CONFIG.randomQuizReferenceBoost;
  }
  return gain;
}

function getProblemDestination() {
  return state.problemBus || state.audioCtx?.destination || null;
}

function estimateBufferPeak(buffer) {
  let peak = 0;
  const approxReads = 24000;
  const step = Math.max(1, Math.floor(buffer.length / approxReads));
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let index = 0; index < data.length; index += step) {
      const value = Math.abs(data[index]);
      if (value > peak) peak = value;
    }
  }
  return Math.max(peak, 0.0001);
}

function getSampleAutoGain(buffer, instrument) {
  const peak = estimateBufferPeak(buffer);
  const target = instrument === 'guitar' ? CONFIG.guitarSamplePeakTarget : CONFIG.pianoSamplePeakTarget;
  const maxBoost = instrument === 'guitar' ? CONFIG.guitarSampleMaxBoost : CONFIG.pianoSampleMaxBoost;
  return clamp(target / peak, 1, maxBoost);
}

function getPerceivedPitchBoost(midi) {
  if (midi >= 60) return 1;
  const lowDiff = 60 - midi;
  return 1 + Math.min(CONFIG.maxLowNoteBoost + 0.10, lowDiff * (CONFIG.lowNoteBoostPerSemitone + 0.006));
}

function getNoteGainMultiplier(midi, instrument, role = 'normal') {
  let gain = getPerceivedPitchBoost(midi);
  if (instrument === 'guitar') gain *= 1.06;
  if (role === 'reference') gain *= CONFIG.referenceNoteBoost;
  if (role === 'correctReview') gain *= CONFIG.correctReviewBoost;
  return clamp(gain, 1, 1.9);
}

function getAppliedProblemGain(midi, instrument, role = 'normal', sampleGain = 1) {
  const contextual = getContextualProblemBoost(midi, role);
  return clamp(getProblemVolumeGain() * getNoteGainMultiplier(midi, instrument, role) * sampleGain * contextual, 0, CONFIG.maxProblemGain);
}

function onSettingChanged() {
  if (!state.quiz.active || state.quiz.finished || state.quiz.total === 0) {
    state.quiz.targetCount = getConfiguredQuizCount();
  }
  updateRangeLabels();
  updateScoreBoxes();
  updateSummary();
  updateRollGrid();
  updateRoutineUI();
  updateActionButtons();
  saveSettings();
}

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  state.availableVoices = window.speechSynthesis.getVoices();
}

function getPreferredVoice() {
  const voices = state.availableVoices.length ? state.availableVoices : (('speechSynthesis' in window) ? window.speechSynthesis.getVoices() : []);
  return voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ko')) || voices[0] || null;
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ko-KR';
  utterance.rate = Number(els.voiceRate.value) || 1;
  const voice = getPreferredVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

async function initAudio() {
  if (!state.audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    state.audioCtx = new AudioContextClass();
  }
  if (!state.problemBus && state.audioCtx) {
    const ctx = state.audioCtx;
    state.problemBus = ctx.createGain();
    state.problemCompressor = ctx.createDynamicsCompressor();
    state.problemMakeupGain = ctx.createGain();
    state.problemBus.gain.value = 1;
    state.problemCompressor.threshold.value = -24;
    state.problemCompressor.knee.value = 18;
    state.problemCompressor.ratio.value = 3.5;
    state.problemCompressor.attack.value = 0.003;
    state.problemCompressor.release.value = 0.2;
    state.problemMakeupGain.gain.value = CONFIG.problemBusMakeupGain;
    state.problemBus.connect(state.problemCompressor).connect(state.problemMakeupGain).connect(ctx.destination);
  }
  if (state.audioCtx.state === 'suspended') await state.audioCtx.resume();
}

function trackNode(node) {
  state.activeNodes.push(node);
  node.onended = () => {
    state.activeNodes = state.activeNodes.filter(item => item !== node);
  };
}

function stopAllAudio() {
  state.activeNodes.forEach(node => {
    try { node.stop(); } catch (error) {}
  });
  state.activeNodes = [];
}

function clearTimers() {
  state.pendingTimeouts.forEach(id => clearTimeout(id));
  state.pendingTimeouts = [];
}

function stopEverything() {
  clearTimers();
  stopAllAudio();
  state.questionPlaybackEndsAt = 0;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function setSampleLoadState(text = '') {
  els.sampleLoadState.textContent = text;
}

function refreshInstrumentHint() {
  const instrument = els.instrument.value;
  if (instrument === 'synth') {
    setSampleLoadState('신스는 즉시 재생됩니다. 피아노/기타는 첫 재생 때 실제 샘플을 받아와 캐시합니다.');
    return;
  }
  const bank = state.samples[instrument];
  if (bank.loaded) {
    setSampleLoadState(`${instrument === 'piano' ? '피아노' : '기타'} 샘플 준비 완료`);
  } else if (!bank.loadingPromise) {
    setSampleLoadState(`${instrument === 'piano' ? '피아노' : '기타'} 실제 샘플은 첫 재생 때 받아오고, 이후에는 기기에 캐시됩니다.`);
  }
}

async function ensureInstrumentLoaded(instrument) {
  if (instrument === 'synth') return;
  const bank = state.samples[instrument];
  if (bank.loaded) return;
  if (bank.loadingPromise) return bank.loadingPromise;
  if (!state.audioCtx) await initAudio();

  const entries = Object.entries(SAMPLE_MAP[instrument]);
  bank.loadingPromise = (async () => {
    let done = 0;
    for (const [midi, path] of entries) {
      setSampleLoadState(`${instrument === 'piano' ? '피아노' : '기타'} 실제 샘플 불러오는 중... ${done}/${entries.length}`);
      const response = await fetch(path);
      if (!response.ok) throw new Error(`샘플 로드 실패: ${path}`);
      const data = await response.arrayBuffer();
      const buffer = await state.audioCtx.decodeAudioData(data.slice(0));
      bank.map.set(Number(midi), buffer);
      bank.gainMap.set(Number(midi), getSampleAutoGain(buffer, instrument));
      done += 1;
    }
    bank.loaded = true;
    setSampleLoadState(`${instrument === 'piano' ? '피아노' : '기타'} 샘플 준비 완료`);
  })().catch(error => {
    console.warn(`${instrument} 샘플 로딩 실패`, error);
    setSampleLoadState(`${instrument === 'piano' ? '피아노' : '기타'} 샘플 로딩 실패 → 신스로 대체 (인터넷 또는 샘플 주소 확인)`);
  }).finally(() => {
    bank.loadingPromise = null;
  });

  return bank.loadingPromise;
}

function nearestSampleMidi(instrument, midi) {
  const bank = state.samples[instrument];
  if (!bank.map.size) return null;
  if (bank.map.has(midi)) return midi;
  const keys = Array.from(bank.map.keys());
  let best = keys[0];
  let bestDist = Math.abs(best - midi);
  for (const key of keys) {
    const dist = Math.abs(key - midi);
    if (dist < bestDist) { best = key; bestDist = dist; }
  }
  return best;
}

function playSynthTone(frequency, startTime, duration = CONFIG.notePlaybackSeconds, flavor = 'synth', appliedGain = getProblemVolumeGain()) {
  const ctx = state.audioCtx;
  if (!ctx) return;
  const stopTime = startTime + duration + 0.08;
  const master = ctx.createGain();
  const output = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  master.gain.setValueAtTime(0.0001, startTime);
  output.gain.setValueAtTime(appliedGain, startTime);

  if (flavor === 'guitar') {
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    master.gain.exponentialRampToValueAtTime(0.16, startTime + 0.01);
    master.gain.exponentialRampToValueAtTime(0.05, startTime + 0.12);
    master.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.28, duration * 0.78));
    for (const [type, mul, gainVal, detune] of [['triangle', 1, 0.85, 0], ['sine', 2, 0.18, 2]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency * mul, startTime);
      osc.detune.setValueAtTime(detune, startTime);
      gain.gain.value = gainVal;
      osc.connect(gain).connect(filter);
      osc.start(startTime);
      osc.stop(stopTime);
      trackNode(osc);
    }
  } else if (flavor === 'piano') {
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3000, startTime);
    master.gain.exponentialRampToValueAtTime(0.19, startTime + 0.01);
    master.gain.exponentialRampToValueAtTime(0.07, startTime + 0.16);
    master.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    for (const [type, mul, gainVal] of [['triangle', 1, 0.78], ['sine', 2, 0.18], ['sine', 3, 0.07]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency * mul, startTime);
      gain.gain.value = gainVal;
      osc.connect(gain).connect(filter);
      osc.start(startTime);
      osc.stop(stopTime);
      trackNode(osc);
    }
  } else {
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, startTime);
    master.gain.exponentialRampToValueAtTime(0.18, startTime + 0.03);
    master.gain.exponentialRampToValueAtTime(0.10, startTime + 0.18);
    master.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    for (const [type, mul, gainVal, detune] of [['sawtooth', 1, 0.75, 0], ['triangle', 2, 0.16, 4]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency * mul, startTime);
      osc.detune.setValueAtTime(detune, startTime);
      gain.gain.value = gainVal;
      osc.connect(gain).connect(filter);
      osc.start(startTime);
      osc.stop(stopTime);
      trackNode(osc);
    }
  }
  const destination = getProblemDestination();
  if (!destination) return;
  filter.connect(master).connect(output).connect(destination);
}

function playSampleTone(midi, startTime, instrument, duration = CONFIG.notePlaybackSeconds, options = {}) {
  const ctx = state.audioCtx;
  const bank = state.samples[instrument];
  const sampleMidi = nearestSampleMidi(instrument, midi);
  if (!sampleMidi || !bank.map.has(sampleMidi)) {
    const fallbackGain = getAppliedProblemGain(midi, instrument, options.role);
    playSynthTone(midiToFrequency(midi), startTime, duration, instrument, fallbackGain);
    return;
  }
  const source = ctx.createBufferSource();
  source.buffer = bank.map.get(sampleMidi);
  const playbackRate = Math.pow(2, (midi - sampleMidi) / 12);
  source.playbackRate.setValueAtTime(playbackRate, startTime);

  const gain = ctx.createGain();
  const output = ctx.createGain();
  const peak = instrument === 'guitar' ? 0.92 : 0.98;
  const attack = instrument === 'guitar' ? 0.006 : 0.010;
  const sampleGain = bank.gainMap.get(sampleMidi) || 1;
  const transpositionComp = playbackRate < 1 ? clamp(1 + ((1 - playbackRate) * 0.48), 1, 1.18) : 1;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peak, startTime + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  output.gain.setValueAtTime(getAppliedProblemGain(midi, instrument, options.role, sampleGain * transpositionComp), startTime);

  const destination = getProblemDestination();
  if (!destination) return;
  source.connect(gain).connect(output).connect(destination);
  source.start(startTime);
  source.stop(startTime + duration + 0.28);
  trackNode(source);
}

function playNote(midi, startTime, instrument, duration = CONFIG.notePlaybackSeconds, options = {}) {
  if (!state.audioCtx) return;
  if ((instrument === 'piano' || instrument === 'guitar') && state.samples[instrument].loaded) {
    playSampleTone(midi, startTime, instrument, duration, options);
  } else if (instrument === 'piano' || instrument === 'guitar') {
    const fallbackGain = getAppliedProblemGain(midi, instrument, options.role);
    playSynthTone(midiToFrequency(midi), startTime, duration, instrument, fallbackGain);
  } else {
    const synthGain = getAppliedProblemGain(midi, 'synth', options.role);
    playSynthTone(midiToFrequency(midi), startTime, duration, 'synth', synthGain);
  }
}

function playFeedbackTone(kind, startTime) {
  const ctx = state.audioCtx;
  if (!ctx) return;
  const notes = kind === 'correct'
    ? [{ freq: 1174.66, dur: 0.10 }, { freq: 1567.98, dur: 0.14 }]
    : [{ freq: 392.0, dur: 0.12 }, { freq: 329.63, dur: 0.18 }];
  let cursor = startTime;
  notes.forEach((item, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind === 'correct' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(item.freq, cursor);
    gain.gain.setValueAtTime(0.0001, cursor);
    gain.gain.exponentialRampToValueAtTime(kind === 'correct' ? 0.12 : 0.10, cursor + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, cursor + item.dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(cursor);
    osc.stop(cursor + item.dur + 0.03);
    trackNode(osc);
    cursor += item.dur - (index === 0 ? 0.03 : 0);
  });
}

function hideResultCard() {
  els.resultCard.classList.add('hidden');
}

function showResultCard() {
  els.resultCard.classList.remove('hidden');
}

function resetQuizQuestionState() {
  hideAnswerFeedback();
  state.quiz.answered = false;
  state.quiz.selectedMidi = null;
  state.quiz.canAnswer = false;
  state.quiz.lastCorrectMidi = null;
  state.quiz.lastWasCorrect = null;
  state.quiz.pendingAutoNext = false;
  state.quiz.answerStartAt = 0;
  state.previewMidi = null;
}


function resetQuizSession() {
  state.quiz.active = false;
  state.quiz.finished = false;
  state.quiz.targetCount = getConfiguredQuizCount();
  state.quiz.total = 0;
  state.quiz.correct = 0;
  state.quiz.streak = 0;
  state.quiz.bestStreak = 0;
  state.quiz.history = [];
  resetQuizQuestionState();
  state.currentQuestion = null;
  state.questionPlaybackEndsAt = 0;
  hideResultCard();
  els.finalScore.textContent = '0점';
  els.finalCorrectCount.textContent = '0 / 0';
  els.finalBestStreak.textContent = '0';
  els.finalSummary.textContent = '퀴즈를 끝내면 결과가 여기에 표시됩니다.';
  els.weaknessSummary.textContent = '부족한 부분과 자주 헷갈린 패턴이 여기에 표시됩니다.';
  els.intervalStatsList.innerHTML = '';
  updateScoreBoxes();
  updateRollGrid();
  updateRoutineUI();
}


function updateActionButtons() {
  if (state.routine.active && state.routine.waitingNext) {
    els.playBtn.textContent = '루틴 대기 중';
    els.repeatBtn.textContent = '다시 듣기';
    els.stopBtn.textContent = state.mode === 'quiz' ? '초기화' : '정지';
    els.playBtn.disabled = true;
    els.repeatBtn.disabled = true;
    els.stopBtn.disabled = false;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = '다음 문제';
      els.quizNextBtn.disabled = true;
    }
    return;
  }

  if (state.mode === 'handsfree') {
    els.playBtn.textContent = state.routine.active ? '루틴 진행 중' : '문제 재생';
    els.repeatBtn.textContent = '같은 문제';
    els.stopBtn.textContent = '정지';
    els.playBtn.disabled = state.busy;
    els.repeatBtn.disabled = state.busy || !state.currentQuestion || isRoutineHandsfreeStep();
    els.stopBtn.disabled = false;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = '다음 문제';
      els.quizNextBtn.disabled = true;
    }
    return;
  }

  els.stopBtn.textContent = '초기화';
  els.repeatBtn.textContent = '다시 듣기';

  if (state.busy) {
    els.playBtn.textContent = state.quiz.active ? '준비 중...' : '퀴즈 시작';
    els.playBtn.disabled = true;
    els.repeatBtn.disabled = true;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = state.quiz.total >= state.quiz.targetCount && state.quiz.answered ? '결과 보기' : '다음 문제';
      els.quizNextBtn.disabled = true;
    }
    return;
  }

  if (state.quiz.finished || !state.quiz.active) {
    els.playBtn.textContent = state.quiz.finished ? '새 퀴즈' : '퀴즈 시작';
    els.playBtn.disabled = false;
    els.repeatBtn.disabled = !state.currentQuestion || state.quiz.finished;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = '다음 문제';
      els.quizNextBtn.disabled = true;
    }
    return;
  }

  if (state.currentQuestion && state.quiz.answered) {
    const isLast = state.quiz.total >= state.quiz.targetCount;
    els.playBtn.textContent = isLast ? '결과 보기' : '다음 문제';
    els.playBtn.disabled = false;
    els.repeatBtn.disabled = true;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = isLast ? '결과 보기' : '다음 문제';
      els.quizNextBtn.disabled = false;
    }
    return;
  }

  if (state.currentQuestion && !state.quiz.answered) {
    els.playBtn.textContent = '퀴즈 진행 중';
    els.playBtn.disabled = true;
    els.repeatBtn.disabled = false;
    if (els.quizNextBtn) {
      els.quizNextBtn.textContent = '다음 문제';
      els.quizNextBtn.disabled = true;
    }
    return;
  }

  els.playBtn.textContent = '퀴즈 시작';
  els.playBtn.disabled = false;
  els.repeatBtn.disabled = !state.currentQuestion;
  if (els.quizNextBtn) {
    els.quizNextBtn.textContent = '다음 문제';
    els.quizNextBtn.disabled = true;
  }
}

function chooseStartMidi(semitones, direction, startMode) {
  if (startMode === 'fixed') return 60;
  let minMidi = CONFIG.randomStartMin;
  let maxMidi = CONFIG.randomStartMax;
  if (direction === 'ascending') maxMidi -= semitones;
  else minMidi += semitones;
  return randomInt(minMidi, maxMidi);
}

function buildQuestion() {
  const selected = getSelectedIntervals();
  if (!selected.length) {
    setStatusTone('info');
    els.statusTitle.textContent = '선택 필요';
    els.statusText.textContent = '적어도 하나의 인터벌을 선택해 주세요.';
    return null;
  }
  const interval = selected[randomInt(0, selected.length - 1)];
  const direction = els.direction.value;
  const firstMidi = chooseStartMidi(interval.semitones, direction, els.startMode.value);
  const secondMidi = direction === 'ascending' ? firstMidi + interval.semitones : firstMidi - interval.semitones;
  return {
    direction,
    interval,
    firstMidi,
    secondMidi,
    firstNote: midiToNoteName(firstMidi),
    secondNote: midiToNoteName(secondMidi),
    number: state.mode === 'quiz' ? state.quiz.total + 1 : null,
  };
}

function getQuestionTotalDurationMs() {
  const timing = getLengthProfile();
  return Math.round((CONFIG.leadInSeconds + timing.noteGapSeconds + timing.notePlaybackSeconds + CONFIG.revealPaddingSeconds) * 1000);
}

function scheduleQuestion(question, revealAnswer) {
  const now = state.audioCtx.currentTime + 0.06;
  const timing = getLengthProfile();
  const firstStart = now + CONFIG.leadInSeconds;
  const secondStart = firstStart + timing.noteGapSeconds;
  playNote(question.firstMidi, firstStart, els.instrument.value, timing.notePlaybackSeconds, { role: 'reference' });
  playNote(question.secondMidi, secondStart, els.instrument.value, timing.notePlaybackSeconds, { role: 'target' });

  const totalMs = getQuestionTotalDurationMs();
  state.questionPlaybackEndsAt = performance.now() + totalMs;
  if (state.mode === 'quiz') {
    state.quiz.canAnswer = false;
    state.quiz.answerStartAt = 0;
    updateRollGrid();
    updateActionButtons();
    setStatusTone('info');
    els.statusTitle.textContent = `문제 ${question.number} / ${state.quiz.targetCount}`;
    els.statusText.textContent = '잠깐 공백 뒤에 두 음이 나옵니다. 재생이 끝나면 아래 피아노 건반으로 두 번째 음을 눌러 보세요.';
    els.debugText.textContent = `시작음: ${question.firstNote}`;
    const timer = setTimeout(() => {
      state.quiz.canAnswer = true;
      state.quiz.answerStartAt = performance.now();
      updateRollGrid();
      updateActionButtons();
      els.statusTitle.textContent = `답을 눌러 보세요 (${question.number} / ${state.quiz.targetCount})`;
      els.statusText.textContent = '파란 건반이 시작음입니다. 들린 두 번째 음을 아래 피아노 건반에서 눌러 주세요.';
    }, totalMs);
    state.pendingTimeouts.push(timer);
    return;
  }

  setStatusTone('info');
  els.statusTitle.textContent = '문제 재생 중';
  els.statusText.textContent = '짧은 공백 뒤에 첫 음이 나오고, 두 음도 겹치지 않게 재생됩니다.';
  els.debugText.textContent = '';

  if (revealAnswer) {
    const delayMs = totalMs + Number(els.answerDelay.value) * 1000;
    const answerTimer = setTimeout(() => announceAnswer(question), delayMs);
    state.pendingTimeouts.push(answerTimer);

    if (state.keepLooping && !isRoutineHandsfreeStep()) {
      const nextTimer = setTimeout(() => {
        if (state.keepLooping) startSession(false);
      }, delayMs + 2400);
      state.pendingTimeouts.push(nextTimer);
    }
  }
}


function announceAnswer(question) {
  const directionKorean = question.direction === 'ascending' ? '상승' : '하강';
  const answerText = `${directionKorean} ${question.interval.label}`;
  setStatusTone('info');
  els.statusTitle.textContent = '정답 발표';
  els.statusText.innerHTML = `정답은 <strong>${answerText}</strong> 입니다.`;
  els.debugText.textContent = `${question.firstNote} → ${question.secondNote}`;
  speak(`정답은 ${directionKorean} ${question.interval.speak} 입니다.`);

  if (isRoutineHandsfreeStep()) {
    state.routine.questionProgress += 1;
    updateRoutineUI();

    const finished = state.routine.questionProgress >= state.routine.targetQuestions;
    const timer = setTimeout(async () => {
      if (finished) {
        completeRoutineStep({ kind: 'handsfree', questionCount: state.routine.targetQuestions });
        return;
      }
      await startSession(false);
    }, 2200);
    state.pendingTimeouts.push(timer);
  }
}

async function prepareInstrumentForPlayback() {
  await initAudio();
  const instrument = els.instrument.value;
  if (instrument === 'piano' || instrument === 'guitar') await ensureInstrumentLoaded(instrument);
  if (CONFIG.preloadInBackground) {
    const other = instrument === 'piano' ? 'guitar' : (instrument === 'guitar' ? 'piano' : null);
    if (other && !state.samples[other].loaded && !state.samples[other].loadingPromise) {
      ensureInstrumentLoaded(other);
    }
  }
}

async function advanceQuizAfterReview() {
  if (state.mode !== 'quiz' || !state.quiz.active || !state.currentQuestion || !state.quiz.answered) return;
  hideAnswerFeedback();
  const isLast = state.quiz.total >= state.quiz.targetCount;
  if (isLast) {
    finishQuizSession();
    return;
  }
  await startSession(false);
}

async function startSession(reuseCurrent = false) {
  if (state.busy) return;
  state.busy = true;
  updateActionButtons();
  try {
    stopEverything();
    if (els.keepAwake.checked) requestWakeLock(); else releaseWakeLock();
    await prepareInstrumentForPlayback();

    if (reuseCurrent && state.currentQuestion) {
      if (state.mode === 'quiz') {
        resetQuizQuestionState();
        updateRollGrid();
        setStatusTone('info');
      }
      scheduleQuestion(state.currentQuestion, state.mode === 'handsfree');
      return;
    }

    if (state.mode === 'quiz' && (!state.quiz.active || state.quiz.finished)) {
      resetQuizSession();
      state.quiz.active = true;
      state.quiz.finished = false;
      state.quiz.targetCount = getConfiguredQuizCount();
    }

    const question = buildQuestion();
    if (!question) {
      if (state.mode === 'quiz' && state.quiz.total === 0) state.quiz.active = false;
      return;
    }
    state.currentQuestion = question;
    if (state.mode === 'quiz') {
      resetQuizQuestionState();
      setStatusTone('info');
      els.quizPrompt.innerHTML = `문제 <strong>${question.number}/${state.quiz.targetCount}</strong>. 시작음은 <strong>${question.firstNote}</strong> 입니다. 두 음을 듣고 아래 피아노 건반에서 정답 음을 눌러 주세요.`;
      updateRollGrid();
      setTimeout(() => scrollKeyboardToMidi(question.firstMidi), 0);
    }
    scheduleQuestion(question, state.mode === 'handsfree');
  } finally {
    state.busy = false;
    updateActionButtons();
  }
}

function describeConfusion(actual, guessed) {
  return `${actual} → ${guessed}`;
}

function buildRecommendationText(stats) {
  const tips = [];
  const weakIds = stats.weakIntervals.map(item => item.id);
  if (weakIds.some(id => ['P4', 'TT', 'P5'].includes(id))) {
    tips.push('4도, 증4도/감5도, 5도는 서로 가까워서 많이 헷갈립니다. 이 세 개만 따로 묶어 반복해 보세요.');
  }
  if (weakIds.some(id => ['m2', 'M2', 'm3', 'M3'].includes(id))) {
    tips.push('작은 인터벌은 첫 음을 머릿속에 오래 붙잡아 두고, 두 번째 음이 얼마나 가까운지 비교하면 더 잘 들립니다.');
  }
  if (weakIds.some(id => ['m6', 'M6', 'm7', 'M7', 'P8'].includes(id))) {
    tips.push('넓은 인터벌은 옥타브 느낌을 먼저 잡고, 그 안에서 얼마나 좁은지 비교하면 도움이 됩니다.');
  }
  if (stats.nearMissRate >= 50) {
    tips.push('틀린 문제의 절반 이상이 반음 또는 온음 차이였어요. 거의 맞는 단계라서 가까운 인터벌끼리 집중 연습하면 빨리 늡니다.');
  }
  if (!tips.length) {
    tips.push('틀린 문제를 다시 같은 세트로 복습해 보고, 부족한 인터벌만 남겨서 짧게 반복하면 실력이 빨리 올라갑니다.');
  }
  return tips.slice(0, 3);
}

function computeQuizStats() {
  const total = state.quiz.history.length;
  const correct = state.quiz.correct;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const wrongEntries = state.quiz.history.filter(item => !item.correct);
  const intervalStats = INTERVALS.map(interval => {
    const entries = state.quiz.history.filter(item => item.intervalId === interval.id);
    const correctCount = entries.filter(item => item.correct).length;
    return {
      id: interval.id,
      label: interval.label,
      total: entries.length,
      correct: correctCount,
      wrong: entries.length - correctCount,
      accuracy: entries.length ? Math.round((correctCount / entries.length) * 100) : 0,
    };
  }).filter(item => item.total > 0).sort((a, b) => {
    if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
    if (a.total !== b.total) return b.total - a.total;
    return a.label.localeCompare(b.label, 'ko');
  });

  const weakIntervals = intervalStats.filter(item => item.wrong > 0).slice(0, 3);

  const confusionMap = new Map();
  wrongEntries.forEach(item => {
    const key = describeConfusion(item.intervalLabel, item.guessedIntervalLabel);
    confusionMap.set(key, (confusionMap.get(key) || 0) + 1);
  });
  const confusions = Array.from(confusionMap.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const nearMissRate = wrongEntries.length
    ? Math.round((wrongEntries.filter(item => item.errorSemitones <= 1).length / wrongEntries.length) * 100)
    : 0;

  return {
    total,
    correct,
    accuracy,
    bestStreak: state.quiz.bestStreak,
    intervalStats,
    weakIntervals,
    confusions,
    wrongCount: wrongEntries.length,
    nearMissRate,
    recommendations: buildRecommendationText({ weakIntervals, nearMissRate }),
  };
}

function renderStatsList(intervalStats) {
  els.intervalStatsList.innerHTML = '';
  if (!intervalStats.length) {
    const empty = document.createElement('div');
    empty.className = 'summary';
    empty.textContent = '아직 통계를 만들 만큼 푼 문제가 없어요.';
    els.intervalStatsList.appendChild(empty);
    return;
  }

  intervalStats.forEach(item => {
    const row = document.createElement('div');
    row.className = 'statRow';

    const left = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'statTitle';
    title.textContent = item.label;
    const meta = document.createElement('div');
    meta.className = 'statMeta';
    meta.textContent = `맞힘 ${item.correct}회 / 전체 ${item.total}회 · 오답 ${item.wrong}회`;
    const track = document.createElement('div');
    track.className = 'statTrack';
    const fill = document.createElement('div');
    fill.className = 'statFill';
    fill.style.width = `${item.accuracy}%`;
    track.appendChild(fill);
    left.appendChild(title);
    left.appendChild(meta);
    left.appendChild(track);

    const right = document.createElement('div');
    right.className = 'statPercent';
    right.textContent = `${item.accuracy}%`;

    row.appendChild(left);
    row.appendChild(right);
    els.intervalStatsList.appendChild(row);
  });
}


function finishQuizSession() {
  hideAnswerFeedback();
  state.quiz.active = false;
  state.quiz.finished = true;
  state.quiz.canAnswer = false;
  state.quiz.pendingAutoNext = false;
  state.currentQuestion = null;
  updateRollGrid();
  updateActionButtons();

  const stats = computeQuizStats();
  state.lastQuizStats = stats;
  els.finalScore.textContent = `${stats.accuracy}점`;
  els.finalCorrectCount.textContent = `${stats.correct} / ${stats.total}`;
  els.finalBestStreak.textContent = String(stats.bestStreak);
  els.finalSummary.innerHTML = `총 <strong>${stats.total}문제</strong> 중 <strong>${stats.correct}문제</strong>를 맞혔어요. 정답률은 <strong>${stats.accuracy}%</strong>이고, 최고 연속 정답은 <strong>${stats.bestStreak}회</strong>였어요.`;

  if (stats.wrongCount === 0) {
    els.weaknessSummary.innerHTML = '이번 세트는 전부 맞혔어요. 아주 좋아요. 같은 세트를 한 번 더 풀거나, 더 어려운 인터벌을 추가해 보세요.';
  } else {
    const weakText = stats.weakIntervals.length
      ? `가장 약한 인터벌: ${stats.weakIntervals.map(item => `<strong>${item.label}</strong> ${item.accuracy}% (${item.correct}/${item.total})`).join(', ')}`
      : '이번 세트에서는 특정 인터벌 약점이 크게 두드러지지 않았어요.';
    const confusionText = stats.confusions.length
      ? `자주 헷갈린 패턴: ${stats.confusions.map(item => `<strong>${item.label}</strong> ${item.count}회`).join(', ')}`
      : '같은 패턴의 오답이 반복되지는 않았어요.';
    const tipsText = stats.recommendations.length
      ? `연습 팁: ${stats.recommendations.map(text => `• ${text}`).join('<br>')}`
      : '';
    els.weaknessSummary.innerHTML = `${weakText}<br><br>${confusionText}<br><br>틀린 문제 중 반음/온음 차이처럼 아주 가까운 오답은 <strong>${stats.nearMissRate}%</strong>였어요.<br><br>${tipsText}`;
  }

  renderStatsList(stats.intervalStats);
  showResultCard();
  setStatusTone('info');
  els.statusTitle.textContent = '퀴즈 완료';
  els.statusText.textContent = '설정한 문제 수를 모두 풀었어요. 아래 결과 카드에서 점수와 부족한 부분 통계를 확인해 보세요.';
  els.debugText.textContent = '';
  els.quizPrompt.innerHTML = `이번 퀴즈 <strong>${stats.total}문제</strong>를 전부 마쳤어요. <strong>새 퀴즈</strong>를 누르면 다시 시작합니다.`;

  if (state.routine.active) {
    completeRoutineStep({ kind: 'quiz', stats, questionCount: stats.total });
  }
  updateRoutineUI();
}

function recordHistory(question, guessedMidi, isCorrect) {
  const guessedSemitones = Math.abs(guessedMidi - question.firstMidi);
  const guessedInterval = intervalBySemitones(guessedSemitones);
  state.quiz.history.push({
    questionNumber: question.number,
    intervalId: question.interval.id,
    intervalLabel: question.interval.label,
    direction: question.direction,
    firstMidi: question.firstMidi,
    firstNote: question.firstNote,
    correctMidi: question.secondMidi,
    correctNote: question.secondNote,
    guessedMidi,
    guessedNote: midiToNoteName(guessedMidi),
    guessedSemitones,
    guessedIntervalLabel: guessedInterval ? guessedInterval.label : `${guessedSemitones}반음`,
    correct: isCorrect,
    errorSemitones: Math.abs(guessedMidi - question.secondMidi),
    answerMs: state.quiz.answerStartAt ? Math.round(performance.now() - state.quiz.answerStartAt) : null,
  });
}

function queueQuizAdvance(isLast) {
  state.quiz.pendingAutoNext = true;
  state.quiz.canAnswer = false;
  updateRollGrid();
  updateActionButtons();
  const delay = state.quiz.lastWasCorrect ? CONFIG.quizAutoNextCorrectMs : CONFIG.quizAutoNextWrongMs;
  const timer = setTimeout(async () => {
    state.quiz.pendingAutoNext = false;
    if (isLast) {
      finishQuizSession();
      return;
    }
    await startSession(false);
  }, delay);
  state.pendingTimeouts.push(timer);
}


async function previewKeyboardNote(midi, options = {}) {
  if (state.busy) return;
  if (state.mode === 'quiz' && state.currentQuestion && !state.quiz.answered && !state.quiz.canAnswer && isQuestionPlaybackBusy()) {
    setStatusTone('info');
    els.statusTitle.textContent = '아직 재생 중';
    els.statusText.textContent = '두 음 재생이 끝난 뒤에 건반을 눌러 답하거나 연습할 수 있어요.';
    updateKeyboardInfo();
    return;
  }

  await prepareInstrumentForPlayback();
  if (!state.audioCtx) return;

  state.previewMidi = midi;
  updateRollGrid();
  scrollKeyboardToMidi(midi);

  const timing = getLengthProfile();
  const now = state.audioCtx.currentTime + 0.02;
  const previewRole = options.role || ((state.currentQuestion && midi === state.currentQuestion.firstMidi) ? 'reference' : (state.currentQuestion && state.quiz.answered && midi === state.currentQuestion.secondMidi) ? 'correctReview' : 'preview');
  playNote(midi, now, els.instrument.value, timing.previewTapSeconds, { role: previewRole });

  if (!options.keepStatus) {
    setStatusTone('info');
    els.statusTitle.textContent = '건반 연습';
    els.statusText.innerHTML = `<strong>${midiToNoteName(midi)}</strong> 음을 직접 들어봤어요. 퀴즈가 아닐 때도 이 건반으로 자유롭게 연습할 수 있어요.`;
  }
}

async function replayCurrentStartNote() {
  if (!state.currentQuestion) {
    setStatusTone('info');
    els.statusTitle.textContent = '기준음 없음';
    els.statusText.textContent = '아직 현재 문제가 없어요. 건반을 자유롭게 눌러 연습하거나 새 문제를 시작해 주세요.';
    updateKeyboardInfo();
    return;
  }
  if (isQuestionPlaybackBusy()) {
    setStatusTone('info');
    els.statusTitle.textContent = '아직 재생 중';
    els.statusText.textContent = '현재 문제의 두 음이 끝난 뒤에 기준음을 다시 들을 수 있어요.';
    updateKeyboardInfo();
    return;
  }
  await previewKeyboardNote(state.currentQuestion.firstMidi, { keepStatus: true });
  setStatusTone('info');
  els.statusTitle.textContent = '기준음 다시 듣기';
  els.statusText.innerHTML = `기준음 <strong>${state.currentQuestion.firstNote}</strong>를 다시 들려줬어요.`;
}

async function handleKeyboardPress(midi) {
  if (state.mode === 'quiz') {
    if (state.currentQuestion && state.quiz.canAnswer && !state.quiz.answered && !state.quiz.pendingAutoNext && !state.quiz.finished) {
      await handleGuess(midi);
      return;
    }
    if (state.currentQuestion && !state.quiz.answered && !state.quiz.canAnswer && isQuestionPlaybackBusy()) {
      setStatusTone('info');
      els.statusTitle.textContent = '아직 재생 중';
      els.statusText.textContent = '두 음 재생이 끝난 뒤에 건반으로 답할 수 있어요.';
      updateKeyboardInfo();
      return;
    }
    if (state.currentQuestion && state.quiz.answered) {
      await previewKeyboardNote(midi, { keepStatus: true });
      const isCorrectKey = midi === state.currentQuestion.secondMidi;
      const isStartKey = midi === state.currentQuestion.firstMidi;
      setStatusTone(isCorrectKey ? 'correct' : 'info');
      if (isCorrectKey) {
        els.statusTitle.textContent = '정답 음 복습';
        els.statusText.innerHTML = `초록색 정답 건반 <strong>${state.currentQuestion.secondNote}</strong>를 다시 들려줬어요. 충분히 들어본 뒤 <strong>다음 문제</strong>를 눌러 넘어가세요.`;
      } else if (isStartKey) {
        els.statusTitle.textContent = '기준음 복습';
        els.statusText.innerHTML = `기준음 <strong>${state.currentQuestion.firstNote}</strong>를 다시 들려줬어요. 이제 초록색 정답 건반과 비교해 보세요.`;
      } else {
        els.statusTitle.textContent = '음 비교 연습';
        els.statusText.innerHTML = `<strong>${midiToNoteName(midi)}</strong>를 들려줬어요. 초록색 정답 건반 <strong>${state.currentQuestion.secondNote}</strong>와 번갈아 눌러 비교해 보세요.`;
      }
      updateAnswerFeedbackReviewHint();
      return;
    }
  }

  await previewKeyboardNote(midi);
}

async function handleGuess(midi) {
  if (state.mode !== 'quiz') return;
  if (!state.currentQuestion) {
    setStatusTone('info');
    els.statusTitle.textContent = '먼저 퀴즈를 시작해 주세요';
    els.statusText.textContent = '퀴즈 시작 버튼을 눌러 첫 문제를 만든 뒤에 아래 피아노 건반에서 눌러 주세요.';
    return;
  }
  if (!state.quiz.canAnswer) {
    setStatusTone('info');
    els.statusTitle.textContent = '아직 재생 중';
    els.statusText.textContent = '두 음 재생이 끝난 뒤에 아래 피아노 건반을 눌러 주세요.';
    return;
  }
  if (state.quiz.answered || state.quiz.pendingAutoNext) return;

  state.quiz.selectedMidi = midi;
  state.previewMidi = midi;
  state.quiz.answered = true;
  state.quiz.canAnswer = false;
  state.quiz.lastCorrectMidi = state.currentQuestion.secondMidi;
  state.quiz.lastWasCorrect = midi === state.currentQuestion.secondMidi;
  state.quiz.total += 1;
  if (state.quiz.lastWasCorrect) {
    state.quiz.correct += 1;
    state.quiz.streak += 1;
    state.quiz.bestStreak = Math.max(state.quiz.bestStreak, state.quiz.streak);
  } else {
    state.quiz.streak = 0;
  }
  recordHistory(state.currentQuestion, midi, state.quiz.lastWasCorrect);
  updateScoreBoxes();
  updateRollGrid();
  showAnswerFeedback(state.quiz.lastWasCorrect, state.currentQuestion, midi);
  updateActionButtons();
  scrollKeyboardToMidi(state.currentQuestion.secondMidi);

  await initAudio();
  const now = state.audioCtx.currentTime + 0.03;
  playFeedbackTone(state.quiz.lastWasCorrect ? 'correct' : 'wrong', now);
  const timing = getLengthProfile();
  playNote(midi, now + 0.16, els.instrument.value, timing.previewTapSeconds, { role: state.quiz.lastWasCorrect ? 'correctReview' : 'preview' });
  if (!state.quiz.lastWasCorrect) {
    const timer = setTimeout(() => {
      if (state.audioCtx && state.currentQuestion && state.quiz.answered) {
        const innerTiming = getLengthProfile();
        playNote(state.currentQuestion.secondMidi, state.audioCtx.currentTime + 0.02, els.instrument.value, innerTiming.previewTapSeconds, { role: 'correctReview' });
      }
    }, 520);
    state.pendingTimeouts.push(timer);
  }

  const directionKorean = state.currentQuestion.direction === 'ascending' ? '상승' : '하강';
  if (state.quiz.lastWasCorrect) {
    setStatusTone('correct');
    els.statusTitle.textContent = `정답! (${state.quiz.total}/${state.quiz.targetCount})`;
    els.statusText.innerHTML = `잘했어요. 초록색으로 남은 <strong>${state.currentQuestion.secondNote}</strong>가 정답 음입니다. 같은 건반을 다시 눌러 복습하고, 준비되면 <strong>다음 문제</strong>를 눌러 주세요.`;
  } else {
    setStatusTone('wrong');
    els.statusTitle.textContent = `오답 (${state.quiz.total}/${state.quiz.targetCount})`;
    els.statusText.innerHTML = `네가 누른 음은 <strong>${midiToNoteName(midi)}</strong>, 정답은 초록색으로 남은 <strong>${state.currentQuestion.secondNote}</strong>였어요. 정답 건반을 다시 눌러 충분히 들어보고 <strong>다음 문제</strong>를 눌러 주세요.`;
  }
  els.debugText.textContent = `${state.currentQuestion.firstNote} → ${state.currentQuestion.secondNote} (${directionKorean} ${state.currentQuestion.interval.label})`;
  els.quizPrompt.innerHTML = `${state.quiz.lastWasCorrect ? '정답이에요.' : '이번 문제의 정답을 확인해 보세요.'} 시작음 <strong>${state.currentQuestion.firstNote}</strong>, 정답 음 <strong>${state.currentQuestion.secondNote}</strong>, 인터벌은 <strong>${directionKorean} ${state.currentQuestion.interval.label}</strong> 입니다.`;
}


function setMode(mode, options = {}) {
  const fromRoutine = !!options.fromRoutine;

  if (!fromRoutine && state.routine.active) {
    stopRoutine('수동으로 모드를 바꾸어서 현재 루틴은 멈췄어요. 다시 루틴 버튼을 누르면 처음부터 시작할 수 있어요.');
  }

  state.mode = mode;
  state.keepLooping = false;
  stopEverything();
  releaseWakeLock();
  hideAnswerFeedback();
  resetQuizSession();

  els.body.dataset.mode = mode;
  els.modeHandsfree.classList.toggle('active', mode === 'handsfree');
  els.modeQuiz.classList.toggle('active', mode === 'quiz');

  setStatusTone('info');
  if (mode === 'quiz') {
    els.statusTitle.textContent = '퀴즈 준비됨';
    els.statusText.textContent = '퀴즈 시작을 누르면 두 음이 들리고, 아래 피아노 건반에서 두 번째 음을 직접 누를 수 있어요.';
    els.debugText.textContent = '';
    els.quizPrompt.innerHTML = '아직 퀴즈를 시작하지 않았어요. 그래도 아래 피아노 건반은 자유롭게 눌러서 연습할 수 있어요. <strong>퀴즈 시작</strong>을 누르면 같은 건반으로 답하게 됩니다.';
  } else {
    els.statusTitle.textContent = '준비됨';
    els.statusText.innerHTML = '아래의 <strong>문제 재생</strong> 버튼을 누르면 시작합니다.';
    els.debugText.textContent = '';
    els.quizPrompt.innerHTML = '아직 퀴즈를 시작하지 않았어요. 그래도 아래 피아노 건반은 자유롭게 눌러서 연습할 수 있어요. <strong>퀴즈 시작</strong>을 누르면 같은 건반으로 답하게 됩니다.';
  }

  updateRollGrid();
  updateSummary();
  updateRoutineUI();
  updateScoreBoxes();
  updateActionButtons();
  saveSettings();
}



function stopSession() {
  state.keepLooping = false;
  stopEverything();
  releaseWakeLock();
  if (state.mode === 'quiz') {
    setStatusTone('info');
    resetQuizSession();
    els.statusTitle.textContent = '초기화됨';
    els.statusText.textContent = '퀴즈 상태와 결과를 초기화했어요. 다시 하려면 퀴즈 시작을 누르세요.';
    els.debugText.textContent = '';
    els.quizPrompt.innerHTML = '문제가 지워졌어요. 다시 하려면 <strong>퀴즈 시작</strong>을 누르세요.';
  } else {
    setStatusTone('info');
    state.currentQuestion = null;
    els.statusTitle.textContent = '정지됨';
    els.statusText.textContent = '재생을 멈췄습니다. 다시 하려면 문제 재생을 누르세요.';
    els.debugText.textContent = '';
  }
  updateRollGrid();
  updateRoutineUI();
  updateActionButtons();
}

async function requestWakeLock() {
  if (!('wakeLock' in navigator)) return;
  if (document.visibilityState !== 'visible') return;
  try {
    if (state.wakeLock) return;
    state.wakeLock = await navigator.wakeLock.request('screen');
    state.wakeLock.addEventListener('release', () => { state.wakeLock = null; });
  } catch (error) {
    console.warn('wake lock 실패', error);
  }
}

async function releaseWakeLock() {
  if (state.wakeLock) {
    try { await state.wakeLock.release(); } catch (e) {}
    state.wakeLock = null;
  }
}

async function handleInstall() {
  if (!state.deferredPrompt) {
    els.installHint.textContent = '크롬 메뉴에서 "홈 화면에 추가" 또는 "앱 설치"를 눌러도 됩니다.';
    return;
  }
  state.deferredPrompt.prompt();
  await state.deferredPrompt.userChoice;
  state.deferredPrompt = null;
  els.installBtn.hidden = true;
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('서비스워커 등록 실패', error);
    });
  }
}


function attachEvents() {
  els.modeHandsfree.addEventListener('click', () => setMode('handsfree'));
  els.modeQuiz.addEventListener('click', () => setMode('quiz'));

  els.playBtn.addEventListener('click', async () => {
    if (state.mode === 'handsfree') {
      state.keepLooping = els.autoLoop.checked && !isRoutineHandsfreeStep();
      await startSession(false);
      return;
    }
    state.keepLooping = false;
    if (state.quiz.active && state.currentQuestion && state.quiz.answered) {
      await advanceQuizAfterReview();
      return;
    }
    await startSession(false);
  });

  els.repeatBtn.addEventListener('click', async () => {
    state.keepLooping = false;
    if (!state.currentQuestion) {
      setStatusTone('info');
      els.statusTitle.textContent = '안내';
      els.statusText.textContent = state.mode === 'handsfree'
        ? '먼저 문제 재생을 눌러 첫 문제를 만들어 주세요.'
        : '먼저 퀴즈 시작을 눌러 첫 문제를 만들어 주세요.';
      return;
    }
    await startSession(true);
  });

  els.stopBtn.addEventListener('click', stopSession);
  els.installBtn.addEventListener('click', handleInstall);

  els.selectAllBtn.addEventListener('click', () => { getCheckedBoxes().forEach(el => el.checked = true); onSettingChanged(); });
  els.clearAllBtn.addEventListener('click', () => { getCheckedBoxes().forEach(el => el.checked = false); onSettingChanged(); });
  els.easySetBtn.addEventListener('click', () => setCheckedByIds(['m2', 'M2', 'm3', 'M3']));
  els.fifthSetBtn.addEventListener('click', () => setCheckedByIds(['P4', 'TT', 'P5']));

  [els.direction, els.startMode, els.instrument, els.noteLength, els.problemVolume, els.quizCount, els.answerDelay, els.voiceRate, els.autoLoop, els.keepAwake].forEach(el => {
    if (!el) return;
    el.addEventListener('input', onSettingChanged);
    el.addEventListener('change', onSettingChanged);
  });

  els.instrument.addEventListener('change', async () => {
    refreshInstrumentHint();
    if (state.audioCtx && (els.instrument.value === 'piano' || els.instrument.value === 'guitar')) {
      ensureInstrumentLoaded(els.instrument.value);
    }
  });

  els.routineBeginnerBtn.addEventListener('click', () => startRoutine('beginner10'));
  els.routineSecondsBtn.addEventListener('click', () => startRoutine('secondsThirds'));
  els.routineFourthBtn.addEventListener('click', () => startRoutine('fourthFifth'));
  els.routineRandomBtn.addEventListener('click', () => startRoutine('randomStarter'));
  els.routineWeakBtn.addEventListener('click', () => startRoutine('weaknessReview'));
  els.routineNextBtn.addEventListener('click', () => startNextRoutineStep());
  els.routineStopBtn.addEventListener('click', () => stopRoutine());

  if (els.weakReviewBtn) {
    els.weakReviewBtn.addEventListener('click', () => startRoutine('weaknessReview'));
  }

  els.keyboardReplayStartBtn.addEventListener('click', async () => {
    await replayCurrentStartNote();
  });

  if (els.quizNextBtn) {
    els.quizNextBtn.addEventListener('click', async () => {
      await advanceQuizAfterReview();
    });
  }

  els.rollGrid.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-midi]');
    if (!button) return;
    await handleKeyboardPress(Number(button.dataset.midi));
  });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    state.deferredPrompt = event;
    els.installBtn.hidden = false;
    els.installHint.textContent = '이제 홈 화면에 설치 버튼을 눌러 앱처럼 추가할 수 있어요.';
  });

  window.addEventListener('appinstalled', () => {
    els.installBtn.hidden = true;
    els.installHint.textContent = '설치가 완료되었습니다. 이제 홈 화면에서 바로 열 수 있어요.';
  });

  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && els.keepAwake.checked && (state.keepLooping || state.mode === 'quiz' || state.routine.active)) await requestWakeLock();
    else if (document.visibilityState !== 'visible') releaseWakeLock();
  });
}


function initialize() {
  renderIntervals();
  renderRollGrid();
  loadSettings();
  updateRangeLabels();
  state.quiz.targetCount = getConfiguredQuizCount();
  updateScoreBoxes();
  setMode(state.mode);
  updateSummary();
  refreshInstrumentHint();
  updateRoutineUI();
  attachEvents();
  registerServiceWorker();
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  if (!('serviceWorker' in navigator)) {
    els.installHint.textContent = '이 브라우저에서는 설치 기능이 제한될 수 있어요. 가능하면 크롬을 사용해 주세요.';
  }
}


initialize();
