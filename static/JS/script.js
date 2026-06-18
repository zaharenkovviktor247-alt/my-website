document.addEventListener('DOMContentLoaded', function() {
    var logo = document.querySelector('.logo');
    
    if (logo) {
        logo.style.cursor = 'pointer';
        
        logo.addEventListener('click', function() {
            var isLoggedIn = localStorage.getItem('isLoggedIn');

            if (isLoggedIn === 'true') {
                var username = localStorage.getItem('username') || 'Пользователь';
                var confirmLogout = confirm('Вы вошли в систему под именем ' + username + '. Хотите выйти из аккаунта?');
                
                if (confirmLogout) {
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('username');
                    alert('Вы успешно вышли из системы.');
                    window.location.reload();
                }
            } else {
                window.location.href = 'authorization.html';
            }
        });
    }
    var regForm = document.getElementById('reg-form');
    
    if (regForm) {
        regForm.addEventListener('submit', function(event) {
            event.preventDefault();

            var loginInput = document.getElementById('reg-login');
            var passInput = document.getElementById('reg-password');
            var errLogin = document.getElementById('err-reg-login');
            var errPass = document.getElementById('err-reg-password');

            // Сброс ошибок
            errLogin.innerHTML = '';
            errPass.innerHTML = '';

            var isValid = true;

            // Проверка логина
            var username = loginInput.value.trim();
            if (username === '') {
                errLogin.innerHTML = 'Пожалуйста, введите логин.';
                isValid = false;
            } else if (username.length < 3) {
                errLogin.innerHTML = 'Логин должен содержать не менее 3 символов.';
                isValid = false;
            }

            // Проверка пароля
            var password = passInput.value.trim();
            if (password === '') {
                errPass.innerHTML = 'Пожалуйста, введите пароль.';
                isValid = false;
            } else if (password.length < 6) {
                errPass.innerHTML = 'Пароль должен содержать не менее 6 символов.';
                isValid = false;
            }

            // Сохраняем сессию
            if (isValid) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                alert('Регистрация успешна! Добро пожаловать, ' + username + '!');
                window.location.href = '/';
            }
        });
    }

    var authForm = document.getElementById('auth-form');
    
    if (authForm) {
        authForm.addEventListener('submit', function(event) {
            event.preventDefault();

            var loginInput = document.getElementById('auth-login');
            var passInput = document.getElementById('auth-password');
            var errLogin = document.getElementById('err-auth-login');
            var errPass = document.getElementById('err-auth-password');

            // Сброс ошибок
            errLogin.innerHTML = '';
            errPass.innerHTML = '';

            var isValid = true;

            // Проверка логина
            var username = loginInput.value.trim();
            if (username === '') {
                errLogin.innerHTML = 'Введите ваш логин.';
                isValid = false;
            }

            // Проверка пароля
            var password = passInput.value.trim();
            if (password === '') {
                errPass.innerHTML = 'Введите ваш пароль.';
                isValid = false;
            } else if (password.length < 6) {
                errPass.innerHTML = 'Пароль не может быть короче 6 символов.';
                isValid = false;
            }

            if (isValid) {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                alert('Вход выполнен! С возвращением, ' + username + '!');
                window.location.href = '/';
            }
        });
    }
});