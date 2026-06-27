document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginSection = document.getElementById('login-section');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username-input');
    const displayUsername = document.getElementById('display-username');
    const welcomeMessage = document.getElementById('welcome-message');
    const logoutBtn = document.getElementById('logout-btn');

    const sidebar = document.querySelector('.sidebar');
    const openSidebarBtn = document.getElementById('open-sidebar');
    const closeSidebarBtn = document.getElementById('close-sidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const views = document.querySelectorAll('.view');

    const searchModal = document.getElementById('search-modal');
    const openSearchBtn = document.getElementById('open-search-modal');
    const closeSearchBtn = document.getElementById('close-search-modal');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // Global State
    let currentUser = localStorage.getItem('topmath_user');
    let userProgress = JSON.parse(localStorage.getItem('topmath_progress')) || {};
    let currentLessonData = null;

    // Initialize App
    function init() {
        if (currentUser) {
            loginSection.classList.add('hidden');
            appContainer.classList.remove('hidden');
            displayUsername.textContent = currentUser;
            welcomeMessage.innerHTML = `Bienvenue, ${currentUser} ! 👋`;
            renderAllContent();
            updateOverallProgress();
            handleRouting();
        } else {
            loginSection.classList.remove('hidden');
            appContainer.classList.add('hidden');
        }
    }

    // Login Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = usernameInput.value.trim();
        if (name) {
            currentUser = name;
            localStorage.setItem('topmath_user', name);
            if (!localStorage.getItem('topmath_progress')) {
                localStorage.setItem('topmath_progress', JSON.stringify({}));
            }
            init();
        }
    });

    // Logout Logic
    logoutBtn.addEventListener('click', () => {
        if(confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
            localStorage.removeItem('topmath_user');
            currentUser = null;
            window.location.hash = '';
            init();
        }
    });

    // SPA Routing Logic
    function handleRouting() {
        let hash = window.location.hash.substring(1) || 'dashboard';
        let viewName = hash.split('?')[0];

        // Update active view
        views.forEach(view => {
            if (view.id === `view-${viewName}`) {
                view.classList.add('active-view');
            } else {
                view.classList.remove('active-view');
            }
        });

        // Update active nav link
        navLinks.forEach(link => {
            if (link.dataset.view === viewName) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Handle Lesson Detail View Data Loading
        if (viewName === 'lesson-detail') {
            const params = new URLSearchParams(hash.split('?')[1]);
            const lessonId = params.get('id');
            if (lessonId) {
                loadLessonDetail(lessonId);
            } else {
                window.location.hash = '#dashboard';
            }
        }

        // Close sidebar on mobile after clicking
        sidebar.classList.remove('open');
    }

    window.addEventListener('hashchange', handleRouting);

    // Sidebar Toggle (Mobile)
    openSidebarBtn.addEventListener('click', () => sidebar.classList.add('open'));
    closeSidebarBtn.addEventListener('click', () => sidebar.classList.remove('open'));

    // Progress Logic
    window.toggleProgress = function(id) {
        userProgress[id] = !userProgress[id];
        localStorage.setItem('topmath_progress', JSON.stringify(userProgress));
        updateOverallProgress();
        // Re-render visual state in lists
        const itemLis = document.querySelectorAll(`li[data-id="${id}"]`);
        itemLis.forEach(itemLi => {
            if (userProgress[id]) {
                itemLi.classList.add('item-completed');
                const cb = itemLi.querySelector('input[type="checkbox"]');
                if(cb) cb.checked = true;
            } else {
                itemLi.classList.remove('item-completed');
                const cb = itemLi.querySelector('input[type="checkbox"]');
                if(cb) cb.checked = false;
            }
        });
    }

    window.toggleCurrentLessonProgress = function() {
        if(currentLessonData) {
            window.toggleProgress(currentLessonData.id);
        }
    }

    function updateOverallProgress() {
        const allLessons = [...appData.subjects.math.lessons, ...appData.subjects.physics.lessons];
        const total = allLessons.length;
        let completed = 0;
        
        allLessons.forEach(lesson => {
            if (userProgress[lesson.id]) completed++;
        });

        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        
        document.getElementById('overall-progress-text').textContent = `${percentage}%`;
        document.getElementById('overall-progress-bar').style.width = `${percentage}%`;
    }

    // Render Content Functions
    function renderLessonsList(subjectKey, listId, isMath) {
        const list = document.getElementById(listId);
        list.innerHTML = '';
        const iconColorClass = isMath ? 'text-gradient-math' : 'text-gradient-physics';
        
        appData.subjects[subjectKey].lessons.forEach(lesson => {
            const isCompleted = userProgress[lesson.id];
            const li = document.createElement('li');
            li.className = `list-item ${isCompleted ? 'item-completed' : ''}`;
            li.dataset.id = lesson.id;
            
            li.innerHTML = `
                <div class="item-info" style="cursor:pointer; flex:1;" onclick="window.location.hash='#lesson-detail?id=${lesson.id}'">
                    <div class="item-icon"><i class="fa-solid fa-book ${iconColorClass}"></i></div>
                    <div>
                        <div class="item-title">${lesson.title}</div>
                        <div class="item-meta">Cliquer pour voir le cours, exercices et QCM</div>
                    </div>
                </div>
                <label class="custom-checkbox" onclick="event.stopPropagation();">
                    <input type="checkbox" onchange="toggleProgress('${lesson.id}')" ${isCompleted ? 'checked' : ''}>
                    <div class="checkmark"><i class="fa-solid fa-check"></i></div>
                    <span class="text-light" style="font-size:0.9rem; margin-left:8px;">Terminé</span>
                </label>
            `;
            list.appendChild(li);
        });
    }

    function renderAllContent() {
        renderLessonsList('math', 'math-lessons-list', true);
        renderLessonsList('physics', 'physics-lessons-list', false);
    }

    // Lesson Detail View Logic
    function getLessonById(id) {
        const mathLesson = appData.subjects.math.lessons.find(l => l.id === id);
        if (mathLesson) return { ...mathLesson, subject: 'math' };
        
        const physLesson = appData.subjects.physics.lessons.find(l => l.id === id);
        if (physLesson) return { ...physLesson, subject: 'physics' };
        
        return null;
    }

    function loadLessonDetail(id) {
        const lesson = getLessonById(id);
        if (!lesson) {
            window.location.hash = '#dashboard';
            return;
        }
        currentLessonData = lesson;

        document.getElementById('detail-title').textContent = lesson.title;
        document.getElementById('detail-title').className = lesson.subject === 'math' ? 'text-gradient-math' : 'text-gradient-physics';
        document.getElementById('detail-progress-check').checked = !!userProgress[lesson.id];
        
        // Summary
        document.getElementById('detail-summary').innerHTML = lesson.summary;

        // Exercises & Exams
        const exercisesList = document.getElementById('detail-exercises');
        exercisesList.innerHTML = '';
        lesson.exercises.forEach(ex => {
            const splitContent = ex.split('|'); // Splitting Exercise and Solution if formatted that way
            const exTitle = splitContent[0].trim();
            const exSol = splitContent[1] ? splitContent[1].trim() : '';

            exercisesList.innerHTML += `
                <li class="list-item" style="flex-direction:column; align-items:flex-start; gap:10px;">
                    <div class="item-info" style="width: 100%;">
                        <div class="item-icon"><i class="fa-solid fa-pen-to-square"></i></div>
                        <div class="item-title" style="white-space: normal;">${exTitle}</div>
                    </div>
                    ${exSol ? `<div style="padding: 10px; background: rgba(0, 240, 255, 0.05); border-left: 3px solid var(--primary); border-radius: 5px; width:100%; margin-top:5px; font-size:0.95rem;"><strong>Correction :</strong> <br/>${exSol}</div>` : ''}
                </li>
            `;
        });

        const examsList = document.getElementById('detail-exams');
        examsList.innerHTML = '';
        if(lesson.exams.length === 0) {
            examsList.innerHTML = '<li class="list-item"><span class="text-light">Aucun examen spécifique listé.</span></li>';
        }
        lesson.exams.forEach(ex => {
            examsList.innerHTML += `
                <li class="list-item">
                    <div class="item-info">
                        <div class="item-icon"><i class="fa-solid fa-file-contract text-gradient-accent"></i></div>
                        <div class="item-title">${ex}</div>
                    </div>
                    <a href="#" class="action-btn" onclick="alert('Ouverture de l\\'examen...')"><i class="fa-solid fa-eye"></i></a>
                </li>
            `;
        });

        // QCM
        renderQCM(lesson.qcm);

        // Reset Tabs to first
        document.querySelector('.tab-btn[data-target="tab-summary"]').click();
    }

    // Tab Switching Logic
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const targetId = e.currentTarget.dataset.target;
            document.querySelectorAll('.tab-pane').forEach(pane => {
                if (pane.id === targetId) {
                    pane.classList.remove('hidden');
                } else {
                    pane.classList.add('hidden');
                }
            });
        });
    });

    // QCM Logic
    function renderQCM(qcmData) {
        const container = document.getElementById('qcm-container');
        container.innerHTML = '';
        document.getElementById('qcm-result').classList.add('hidden');
        document.getElementById('qcm-submit').classList.remove('hidden');

        if (!qcmData || qcmData.length === 0) {
            container.innerHTML = '<p class="text-center text-light">Aucun QCM disponible pour ce cours.</p>';
            document.getElementById('qcm-submit').classList.add('hidden');
            return;
        }

        qcmData.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'qcm-question-card';
            card.dataset.index = index;
            
            let optionsHTML = '';
            item.options.forEach((opt, optIndex) => {
                optionsHTML += `
                    <label class="qcm-option">
                        <input type="radio" name="qcm-q${index}" value="${optIndex}">
                        <span>${opt}</span>
                    </label>
                `;
            });

            card.innerHTML = `
                <div class="qcm-question-text">Question ${index + 1} : ${item.q}</div>
                <div class="qcm-options">
                    ${optionsHTML}
                </div>
            `;
            container.appendChild(card);
        });
    }

    window.submitQCM = function() {
        if (!currentLessonData || !currentLessonData.qcm) return;

        let score = 0;
        const total = currentLessonData.qcm.length;
        
        currentLessonData.qcm.forEach((item, index) => {
            const card = document.querySelector(`.qcm-question-card[data-index="${index}"]`);
            const selectedRadio = card.querySelector(`input[name="qcm-q${index}"]:checked`);
            
            // Reset visual states
            card.querySelectorAll('.qcm-option').forEach(opt => {
                opt.classList.remove('correct', 'wrong');
            });

            // Highlight Correct Option
            const correctOptLabel = card.querySelectorAll('.qcm-option')[item.correct];
            if(correctOptLabel) correctOptLabel.classList.add('correct');

            if (selectedRadio) {
                const selectedVal = parseInt(selectedRadio.value);
                if (selectedVal === item.correct) {
                    score++;
                } else {
                    const wrongOptLabel = card.querySelectorAll('.qcm-option')[selectedVal];
                    if(wrongOptLabel) wrongOptLabel.classList.add('wrong');
                }
            }
        });

        const resultDiv = document.getElementById('qcm-result');
        resultDiv.classList.remove('hidden');
        resultDiv.innerHTML = `Votre score : ${score} sur ${total}`;
        if (score === total) {
            resultDiv.style.color = '#00ff88';
            resultDiv.innerHTML += ' 🌟 (Excellent travail !)';
            // Automatically mark lesson as complete
            if (!userProgress[currentLessonData.id]) {
                window.toggleProgress(currentLessonData.id);
                document.getElementById('detail-progress-check').checked = true;
            }
        } else {
            resultDiv.style.color = '#ff2a5f';
            resultDiv.innerHTML += ' 📚 (Essayez de revoir le cours et de recommencer)';
        }
    }

    // Search Logic
    function openSearch() {
        searchModal.classList.remove('hidden');
        setTimeout(() => searchInput.focus(), 100);
    }
    function closeSearch() {
        searchModal.classList.add('hidden');
        searchInput.value = '';
        searchResults.innerHTML = `
            <div class="empty-state text-center text-light">
                <i class="fa-solid fa-keyboard" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>Commencez à taper pour chercher un cours.</p>
            </div>
        `;
    }

    openSearchBtn.addEventListener('click', openSearch);
    closeSearchBtn.addEventListener('click', closeSearch);

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
        if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
            closeSearch();
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query === '') {
            searchResults.innerHTML = `
                <div class="empty-state text-center text-light">
                    <p>Commencez à taper pour chercher...</p>
                </div>
            `;
            return;
        }

        const allItems = [];
        ['math', 'physics'].forEach(sub => {
            appData.subjects[sub].lessons.forEach(item => allItems.push({...item, subject: sub}));
        });

        const results = allItems.filter(item => item.title.toLowerCase().includes(query) || item.summary.toLowerCase().includes(query));

        if (results.length === 0) {
            searchResults.innerHTML = `<div class="text-center text-light mt-20">Aucun résultat trouvé pour "${query}"</div>`;
            return;
        }

        searchResults.innerHTML = '<ul class="content-list"></ul>';
        const ul = searchResults.querySelector('ul');
        
        results.forEach(item => {
            const badgeClass = item.subject === 'math' ? 'badge-math' : 'badge-physics';
            const badgeText = item.subject === 'math' ? 'Maths' : 'Physique';
            
            const li = document.createElement('li');
            li.className = 'list-item';
            li.style.cursor = 'pointer';
            li.onclick = () => {
                closeSearch();
                window.location.hash = `#lesson-detail?id=${item.id}`;
            };
            
            li.innerHTML = `
                <div class="item-info">
                    <div class="item-icon"><i class="fa-solid fa-book"></i></div>
                    <div>
                        <div class="item-title" style="font-size: 1rem;">${item.title}</div>
                        <div class="item-meta">
                            <span class="badge ${badgeClass}">${badgeText}</span>
                        </div>
                    </div>
                </div>
                <i class="fa-solid fa-chevron-right text-light"></i>
            `;
            ul.appendChild(li);
        });
    });

    // Start App
    init();
});
