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

const opts = document.querySelector("#OPTIONS-CONTAINER");
const options = document.querySelectorAll(".color-option")

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme")) {
        body.dataset.theme = localStorage.getItem("theme");
    };
    // introbox.showModal();

    if (!(localStorage.getItem("has_visited"))) {
        introbox.showModal();
        localStorage.setItem("has_visited", true)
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
            opts.classList.add("grid-rows-1")
            let i = 1;
            options.forEach(btn => {
                if (i > 3) {
                    btn.classList.add("hidden")
                }
                i++
            })
        } else if (btn === avebtn) {
            difficulty = "average"
            landiffsect.classList.add("done")
            opts.classList.add("grid-rows-2")
            let i = 1;
            options.forEach(btn => {
                if (i > 6) {
                    btn.classList.add("hidden")
                }
                i++
            })
        } else if (btn === hardbtn) {
            difficulty = "hard"
            landiffsect.classList.add("done")
            opts.classList.add("grid-rows-3")
        }
    })
})

declinebtn.addEventListener("click", () => { introboxCloseModal(false); })
surebtn.addEventListener("click", () => { introboxCloseModal(true); });
function introboxCloseModal(opencode) {
    introbox.classList.add("closing");

    introbox.addEventListener("animationend", () => {
        introbox.classList.remove("closing");
        introbox.close();

        if (opencode === true) {
            hexcodebox.showModal()
        }
    }, { once: true });
}

hexinfoclose.addEventListener("click", () => { hexcodeboxCloseModal(); })
function hexcodeboxCloseModal() {
    hexcodebox.classList.add("closing");

    hexcodebox.addEventListener("animationend", () => {
        hexcodebox.classList.remove("closing");
        hexcodebox.close()
    }, { once: true });
}