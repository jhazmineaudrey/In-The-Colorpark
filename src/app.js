const body = document.querySelector("body")
const darkmodebtn = document.querySelector("#DARK-MODE-LABEL");
const diffbtns = document.querySelectorAll(".difficulty-btn")
const easybtn = document.querySelector("#DIFF-EASY-BTN");
const avebtn = document.querySelector("#DIFF-AVERAGE-BTN");
const hardbtn = document.querySelector("#DIFF-HARD-BTN");
const landiffsect = document.querySelector("#LANDING-DIFFICULTY-SELECTION")
let difficulty

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme")) {
        body.dataset.theme = localStorage.getItem("theme")
    }
})

darkmodebtn.addEventListener("click", () => {
    if (!(body.dataset.theme === "dark")) {
        body.dataset.theme = "dark"
        localStorage.setItem("theme", "dark");
    } else {
        body.dataset.theme = "light";
        localStorage.setItem("theme", "light");
    };
});

diffbtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn === easybtn) {
            difficulty = "easy"
            landiffsect.classList.add("done")
        } else if (btn === avebtn) {
            difficulty = "average"
            landiffsect.classList.add("done")
        } else if (btn === hardbtn) {
            difficulty = "hard"
            landiffsect.classList.add("done")
        }
    })
})