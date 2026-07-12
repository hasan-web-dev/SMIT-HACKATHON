const loggedInUser = JSON.parse(
localStorage.getItem("loggedInUser")
);

if(
loggedInUser &&
(
window.location.pathname.includes("login.html") ||
window.location.pathname.includes("signup.html")
)
){

window.location.href="index.html";

}

const password=document.getElementById("loginPassword");

const toggle=document.getElementById("togglePassword");

if(toggle){

toggle.onclick=function(){

if(password.type==="password"){

password.type="text";

toggle.innerHTML='<i class="fa-solid fa-eye-slash"></i>';

}else{

password.type="password";

toggle.innerHTML='<i class="fa-solid fa-eye"></i>';

}

}

}

// ==========================
// SIGNUP
// ==========================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!name || !email || !password || !confirmPassword) {

            alert("Please fill all fields.");

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Invalid email address.");

            return;

        }

        if (password.length < 8) {

            alert("Password must be at least 8 characters.");

            return;

        }

        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!passwordRegex.test(password)) {

            alert(
                "Password must contain Uppercase, Lowercase, Number and Special Character."
            );

            return;

        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const emailExists = users.some(user => user.email === email);

        if (emailExists) {

            alert("Email already registered.");

            return;

        }

        const newUser = {

            id: Date.now(),

            name,

            email,

            password

        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account created successfully!");

        signupForm.reset();

        window.location.href = "login.html";

    });

}

// ==========================
// LOGIN
// ==========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document
            .getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();

        const password = document
            .getElementById("loginPassword")
            .value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!user) {

            alert("Invalid Email or Password");

            return;

        }

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        alert("Login Successful");

        window.location.href = "index.html";

    });

}