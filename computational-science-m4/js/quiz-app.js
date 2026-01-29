// Quiz Application Logic
document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('quiz-start');
    const gameScreen = document.getElementById('quiz-game');
    const resultScreen = document.getElementById('quiz-result');

    const chapterSelect = document.getElementById('chapter-select');
    const startBtn = document.getElementById('start-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const currentQSpan = document.getElementById('current-q');
    const totalQSpan = document.getElementById('total-q');

    const finalScoreSpan = document.getElementById('final-score');
    const finalTotalSpan = document.getElementById('final-total');
    const feedbackText = document.getElementById('feedback-text');

    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let userAnswers = []; // Store user answers to potentially show review later

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', prevQuestion); // Option to go back? usually quizzes don't allow back to change answer easily, but let's see. 
    // Actually, simple quiz usually moves forward. Let's keep it simple: Select answer -> Enable Next. 

    function startQuiz() {
        const selectedChapter = chapterSelect.value;
        currentQuestions = [];

        if (selectedChapter === 'all') {
            // Combine all chapters
            for (let ch in quizData) {
                currentQuestions = currentQuestions.concat(quizData[ch]);
            }
            // Shuffle for 'all' mode? Optional. Let's keep it ordered or shuffle. Shuffle is better for 'all'.
            shuffleArray(currentQuestions);
        } else {
            currentQuestions = [...quizData[selectedChapter]];
        }

        if (currentQuestions.length === 0) {
            alert('ไม่พบข้อสอบในบทที่เลือก');
            return;
        }

        score = 0;
        currentQuestionIndex = 0;
        userAnswers = new Array(currentQuestions.length).fill(null);

        startScreen.style.display = 'none';
        gameScreen.style.display = 'block';

        totalQSpan.textContent = currentQuestions.length;
        loadQuestion();
    }

    function loadQuestion() {
        const q = currentQuestions[currentQuestionIndex];
        currentQSpan.textContent = currentQuestionIndex + 1;
        questionText.textContent = q.question;

        optionsContainer.innerHTML = '';

        q.options.forEach((opt, index) => {
            const btn = document.createElement('div');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => selectOption(index, btn);
            if (userAnswers[currentQuestionIndex] === index) {
                btn.classList.add('selected');
            }
            optionsContainer.appendChild(btn);
        });

        // Update buttons
        prevBtn.disabled = currentQuestionIndex === 0;
        if (currentQuestionIndex === currentQuestions.length - 1) {
            nextBtn.textContent = 'ส่งคำตอบ';
        } else {
            nextBtn.textContent = 'ถัดไป';
        }
    }

    function selectOption(index, btn) {
        // Clear previous selection visually
        const allOpts = optionsContainer.children;
        for (let o of allOpts) {
            o.classList.remove('selected');
        }

        // Select new
        btn.classList.add('selected');
        userAnswers[currentQuestionIndex] = index;
    }

    function nextQuestion() {
        if (userAnswers[currentQuestionIndex] === null) {
            alert('กรุณาเลือกคำตอบก่อนไปข้อถัดไป');
            return;
        }

        if (currentQuestionIndex < currentQuestions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        } else {
            finishQuiz();
        }
    }

    function prevQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    }

    function finishQuiz() {
        // Calculate score
        score = 0;
        currentQuestions.forEach((q, i) => {
            if (userAnswers[i] === q.answer) {
                score++;
            }
        });

        gameScreen.style.display = 'none';
        resultScreen.style.display = 'block';

        finalScoreSpan.textContent = score;
        finalTotalSpan.textContent = currentQuestions.length;

        const percentage = (score / currentQuestions.length) * 100;
        if (percentage >= 80) {
            feedbackText.textContent = "สุดยอดมาก! คุณเก่งจริงๆ";
            feedbackText.style.color = "#2ecc71";
        } else if (percentage >= 50) {
            feedbackText.textContent = "ทำได้ดี! ทบทวนอีกนิดรับรองเป๊ะแน่";
            feedbackText.style.color = "#f1c40f";
        } else {
            feedbackText.textContent = "พยายามอีกนิดนะ กลับไปทบทวนบทเรียนแล้วมาลองใหม่";
            feedbackText.style.color = "#e74c3c";
        }
    }

    // Utility to shuffle array
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
});
