 const passwordInput = document.getElementById('passwordInput');
    const toggleEye = document.getElementById('toggleEye');
    
    // Bar elementlari
    const bar1 = document.getElementById('bar1');
    const bar2 = document.getElementById('bar2');
    const bar3 = document.getElementById('bar3');
    const bar4 = document.getElementById('bar4');
    const strengthLabel = document.getElementById('strengthLabel');
    
    // Ikonkalar
    const lengthIcon = document.getElementById('lengthIcon');
    const lowerIcon = document.getElementById('lowerIcon');
    const upperIcon = document.getElementById('upperIcon');
    const digitIcon = document.getElementById('digitIcon');
    const specialIcon = document.getElementById('specialIcon');
    
    // Mezonlarni tekshirish
    function checkPasswordStrength(password) {
        const lengthValid = password.length >= 8;
        const hasLower = /[a-z]/.test(password);
        const hasUpper = /[A-Z]/.test(password);
        const hasDigit = /[0-9]/.test(password);
        const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(password);
        
        // Ikonkalarni yangilash
        updateIcon(lengthIcon, lengthValid);
        updateIcon(lowerIcon, hasLower);
        updateIcon(upperIcon, hasUpper);
        updateIcon(digitIcon, hasDigit);
        updateIcon(specialIcon, hasSpecial);
        
        // Qancha mezon bajarilgan
        let score = 0;
        if (lengthValid) score++;
        if (hasLower) score++;
        if (hasUpper) score++;
        if (hasDigit) score++;
        if (hasSpecial) score++;
        
        // Kuch darajasi va barlarni yangilash (5 mezondan)
        let strengthPercent = (score / 5) * 100;
        let strengthLevel = '';
        let barColorClass = '';
        
        if (password.length === 0) {
            strengthLevel = '⚡ Parol kiriting';
            strengthPercent = 0;
            setBars(0, 'weak-fill');
            strengthLabel.style.background = '#1e1e2e';
            strengthLabel.style.color = '#ccc';
            return;
        }
        
        if (score <= 2) {
            strengthLevel = '❌ Kuchsiz parol';
            barColorClass = 'weak-fill';
            strengthLabel.style.background = '#331111';
            strengthLabel.style.color = '#ff8888';
        } else if (score === 3) {
            strengthLevel = '⚠️ O‘rtacha parol';
            barColorClass = 'medium-fill';
            strengthLabel.style.background = '#332b11';
            strengthLabel.style.color = '#ffcc88';
        } else if (score === 4) {
            strengthLevel = '✅ Kuchli parol';
            barColorClass = 'strong-fill';
            strengthLabel.style.background = '#113322';
            strengthLabel.style.color = '#88ffaa';
        } else {
            strengthLevel = '🔥 Juda kuchli parol!';
            barColorClass = 'very-strong-fill';
            strengthLabel.style.background = '#003333';
            strengthLabel.style.color = '#aaffdd';
        }
        
        strengthLabel.textContent = strengthLevel;
        setBars(strengthPercent, barColorClass);
    }
    
    function setBars(percent, className) {
        // 4 ta chiziq, har biri maksimal 25% = to'liq 100%
        const fill1 = Math.min(25, percent);
        const fill2 = Math.min(25, Math.max(0, percent - 25));
        const fill3 = Math.min(25, Math.max(0, percent - 50));
        const fill4 = Math.min(25, Math.max(0, percent - 75));
        
        applyBar(bar1, fill1, className);
        applyBar(bar2, fill2, className);
        applyBar(bar3, fill3, className);
        applyBar(bar4, fill4, className);
    }
    
    function applyBar(barElement, percentValue, className) {
        const fillDiv = barElement.querySelector('.bar-fill');
        fillDiv.style.width = `${percentValue}%`;
        // oldingi classlarni olib tashlash
        fillDiv.className = 'bar-fill';
        if (percentValue > 0) {
            fillDiv.classList.add(className);
        }
    }
    
    function updateIcon(iconElement, isValid) {
        if (isValid) {
            iconElement.textContent = '✅';
            iconElement.classList.add('valid');
            iconElement.classList.remove('invalid');
        } else {
            iconElement.textContent = '❌';
            iconElement.classList.add('invalid');
            iconElement.classList.remove('valid');
        }
    }
    
    // Ko'z (show/hide) parol
    let isPasswordVisible = false;
    toggleEye.addEventListener('click', () => {
        isPasswordVisible = !isPasswordVisible;
        passwordInput.type = isPasswordVisible ? 'text' : 'password';
        toggleEye.textContent = isPasswordVisible ? '🙈' : '👁️';
    });
    
    // Har bir kiritishda tekshirish
    passwordInput.addEventListener('input', (e) => {
        checkPasswordStrength(e.target.value);
    });
    
    // Dastlabki holat (bo'sh parol)
    checkPasswordStrength('');