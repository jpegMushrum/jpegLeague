(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const authIcon = document.getElementById('auth_icon');
        authIcon.addEventListener('click', e => {
            window.location.href = 'auth.html';
        })

        const mainIcon = document.getElementById('logo');
        mainIcon.addEventListener('click', e => {
            window.location.href = 'index.html';
        })
        console.log(mainIcon);

        const form = document.getElementById('auth_form');
        const registerBtn = document.getElementById('register_btn');
        const message = document.getElementById('auth_message');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = form.username.value.trim();
            const password = form.password.value.trim();

            if (!username || !password) {
                showMessage('Введите логин и пароль', 'error');
                return;
            }

            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (storedUser && storedUser.username === username && storedUser.password === password) {
                showMessage('Успешный вход!', 'success');
                setTimeout(() => window.location.href = 'index.html', 1000);
            } else {
                showMessage('Неверный логин или пароль', 'error');
            }
        });

        registerBtn.addEventListener('click', () => {
            const username = form.username.value.trim();
            const password = form.password.value.trim();

            if (!username || !password) {
                showMessage('Введите логин и пароль для регистрации', 'error');
                return;
            }

            const user = { username, password };
            localStorage.setItem('user', JSON.stringify(user));

            showMessage('Регистрация успешна!', 'success');
        });

        function showMessage(text, type) {
            message.textContent = text;
            message.classList.remove('hidden');
            message.style.color = (type === 'success') ? 'green' : 'red';
        }
    });

    window.addEventListener('load', () => {
        const loadTime = performance.now();
        const timeParagraph = document.getElementById('page_load_time');
        timeParagraph.textContent = `Page loaded in ${(loadTime).toFixed(0)} ms`;
    });
})();