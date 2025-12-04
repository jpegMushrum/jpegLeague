(() => {
    document.addEventListener('DOMContentLoaded', () => {

        const menuLinks = document.querySelectorAll('nav ul li a');
        const sections = document.querySelectorAll('main .content_wrapper section');

        function showSection(targetId) {
            sections.forEach(section => {
                section.style.display = (section.id === targetId) ? 'block' : 'none';
            });

            menuLinks.forEach(link => {
                if (link.getAttribute('href') === '#' + targetId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        menuLinks.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault(); // Чтобы страница не прыгала
                const targetId = link.getAttribute('href').substring(1);
                showSection(targetId);
            });
        });

        showSection("profile");

        const authIcon = document.getElementById('auth_icon');
        authIcon.addEventListener('click', e => {
            window.location.href = 'auth.html';
        })

        const mainIcon = document.getElementById('logo');
        mainIcon.addEventListener('click', e => {
            window.location.href = 'index.html';
        })

        const serverSelect = document.getElementById('server');
        const nicknameInput = document.getElementById('nickname');
        const historyList = document.getElementById('nickname_history');
        const searchButton = document.getElementById('search_button');

        let playersHistory = JSON.parse(localStorage.getItem('playersHistory')) || [];

        nicknameInput.addEventListener('focus', () => {
            const filtered = playersHistory.filter(p =>
                p.server === serverSelect.value
            );
            console.log(serverSelect.value, filtered);
            if (filtered.length > 0) {
                renderHistory(playersHistory);
                historyList.classList.remove('hidden');
            }
        });

        nicknameInput.addEventListener('input', () => {
            const query = nicknameInput.value.trim().toLowerCase();
            const filtered = playersHistory.filter(p =>
                p.nickname.toLowerCase().includes(query) &&
                p.server === serverSelect.value
            );

            if (!filtered) {
                renderHistory(playersHistory);
                historyList.classList.remove('hidden');
                return;
            }

            if (filtered.length > 0) {
                renderHistory(filtered);
                historyList.classList.remove('hidden');
            } else {
                historyList.classList.add('hidden');
            }
        });

        nicknameInput.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addValue(serverSelect, nicknameInput);
            }
        });

        searchButton.addEventListener('click', e => {
            e.preventDefault();
            addValue(serverSelect, nicknameInput);
        });

        historyList.addEventListener('click', e => {
            if (e.target.tagName === 'LI') {
                nicknameInput.value = e.target.dataset.nickname;
                serverSelect.value = e.target.dataset.server;
                historyList.classList.add('hidden');
            }
        });

        nicknameInput.addEventListener('blur', () => {
            setTimeout(() => historyList.classList.add('hidden'), 100);
        });

        function addValue(serverSelect, nicknameInput) {
            const nickname = nicknameInput.value.trim();
            const server = serverSelect.value;

            if (!nickname) return;

            playersHistory = playersHistory.filter(p => !(p.server === server && p.nickname.toLowerCase() === nickname.toLowerCase()));

            playersHistory.unshift({server: server, nickname: nickname });

            playersHistory = playersHistory.slice(0, 10);

            localStorage.setItem('playersHistory', JSON.stringify(playersHistory));

            historyList.classList.add('hidden');
        }

        function renderHistory(list) {
            historyList.innerHTML = '';
            list.forEach(player => {
                const li = document.createElement('li');
                li.textContent = `(${player.server}) ${player.nickname}`;
                li.dataset.server = player.server;
                li.dataset.nickname = player.nickname;
                historyList.appendChild(li);
            });
        }
    });

    window.addEventListener('load', () => {
        const loadTime = performance.now();
        const timeParagraph = document.getElementById('page_load_time');
        timeParagraph.textContent = `Page loaded in ${(loadTime).toFixed(0)} ms`;
    });
})();
