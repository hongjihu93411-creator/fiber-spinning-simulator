// Fiber Spinning Simulator Logic with 4 Fibers conforming to Pinterest Gestalt guidelines and continuous Step 3 animations

// App State
const state = {
    selectedFiber: 'cotton', 
    selectedStep: 1, 
    animationTime: 0,
    progress: 0, 
    isCompleted: false, 
    rayonNaOHAdded: false,
    rayonCS2Added: false,
    nylonDamineAdded: false,
    nylonAcidAdded: false,
    polyEGAdded: false, 
    polyTPAAdded: false, 
    spunYarnSpinningSpeed: 0,
};

// Step labels (No emojis)
const stepLabels = {
    cotton: [
        '목화 꼬투리 채집 및 씨앗 분리',
        '롤러 빗질로 섬유 펴기',
        '꼬임 가공으로 마찰력 주기'
    ],
    rayon: [
        '구리암모늄 수용액 제조',
        '탈지면 녹인 용액을 산성 수조에 방사',
        '구리 성분 세척 및 레이온 실 인양'
    ],
    nylon: [
        '디아민 및 아디프산 비커에 부어 혼합',
        '계면 나일론 필름막 끌어올리기',
        '롤러 4배로 냉연신 정렬하기'
    ],
    polyester: [
        '에틸렌글리콜 및 테레프탈산 비커 혼합',
        '고온 진공 에스테르화 축합 중합',
        '용융 방사 및 냉각 고화'
    ]
};

// Content Database (Strictly no emojis)
const fiberData = {
    cotton: {
        badge: '천연 섬유',
        title: '면 (Cotton)',
        chemical: '천연 고분자 (셀룰로스)',
        formula: '(C₆H₁₀O₅)ₙ',
        process: {
            1: {
                status: '1단계: 목화 꼬투리 수확 및 씨 빼기',
                description: '식물이 자연적으로 합성한 다당류(셀룰로스) 고분자입니다. 목화 솜 꼬투리 속의 씨앗을 떼어내고 순수한 천연 솜털 섬유만 수집하는 단계입니다.',
                details: [
                    '포도당 분자가 β-1,4 글리코시드 결합으로 조밀하게 결합됨',
                    '이미 완성된 고분자 사슬 형태이므로 인공 합성 반응이 필요 없음',
                    '아래 버튼을 누르면 씨앗이 부드럽게 뽑혀 나갑니다.'
                ],
                actionText: '목화 솜에서 씨앗 골라내기',
                actionIcon: 'fa-wheat-awn'
            },
            2: {
                status: '2단계: 물리적 빗질 및 정렬',
                description: '화학적으로 분자를 분해하지 않고, 무작위로 엉켜 있는 면 솜털 가닥들을 고운 바늘 빗질을 통해 한 방향으로 매끄럽게 정렬하는 기계적 공정입니다.',
                details: [
                    '화학 용매나 응고 조가 존재하지 않는 순수 물리 공정',
                    '섬유 다발들이 서로 평행을 이루며 긴 띠 형태로 유도됨',
                    '버튼을 누르면 브러시가 작동하며 정렬 상태로 변환됩니다.'
                ],
                actionText: '기계식 빗질 시작',
                actionIcon: 'fa-wind'
            },
            3: {
                status: '3단계: 물리 꼬임 부여 및 천연 실 완성',
                description: '가늘게 평행으로 정리된 섬유 다발에 회전 꼬임을 주어 섬유들 사이의 마찰력만으로 아주 질기고 긴 실을 완성시킵니다.',
                details: [
                    '물리적인 마찰력을 극대화하여 형태가 보존됨',
                    '면 섬유 단면에는 Lumen(중공)이라고 불리는 구멍이 있어 수분 흡수성이 뛰어납니다.',
                    '버튼을 탭하여 드럼을 고속 회전시키고 실을 감으세요.'
                ],
                actionText: '방적 회전 가속',
                actionIcon: 'fa-rotate'
            }
        }
    },
    rayon: {
        badge: '재생 섬유',
        title: '구리암모늄 레이온 (Cuprammonium Rayon)',
        chemical: '재생 셀룰로스 (재침전 고분자)',
        formula: '[Cu(NH₃)₄(H₂O)₂](OH)₂ 용매 분해',
        process: {
            1: {
                status: '1단계: 황산구리 및 암모니아 용매 제조',
                description: '황산구리 수용액에 NaOH를 가해 수산화구리 침전을 얻은 뒤, 진한 암모니아수에 녹여 짙은 푸른색의 슈바이처 시약을 만듭니다. 여기에 탈지면을 넣어 완전히 녹입니다.',
                details: [
                    '구리 착이온이 셀룰로스의 수산기 수소결합을 끊고 안정되게 용해시킴',
                    '아주 진하고 점성 있는 짙은 청색 용액이 합성됨',
                    '먼저 버튼을 클릭하여 시약을 조심스럽게 혼합해 보세요.'
                ],
                actionText: '황산구리 주입',
                actionIcon: 'fa-droplet'
            },
            2: {
                status: '2단계: 황산 수용액조에 방사',
                description: '셀룰로스가 용해된 심청색 액체를 주사기에 담아 묽은 황산 수용액조 속으로 가늘고 얇게 뿜어냅니다. 황산이 구리 착이온을 분해시키고 셀룰로스를 즉시 흰 실로 재생시킵니다.',
                details: [
                    '산성 반응: 구리 암모늄 착화합물이 산과 만나 녹아 나오며, 순수 고체 셀룰로스가 침전됨',
                    '심청색 용액이 황산과 닿는 즉시 화학 반응으로 하얀 필라멘트로 변하는 모습을 관찰하세요.',
                    '버튼을 연타하여 주사기를 누르세요.'
                ],
                actionText: '주사기 압출 방사',
                actionIcon: 'fa-compress'
            },
            3: {
                status: '3단계: 재생 섬유 세척 및 물로 인양',
                description: '산성욕에서 건져 올린 재생 레이온 실에 남아 있는 황산구리와 미반응 잔여물을 깨끗한 물로 물세척하여 순수하고 맑은 레이온 섬유를 롤러에 감아 인양합니다.',
                details: [
                    '물로 씻어내어 구리의 파란빛을 완전히 빼고 투명하고 매끄러운 흰 실로 회수',
                    '광택이 우수하고 정렬도가 높은 인조 비단 완성',
                    '버튼을 탭하여 실을 인양하십시오. 탭할수록 롤러 회전 속도가 올라갑니다.'
                ],
                actionText: '수세 및 롤러 회수',
                actionIcon: 'fa-repeat'
            }
        }
    },
    nylon: {
        badge: '합성 섬유',
        title: '나일론 6,6 (Nylon 6,6)',
        chemical: '합성 고분자 (폴리아미드)',
        formula: '[-NH(CH₂)₆NH-CO(CH₂)₄CO-]ₙ',
        process: {
            1: {
                status: '1단계: 비커에 헥사메틸렌디아민 및 아디프산 중합 반응',
                description: '합성 섬유는 자연 고분자가 아닌 순수 합성 분자를 씁니다. 헥사메틸렌디아민 수용액 위에 아디프산 디클로라이드를 부어 경계면에서 하얀 나일론 필름이 합성되는 계면 축합 반응을 진행시킵니다.',
                details: [
                    '헥사메틸렌디아민과 아디프산 단량체가 직접 만나 축합 중합을 진행',
                    '물 또는 염화수소가 탈수 이탈하면서 강력한 아미드 결합 생성',
                    '각 물질을 주입하면 비커 상하층의 굴절율 차이와 흰 반응 경계막이 렌더링됩니다.'
                ],
                actionText: '헥사메틸렌디아민 수용액 투하',
                actionIcon: 'fa-flask-glass'
            },
            2: {
                status: '2단계: 계면 필름 뿜어내기 및 고온 용융 방출',
                description: '반응 경계면에서 형성된 질긴 고분자 막을 핀셋으로 끌어올린 뒤, 고온 열노즐에서 실 형태로 길게 뿜어내며 냉각 바람으로 고화시키는 시뮬레이션입니다.',
                details: [
                    '열가소성에 의해 액체 상태이던 나일론이 차가운 바람에 닿아 고체로 결정화됨',
                    '용매를 쓰지 않는 친환경적인 방사 방식',
                    '버튼을 눌러 핀셋으로 입체 겔 사슬을 끊임없이 길게 인양하세요.'
                ],
                actionText: '계면 나일론 실 뽑아올리기',
                actionIcon: 'fa-arrow-up-from-bracket'
            },
            3: {
                status: '3단계: 4배 냉연신 및 분자 사슬 극대 정렬',
                description: '식어서 굳어진 나일론 필름 사슬을 실온에서 약 4배 이상의 길이로 롤러를 통해 강하게 잡아늘립니다. 접혀 있던 폴리머 사슬이 완전히 펴져 강력한 분자간 수소결합이 완성됩니다.',
                details: [
                    '나일론 특유의 엄청난 탄성과 질긴 내마모성이 이 늘리기 공정에서 확정됨',
                    '분자들이 완전히 평행 정렬하여 결정화도가 최고치에 달함',
                    '버튼을 탭해 강력한 나일론의 배향 결합력을 확보해 보세요. 탭할수록 롤러 회전 속도가 증가합니다.'
                ],
                actionText: '롤러 속도차 증가',
                actionIcon: 'fa-gauge-high'
            }
        }
    },
    polyester: {
        badge: '합성 섬유',
        title: '폴리에스터 (Polyester/PET)',
        chemical: '합성 고분자 (폴리에스테르)',
        formula: '[-CO-C₆H₄-CO-O-CH₂-CH₂-O-]ₙ',
        process: {
            1: {
                status: '1단계: 테레프탈산 및 에틸렌글리콜 원료 주입',
                description: '석유화학에서 얻어지는 에틸렌글리콜 액체와 테레프탈산 고체 분자를 고온의 반응기 비커에 주입하여 혼합 유체를 만듭니다.',
                details: [
                    '테레프탈산과 에틸렌글리콜 단량체 준비',
                    '열가소성을 위해 고밀도로 균일 교반하는 액체 생성 상태',
                    '먼저 버튼을 차례대로 클릭하여 두 원료 물질을 투입해 보세요.'
                ],
                actionText: '에틸렌글리콜 주입',
                actionIcon: 'fa-wine-glass'
            },
            2: {
                status: '2단계: 고온 진공 반응 에스테르화 축합 중합',
                description: '250~290℃의 고온과 진공 상태에서 촉매를 가해 반응시킵니다. 카르복실기(-COOH)와 수산기(-OH)가 결합하면서 물 분자가 이탈하여 에스테르 결합을 만듭니다.',
                details: [
                    '반응성: 카르복실산 + 알코올 -> 에스테르 + 물 방출',
                    '사슬이 길어져 투명하고 매우 점도가 높은 폴리에스터 중합 용융물이 완성됩니다.',
                    '버튼을 클릭해 물 분자를 날려 보내세요.'
                ],
                actionText: '고온 중합 가열 및 진공',
                actionIcon: 'fa-temperature-high'
            },
            3: {
                status: '3단계: 용융 방사 및 공기 냉각 고화',
                description: '완성된 뜨거운 폴리에스터 고분자 용융물을 고압으로 다공 노즐을 통해 방출하며, 찬바람으로 식혀 굳힙니다. 완성된 실은 원형 단면을 가집니다.',
                details: [
                    '용융 상태에서 차가운 바람에 닿는 상변화에 의해 급격히 고체 실로 고화됨',
                    '강도 확보를 위한 연신 과정을 동시에 거침',
                    '버튼을 탭하여 폴리에스터 필라멘트를 회수하세요.'
                ],
                actionText: '냉각 방사 분사',
                actionIcon: 'fa-snowflake'
            }
        }
    }
};

