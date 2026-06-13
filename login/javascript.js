let users = {
    'admin@example.com': { name: 'مدیر کل', password: '123', role: 'admin' }
};

function showForm(formId) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (formId === 'login-form') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

function checkPasswordComplexity(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    if (password.length < minLength) {
        return `حداقل طول رمز عبور ${minLength} کاراکتر باشد.`;
    }
    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
        return "رمز عبور باید شامل حروف بزرگ، کوچک و عدد باشد.";
    }
    return true; 
}

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[name="name"]').value;
    const email = this.querySelector('input[name="email"]').value;
    const password = this.querySelector('#password').value;
    const confirmPassword = this.querySelector('#confirmPassword').value;
    const role = this.querySelector('select[name="userRole"]').value;
    const passwordErrMsg = document.getElementById("passwordErrorMessage");


    if (password !== confirmPassword) {
        passwordErrMsg.textContent = "رمز عبور و تکرار آن مطابقت ندارند.";
        passwordErrMsg.style.display = 'block';
        return;
    }

    const complexityCheck = checkPasswordComplexity(password);
    if (complexityCheck !== true) {
        passwordErrMsg.textContent = complexityCheck;
        passwordErrMsg.style.display = 'block';
        return;
    }
    passwordErrMsg.style.display = 'none';

    if (users[email]) {
        alert(`❌ ایمیل ${email} قبلاً ثبت شده است.`);
        return;
    }

    users[email] = { name: name, password: password, role: role };
    
    alert(`✅ ثبت نام موفقیت آمیز بود! ${name} عزیز، اکنون می‌توانید وارد شوید.`);
    
    this.reset(); 
    showForm('login-form'); 
});



document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const email = this.querySelector('input[name="loginEmail"]').value;
    const password = this.querySelector('input[name="loginPassword"]').value;
    
    if (!users[email]) {
        alert("❌ خطا در ورود: ایمیل یا رمز عبور اشتباه است یا ثبت نام نکرده اید.");
        return;
    }

    if (users[email].password === password) {
        alert(`🎉 خوش آمدید، ${users[email].name}! ورود با موفقیت انجام شد.`);
localStorage.setItem('currentUser', JSON.stringify({
    name: users[email].name,
    role: users[email].role
}));


        const userRole = users[email].role; 
        let redirectUrl;

        if (userRole === 'teacher') {
            redirectUrl = "file:///C:/Users/AsuS/Desktop/proze/teacher/index.html"; 
        } else if (userRole === 'student') {
            redirectUrl = "file:///C:/Users/AsuS/Desktop/proze/student/index.html"; 
        } else {
            redirectUrl = "teacher/index.html"; 
        }

        window.location.href = redirectUrl; 
      
        
        this.reset();
    } else {
        alert("❌ خطا در ورود: رمز عبور اشتباه است.");
    }
});
