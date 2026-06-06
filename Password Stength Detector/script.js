const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const lengthCount = document.getElementById("lengthCount");
const securityScore = document.getElementById("securityScore");

const lengthReq = document.getElementById("length");
const upperReq = document.getElementById("uppercase");
const lowerReq = document.getElementById("lowercase");
const numberReq = document.getElementById("number");
const specialReq = document.getElementById("special");

toggleBtn.addEventListener("click", () => {

    if(passwordInput.type === "password"){

        passwordInput.type = "text";
        toggleBtn.textContent = "🙈";

    }else{

        passwordInput.type = "password";
        toggleBtn.textContent = "👁️";

    }

});

passwordInput.addEventListener("input", checkStrength);

function checkStrength(){

    const password = passwordInput.value;

    let score = 0;

    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    updateRequirement(lengthReq, hasLength);
    updateRequirement(upperReq, hasUpper);
    updateRequirement(lowerReq, hasLower);
    updateRequirement(numberReq, hasNumber);
    updateRequirement(specialReq, hasSpecial);

    if(hasLength) score++;
    if(hasUpper) score++;
    if(hasLower) score++;
    if(hasNumber) score++;
    if(hasSpecial) score++;

    lengthCount.textContent = password.length;
    securityScore.textContent = `${score * 20}%`;

    if(password.length === 0){

        strengthBar.style.width = "0%";
        strengthText.textContent = "Strength: None";

        return;
    }

    switch(score){

        case 1:
            strengthBar.style.width = "20%";
            strengthBar.style.background = "#ef4444";
            strengthText.textContent = "🔴 Very Weak";
            break;

        case 2:
            strengthBar.style.width = "40%";
            strengthBar.style.background = "#f97316";
            strengthText.textContent = "🟠 Weak";
            break;

        case 3:
            strengthBar.style.width = "60%";
            strengthBar.style.background = "#eab308";
            strengthText.textContent = "🟡 Medium";
            break;

        case 4:
            strengthBar.style.width = "80%";
            strengthBar.style.background = "#22c55e";
            strengthText.textContent = "🟢 Strong";
            break;

        case 5:
            strengthBar.style.width = "100%";
            strengthBar.style.background = "#00ff88";
            strengthText.textContent = "🚀 Very Strong";
            break;

    }

}

function updateRequirement(element, condition){

    if(condition){

        element.innerHTML =
        element.innerHTML.replace("❌","✅");

    }else{

        element.innerHTML =
        element.innerHTML.replace("✅","❌");

    }

}