// Canvas Setup
let macroCanvas, microCanvas, microscopeCanvas;
let macroCtx, microCtx, microscopeCtx;

// Dom Elements
const fiberButtons = document.querySelectorAll('.btn-fiber');
const stepButtons = document.querySelectorAll('.btn-step');
const processOverlay = document.getElementById('processOverlay');
const processStatus = document.getElementById('processStatus');
const microscopeDesc = document.getElementById('microscopeDesc');

const actionContainer = document.getElementById('actionContainer');
const actionInstruction = document.getElementById('actionInstruction');
const actionButton = document.getElementById('actionButton');
const progressBarFill = document.getElementById('progressBarFill');

const labelMacro1 = document.getElementById('label-macro-1');
const labelMacro2 = document.getElementById('label-macro-2');
const labelMicro1 = document.getElementById('label-micro-1');

// Start Application
function init() {
    macroCanvas = document.getElementById('macroCanvas');
    microCanvas = document.getElementById('microCanvas');
    microscopeCanvas = document.getElementById('microscopeCanvas');

    macroCtx = macroCanvas.getContext('2d');
    microCtx = microCanvas.getContext('2d');
    microscopeCtx = microscopeCanvas.getContext('2d');

    resizeCanvases();
    window.addEventListener('resize', resizeCanvases);

    // Attach Selector Events
    fiberButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            fiberButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedFiber = btn.getAttribute('data-fiber');
            state.selectedStep = 1;
            
            stepButtons.forEach(sb => sb.classList.remove('active'));
            document.querySelector('.btn-step[data-step="1"]').classList.add('active');

            resetInteractiveState();
            updateStepLabels();
            updateUI();
        });
    });

    stepButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            stepButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.selectedStep = parseInt(btn.getAttribute('data-step'));
            resetInteractiveState();
            updateUI();
        });
    });

    actionButton.addEventListener('click', () => {
        handleActionClick();
    });

    resetInteractiveState();
    updateStepLabels();
    updateUI();
    animate();
}

function resetInteractiveState() {
    state.progress = 0;
    state.isCompleted = false;
    state.rayonNaOHAdded = false;
    state.rayonCS2Added = false;
    state.nylonDamineAdded = false;
    state.nylonAcidAdded = false;
    state.polyEGAdded = false;
    state.polyTPAAdded = false;
    state.spunYarnSpinningSpeed = 0;
    progressBarFill.style.width = '0%';
}

