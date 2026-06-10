const questions = [
    {
        q: "주말 오후, 갑자기 생긴 자유시간! 나는 무엇을 할까?",
        options: [
            { text: "친구들에게 연락해 핫플레이스 카페 투어를 간다", type: "E" },
            { text: "넷플릭스 신작을 보며 침대에서 뒹굴거린다", type: "I" }
        ]
    },
    {
        q: "고민 상담을 요청하는 친구, 나의 반응은?",
        options: [
            { text: "\"그래서 어떻게 됐어? 진짜 힘들었겠다 ㅠㅠ\"", type: "F" },
            { text: "\"그래서 해결책은 찾아봤어? 팩트는 이거네\"", type: "T" }
        ]
    },
    {
        q: "여행 계획을 짤 때 나는?",
        options: [
            { text: "분 단위로 꼼꼼하게 일정을 다 짜놓아야 마음이 편하다", type: "J" },
            { text: "일단 비행기 티켓만 끊고, 현지 상황 봐서 결정한다", type: "P" }
        ]
    },
    {
        q: "내가 더 중요하게 생각하는 것은?",
        options: [
            { text: "눈앞에 보이는 현실적이고 실용적인 것", type: "S" },
            { text: "미래의 가능성이나 상상력을 자극하는 추상적인 것", type: "N" }
        ]
    },
    {
        q: "새로운 도전을 앞둔 나의 마음은?",
        options: [
            { text: "철저히 준비해서 완벽하게 끝내고 싶다", type: "J" },
            { text: "일단 부딪혀 보면서 배우면 된다", type: "P" }
        ]
    }
];

const results = {
    "ESTJ": { title: "흔들림 없는 소나무 같은 멘토", emoji: "🌲", desc: "현실적이고 책임감이 강한 스타일이에요.", points: ["빈틈없는 계획성", "리더십이 뛰어남"] },
    "ESTP": { title: "불꽃놀이 같은 짜릿한 매력", emoji: "🎆", desc: "자유롭고 활동적인 에너지를 가졌어요.", points: ["순발력 만렙", "스릴을 즐기는 모험가"] },
    "ESFJ": { title: "따뜻한 코코아 같은 다정함", emoji: "☕", desc: "친절하고 주변 사람을 잘 챙겨요.", points: ["공감 능력 최고", "분위기 메이커"] },
    "ESFP": { title: "스포트라이트를 받는 아이돌", emoji: "🎤", desc: "낙천적이고 즐거움을 추구해요.", points: ["통통 튀는 매력", "인싸 중의 인싸"] },
    "ENTJ": { title: "거침없이 나아가는 캡틴", emoji: "🚢", desc: "단호하고 목표 지향적인 리더예요.", points: ["카리스마 뿜뿜", "추진력 갑"] },
    "ENTP": { title: "톡 쏘는 탄산 같은 매력", emoji: "🥤", desc: "재치 있는 입담과 엉뚱한 창의성을 가졌어요.", points: ["번뜩이는 아이디어", "말싸움 무패"] },
    "ENFJ": { title: "따뜻한 햇살 같은 리더", emoji: "☀️", desc: "사람을 좋아하고 주변을 밝히는 에너지가 있어요.", points: ["선한 영향력", "칭찬봇"] },
    "ENFP": { title: "어디로 튈지 모르는 탱탱볼", emoji: "🎈", desc: "열정적이고 상상력이 풍부해요.", points: ["호기심 대마왕", "인간 비타민"] },
    "ISTJ": { title: "단단한 돌멩이 같은 신뢰", emoji: "🪨", desc: "차분하고 성실해서 신뢰받는 타입이에요.", points: ["약속은 칼같이", "기억력 천재"] },
    "ISTP": { title: "시크한 고양이 같은 매력", emoji: "🐈", desc: "과묵하지만 상황 파악이 빠르고 관찰력이 뛰어나요.", points: ["손재주 장인", "효율성 중시"] },
    "ISFJ": { title: "포근한 담요 같은 안정감", emoji: "🛌", desc: "성실하고 온화하며 주변을 묵묵히 지원해요.", points: ["배려심 깊음", "섬세한 기억력"] },
    "ISFP": { title: "자유로운 영혼의 아티스트", emoji: "🎨", desc: "다정하고 감각적이며 현재를 즐겨요.", points: ["평화주의자", "미적 감각 뛰어남"] },
    "INTJ": { title: "차갑지만 깊은 호수", emoji: "🌊", desc: "독창적이고 전략적인 사고를 해요.", points: ["완벽주의자", "통찰력 갑"] },
    "INTP": { title: "우주를 유영하는 사색가", emoji: "🌌", desc: "논리적이고 지적 호기심이 많아요.", points: ["아이디어 뱅크", "마이웨이"] },
    "INFJ": { title: "신비로운 오로라 같은 감성", emoji: "✨", desc: "통찰력이 깊고 사람들의 마음을 잘 읽어요.", points: ["깊은 내면", "이상주의자"] },
    "INFP": { title: "몽글몽글 구름 같은 감성", emoji: "☁️", desc: "깊은 사유와 섬세한 공감 능력을 가졌어요.", points: ["낭만주의자", "풍부한 감수성"] }
};

let currentQuestionIndex = 0;
let scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };

const pages = {
    start: document.getElementById('start-page'),
    question: document.getElementById('question-page'),
    loading: document.getElementById('loading-page'),
    result: document.getElementById('result-page')
};

const elements = {
    questionText: document.getElementById('question-text'),
    options: document.querySelectorAll('.option-btn'),
    progressBar: document.getElementById('progress-bar'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resultDescription: document.getElementById('result-description'),
    resultPoints: document.getElementById('result-points')
};

function switchPage(pageId) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    pages[pageId].classList.add('active');
}

document.getElementById('start-btn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };
    updateQuestion();
    switchPage('question');
});

function updateQuestion() {
    const qData = questions[currentQuestionIndex];
    elements.questionText.innerText = qData.q;
    
    // 진행바 업데이트
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    elements.progressBar.style.width = `${progress}%`;

    elements.options.forEach((btn, index) => {
        btn.innerText = qData.options[index].text;
        btn.onclick = () => handleOptionSelect(qData.options[index].type);
    });
}

function handleOptionSelect(type) {
    scores[type]++;
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        updateQuestion();
    } else {
        elements.progressBar.style.width = `100%`;
        calculateResult();
    }
}

function calculateResult() {
    switchPage('loading');
    
    setTimeout(() => {
        const mbti = [
            scores.E >= scores.I ? 'E' : 'I',
            scores.S >= scores.N ? 'S' : 'N',
            scores.T >= scores.F ? 'T' : 'F',
            scores.J >= scores.P ? 'J' : 'P'
        ].join('');

        showResult(mbti);
    }, 2000);
}

function showResult(mbti) {
    const resultData = results[mbti] || results["INFP"];
    
    elements.resultEmoji.innerText = resultData.emoji;
    elements.resultTitle.innerText = resultData.title;
    elements.resultSubtitle.innerText = mbti;
    elements.resultDescription.innerText = resultData.desc;
    
    elements.resultPoints.innerHTML = '';
    resultData.points.forEach(point => {
        const li = document.createElement('li');
        li.innerText = point;
        elements.resultPoints.appendChild(li);
    });

    switchPage('result');
}

document.getElementById('restart-btn').addEventListener('click', () => {
    switchPage('start');
});
