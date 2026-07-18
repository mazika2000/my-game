const casesData = [
    {
        id: 1,
        title: "قضية القاتل المجهول",
        description: "أحمد باشا قُتل على الشاطئ في فندق الساحل الشمالي، والأبواب مغلقة! من الفاعل؟",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=1"
    },
    {
        id: 2,
        title: "قضية تسريب الامتحان",
        description: "نسخة امتحان آخر العام تسربت قبل اللجنة بساعتين والمشتبه بهم من داخل الكنترول!",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=2"
    },
    {
        id: 3,
        title: "قضية سرقة الكاس",
        description: "اختفاء كأس البطولة الذهبي من خزنة النادي قبل يوم واحد من حفل التتويج الرسمي.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=3"
    },
    {
        id: 4,
        title: "قضية الهروب من السجن",
        description: "سجين خطير يختفي من زنزانته شديدة الحراسة دون كسر الأقفال أو فتح الأبواب.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=4"
    },
    {
        id: 5,
        title: "قضية قتل شرطي",
        description: "جريمة غامضة استهدفت محققاً كان يقترب من كشف شبكة سرية كبرى.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=5"
    },
    {
        id: 6,
        title: "قضية قطع الكهرباء",
        description: "انقطاع مفاجئ للتيار عن المدينة بالكامل يتزامن مع عملية اختراق لأجهزة الأمن.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=6"
    },
    {
        id: 7,
        title: "قضية النصب والاحتيال",
        description: "رجل أعمال غامض يختفي بمليارات المواطنين بعد إقناعهم بمشروع وهمي.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=7"
    },
    {
        id: 8,
        title: "قضية سرقة البنك",
        description: "إنذار الصامت يعلن اختراق الخزنة الرئيسية للبنك المركزي في منتصف الليل.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=8"
    },
    {
        id: 9,
        title: "قضية الطفل المخطوف",
        description: "اختفاء ابن أحد الأثرياء من حديقة المنزل، والفاعل ترك رسالة مشفرة يطلب فدية.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=9"
    },
    {
        id: 10,
        title: "قضية المركبة المسروقة",
        description: "سيارة نقل أموال مدرعة تختفي تماماً أثناء سيرها في طريق سريع ومراقب بالكاميرات.",
        image: "https://via.placeholder.com/80/1a1a1a/ffd700?text=10"
    }
];

for (let i = 11; i <= 20; i++) {
    casesData.push({
        id: i,
        title: `قضية لغز الذكاء رقم ${i}`,
        description: `هذه القضية رقم ${i} بنظام مختلف ومثير سيتم تخصيصه وتحديده لاحقاً كخيار منفصل.`,
        image: `https://via.placeholder.com/80/1a1a1a/ffd700?text=${i}`
    });
}

const allRolesPool = [
    { roleName: "المصور", isCriminal: true, desc: "احمد باشا كان مكلمك عشان تيجي تصور الحفلة من اولها لاخرها لكن التصوير معجبوش ومرضاش يديك فلوسك" },
    { roleName: "مدير الفندق", isCriminal: false, desc: "انت المسؤول عن كل حاجة في الفندق مسؤول عن الحجوزات ومسؤول عن الحسابات واحمد كان لاحظ ان في فلوس ناقصة من الخزنة فا طلب منك تجيب اوراق الحسابات عشان يراجعها ويشوف مين السبب" },
    { roleName: "المنقذ", isCriminal: false, desc: "انت كنت واقف علي الشاطئ وبتراقب الوضع في الشاطئ واحمد كان متخانق معاك قبل كدة عشان كان عايز يقلل مصاريف العمالة بعد الموسم" },
    { roleName: "الدي جي", isCriminal: false, desc: "انت الي كنت مسؤول عن المزيكا والاضائة طول السهرة واحمد كان مهددك بانو مش هيديك فلوسك وهيطردك بعد الحفلة بسبب الشكاوي الكتيرة الي عليك" },
    { roleName: "الطباخ", isCriminal: false, desc: "انت المسؤول عن الاكل الي كان بينزل للضيوف ومسؤول عن الطبخ واي حاجة تخص المطبخ واحمد اتخانق معاك لانك معملتش الاكل الي قالك عليه وخصملك شهر كامل" },
    { roleName: "حارس الفندق", isCriminal: false, desc: "انت المسؤول عن كل البوابات وانك تفتش اي حد وهوا داخل ومينفعش اي حد يدخل باي اداه ايا كان مين وكان مخلي راتبك اقل من كل الي موجودين وانتا كنت متعصب من كده" },
    { roleName: "مسؤول الكاميرات", isCriminal: false, desc: "انت المسؤول عن كل الكاميرات الي في الفندق وقاعد 24 ساعة علي الكاميرات ولكن اخر فترة احمد كان بيقلك انك فاشل وبتنام ونتا بتراقب وانو هيطرك لو شافك نايم تاني" },
    { roleName: "صديق احمد", isCriminal: false, desc: "انت كنت صاحب احمد من سنين طويلة لكن انت كنت واخد من احمد فلوس كتيرة واحمد كان عايزهم ونتا مكنش معاك فلوس واتخانق معاك هددك بانو هيحبسك" }
];

