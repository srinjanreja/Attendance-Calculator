console.log("JS LOADED")

import { login as loginUser } from "./login.js";
import { signin } from "./login.js";
import { signout } from "./login.js";
import { add } from "./dashboard.js";
import { updatePresent } from "./updateSubject.js";
import { updateAbsent } from "./updateSubject.js";
import { deleteSubject } from "./updateSubject.js";
import { updateSetting } from "./updateSetting.js";

const loginbtn = document.querySelector('.login-submit');
const signUpbtn = document.querySelector('.signup-submit');
const signOutbtn = document.querySelector('.logOut');
const dashboardbtn = document.querySelector('.add-subject');
const closePopUpbtn = document.querySelector('.close-btn');
const submitSubjectbtn = document.querySelector('.create-btn');
const presentBtn = document.querySelectorAll('.present-btn');
const absentBtn = document.querySelectorAll('.absent-btn');
const deleteSubjectBtn = document.querySelectorAll('.delete');
const updatemeProfilebtn = document.getElementById('updateme');
const updatepassProfilebtn = document.getElementById('updatepass');

if (loginbtn) {
    loginbtn.addEventListener('click', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        loginUser(email, password);
    });
}

if (signUpbtn) {
    signUpbtn.addEventListener('click', (e) => {
        e.preventDefault();

        console.log("Into the signup function 1");
        const name = document.getElementById('signup-name').value
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const passwordConfirm = document.getElementById('signup-passwordConfirm').value

        signin(name, email, password, passwordConfirm)
    })
}

if (signOutbtn) {
    signOutbtn.addEventListener('click', (e) => {
        e.preventDefault();
        signout();
    })
}

if (dashboardbtn) {
    dashboardbtn.addEventListener('click', (e) => {
        const btn = document.querySelector('.add-subject-modal');
        btn.style.display = 'block';
        btn.style.display = 'flex';
    })
}

if (closePopUpbtn) {
    closePopUpbtn.addEventListener('click', (e) => {
        const btn = document.querySelector('.add-subject-modal');
        btn.style.display = 'none';
    })
}

if (submitSubjectbtn) {
    submitSubjectbtn.addEventListener('click', (e) => {
        const subjectname = document.getElementById('subject-name').value;
        const target = document.getElementById('target').value;
        console.log(target)
        add(subjectname, target)
    })
}

presentBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const id = e.target.closest('.subject-card').dataset.id;
        const present = parseInt(e.target.closest('.subject-card').dataset.present, 10);
        const totalClasses = parseInt(e.target.closest('.subject-card').dataset.totalClasses, 10);
        const target = e.target.closest('.subject-card').dataset.target;

        const percentage = Math.round((present / totalClasses) * 100);

        const canSkip = Math.floor((present - (target / 100) * totalClasses) / (target / 100));
        const need = Math.ceil(((target / 100) * totalClasses - present) / (1 - target / 100));

        updatePresent(id, present, totalClasses, percentage, canSkip, need)
    })
})

absentBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.subject-card');

        const id = card.dataset.id;
        const present = parseInt(card.dataset.present, 10);
        let absent = parseInt(card.dataset.absent, 10);
        const target = parseInt(card.dataset.target, 10);

        absent += 1;

        const totalClasses = present + absent;

        const percentage = totalClasses === 0
            ? 0
            : Math.round((present / totalClasses) * 100);

        // canSkip logic
        let canSkip = 0;
        if (percentage >= target) {
            canSkip = Math.floor(
                (present - (target / 100) * totalClasses) / (target / 100)
            );
        }

        // need logic
        let need = 0;
        if (percentage < target) {
            need = Math.ceil(
                ((target / 100) * totalClasses - present) / (1 - target / 100)
            );
        }

        updateAbsent(id, absent, totalClasses, percentage, canSkip, need);
    });
});

deleteSubjectBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const id = e.target.closest('.subject-card').dataset.id;
        deleteSubject(id)
    })
})

if (updatemeProfilebtn) {
    updatemeProfilebtn.addEventListener('click', (e) => {
        e.preventDefault();
        const name = document.getElementById('profileName').value;
        const email = document.getElementById('profileEmail').value;
        console.log(name, email)
        updateSetting({ name, email }, 'User')
    })
}

if (updatepassProfilebtn) {
    updatepassProfilebtn.addEventListener('click', (e) => {
        e.preventDefault();
        const currentPassword = document.getElementById('currentprofilePassword').value
        const password = document.getElementById('profilePassword').value;
        const passwordConfirm = document.getElementById('passwordConfirm').value;
        console.log(currentPassword, password, passwordConfirm)
        updateSetting({ currentPassword, password, passwordConfirm }, 'Password')
    })
}

document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // 1. Check for stored local preference configurations
    const isDarkMode = localStorage.getItem('theme') === 'dark';
    
    if (isDarkMode) {
        body.classList.add('dark-theme');
        if (darkModeToggle) darkModeToggle.checked = true;
    }

    // 2. Watch input switches for operational changes
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', () => {
            if (darkModeToggle.checked) {
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
            }
        });
    }
});