import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// TODO: Replace with your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAPCM0STdkKpWvrTWjJIq86E2cab6ahsMc",
    authDomain: "my-portfolio-ae9c9.firebaseapp.com",
    projectId: "my-portfolio-ae9c9",
    storageBucket: "my-portfolio-ae9c9.firebasestorage.app",
    messagingSenderId: "423205372612",
    appId: "1:423205372612:web:daccaac663a078cb89ff91",
    measurementId: "G-8ELQLHZW56"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// DOM Elements
const loginContainer = document.querySelector('.login-container');
const registerContainer = document.querySelector('.register-container');
const toRegisterBtn = document.getElementById('to-register');
const toLoginBtn = document.getElementById('to-login');

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Slide functions
function showRegister() {
    loginContainer.classList.add('inactive');
    loginContainer.classList.remove('active');
    registerContainer.classList.add('active');
}

function showLogin() {
    loginContainer.classList.add('active');
    loginContainer.classList.remove('inactive');
    registerContainer.classList.remove('active');
}

toRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showRegister();
});

toLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
});

// Firebase Sign-In implementation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Sign in successful, redirect to index.html
            window.location.href = "index.html";
        })
        .catch((error) => {
            console.log(error.code, error.message);
            // IF USER NOT FOUND, transition automatically to the registration form!
            if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
                alert("Account not found. Redirecting you to Registration.");
                showRegister();
                document.getElementById('reg-email').value = email; // Pre-fill email
            } else {
                alert("Login Error: " + error.message);
            }
        });
});

// Firebase Sign-Up implementation
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            alert("Registration Successful!");
            window.location.href = "index.html";
        })
        .catch((error) => {
            alert("Registration Error: " + error.message);
        });
});