const evidencePool = [
    "في حد كان بيتكلم مع احمد علي جنب ناحية الشاطئ قبل ما يختفي بشوية وبس", 
    "لما لقوا احمد ميت عند الشاطئ لقو اداة حامية جداً واقعة جمبو علي الارض وكان مليانة دم", 
    "الشرطة لاحظت ان الكاميرات فصلت 5 دقائق وفي الوقت ده كان احمد اتقتل فيهم", 
    "الشرطة لقت ان ملفات الحسابات في اوراق اتاخدت منها ومش لاقينها خالص", 
    "الناس كانت مستغربة ان صديق احمد الي بقالو سنين كان متغير اوي بعد موت احمد وكان عايز يمشي بسرعه وكان خايف اوي", 
    "الناس كانت مستغربة ان الي كان بيصور حد تاني غير الي كان احمد مكلمو وكان بيصور مكانو حوالي 5 دقائق كدة" 
];

let selectedCase = "";
let selectedDifficultyLevel = "";
let playersCount = 3;
let players = []; 
let activePlayersForVoting = [];
let currentDistributeIndex = 0;
let currentVoterIndex = 0;
let temporarySelectedCandidate = null;
let currentRound = 1;

function openPaymentScreen() {
    document.getElementById('main-screen').style.display = 'none';
    document.getElementById('payment-screen').style.display = 'block';
}

function closePaymentScreen() {
    document.getElementById('payment-screen').style.display = 'none';
    document.getElementById('main-screen').style.display = 'block';
}

function displayCases() {
    const container = document.getElementById('cases-container');
    container.innerHTML = "";
    casesData.forEach(c => {
        const caseCard = document.createElement('div');
        caseCard.className = 'case-card';
        caseCard.onclick = () => openGameSettings(c.title);
        caseCard.innerHTML = `
            <img src="${c.image}" alt="${c.title}" class="case-image">
            <div class="case-info">
                <h2>${c.title}</h2>
                <p>${c.description}</p>
            </div>
        `;
        container.appendChild(caseCard);
    });
}

function openGameSettings(caseTitle) {
    selectedCase = caseTitle;
    document.getElementById('game-modal').style.display = 'flex';
    document.getElementById('modal-step-1').style.display = 'block';
    document.getElementById('modal-step-2').style.display = 'none';
    document.getElementById('modal-step-3').style.display = 'none';
}

function closeModal() {
    document.getElementById('game-modal').style.display = 'none';
}

function selectDifficulty(level) {
    selectedDifficultyLevel = level;
    document.getElementById('modal-step-1').style.display = 'none';
    document.getElementById('modal-step-2').style.display = 'block';
    validatePlayersCountLive();
}

function validatePlayersCountLive() {
    const val = parseInt(document.getElementById('players-count').value);
    const errMsg = document.getElementById('error-message');
    const nextBtn = document.getElementById('next-to-names-btn');
    
    if (val > 8) {
        errMsg.innerText = "الحد الأقصي هو 8 فقط";
        nextBtn.disabled = true;
    } else if (val < 3) {
        errMsg.innerText = "الحد الأدني هو 3 فقط";
        nextBtn.disabled = true;
    } else {
        errMsg.innerText = "";
        nextBtn.disabled = false;
    }
}

function confirmPlayersCount() {
    const inputCount = parseInt(document.getElementById('players-count').value);
    if (inputCount < 3 || inputCount > 8 || isNaN(inputCount)) return;
    
    playersCount = inputCount;
    const container = document.getElementById('players-inputs-container');
    container.innerHTML = "";
    
    for (let i = 1; i <= playersCount; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = `اسم اللاعب رقم ${i}`;
        input.id = `player-name-${i}`;
        container.appendChild(input);
    }
    document.getElementById('modal-step-2').style.display = 'none';
    document.getElementById('modal-step-3').style.display = 'block';
}