function handleActionClick() {
    if (state.isCompleted) return;

    const f = state.selectedFiber;
    const s = state.selectedStep;

    if (f === 'cotton') {
        state.progress += 20; 
        if (state.progress >= 100) {
            state.progress = 100;
            state.isCompleted = true;
        }
    } else if (f === 'rayon') {
        if (s === 1) {
            if (!state.rayonNaOHAdded) {
                state.rayonNaOHAdded = true;
                state.progress = 50;
            } else if (!state.rayonCS2Added) {
                state.rayonCS2Added = true;
                state.progress = 100;
                state.isCompleted = true;
            }
        } else {
            state.progress += 20;
            if (state.progress >= 100) {
                state.progress = 100;
                state.isCompleted = true;
            }
        }
    } else if (f === 'nylon') {
        if (s === 1) {
            if (!state.nylonDamineAdded) {
                state.nylonDamineAdded = true;
                state.progress = 50;
            } else if (!state.nylonAcidAdded) {
                state.nylonAcidAdded = true;
                state.progress = 100;
                state.isCompleted = true;
            }
        } else {
            state.progress += 25;
            if (state.progress >= 100) {
                state.progress = 100;
                state.isCompleted = true;
            }
        }
    } else if (f === 'polyester') {
        if (s === 1) {
            if (!state.polyEGAdded) {
                state.polyEGAdded = true;
                state.progress = 50;
            } else if (!state.polyTPAAdded) {
                state.polyTPAAdded = true;
                state.progress = 100;
                state.isCompleted = true;
            }
        } else {
            state.progress += 20;
            if (state.progress >= 100) {
                state.progress = 100;
                state.isCompleted = true;
            }
        }
    }

    progressBarFill.style.width = state.progress + '%';
    updateActionWidget();
}

function updateActionWidget() {
    const f = state.selectedFiber;
    const s = state.selectedStep;
    const stepData = fiberData[f].process[s];

    if (state.isCompleted) {
        actionInstruction.innerHTML = `<span style="color: #103c25; font-weight: bold;">[완료] ${s}단계 공정이 완료되었습니다.</span>`;
        actionButton.innerHTML = `반응 완료`;
        actionButton.style.opacity = '0.6';
        actionButton.style.pointerEvents = 'none';
        return;
    }

    actionButton.style.opacity = '1';
    actionButton.style.pointerEvents = 'auto';

    let btnText = stepData.actionText;
    let btnIcon = stepData.actionIcon;

    if (f === 'rayon' && s === 1) {
        if (state.rayonNaOHAdded) {
            btnText = '진한 암모니아수 주입';
            actionInstruction.innerText = '황산구리가 채워졌습니다. 암모니아수를 가해 푸른 수산화구리 앙금을 녹이세요.';
        } else {
            actionInstruction.innerText = '비커에 황산구리 용액을 채워 수산화구리 침전 기초 물질을 준비합니다.';
        }
    } else if (f === 'nylon' && s === 1) {
        if (state.nylonDamineAdded) {
            btnText = '아디프산 디클로라이드 용액 적하';
            actionInstruction.innerText = '아민 층이 준비되었습니다. 경계면에 아디프산 용액을 천천히 띄워 막을 만드세요.';
        } else {
            actionInstruction.innerText = '아민 염기성 모노머 용액을 비커 하부에 부어주세요.';
        }
    } else if (f === 'polyester' && s === 1) {
        if (state.polyEGAdded) {
            btnText = '테레프탈산 주입';
            actionInstruction.innerText = '에틸렌글리콜이 채워졌습니다. 고체 테레프탈산 분자를 가해 반응 기초를 만드세요.';
        } else {
            actionInstruction.innerText = '중합 반응 비커에 액상 에틸렌글리콜을 채워 주세요.';
        }
    } else {
        actionInstruction.innerText = `가상 버튼을 터치하여 공정을 완성해 보세요. (${state.progress}% 완료)`;
    }

    actionButton.innerHTML = `<i class="fa-solid ${btnIcon}"></i> ${btnText}`;
}

function updateStepLabels() {
    const labels = stepLabels[state.selectedFiber];
    document.getElementById('step-label-1').innerText = labels[0];
    document.getElementById('step-label-2').innerText = labels[1];
    document.getElementById('step-label-3').innerText = labels[2];
}

function resizeCanvases() {
    const containers = [
        { canvas: macroCanvas, query: '.macro-container' },
        { canvas: microCanvas, query: '.micro-container' },
        { canvas: microscopeCanvas, query: '.microscope-lens' }
    ];

    containers.forEach(({ canvas, query }) => {
        const rect = document.querySelector(query).getBoundingClientRect();
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
    });
}

function updateLabelsOnCanvas() {
    const f = state.selectedFiber;
    const s = state.selectedStep;

    labelMacro1.style.display = 'block';
    labelMacro2.style.display = 'block';
    labelMicro1.style.display = 'block';

    if (f === 'cotton') {
        if (s === 1) {
            labelMacro1.innerText = '원료: 목화 솜 꼬투리';
            labelMacro2.innerText = '목화 씨앗 (정제 대상)';
            labelMicro1.innerText = '천연 포도당 사슬';
        } else if (s === 2) {
            labelMacro1.innerText = '물리적 소면 카드 브러시';
            labelMacro2.innerText = '정렬 중인 슬라이버 띠';
            labelMicro1.innerText = '일방향 정렬 중인 사슬';
        } else {
            labelMacro1.innerText = '회전 꼬임 가공 장치';
            labelMacro2.innerText = '감기는 면사';
            labelMicro1.innerText = '수소결합으로 결속된 섬유';
        }
    } else if (f === 'rayon') {
        if (s === 1) {
            labelMacro1.innerText = '슈바이처 시약 비커';
            labelMacro2.innerText = '투입 원료: CuSO₄ + NH₃';
            labelMicro1.innerText = '구리 착이온 용제 및 녹아든 사슬';
        } else if (s === 2) {
            labelMacro1.innerText = '산성 응고욕 (묽은 H₂SO₄)';
            labelMacro2.innerText = '주사기 압출 노즐';
            labelMicro1.innerText = '구리 탈락 및 셀룰로오스 재생';
        } else {
            labelMacro1.innerText = '수세 수조';
            labelMacro2.innerText = '재생 레이온 연신 롤러';
            labelMicro1.innerText = '배향된 재생 셀룰로오스 사슬';
        }
    } else if (f === 'nylon') {
        if (s === 1) {
            labelMacro1.innerText = '계면 비커 (상/하 분리)';
            labelMacro2.innerText = '아디시드(상) / 디아민(하)';
            labelMicro1.innerText = '계면 축합 중합 반응성 말단';
        } else if (s === 2) {
            labelMacro1.innerText = '인양 핀셋';
            labelMacro2.innerText = '뽑혀 올라가는 나일론 막';
            labelMicro1.innerText = '선형으로 결합하며 사슬 연장';
        } else {
            labelMacro1.innerText = '냉연신 롤러 (4배 가속)';
            labelMacro2.innerText = '최종 나일론 6,6 실';
            labelMicro1.innerText = '강력한 분자간 수소결합 고정';
        }
    } else if (f === 'polyester') {
        if (s === 1) {
            labelMacro1.innerText = '중합 반응기 (원료 주입)';
            labelMacro2.innerText = '에틸렌글리콜 + 테레프탈산';
            labelMicro1.innerText = 'EG 및 TPA 모노머 분자 분산';
        } else if (s === 2) {
            labelMacro1.innerText = '고온 진공 에스테르 중합기';
            labelMacro2.innerText = 'H₂O (증기 탈수 방출)';
            labelMicro1.innerText = '에스테르 결합 중합 전이';
        } else {
            labelMacro1.innerText = '용융 노즐 압출 헤드';
            labelMacro2.innerText = '냉각 바람 (Air Blower)';
            labelMicro1.innerText = '결정화된 PET 고분자 사슬';
        }
    }
}

