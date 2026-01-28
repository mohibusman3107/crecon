
// GLOBAL HELPERS
const currentPage = window.location.pathname.split("/").pop();

// clear inputs when coming back to login pages
window.addEventListener("pageshow", () => {
  if (["page4.html", "page5.html"].includes(currentPage)) {
    document.querySelectorAll("input").forEach(i => i.value = "");
  }
});


// PAGE 1 – GET STARTED

const getStartedBtn = document.getElementById("get-started-btn");
if (getStartedBtn) {
  getStartedBtn.addEventListener("click", () => {
    window.location.href = "page2.html";
  });
}

const getLoginBtn = document.getElementById("get-login-btn");
if (getLoginBtn) {
  getLoginBtn.addEventListener("click", () => {
    window.location.href = "page17.html";
  });
}
const getForgetBtn = document.getElementById("get-forget-btn");
if (getForgetBtn) {
  getForgetBtn.addEventListener("click", () => {
    window.location.href = "page20.html";
  });
}
const getDoneBtn = document.getElementById("done-btn");
if (getDoneBtn) {
  getDoneBtn.addEventListener("click", () => {
    window.location.href = "page21.html";
  });
}
const getReportBtn = document.getElementById("report");
if (getReportBtn) {
  getReportBtn.addEventListener("click", () => {
    window.location.href = "page22.html";
  });
}


// PAGE 2 – CHOOSE ROLE

const brandBtn = document.getElementById("brand-btn");
const creatorBtn = document.getElementById("creator-btn");

if (brandBtn) {
  brandBtn.addEventListener("click", () => {
    window.location.href = "page4.html";
  });
}

if (creatorBtn) {
  creatorBtn.addEventListener("click", () => {
    window.location.href = "page3.html";
  });
}


// LOGIN VALIDATION (PAGE 4 & 5)

 const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const form = loginBtn.closest('.signin-container')?.querySelector('form') 
                         || loginBtn.closest('.profile-container')?.querySelector('form');
            if (!form) return;

            const inputs = form.querySelectorAll('input');
            let allFilled = true;

            inputs.forEach(input => {
                if (input.value.trim() === '') allFilled = false;
            });

            if (!allFilled) {
                alert('Please fill all fields before logging in.');
                return;
            }

            // Determine which page we're on
            if (window.location.pathname.includes('page3.html')) {
                window.location.href = 'page10.html'; // Creator submission
            } else if (window.location.pathname.includes('page4.html')) {
                window.location.href = 'page8.html'; // Brand submission
            }
        });
    }

    const forms = document.querySelectorAll("form");

    forms.forEach(form => {
        const inputs = form.querySelectorAll("input");
        const button = form.querySelector("button");

        if (!button) return;

        button.disabled = true;
        button.style.opacity = "0.5";
        button.style.cursor = "not-allowed";

        const checkInputs = () => {
            const allFilled = [...inputs].every(input => input.value.trim() !== "");

            button.disabled = !allFilled;
            button.style.opacity = allFilled ? "1" : "0.5";
            button.style.cursor = allFilled ? "pointer" : "not-allowed";
        };

        inputs.forEach(input => {
            input.addEventListener("input", checkInputs);
        });
    });



 // SIDEBAR NAVIGATION BRAND

    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const text = item.innerText.toLowerCase();

            if (text.includes("dashboard")) {
                window.location.href = "page8.html";
            } 
            else if (text.includes("search")) {
                window.location.href = "page7.html";
            } 
            else if (text.includes("collab request")) {
                window.location.href = "page14.html";
            }
             else if (text.includes("messages")) {
                window.location.href = "page19.html";
            } 
            else if (text.includes("campaign")) {
                window.location.href = "page9.html";
            } 
            else if (text.includes("setting")) {
                window.location.href = "page6.html";
            }
        });
    });


    

     const navReminder = document.querySelectorAll(".btn-reminders");

    navReminder.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const text = item.innerText.toLowerCase();

            if (text.includes("reminder")) {
                window.location.href = "page16.html";
            } 
                });
    });

     const navNotification = document.querySelectorAll(".notification-btn");

   navNotification.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const text = item.innerText.toLowerCase();

            if (text.includes("notification")) {
                window.location.href = "page15.html";
            } 
                });
    });

     const navLogout = document.querySelectorAll(".logout-btn");

   navLogout.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const text = item.innerText.toLowerCase();

            if (text.includes("log out")) {
                window.location.href = "index.html";
            } 
                });
    });

 //  SIDEBAR NAVIGATION CREATOR
    
    const navList = document.querySelectorAll(".nav-list");

    navList.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const text = item.innerText.toLowerCase();

            if (text.includes("home")) {
                window.location.href = "page10.html";
            } 
            else if (text.includes("find brand")) {
                window.location.href = "page11.html";
            } 
            else if (text.includes("collaboration")) {
                window.location.href = "page13.html";
            } 
             else if (text.includes("responses")) {
                window.location.href = "page18.html";
            } 
            else if (text.includes("profile")) {
                window.location.href = "page12.html";
            } 
            else if (text.includes("information")) {
                window.location.href = "page5.html";
            }
        });
    });