function startGameDataProcessing() {
    const inputNames = [];
    for (let i = 1; i <= playersCount; i++) {
        const name = document.getElementById(`player-name-${i}`).value.trim();
        if (name === "") {
            alert(`من فضلك أدخل اسم اللاعب رقم ${i}`);
            return;
        }
        inputNames.push(name);
    }
    
    closeModal();
    document.getElementById('main-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    
    document.getElementById('game-case-title').innerText = selectedCase;
    document.getElementById('story-text').innerHTML = `
        <strong>القصة:</strong><br>
        في حفلة كبيرة علي الساحل الشمالي في الفندق , كان في رجل مشهور احمد باشا كان اختفي فترة في وقت مهم بالنسبة ليه , ولما المزيكا هديت شوية دورو علية في الشاطئ ولقوة ميت علي الشاطئ وكانت بوابات الفندق مقفولة وكل الضيوف لسه جوا وكل واحد كان عندة حاجة يخبيها.<br><br>
        <strong>الضحية:</strong><br> أحمد باشا
    `;

    const criminalRole = allRolesPool.find(r => r.isCriminal);
    const innocentRoles = allRolesPool.filter(r => !r.isCriminal);
    
    const shuffledInnocents = innocentRoles.sort(() => 0.5 - Math.random());
    const selectedRoles = shuffledInnocents.slice(0, playersCount - 1);
    selectedRoles.push(criminalRole); 
    
    const finalRolesDistribution = selectedRoles.sort(() => 0.5 - Math.random());
    
    players = inputNames.map((name, index) => {
        return {
            name: name,
            roleName: finalRolesDistribution[index].roleName,
            isCriminal: finalRolesDistribution[index].isCriminal,
            desc: finalRolesDistribution[index].desc,
            isOut: false,
            votesReceived: 0
        };
    });
    
    currentRound = 1;
}

function startRolesDistribution() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('role-screen').style.display = 'flex';
    currentDistributeIndex = 0;
    setupPassPhoneScreen();
}

function setupPassPhoneScreen() {
    document.getElementById('pass-phone-view').style.display = 'block';
    document.getElementById('show-role-view').style.display = 'none';
    document.getElementById('next-player-name').innerText = players[currentDistributeIndex].name;
}

function showPlayerRole() {
    document.getElementById('pass-phone-view').style.display = 'none';
    document.getElementById('show-role-view').style.display = 'block';
    
    const p = players[currentDistributeIndex];
    const statusBox = document.getElementById('role-status-box');
    
    if (p.isCriminal) {
        statusBox.innerText = "مجرم";
        statusBox.className = "status-box bg-red";
    } else {
        statusBox.innerText = "برئ";
        statusBox.className = "status-box bg-green";
    }
    
    document.getElementById('role-title').innerText = p.roleName;
    document.getElementById('role-description').innerText = p.desc;
}

function nextPlayerRole() {
    currentDistributeIndex++;
    if (currentDistributeIndex < players.length) {
        setupPassPhoneScreen();
    } else {
        document.getElementById('role-screen').style.display = 'none';
        startInvestigationTimer();
    }
}

function startInvestigationTimer() {
    document.getElementById('timer-screen').style.display = 'block';
    
    const aliveCount = players.filter(p => !p.isOut).length;
    let totalDuration = (aliveCount === 3 && currentRound >= 5) ? 60 : 120; 
    let timeRemaining = totalDuration;
    
    const timerDisplay = document.getElementById('countdown-timer');
    const progressBar = document.getElementById('timer-progress');
    
    timerDisplay.innerText = timeRemaining;
    progressBar.style.strokeDashoffset = 0;
    
    let hintIndex = currentRound - 1;
    if (hintIndex >= evidencePool.length) hintIndex = evidencePool.length - 1;
    let activeHint = evidencePool[hintIndex];
    
    if (activeHint.includes("مسؤول الكاميرات") || activeHint.includes("الكاميرات فصلت")) {
        const camOfficer = players.find(p => p.roleName === "مسؤول الكاميرات");
        if (camOfficer && camOfficer.isOut) {
            activeHint = "الشرطة لاحظت وجود آثار أقدام غريبة ومجهولة تقترب من مكان الضحية واختفت فجأة.";
        }
    }
    if (activeHint.includes("صديق احمد")) {
        const friend = players.find(p => p.roleName === "صديق احمد");
        if (friend && friend.isOut) {
            activeHint = "الشرطة عثرت على مناديل ورقية بها بقايا قهوة وتناثرت في موقع الجريمة بشكل مريب.";
        }
    }
    document.getElementById('investigation-hint').innerText = activeHint;
    
    const interval = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = timeRemaining;
        
        const offset = 283 - (283 * timeRemaining) / totalDuration;
        progressBar.style.strokeDashoffset = offset;
        
        if (timeRemaining <= 0) {
            clearInterval(interval);
            document.getElementById('timer-screen').style.display = 'none';
            startVotingProcess();
        }
    }, 1000);
}

function startVotingProcess() {
    document.getElementById('voting-screen').style.display = 'flex';
    activePlayersForVoting = players.filter(p => !p.isOut);
    players.forEach(p => p.votesReceived = 0);
    currentVoterIndex = 0;
    setupNextVoterView();
}