function updateUI() {
    const fiber = fiberData[state.selectedFiber];
    const step = state.selectedStep;
    const stepData = fiber.process[step];

    processStatus.innerText = stepData.status;
    
    let badgeColor = 'var(--color-cotton)';
    if (state.selectedFiber === 'rayon') badgeColor = 'var(--color-rayon)';
    if (state.selectedFiber === 'nylon') badgeColor = 'var(--color-nylon)';
    if (state.selectedFiber === 'polyester') badgeColor = '#a855f7'; 
    document.documentElement.style.setProperty('--accent', badgeColor);

    const infoContent = document.querySelector('.info-content');
    let listHTML = stepData.details.map(detail => `<li>${detail}</li>`).join('');
    
    infoContent.innerHTML = `
        <h4 style="color: ${badgeColor}; font-weight: 600; margin-bottom: 0.5rem; font-size: 1rem;">${fiber.title} - ${stepData.status}</h4>
        <p>${stepData.description}</p>
        <div class="chemical-formula">${fiber.chemical} | 화학식: ${fiber.formula}</div>
        <ul style="margin-top: 0.75rem;">
            ${listHTML}
        </ul>
    `;

    if (state.selectedFiber === 'cotton') {
        microscopeDesc.innerHTML = '<strong>면 (Cotton) 단면 구조</strong><br>가운데가 비어 있는 편평한 타원형(중공, Lumen). 공기층을 가둬 따뜻하고 땀 흡수가 잘 되는 다공 형태입니다.';
    } else if (state.selectedFiber === 'rayon') {
        microscopeDesc.innerHTML = '<strong>레이온 (Rayon) 단면 구조</strong><br>구리암모늄 수축과 재침전 반응으로 만들어진 원형 단면. 실크 같은 광택이 일어납니다.';
    } else if (state.selectedFiber === 'nylon') {
        microscopeDesc.innerHTML = '<strong>나일론 6,6 구조</strong><br>완전 원형 단면. 냉각 굳힘 노즐 구멍 그대로 일정하고, 당겨진 분자들이 일직선 정렬하여 매우 강한 충격도 버팁니다.';
    } else if (state.selectedFiber === 'polyester') {
        microscopeDesc.innerHTML = '<strong>폴리에스터 (PET) 구조</strong><br>완벽한 원형 단면. 수분기가 파고들 틈이 없는 조밀한 중합 사슬로 구성되어 물에 젖지 않고 마찰에 극도로 강합니다.';
    }

    updateActionWidget();
    updateLabelsOnCanvas();
}

function animate() {
    state.animationTime += 0.025;

    drawMacro();
    drawMicro();
    drawMicroscope();

    requestAnimationFrame(animate);
}

// Helper: Metallic Radial Gradient
function createMetalGradient(ctx, x, y, r, color1 = '#94a3b8', color2 = '#475569') {
    const grad = ctx.createRadialGradient(x - r/3, y - r/3, r/10, x, y, r);
    grad.addColorStop(0, '#f8fafc');
    grad.addColorStop(0.3, color1);
    grad.addColorStop(1, color2);
    return grad;
}

// Helper: Beaker Outline & Liquid Refraction
function drawGlassBeaker(ctx, x, y, w, h, liquidHeight, liquidColor) {
    ctx.save();
    
    // Liquid back reflections
    if (liquidHeight > 0) {
        const radGrad = ctx.createLinearGradient(x, y + h - liquidHeight, x, y + h);
        radGrad.addColorStop(0, liquidColor);
        radGrad.addColorStop(0.8, liquidColor.replace(/[\d\.]+\)$/, '0.9)')); 
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.roundRect(x + 4, y + h - liquidHeight, w - 8, liquidHeight - 4, [0, 0, 10, 10]);
        ctx.fill();
        
        // Fluid surface highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.ellipse(x + w/2, y + h - liquidHeight, w/2 - 4, 6, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Beaker body glass structure
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 5, y); 
    ctx.lineTo(x + 5, y);
    ctx.lineTo(x + 5, y + 5);
    ctx.lineTo(x + 5, y + h - 10);
    ctx.quadraticCurveTo(x + 5, y + h, x + 15, y + h);
    ctx.lineTo(x + w - 15, y + h);
    ctx.quadraticCurveTo(x + w - 5, y + h, x + w - 5, y + h - 10);
    ctx.lineTo(x + w - 5, y + 5);
    ctx.lineTo(x + w - 5, y);
    ctx.lineTo(x + w + 5, y); 
    ctx.stroke();

    // Measurement ticks
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1.5;
    for (let t = 20; t < h - 10; t += 20) {
        ctx.beginPath();
        ctx.moveTo(x + w - 18, y + h - t);
        ctx.lineTo(x + w - 5, y + h - t);
        ctx.stroke();
    }
    
    // Glass highlight shine
    const glassShine = ctx.createLinearGradient(x, y, x + w, y);
    glassShine.addColorStop(0.1, 'rgba(255,255,255,0.15)');
    glassShine.addColorStop(0.2, 'rgba(255,255,255,0.02)');
    glassShine.addColorStop(0.8, 'rgba(255,255,255,0.01)');
    glassShine.addColorStop(0.9, 'rgba(255,255,255,0.2)');
    ctx.fillStyle = glassShine;
    ctx.fillRect(x + 5, y + 5, w - 10, h - 10);

    ctx.restore();
}

// -------------------------------------------------------------
// MACRO DRAWING
// -------------------------------------------------------------
function drawMacro() {
    const ctx = macroCtx;
    const w = macroCanvas.width;
    const h = macroCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.scale(2, 2);
    const cw = w / 2;
    const ch = h / 2;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, ch - 16, cw, 16);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, ch - 16); ctx.lineTo(cw, ch - 16); ctx.stroke();

    const f = state.selectedFiber;
    const s = state.selectedStep;

    if (f === 'cotton') {
        drawCottonMacro(ctx, cw, ch, s);
    } else if (f === 'rayon') {
        drawRayonMacro(ctx, cw, ch, s);
    } else if (f === 'nylon') {
        drawNylonMacro(ctx, cw, ch, s);
    } else if (f === 'polyester') {
        drawPolyesterMacro(ctx, cw, ch, s);
    }

    ctx.restore();
}

