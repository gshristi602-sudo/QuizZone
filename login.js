import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const loginBtn = document.getElementById("loginBtn");

const togglePassword = document.getElementById("togglePassword");


// ------------------------------
// Show / Hide Password
// ------------------------------

togglePassword.addEventListener("click",()=>{

    if(password.type==="password"){

        password.type="text";

        togglePassword.classList.remove("fa-eye");

        togglePassword.classList.add("fa-eye-slash");

    }

    else{

        password.type="password";

        togglePassword.classList.remove("fa-eye-slash");

        togglePassword.classList.add("fa-eye");

    }

});


// ------------------------------
// Auto Login
// ------------------------------

onAuthStateChanged(auth,(user)=>{

    if(user){

        window.location.href="../dashboard.html";

    }

});


// ------------------------------
// Login
// ------------------------------

loginForm.addEventListener("submit",async(e)=>{

    e.preventDefault();

    const userEmail=email.value.trim();

    const userPassword=password.value.trim();

    loginBtn.disabled=true;

    loginBtn.innerHTML="Logging In...";

    try{

        await signInWithEmailAndPassword(

            auth,

            userEmail,

            userPassword

        );

        loginBtn.innerHTML="Success!";

        setTimeout(()=>{

            window.location.href="../dashboard.html";

        },800);

    }

    catch(error){

        switch(error.code){

            case "auth/invalid-email":

                alert("Invalid Email Address");

                break;

            case "auth/invalid-credential":

                alert("Incorrect Email or Password");

                break;

            case "auth/user-disabled":

                alert("This account has been disabled.");

                break;

            default:

                alert(error.message);

        }

    }

    finally{

        loginBtn.disabled=false;

        loginBtn.innerHTML="Login";

    }

});