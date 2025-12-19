const password = document.getElementById("password");
const strength = document.getElementById("strength");

password.addEventListener("input", () => {
    const val = password.value;
    if (val.length < 6) {
        strength.textContent = "Weak Password";
        strength.className = "strength weak";
    } else if (val.match(/[A-Z]/) && val.match(/[0-9]/)) {
        strength.textContent = "Strong Password";
        strength.className = "strength strong";
    } else {
        strength.textContent = "Medium Password";
        strength.className = "strength medium";
    }
});

function togglePwd(id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}

document.getElementById("regForm").addEventListener("submit", function(e){
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const confirm = document.getElementById("confirm");

    document.querySelectorAll(".error").forEach(e => e.style.display = "none");
    document.getElementById("success").style.display = "none";

    if(name.value.trim() === ""){
        document.getElementById("nameErr").style.display = "block";
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email.value)){
        document.getElementById("emailErr").style.display = "block";
        valid = false;
    }

    if(password.value.trim() === ""){
        document.getElementById("passErr").style.display = "block";
        valid = false;
    }

    if(password.value !== confirm.value){
        document.getElementById("confirmErr").style.display = "block";
        valid = false;
    }

    if(valid){
        document.getElementById("success").style.display = "block";
        this.reset();
        strength.textContent = "";
    }
});