function drawCottonMacro(ctx, w, h, step) {
    if (step === 1) {
        const stemX = w/2;
        ctx.strokeStyle = '#065f46';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(stemX, h - 16);
        ctx.quadraticCurveTo(stemX - 25, h/2 + 30, stemX, h/2 - 10);
        ctx.stroke();

        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(stemX - 10, h/2 + 25);
        ctx.quadraticCurveTo(stemX - 35, h/2 + 15, stemX - 45, h/2);
        ctx.moveTo(stemX + 8, h/2 + 35);
        ctx.quadraticCurveTo(stemX + 35, h/2 + 25, stemX + 45, h/2 + 5);
        ctx.stroke();

        const drawFluff = (x, y, radius) => {
            ctx.save();
            ctx.shadowColor = 'rgba(255,255,255,0.7)';
            ctx.shadowBlur = 18;
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI*2);
            ctx.arc(x - radius*0.6, y - radius*0.3, radius*0.8, 0, Math.PI*2);
            ctx.arc(x + radius*0.6, y - radius*0.3, radius*0.8, 0, Math.PI*2);
            ctx.arc(x, y + radius*0.5, radius*0.8, 0, Math.PI*2);
            ctx.fill();
            
            ctx.shadowBlur = 0;
            const innerShade = ctx.createRadialGradient(x, y, 2, x, y, radius*1.5);
            innerShade.addColorStop(0, 'rgba(255,255,255,1)');
            innerShade.addColorStop(0.7, 'rgba(241,245,249,0.9)');
            innerShade.addColorStop(1, 'rgba(203,213,225,0.4)');
            ctx.fillStyle = innerShade;
            ctx.beginPath();
            ctx.arc(x, y, radius*1.2, 0, Math.PI*2);
            ctx.fill();
            ctx.restore();
        };

        drawFluff(stemX, h/2 - 30, 20);
        drawFluff(stemX - 45, h/2 - 5, 14);
        drawFluff(stemX + 45, h/2, 14);

        ctx.fillStyle = '#3b2314';
        if (state.progress < 100) {
            ctx.beginPath(); ctx.arc(stemX - 8, h/2 - 25, 4.5, 0, Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.arc(stemX + 8, h/2 - 20, 4.5, 0, Math.PI*2); ctx.fill();
        }

    } else if (step === 2) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(w/2 - 90, h/2 - 35, 180, 70);
        ctx.strokeStyle = '#475569';
        ctx.strokeRect(w/2 - 90, h/2 - 35, 180, 70);

        ctx.fillStyle = createMetalGradient(ctx, w/2 - 45, h/2, 25);
        ctx.beginPath(); ctx.arc(w/2 - 45, h/2, 25, 0, Math.PI*2); ctx.fill();
        
        ctx.fillStyle = createMetalGradient(ctx, w/2 + 45, h/2, 20);
        ctx.beginPath(); ctx.arc(w/2 + 45, h/2, 20, 0, Math.PI*2); ctx.fill();

        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2;
        const combSpeed = state.progress > 0 ? state.animationTime * 12 : 0;
        ctx.save();
        ctx.translate(w/2 - 45, h/2);
        ctx.rotate(combSpeed);
        ctx.strokeStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(-25, 0); ctx.lineTo(25, 0); ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            const y = h/2 - 15 + i * 8;
            ctx.moveTo(w/2 - 130, y + Math.sin(state.animationTime + i) * (6 - state.progress*0.06));
            ctx.lineTo(w/2 + 130, y);
            ctx.stroke();
        }

    } else {
        ctx.fillStyle = createMetalGradient(ctx, w/2, h/2, 35, '#cbd5e1', '#334155');
        ctx.beginPath(); ctx.arc(w/2, h/2, 35, 0, Math.PI*2); ctx.fill();
        
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        const spinRadius = 38 + state.progress * 0.18;
        const spinAngle = state.progress > 0 ? state.animationTime * 10 : 0;
        ctx.arc(w/2, h/2, spinRadius, spinAngle, spinAngle + 1);
        ctx.stroke();

        const windColor = ctx.createRadialGradient(w/2, h/2, 20, w/2, h/2, spinRadius);
        windColor.addColorStop(0, '#e2e8f0');
        windColor.addColorStop(0.8, '#f8fafc');
        windColor.addColorStop(1, '#94a3b8');
        ctx.fillStyle = windColor;
        ctx.beginPath();
        ctx.arc(w/2, h/2, 15 + (state.progress * 0.2), 0, Math.PI*2);
        ctx.fill();
    }
}

function drawRayonMacro(ctx, w, h, step) {
    if (step === 1) {
        const beakerW = 120;
        const beakerH = 110;
        const beakerX = w/2 - beakerW/2;
        const beakerY = h/2 - beakerH/2 - 10;
        
        let liquidLevel = 0;
        let liquidColor = 'rgba(255, 255, 255, 0)';
        
        if (state.rayonCS2Added) {
            liquidLevel = 65;
            liquidColor = 'rgba(14, 165, 233, 0.85)'; 
        } else if (state.rayonNaOHAdded) {
            liquidLevel = 45;
            liquidColor = 'rgba(56, 189, 248, 0.3)'; 
        } else {
            liquidLevel = 10;
            liquidColor = 'rgba(255, 255, 255, 0.15)';
        }

        drawGlassBeaker(ctx, beakerX, beakerY, beakerW, beakerH, liquidLevel, liquidColor);

        if (!state.rayonNaOHAdded) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#38bdf8', 'CuSO₄');
        } else if (!state.rayonCS2Added) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#0284c7', 'NH₃');
        }

    } else if (step === 2) {
        ctx.fillStyle = '#082f49'; 
        ctx.fillRect(30, h/2 - 20, w - 60, 80);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, h/2 - 20, w - 60, 80);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(45, h/2 - 90, 30, 70);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(45, h/2 - 90, 30, 70);

        const fillLevel = 50 - (state.progress * 0.4);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.9)'; 
        ctx.fillRect(47, h/2 - 90 + (50 - fillLevel), 26, fillLevel);

        ctx.fillStyle = '#cbd5e1';
        const plungerY = h/2 - 120 + (state.progress * 0.4);
        ctx.fillRect(56, plungerY, 8, 40);

        ctx.fillStyle = '#334155';
        ctx.fillRect(55, h/2 - 20, 10, 15);

        if (state.progress > 0) {
            const spinLen = state.progress * (w - 140) / 100;
            ctx.shadowColor = '#6ee7b7';
            ctx.shadowBlur = 8;
            
            for (let f = 0; f < 4; f++) {
                const dy = -8 + f * 5.5;
                const grad = ctx.createLinearGradient(60, 0, 60 + spinLen, 0);
                grad.addColorStop(0, '#0284c7'); 
                grad.addColorStop(0.5, '#a7f3d0'); 
                grad.addColorStop(1, '#ffffff'); 
                
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.8;

                ctx.beginPath();
                ctx.moveTo(60, h/2 - 5 + dy);
                ctx.bezierCurveTo(
                    60 + spinLen*0.3, h/2 - 5 + dy + Math.sin(state.animationTime*3 + f)*5,
                    60 + spinLen*0.7, h/2 - 5 + dy - Math.sin(state.animationTime*3 + f)*5,
                    60 + spinLen, h/2 - 5 + dy
                );
                ctx.stroke();
            }
            ctx.shadowBlur = 0;
        }

    } else {
        // [수정] 3단계 수세 및 회수 시, progress가 100% 완료된 후에도 계속해서 기어가 회전하고 물이 흘러내리도록 연속 프레임 처리
        const rollerSpeed = state.progress > 0 ? (state.progress / 100) * 4 + 0.5 : 0;
        const gearAngle = state.animationTime * rollerSpeed;

        ctx.fillStyle = createMetalGradient(ctx, w/3, h/2, 25, '#94a3b8', '#334155');
        ctx.save();
        ctx.translate(w/3, h/2);
        ctx.rotate(gearAngle);
        ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-25, 0); ctx.lineTo(25, 0); ctx.stroke();
        ctx.restore();

        ctx.fillStyle = createMetalGradient(ctx, 2*w/3, h/2, 35, '#94a3b8', '#1e293b');
        ctx.save();
        ctx.translate(2*w/3, h/2);
        ctx.rotate(-gearAngle * 0.7);
        ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-35, 0); ctx.lineTo(35, 0); ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#ffffff'; 
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(25, h/2 - 25);
        ctx.lineTo(w/3, h/2 - 25);
        ctx.lineTo(2*w/3, h/2 - 35);
        ctx.lineTo(w - 25, h/2 - 35);
        ctx.stroke();

        // [수정] 물 분사 루프 애니메이션 상시 작동
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)'; 
        for (let i = 0; i < 15; i++) {
            const rx = w/2 - 30 + Math.sin(i * 10) * 35;
            const ry = h/2 - 55 + (state.animationTime * 95 + i * 8) % 25;
            ctx.beginPath(); ctx.arc(rx, ry, 1.5, 0, Math.PI*2); ctx.fill();
        }
    }
}

