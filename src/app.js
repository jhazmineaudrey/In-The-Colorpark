const body = document.querySelector("body");
const darkmodebtn = document.querySelector("#DARK-MODE-LABEL");
const diffbtns = document.querySelectorAll(".difficulty-btn");
const easybtn = document.querySelector("#DIFF-EASY-BTN");
const avebtn = document.querySelector("#DIFF-AVERAGE-BTN");
const hardbtn = document.querySelector("#DIFF-HARD-BTN");
const landiffsect = document.querySelector("#LANDING-DIFFICULTY-SELECTION");
let difficulty

const introbox = document.querySelector("#INTRO-BOX");
const declinebtn = document.querySelector("#INTROBOX-DECLINE");
const surebtn = document.querySelector("#INTROBOX-ACCEPT");
const hexcodebox = document.querySelector("#HEXCODE-INFO-BOX");
const hexinfoclose = document.querySelector("#HEXCODE-INFO-CLOSE");

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme")) {
        body.dataset.theme = localStorage.getItem("theme");
    };
    // hexcodebox.showModal()
    introbox.showModal();

    // if (!(localStorage.getItem("has_visited"))) {
    //     introbox.showModal();
    //     localStorage.setItem("has_visited", true)
    // }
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

declinebtn.addEventListener("click", () => { introboxCloseModal(); })
surebtn.addEventListener("click", () => { introboxCloseModal(); });
function introboxCloseModal() {
    introbox.classList.add("closing");

    introbox.addEventListener("animationend", () => {
        introbox.classList.remove("closing");
        introbox.close()
    }), {once: true};

    hexcodebox.showModal()
}

hexinfoclose.addEventListener("click", () => { hexcodeboxCloseModal(); })
function hexcodeboxCloseModal() {
    hexcodebox.classList.add("closing");

    hexcodebox.addEventListener("animationend", () => {
        hexcodebox.classList.remove("closing");
        hexcodebox.close()
    }), {once: true};
}