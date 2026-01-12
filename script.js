// Function to handle Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

const hiddenElements = document.querySelectorAll('.fade-in');
hiddenElements.forEach((el) => observer.observe(el));

// --- High Intensity BUT Slow Motion Sparks ---
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 150; 

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 15 + 8; 
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        const duration = Math.random() * 15 + 10; 
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;

        particlesContainer.appendChild(particle);
    }
}
createParticles();
console.log("Big Size Particles Loaded!");

// --- MODAL / POPUP LOGIC ---

// Get Modals
const admissionModal = document.getElementById('admissionModal');
const successModal = document.getElementById('successModal');

// Course Modals
const grammarModal = document.getElementById('grammarModal');
const vocabModal = document.getElementById('vocabModal');
const pronunModal = document.getElementById('pronunModal');
const writingModal = document.getElementById('writingModal');

// Activity Modals (Images)
const talkModal = document.getElementById('talkModal');
const debateModal = document.getElementById('debateModal');
const stageModal = document.getElementById('stageModal');

// Get Buttons
const admissionBtns = document.querySelectorAll('.open-modal-btn, .btn-primary');

const btnGrammar = document.getElementById('btnGrammar');
const btnVocab = document.getElementById('btnVocab');
const btnPronun = document.getElementById('btnPronun');
const btnWriting = document.getElementById('btnWriting');

// Activity Buttons
const btnTalk = document.getElementById('btnTalk');
const btnDebate = document.getElementById('btnDebate');
const btnStage = document.getElementById('btnStage');

// Close Buttons
const closeAdmission = document.getElementById('closeAdmission');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');
const closeCourseModals = document.querySelectorAll('.close-course-modal');

// --- 1. Open Admission Form ---
admissionBtns.forEach(btn => {
    if(btn.textContent.includes("Join") || btn.textContent.includes("Admission")) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            admissionModal.style.display = 'flex';
        });
    }
});

// --- 2. Open Course Modals ---
if(btnGrammar) btnGrammar.addEventListener('click', () => { grammarModal.style.display = 'flex'; });
if(btnVocab) btnVocab.addEventListener('click', () => { vocabModal.style.display = 'flex'; });
if(btnPronun) btnPronun.addEventListener('click', () => { pronunModal.style.display = 'flex'; });
if(btnWriting) btnWriting.addEventListener('click', () => { writingModal.style.display = 'flex'; });

// --- 3. Open Activity Modals (IMAGES) ---
if(btnTalk) btnTalk.addEventListener('click', () => { talkModal.style.display = 'flex'; });
if(btnDebate) btnDebate.addEventListener('click', () => { debateModal.style.display = 'flex'; });
if(btnStage) btnStage.addEventListener('click', () => { stageModal.style.display = 'flex'; });


// --- 4. Close Logic ---
closeAdmission.addEventListener('click', () => { admissionModal.style.display = 'none'; });
closeSuccessBtn.addEventListener('click', () => { successModal.style.display = 'none'; });

// Close Course/Activity Modals (using class loop)
closeCourseModals.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').style.display = 'none';
    });
});

// Close when clicking outside ANY modal
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// --- Form Submit Logic ---
const admissionForm = document.getElementById('admissionForm');
admissionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    admissionModal.style.display = 'none';
    successModal.style.display = 'flex';
    admissionForm.reset();
});

// --- VIDEO POPUP LOGIC ---

function openVideo() {
    const videoModal = document.getElementById('videoModal');
    const myVideo = document.getElementById('myVideo');
    videoModal.style.display = 'flex';
    myVideo.play(); // Auto play karega
}

function closeVideo() {
    const videoModal = document.getElementById('videoModal');
    const myVideo = document.getElementById('myVideo');
    videoModal.style.display = 'none';
    myVideo.pause(); // Video rook dega
    myVideo.currentTime = 0; // Video shuru se reset karega
}

// Agar user video ke bahar (background pe) click kare to bhi band ho jaye
window.addEventListener('click', (e) => {
    const videoModal = document.getElementById('videoModal');
    if (e.target === videoModal) {
        closeVideo();
    }
});