function drawNylonMacro(ctx, w, h, step) {
    if (step === 1) {
        const beakerW = 120;
        const beakerH = 110;
        const beakerX = w/2 - beakerW/2;
        const beakerY = h/2 - beakerH/2 - 10;
        
        drawGlassBeaker(ctx, beakerX, beakerY, beakerW, beakerH, 0, 'transparent');

        if (state.nylonDamineAdded) {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
            ctx.beginPath();
            ctx.roundRect(beakerX + 4, beakerY + beakerH - 45, beakerW - 8, 41, [0, 0, 10, 10]);
            ctx.fill();
        }

        if (state.nylonAcidAdded) {
            ctx.fillStyle = 'rgba(251, 113, 133, 0.4)';
            ctx.fillRect(beakerX + 4, beakerY + beakerH - 75, beakerW - 8, 30);

            ctx.strokeStyle = '#ffffff';
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 6;
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(beakerX + 5, beakerY + beakerH - 45);
            ctx.lineTo(beakerX + beakerW - 5, beakerY + beakerH - 45);
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        if (!state.nylonDamineAdded) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#38bdf8', '디아민');
        } else if (!state.nylonAcidAdded) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#fb7185', '아디시드');
        }

    } else if (step === 2) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(w/2 - 50, h/2 + 20, 100, 45);
        ctx.strokeStyle = '#94a3b8';
        ctx.strokeRect(w/2 - 50, h/2 + 20, 100, 45);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.3)';
        ctx.fillRect(w/2 - 47, h/2 + 42, 94, 21);
        ctx.fillStyle = 'rgba(251, 113, 133, 0.3)';
        ctx.fillRect(w/2 - 47, h/2 + 20, 94, 22);

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(w/2 - 47, h/2 + 42);
        ctx.lineTo(w/2 + 47, h/2 + 42);
        ctx.stroke();

        const pullY = h/2 - 40 + (100 - state.progress) * 0.6;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w/2 - 8, pullY - 30);
        ctx.lineTo(w/2 - 4, pullY);
        ctx.moveTo(w/2 + 8, pullY - 30);
        ctx.lineTo(w/2 + 4, pullY);
        ctx.stroke();

        if (state.progress > 0) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 4;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(w/2, h/2 + 42);
            ctx.quadraticCurveTo(w/2 - 15, h/2 + 10, w/2, pullY);
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

    } else {
        // [수정] 3단계 냉연신 완료 상태에서도 롤러가 물리적으로 멈추지 않고, 계속해서 가동 렌더링되도록 애니메이션 변수 고정 반영
        const rollerSpeed = state.progress > 0 ? (state.progress / 100) * 4 + 0.5 : 0;
        const gearAngle = state.animationTime * rollerSpeed;

        ctx.fillStyle = createMetalGradient(ctx, w/3, h/2 + 15, 20, '#cbd5e1', '#334155');
        ctx.save();
        ctx.translate(w/3, h/2 + 15);
        ctx.rotate(gearAngle);
        ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke();
        ctx.restore();

        ctx.fillStyle = createMetalGradient(ctx, 2*w/3, h/2 - 15, 34, '#cbd5e1', '#111827');
        ctx.save();
        ctx.translate(2*w/3, h/2 - 15);
        ctx.rotate(-gearAngle * 0.6);
        ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#fb7185';
        ctx.shadowColor = '#fb7185';
        ctx.shadowBlur = 4;
        
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(25, h/2 + 25);
        ctx.lineTo(w/3, h/2 + 15);
        ctx.stroke();

        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(w/3, h/2 + 15);
        ctx.lineTo(2*w/3, h/2 - 15);
        ctx.lineTo(w - 25, h/2 - 15);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }
}

function drawPolyesterMacro(ctx, w, h, step) {
    const beakerW = 120;
    const beakerH = 110;
    const beakerX = w/2 - beakerW/2;
    const beakerY = h/2 - beakerH/2 - 10;

    if (step === 1) {
        let liquidLevel = 0;
        let liquidColor = 'rgba(255, 255, 255, 0)';

        if (state.polyTPAAdded) {
            liquidLevel = 60;
            liquidColor = 'rgba(168, 85, 247, 0.4)'; 
        } else if (state.polyEGAdded) {
            liquidLevel = 35;
            liquidColor = 'rgba(192, 132, 252, 0.2)'; 
        }

        drawGlassBeaker(ctx, beakerX, beakerY, beakerW, beakerH, liquidLevel, liquidColor);

        if (!state.polyEGAdded) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#c084fc', 'EG');
        } else if (!state.polyTPAAdded) {
            drawPipetteGlass(ctx, w/2, beakerY - 20, '#a855f7', 'TPA');
        }

    } else if (step === 2) {
        drawGlassBeaker(ctx, beakerX, beakerY, beakerW, beakerH, 60, 'rgba(168, 85, 247, 0.6)');

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 5; i++) {
            const fx = beakerX + 15 + i * 22;
            const fy = beakerY + beakerH + 15 + Math.sin(state.animationTime * 8 + i) * 6;
            ctx.beginPath();
            ctx.moveTo(fx, beakerY + beakerH + 5);
            ctx.lineTo(fx, fy);
            ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        const numBubbles = state.progress > 0 ? 6 : 0;
        for (let i = 0; i < numBubbles; i++) {
            const bx = beakerX + 20 + (i * 20 + state.animationTime * 15) % (beakerW - 40);
            const by = beakerY + beakerH - 40 - (state.animationTime * 20 + i * 15) % 65;
            ctx.beginPath();
            ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
            ctx.fill();
        }

    } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(w/2 - 25, 20, 50, 40); 

        ctx.fillStyle = '#1e293b';
        ctx.fillRect(w/2 + 45, 60, 45, 30);

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.lineWidth = 2;
        const blowX = w/2 + 40 - ((state.animationTime * 20) % 35);
        ctx.beginPath();
        ctx.moveTo(w/2 + 45, 75);
        ctx.lineTo(blowX, 75);
        ctx.stroke();

        ctx.lineWidth = 2.2;
        const spinLen = state.progress * (h - 90) / 100;
        
        if (state.progress > 0) {
            for (let f = -1; f <= 1; f++) {
                const ox = f * 8;
                const grad = ctx.createLinearGradient(0, 60, 0, 60 + spinLen);
                grad.addColorStop(0, '#a855f7'); 
                grad.addColorStop(1, '#c084fc'); 
                
                ctx.strokeStyle = grad;
                
                ctx.beginPath();
                ctx.moveTo(w/2 + ox, 60);
                ctx.lineTo(w/2 + ox * 0.7, 60 + spinLen);
                ctx.stroke();
            }
        }
    }
}

// Draw a realistic 3D glass pipette with fluid
function drawPipetteGlass(ctx, x, y, color, label) {
    ctx.save();
    
    const bulbGrad = ctx.createRadialGradient(x, y - 25, 2, x, y - 25, 12);
    bulbGrad.addColorStop(0, '#fca5a5');
    bulbGrad.addColorStop(0.7, '#ef4444');
    bulbGrad.addColorStop(1, '#991b1b');
    ctx.fillStyle = bulbGrad;
    ctx.beginPath();
    ctx.arc(x, y - 25, 12, 0, Math.PI*2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 2.5;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 13);
    ctx.lineTo(x - 4, y + 25);
    ctx.lineTo(x - 1, y + 35); 
    ctx.lineTo(x + 1, y + 35);
    ctx.lineTo(x + 4, y + 25);
    ctx.lineTo(x + 4, y - 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillRect(x - 3, y - 5, 6, 25);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 20, y - 5, 40, 11);
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 20, y - 5, 40, 11);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = '8px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 4);

    ctx.restore();
}

