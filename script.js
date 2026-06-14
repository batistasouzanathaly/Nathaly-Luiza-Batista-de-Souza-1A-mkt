// 1. Menu Mobile Toggle
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-xmark');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// 2. Animação de Scroll (Fade Up)
const observerOptions = {
    threshold: 0.15 // Ativa quando 15% do elemento estiver visível
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Para animar apenas uma vez
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// 3. Contador de Números (Estatísticas)
const counters = document.querySelectorAll('.counter');
let hasCounted = false;

const countObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasCounted) {
        hasCounted = true;
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 segundos
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }
}, { threshold: 0.5 });

if(document.getElementById('stats-counter')) {
    countObserver.observe(document.getElementById('stats-counter'));
}

// 4. Lógica do Quiz
let currentScore = 0;
const totalQuestions = 3;
let answeredQuestions = new Set();

function checkAnswer(btn, isCorrect, questionId) {
    // Prevenir múltiplos cliques na mesma questão
    if (answeredQuestions.has(questionId)) return;
    answeredQuestions.add(questionId);

    const parent = btn.closest('.options-grid');
    const buttons = parent.querySelectorAll('.option-btn');

    // Estilizar botões
    buttons.forEach(b => {
        b.style.cursor = 'default';
        if (b === btn && isCorrect) {
            b.classList.add('correct');
            currentScore++;
        } else if (b === btn && !isCorrect) {
            b.classList.add('wrong');
            // Mostrar a correta automaticamente
            const correctBtn = Array.from(buttons).find(button => 
                button.getAttribute('onclick').includes('true')
            );
            if(correctBtn) correctBtn.classList.add('correct');
        }
    });

    // Avançar para a próxima pergunta após delay
    setTimeout(() => {
        const currentBox = document.getElementById(questionId);
        const nextBox = currentBox.nextElementSibling;
        
        if (nextBox && nextBox.classList.contains('question-box')) {
            currentBox.classList.remove('active');
            nextBox.classList.add('active');
        } else {
            // Fim do quiz
            currentBox.classList.remove('active');
            showResult();
        }
    }, 1500);
}

function showResult() {
    const resultSection = document.getElementById('quiz-result');
    const scoreVal = document.getElementById('score-val');
    const feedbackMsg = document.getElementById('feedback-msg');

    scoreVal.innerText = currentScore;
    resultSection.style.display = 'block';

    if (currentScore === totalQuestions) {
        feedbackMsg.innerText = "Parabéns! Você é um expert em AgroTech!";
        feedbackMsg.style.color = "var(--secondary-color)";
    } else if (currentScore >= totalQuestions / 2) {
        feedbackMsg.innerText = "Muito bem! Você conhece bastante sobre o tema.";
        feedbackMsg.style.color = "#f57f17";
    } else {
        feedbackMsg.innerText = "Continue estudando! O campo está evoluindo rápido.";
        feedbackMsg.style.color = "#d32f2f";
    }
}

function restartQuiz() {
    currentScore = 0;
    answeredQuestions.clear();
    document.getElementById('quiz-result').style.display = 'none';
    
    // Resetar estilos das questões
    document.querySelectorAll('.question-box').forEach((box, index) => {
        box.classList.remove('active');
        const buttons = box.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.classList.remove('correct', 'wrong');
            btn.style.cursor = 'pointer';
        });
    });

    // Reativar a primeira
    document.getElementById('q1').classList.add('active');
}