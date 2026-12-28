 

        function switchView(viewId) {

            document.querySelectorAll('.page-container').forEach(page => page.classList.remove('active-page'));

            document.getElementById(viewId).classList.add('active-page');

          window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewId === 'view-quiz') {
        startQuizTimer();
    } else {
        stopQuizTimer();
    }
}

        function enterPlatform(mode) {

            document.getElementById('bg-overlay').classList.add('dark-mode');

            switchView('view-home');

            const studyCard = document.getElementById('card-study');

            const examCards = document.querySelectorAll('.card-exam');

            const subtitle = document.getElementById('dashboard-subtitle');



            if (mode === 'learn') {

                subtitle.innerText = "Learning Mode Active";

                studyCard.style.display = 'flex';

                examCards.forEach(card => card.style.display = 'none');

            } else if (mode === 'battle') {

                subtitle.innerText = "Battle Mode Active";

                studyCard.style.display = 'none';

                examCards.forEach(card => card.style.display = 'flex');

            }

        }



        function goHome() {

            document.getElementById('bg-overlay').classList.remove('dark-mode');

            switchView('view-landing');

        }



        function toggleAccordion(header) {

            const item = header.parentElement;

            const allItems = document.querySelectorAll('.accordion-item');

            allItems.forEach(i => { if (i !== item) i.classList.remove('active'); });

            item.classList.toggle('active');

        }



        const midtermQuestions = [{ q: "اكتب السؤال الأول للميدتيرم هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 0, exp: "الشرح هنا" }];

        const lastYearQuestions = [{ q: "اكتب سؤال العام الماضي هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 2, exp: "الشرح هنا" }];

        const generalQuestions = [{ q: "اكتب سؤال الكويز العام هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 1, exp: "الشرح هنا" }];

        const comprehensiveQuestions = [{ q: "اكتب سؤال الاختبار الشامل هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 3, exp: "الشرح هنا" }];



        let activeQuiz = [];

        let currentIndex = 0;

        let correctAnswers = 0;

        let wrongAnswers = 0;

        let hasAnswered = false;



        function startQuiz(type) {

            if (type === 'midterm') { activeQuiz = midtermQuestions; document.getElementById('quiz-title').innerText = "الميدتيرم"; }

            else if (type === 'lastYear') { activeQuiz = lastYearQuestions; document.getElementById('quiz-title').innerText = "العام الماضي"; }

            else if (type === 'general') { activeQuiz = generalQuestions; document.getElementById('quiz-title').innerText = "بنك الكويز"; }

            

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            switchView('view-quiz');

            renderQuestion();

        }



        function startComprehensiveQuiz() {

            activeQuiz = comprehensiveQuestions; 

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            document.getElementById('quiz-title').innerText = "الاختبار الشامل";

            switchView('view-quiz'); 

            renderQuestion(); 

        }



        function renderQuestion() {

            hasAnswered = false;

            document.getElementById('btn-next').style.display = 'none';

            document.getElementById('explanation-box').style.display = 'none';

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            document.getElementById('val-remain').innerText = activeQuiz.length - currentIndex;

            

            let progress = (currentIndex / activeQuiz.length) * 100;

            document.getElementById('progress-bar').style.width = progress + '%';



            let currentQ = activeQuiz[currentIndex];

            if(!currentQ) return; 

            document.getElementById('question-text').innerText = `${currentIndex + 1}. ${currentQ.q}`;

const caseBtn = document.getElementById('btn-show-case');
if (currentQ.img) {
    caseBtn.style.display = 'inline-flex';
    caseBtn.innerHTML = `<i class="fa-regular fa-image"></i> ${currentQ.imgLabel || 'عرض جدول / رأس المسألة'}`;
} else {
    caseBtn.style.display = 'none';
}

    
           

            let container = document.getElementById('options-container');

            container.innerHTML = '';

            

            currentQ.c.forEach((choice, index) => {

                let btn = document.createElement('button');

                btn.className = 'option-btn';

                btn.innerText = choice;

                btn.onclick = () => checkAnswer(index, btn);

                container.appendChild(btn);

            });

        }



        function checkAnswer(selectedIndex, clickedBtn) {

            if (hasAnswered) return;

            hasAnswered = true;

            let currentQ = activeQuiz[currentIndex];

            let buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);



            if (selectedIndex === currentQ.a) {

                clickedBtn.classList.add('correct-ans'); 

                correctAnswers++;

            } else {

                clickedBtn.classList.add('wrong-ans'); 

                buttons[currentQ.a].classList.add('correct-ans'); 

                wrongAnswers++;

            }

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            

            let expBox = document.getElementById('explanation-box');

            expBox.innerHTML = `<strong>إضاءة:</strong> ${currentQ.exp || "الإجابة الصحيحة مظللة بالأخضر"}`;

            expBox.style.display = 'block';

            

            document.getElementById('btn-next').style.display = 'block';

        }



        function processNext() {

            currentIndex++;

            if (currentIndex < activeQuiz.length) { 

                renderQuestion(); 

            } else {

                document.getElementById('progress-bar').style.width = '100%';

                switchView('view-score');

                

                let percentage = Math.round((correctAnswers / activeQuiz.length) * 100) || 0;

                document.getElementById('score-value').innerText = percentage + '%';

               document.getElementById('score-fraction').innerText = `${correctAnswers} إجابات صحيحة من أصل ${activeQuiz.length} | الوقت المستغرق: ${getElapsedTimeText()}`;

                document.getElementById('score-circle').style.background = `conic-gradient(var(--neon-cyan) ${percentage}%, transparent 0%)`;

                

                if(percentage >= 50) fireConfetti(); 

            }

        }



        function fireConfetti() {

            var duration = 3000; 

            var end = Date.now() + duration;

            (function frame() {

                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                if (Date.now() < end) requestAnimationFrame(frame);

            }());
         

        }


function openCaseModal() {
    const currentQ = activeQuiz[currentIndex];
    if (!currentQ || !currentQ.img) return;

    const modal = document.getElementById('case-modal');
    const title = document.getElementById('case-modal-title');
    const body = document.getElementById('case-modal-images');

    title.innerText = currentQ.imgLabel || 'معطيات / رأس المسألة';
    body.innerHTML = '';

    // يدعم صورة واحدة (نص) أو أكتر من صورة (مصفوفة)
    const images = Array.isArray(currentQ.img) ? currentQ.img : [currentQ.img];
    images.forEach(src => {
        const imgEl = document.createElement('img');
        imgEl.src = src;
        imgEl.alt = currentQ.imgLabel || 'رأس المسألة';
        imgEl.onerror = () => {
            const err = document.createElement('p');
            err.style.cssText = 'color:#ff2a75; text-align:center; font-weight:700; padding:12px;';
            err.innerText = `الصورة مش لاقياها: ${src} — اتأكد من الاسم والامتداد والحروف (كابيتال/سمول).`;
            imgEl.replaceWith(err);
        };
        body.appendChild(imgEl);
    });

    modal.classList.add('open');
}

function closeCaseModal(event) {
    const modal = document.getElementById('case-modal');
    if (!event || event.target === modal) {
        modal.classList.remove('open');
    }
}

// قفل النافذة بزرار Escape على اللابتوب
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseModal();
});
const QUIZ_DURATION_SECONDS = 2 * 60 * 60; // ساعتين (7200 ثانية)
let quizTimerInterval = null;
let timerRemainingSeconds = QUIZ_DURATION_SECONDS;
let timerEndTime = null;
let isTimerPaused = false;

function formatTime(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return [hrs, mins, secs].map(n => String(n).padStart(2, '0')).join(':');
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('quiz-timer');
    const barEl = document.getElementById('quiz-timer-bar');
    const toggleBtn = document.getElementById('btn-timer-toggle');
    if (!timerEl || !barEl) return;

    timerEl.innerText = timerRemainingSeconds > 0 ? formatTime(timerRemainingSeconds) : 'انتهى الوقت!';

    barEl.classList.remove('timer-warning', 'timer-danger');
    if (timerRemainingSeconds <= 120) {
        barEl.classList.add('timer-danger');
    } else if (timerRemainingSeconds <= 600) {
        barEl.classList.add('timer-warning');
    }

    if (toggleBtn) {
        toggleBtn.innerHTML = isTimerPaused
            ? '<i class="fa-solid fa-play"></i>'
            : '<i class="fa-solid fa-pause"></i>';
    }
}

function runTimerTick() {
    if (!timerEndTime) return;
    timerRemainingSeconds = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
    updateTimerDisplay();

    if (timerRemainingSeconds <= 0) {
        clearInterval(quizTimerInterval);
        quizTimerInterval = null;
    }
}

function startQuizTimer() {
    stopQuizTimer();
    timerRemainingSeconds = QUIZ_DURATION_SECONDS;
    isTimerPaused = false;
    timerEndTime = Date.now() + timerRemainingSeconds * 1000;
    updateTimerDisplay();
    quizTimerInterval = setInterval(runTimerTick, 500);
}

function stopQuizTimer() {
    if (quizTimerInterval) {
        clearInterval(quizTimerInterval);
        quizTimerInterval = null;
    }
    if (!isTimerPaused && timerEndTime) {
        timerRemainingSeconds = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
    }
    timerEndTime = null;
}

function toggleQuizTimer() {
    if (timerRemainingSeconds <= 0) return;

    if (isTimerPaused) {
        isTimerPaused = false;
        timerEndTime = Date.now() + timerRemainingSeconds * 1000;
        quizTimerInterval = setInterval(runTimerTick, 500);
    } else {
        timerRemainingSeconds = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
        isTimerPaused = true;
        clearInterval(quizTimerInterval);
        quizTimerInterval = null;
    }
    updateTimerDisplay();
}

function getElapsedTimeText() {
    const elapsed = Math.max(0, QUIZ_DURATION_SECONDS - timerRemainingSeconds);
    return formatTime(elapsed);
}
    