// -------------------------------------------------------------
// MICRO DRAWING (EXPLICIT MOLECULAR BONDING SIMULATIONS)
// -------------------------------------------------------------
function drawMicro() {
    const ctx = microCtx;
    const w = microCanvas.width;
    const h = microCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.scale(2, 2);
    const cw = w / 2;
    const ch = h / 2;

    const f = state.selectedFiber;
    const s = state.selectedStep;

    if (f === 'cotton') {
        drawCottonMicro(ctx, cw, ch, s);
    } else if (f === 'rayon') {
        drawRayonMicro(ctx, cw, ch, s);
    } else if (f === 'nylon') {
        drawNylonMicro(ctx, cw, ch, s);
    } else if (f === 'polyester') {
        drawPolyesterMicro(ctx, cw, ch, s);
    }

    ctx.restore();
}

function drawCottonMicro(ctx, w, h, step) {
    ctx.lineWidth = 2.5;
    const chainY = [h/2 - 25, h/2, h/2 + 25];

    chainY.forEach((y, idx) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
        ctx.beginPath();
        for (let x = 30; x < w - 30; x += 22) {
            const ox = x;
            const oy = y + Math.sin(state.animationTime + idx) * 1.5;
            if (x === 30) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
        }
        ctx.stroke();

        for (let x = 30; x < w - 30; x += 22) {
            const ox = x;
            const oy = y + Math.sin(state.animationTime + idx) * 1.5;
            const grad = ctx.createRadialGradient(ox - 1, oy - 1, 1, ox, oy, 4.5);
            grad.addColorStop(0, '#e0f2fe');
            grad.addColorStop(0.3, '#38bdf8');
            grad.addColorStop(1, '#0369a1');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(ox, oy, 4.5, 0, Math.PI*2); ctx.fill();
        }
    });

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 3]);
    for (let x = 40; x < w - 40; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, h/2 - 23);
        ctx.lineTo(x, h/2);
        ctx.moveTo(x + 11, h/2);
        ctx.lineTo(x + 11, h/2 + 23);
        ctx.stroke();
    }
    ctx.setLineDash([]);
}

function drawRayonMicro(ctx, w, h, step) {
    if (step === 1) {
        if (state.rayonCS2Added) {
            ctx.lineWidth = 2.2;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                const y = 30 + i * 25;
                for (let x = 30; x < w - 30; x += 20) {
                    const dy = Math.sin(state.animationTime * 4 + x*0.08) * 8;
                    if (x === 30) ctx.moveTo(x, y + dy);
                    else ctx.lineTo(x, y + dy);
                }
                ctx.strokeStyle = '#0284c7';
                ctx.stroke();
            }

            for (let i = 0; i < 3; i++) {
                const y = 30 + i * 25;
                for (let x = 40; x < w - 40; x += 45) {
                    const dy = Math.sin(state.animationTime * 4 + x*0.08) * 8;
                    const grad = ctx.createRadialGradient(x, y + dy - 7, 1, x, y + dy - 7, 5);
                    grad.addColorStop(0, '#60a5fa');
                    grad.addColorStop(0.3, '#0284c7');
                    grad.addColorStop(1, '#1e3a8a');
                    ctx.fillStyle = grad;
                    ctx.beginPath(); ctx.arc(x, y + dy - 7, 5, 0, Math.PI*2); ctx.fill();
                }
            }
        } else {
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('CuSO₄ 및 NH₃ 투입 대기 중...', w/2, h/2 + 5);
        }
    } else if (step === 2) {
        ctx.lineWidth = 2.2;
        const progressX = 30 + (state.progress * (w - 60) / 100);
        
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            const y = 30 + i * 25;
            for (let x = 30; x < w - 30; x += 15) {
                const dy = Math.sin(state.animationTime * 3 + x*0.1) * (x < progressX ? 1 : 9);
                ctx.strokeStyle = x < progressX ? '#ffffff' : '#0284c7'; 
                if (x === 30) ctx.moveTo(x, y + dy);
                else ctx.lineTo(x, y + dy);
            }
            ctx.stroke();
        }
    } else {
        // [수정] 3단계에서도 분자들이 멈추지 않고, 연신 롤러 축방향에 정렬되어 흐르듯이 미끄러지는 시동 흐름 애니메이션을 추가함
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#ffffff'; 
        const speedFactor = state.progress > 0 ? (state.progress / 100) * 15 : 0;
        const xOffset = (state.animationTime * speedFactor) % 30;

        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            const y = 30 + i * 25;
            // 미끄러지는 분자 마찰 결속 렌더링
            for (let x = 30; x < w - 30; x += 15) {
                const ox = x + xOffset;
                if (ox < w - 30) {
                    if (x === 30) ctx.moveTo(ox, y);
                    else ctx.lineTo(ox, y);
                }
            }
            ctx.stroke();
        }
    }
}