function setupNextVoterView() {
    document.getElementById('voting-options-view').style.display = 'none';
    document.getElementById('start-vote-btn').style.display = 'inline-block';
    document.getElementById('voter-name').innerText = activePlayersForVoting[currentVoterIndex].name;
    temporarySelectedCandidate = null;
}

function showVotingOptions() {
    document.getElementById('start-vote-btn').style.display = 'none';
    document.getElementById('voting-options-view').style.display = 'block';
    
    const container = document.getElementById('candidates-container');
    container.innerHTML = "";
    
    const currentVoter = activePlayersForVoting[currentVoterIndex];
    
    activePlayersForVoting.forEach(p => {
        if (p.name !== currentVoter.name) {
            const card = document.createElement('div');
            card.className = 'candidate-card';
            card.onclick = () => selectCandidateCard(card, p);
            
            card.innerHTML = `
                <div class="avatar-circle">
                    ${p.name.substring(0, 5)}
                </div>
                <div class="candidate-info">
                    <strong style="color: #fff;">${p.name}</strong><br>
                    <span style="font-size: 0.8rem; color: #ffd700;">دور: ${p.roleName}</span>
                </div>
            `;
            container.appendChild(card);
        }
    });
}

function selectCandidateCard(cardElement, playerObject) {
    const cards = document.querySelectorAll('.candidate-card');
    cards.forEach(c => c.classList.remove('selected'));
    cardElement.classList.add('selected');
    temporarySelectedCandidate = playerObject;
}

function confirmVote() {
    if (!temporarySelectedCandidate) {
        alert("من فضلك اختر شخصاً واحداً لتأكيد تصويتك!");
        return;
    }
    
    const target = players.find(p => p.name === temporarySelectedCandidate.name);
    if (target) target.votesReceived++;
    
    currentVoterIndex++;
    if (currentVoterIndex < activePlayersForVoting.length) {
        setupNextVoterView();
    } else {
        document.getElementById('voting-screen').style.display = 'none';
        document.getElementById('result-screen').style.display = 'flex';
        document.getElementById('result-details').style.display = 'none';
    }
}

function revealFinalResults() {
    document.getElementById('result-details').style.display = 'block';
    
    let maxVotes = -1;
    let votedOutPlayer = null;
    
    activePlayersForVoting.forEach(p => {
        if (p.votesReceived > maxVotes) {
            maxVotes = p.votesReceived;
            votedOutPlayer = p;
        }
    });
    
    const outcomeTitle = document.getElementById('result-outcome-title');
    const textStory = document.getElementById('result-text-story');
    
    if (votedOutPlayer && votedOutPlayer.isCriminal) {
        outcomeTitle.innerText = "القاتل هو المصور";
        outcomeTitle.style.color = "#4caf50";
        textStory.innerText = "المصور كان تعبان جدا في التصوير ده كان عمل كل الي يقدر عليه عشان يطلع نتيجة كويسة لكن في الاخر معجبش احمد فا هو اتعصب عليه وبالتالي راح جاب سكينة من المطبخ من غير ما حد ياخد بالة وبعدها رمي السكينة علي الارض عشان يخلي اتنين يقعو في الشك وهما الطباخ والحارس وكان فصل الكاميرات عشان يخلي الشك يروح لمسؤول الكاميرات وبرضو كان جايب الشك لمعظم الي موجودين بسبب الخلافات الي بينهم وبين الضحية احمد وده خلي كلو يشك في بعضو لكن في الاخر اتضح ان القاتل هو المصور.";
    } else {
        votedOutPlayer.isOut = true; 
        const remainingAlive = players.filter(p => !p.isOut).length;
        
        if (remainingAlive <= 2) {
            outcomeTitle.innerText = "المجرم هو الفائز في هذه الجولة";
            outcomeTitle.style.color = "#ff3333";
            textStory.innerText = "كان المجرم مخطط لكل حاجة وجاهز لاي سؤال وفعلا نجح انو يبعد كل الشكوك عن حوالية ولبس القضية لناس ابرياء ونجح هوا في الهروب.";
        } else {
            outcomeTitle.innerText = `تم استبعاد ${votedOutPlayer.name} (بريء)`;
            outcomeTitle.style.color = "#ffd700";
            
            currentRound++; 
            
            textStory.innerHTML = `
                هذا الشخص طلع برئ ومش مجرم، وهذا دليل كمان وصلنا ليه وجاري استكمال التحقيق بين المحققين الـ ${remainingAlive} المتبقيين.<br><br>
                <button class="btn-green" style="width:100%;" onclick="continueToNextRound()">تابع الدليل التالي</button>
            `;
        }
    }
}

function continueToNextRound() {
    document.getElementById('result-screen').style.display = 'none';
    startInvestigationTimer();
}

function goToMainScreen() {
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('main-screen').style.display = 'block';
}

window.onload = displayCases;