function drawNylonMicro(ctx, w, h, step) {
    if (step === 1) {
        if (state.nylonAcidAdded) {
            const numUnits = 12;
            for (let i = 0; i < numUnits; i++) {
                const t = state.animationTime * 2 + i * 1.5;
                const mx = 30 + (i * 24) % (w - 60);
                const my = h/2 + Math.sin(t) * 15;
                
                const gradD = ctx.createRadialGradient(mx, my + 10, 1, mx, my + 10, 5);
                gradD.addColorStop(0, '#e0f2fe');
                gradD.addColorStop(0.3, '#38bdf8');
                gradD.addColorStop(1, '#0369a1');
                ctx.fillStyle = gradD;
                ctx.beginPath(); ctx.arc(mx, my + 10, 5, 0, Math.PI*2); ctx.fill();

                const gradA = ctx.createRadialGradient(mx + 10, my - 10, 1, mx + 10, my - 10, 5);
                gradA.addColorStop(0, '#ffe4e6');
                gradA.addColorStop(0.3, '#fb7185');
                gradA.addColorStop(1, '#9f1239');
                ctx.fillStyle = gradA;
                ctx.beginPath(); ctx.arc(mx + 10, my - 10, 5, 0, Math.PI*2); ctx.fill();
            }
        } else {
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('단량체 용액 주입 대기 중...', w/2, h/2 + 5);
        }
    } else if (step === 2) {
        ctx.save();
        const chainProgress = state.progress / 100;
        ctx.lineWidth = 2.2;
        
        for (let row = 0; row < 3; row++) {
            const ry = 25 + row * 26;
            
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.moveTo(30, ry);
            ctx.lineTo(w - 30, ry);
            ctx.stroke();

            ctx.strokeStyle = '#fb7185';
            ctx.beginPath();
            ctx.moveTo(30, ry);
            ctx.lineTo(30 + (w - 60) * chainProgress, ry);
            ctx.stroke();

            for (let x = 30; x < w - 30; x += 22) {
                const isLinked = (x - 30) / (w - 60) <= chainProgress;
                const ox = x;
                const oy = ry + (isLinked ? 0 : Math.sin(state.animationTime * 5 + x) * 5);
                
                const colorCode = (x % 44 === 0) ? '#38bdf8' : '#fb7185';
                const nodeGrad = ctx.createRadialGradient(ox, oy, 1, ox, oy, 4);
                nodeGrad.addColorStop(0, '#ffffff');
                nodeGrad.addColorStop(0.3, colorCode);
                nodeGrad.addColorStop(1, '#0f172a');
                
                ctx.fillStyle = nodeGrad;
                ctx.beginPath();
                ctx.arc(ox, oy, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.restore();
    } else {
        // [수정] 3단계 냉연신 완료 시에도, 당겨진 고도로 정렬된 사슬들이 롤러 랩핑 구동에 따라 계속하여 회전 통과하는 동적 미끄러짐을 구현
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fb7185';
        const chainY = [h/2 - 20, h/2, h/2 + 20];
        const speedFactor = state.progress > 0 ? (state.progress / 100) * 20 : 0;
        const xOffset = (state.animationTime * speedFactor) % 30;

        chainY.forEach(y => {
            ctx.beginPath();
            for (let x = 30; x < w - 30; x += 10) {
                const ox = x + xOffset;
                if (ox < w - 30) {
                    if (x === 30) ctx.moveTo(ox, y);
                    else ctx.lineTo(ox, y);
                }
            }
            ctx.stroke();
        });

        // 가로방향 Indigo 수소 결합 라인도 동적으로 사슬 이동을 따라가도록 렌더링
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([2, 3]);
        const drawLimit = 30 + (state.progress * (w - 60) / 100);
        for (let x = 45; x < drawLimit; x += 30) {
            const ox = x + xOffset;
            if (ox < w - 45) {
                ctx.beginPath();
                ctx.moveTo(ox, h/2 - 20); ctx.lineTo(ox, h/2);
                ctx.moveTo(ox + 15, h/2); ctx.lineTo(ox + 15, h/2 + 20);
                ctx.stroke();
            }
        }
        ctx.setLineDash([]);
    }
}

function drawPolyesterMicro(ctx, w, h, step) {
    if (step === 1) {
        if (state.polyTPAAdded) {
            const numUnits = 14;
            for (let i = 0; i < numUnits; i++) {
                const t = state.animationTime * 2.5 + i * 1.8;
                const mx = 35 + (i * 20) % (w - 70);
                const my = h/2 + Math.cos(t) * 16;
                
                const gradEG = ctx.createRadialGradient(mx, my + 6, 1, mx, my + 6, 4.5);
                gradEG.addColorStop(0, '#f3e8ff');
                gradEG.addColorStop(0.3, '#c084fc');
                gradEG.addColorStop(1, '#6b21a8');
                ctx.fillStyle = gradEG;
                ctx.beginPath(); ctx.arc(mx, my + 6, 4.5, 0, Math.PI*2); ctx.fill();

                const gradTPA = ctx.createRadialGradient(mx + 8, my - 6, 1, mx + 8, my - 6, 4.5);
                gradTPA.addColorStop(0, '#f3e8ff');
                gradTPA.addColorStop(0.3, '#a855f7');
                gradTPA.addColorStop(1, '#581c87');
                ctx.fillStyle = gradTPA;
                ctx.beginPath(); ctx.arc(mx + 8, my - 6, 4.5, 0, Math.PI*2); ctx.fill();
            }
        } else {
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('EG & TPA 모노머 투입 대기 중...', w/2, h/2 + 5);
        }
    } else if (step === 2) {
        ctx.save();
        const connRatio = state.progress / 100;
        ctx.lineWidth = 2.2;
        
        for (let row = 0; row < 3; row++) {
            const ry = 25 + row * 26;
            
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.beginPath();
            ctx.moveTo(30, ry);
            ctx.lineTo(w - 30, ry);
            ctx.stroke();

            ctx.strokeStyle = '#a855f7';
            ctx.beginPath();
            ctx.moveTo(30, ry);
            ctx.lineTo(30 + (w - 60) * connRatio, ry);
            ctx.stroke();

            for (let x = 30; x < w - 30; x += 22) {
                const isLinked = (x - 30) / (w - 60) <= connRatio;
                const ox = x;
                const oy = ry + (isLinked ? 0 : Math.sin(state.animationTime * 4.5 + x) * 5.5);
                
                const colorCode = (x % 44 === 0) ? '#c084fc' : '#a855f7';
                const nodeGrad = ctx.createRadialGradient(ox, oy, 1, ox, oy, 4);
                nodeGrad.addColorStop(0, '#ffffff');
                nodeGrad.addColorStop(0.3, colorCode);
                nodeGrad.addColorStop(1, '#3b0764');
                
                ctx.fillStyle = nodeGrad;
                ctx.beginPath();
                ctx.arc(ox, oy, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.restore();
    } else {
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = '#a855f7';
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            const y = 30 + i * 25;
            for (let x = 30; x < w - 30; x += 15) {
                if (x === 30) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
    }
}

// -------------------------------------------------------------
// MICROSCOPE DRAWING
// -------------------------------------------------------------
function drawMicroscope() {
    const ctx = microscopeCtx;
    const w = microscopeCanvas.width;
    const h = microscopeCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.scale(2, 2);
    const cw = w / 2;
    const ch = h / 2;

    const f = state.selectedFiber;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cw/2, 0); ctx.lineTo(cw/2, ch); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, ch/2); ctx.lineTo(cw, ch/2); ctx.stroke();

    if (f === 'cotton') {
        const drawBean3D = (cx, cy, scale) => {
            ctx.save();
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 10;
            
            const outerGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28*scale);
            outerGrad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
            outerGrad.addColorStop(0.8, 'rgba(3, 105, 161, 0.7)');
            outerGrad.addColorStop(1, 'rgba(56, 189, 248, 0.9)');
            
            ctx.fillStyle = outerGrad;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 4.5;
            
            ctx.beginPath();
            ctx.moveTo(cx - 20 * scale, cy - 10 * scale);
            ctx.bezierCurveTo(cx - 10 * scale, cy - 25 * scale, cx + 20 * scale, cy - 20 * scale, cx + 25 * scale, cy - 5 * scale);
            ctx.bezierCurveTo(cx + 30 * scale, cy + 10 * scale, cx + 10 * scale, cy + 25 * scale, cx - 10 * scale, cy + 15 * scale);
            ctx.bezierCurveTo(cx - 5 * scale, cy + 5 * scale, cx - 15 * scale, cy + 5 * scale, cx - 20 * scale, cy - 10 * scale);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#020617';
            ctx.beginPath();
            ctx.ellipse(cx + 2 * scale, cy + 2 * scale, 8 * scale, 4 * scale, Math.PI / 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
        };

        drawBean3D(cw/2, ch/2, 1.2);

    } else if (f === 'rayon') {
        ctx.save();
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 10;
        
        ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cw/2, ch/2, 30, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

    } else if (f === 'nylon') {
        ctx.save();
        ctx.shadowColor = '#fb7185';
        ctx.shadowBlur = 10;

        const outerGrad = ctx.createRadialGradient(cw/2, ch/2, 2, cw/2, ch/2, 30);
        outerGrad.addColorStop(0, 'rgba(251, 113, 133, 0.45)');
        outerGrad.addColorStop(0.8, 'rgba(159, 18, 57, 0.7)');
        outerGrad.addColorStop(1, '#fb7185');
        
        ctx.fillStyle = outerGrad;
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.arc(cw/2, ch/2, 30, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(251, 113, 133, 0.4)';
        for (let a = 0; a < Math.PI * 2; a += Math.PI/3) {
            const rx = cw/2 + Math.cos(a) * 15;
            const ry = ch/2 + Math.sin(a) * 15;
            ctx.beginPath();
            ctx.arc(rx, ry, 3.5, 0, Math.PI*2);
            ctx.fill();
        }
        ctx.restore();
    } else if (f === 'polyester') {
        ctx.save();
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 10;

        const outerGrad = ctx.createRadialGradient(cw/2, ch/2, 2, cw/2, ch/2, 28);
        outerGrad.addColorStop(0, 'rgba(192, 132, 252, 0.45)');
        outerGrad.addColorStop(0.8, 'rgba(107, 33, 168, 0.7)');
        outerGrad.addColorStop(1, '#a855f7');
        
        ctx.fillStyle = outerGrad;
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.arc(cw/2, ch/2, 28, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
}

window.onload = init;
