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
const indicators = document.querySelector("#RIGHTWRONG-INDICATOR");
const options = document.querySelectorAll(".color-option");
const randHex = document.querySelector("#RANDOM-HEX");

const streak = document.querySelector("#STREAK-COUNTER");
const e_hstreak = document.querySelector("#E-HIGHEST-STREAK-COUNTER");
const a_hstreak = document.querySelector("#A-HIGHEST-STREAK-COUNTER");
const h_hstreak = document.querySelector("#H-HIGHEST-STREAK-COUNTER");

let cur_streak = 0

let e_highest_streak
let a_highest_streak
let h_highest_streak

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme")) {
        body.dataset.theme = localStorage.getItem("theme");
    };
    // introbox.showModal();
    if (!(localStorage.getItem("has_visited"))) {
        introbox.showModal();
        localStorage.setItem("has_visited", true)
    }

    if (localStorage.getItem("e_hstreak") === null || localStorage.getItem("e_hstreak") === undefined) {
        e_highest_streak = 0
        e_hstreak.innerHTML = e_highest_streak
    } else {
        e_highest_streak = localStorage.getItem("e_hstreak")
        e_hstreak.innerHTML = e_highest_streak
    }

    if (localStorage.getItem("a_hstreak") === null || localStorage.getItem("a_hstreak") === undefined) {
        a_highest_streak = 0
        a_hstreak.innerHTML = a_highest_streak
    } else {
        a_highest_streak = localStorage.getItem("a_hstreak")
        a_hstreak.innerHTML = a_highest_streak
    }

    if (localStorage.getItem("h_hstreak") === null || localStorage.getItem("h_hstreak") === undefined) {
        h_highest_streak = 0
        h_hstreak.innerHTML = h_highest_streak
    } else {
        h_highest_streak = localStorage.getItem("h_hstreak")
        h_hstreak.innerHTML = h_highest_streak
    }


    streak.innerHTML = cur_streak
    randomHex()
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
            e_hstreak.parentElement.parentElement.classList.remove("hidden")
            randomHex()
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
            a_hstreak.parentElement.parentElement.classList.remove("hidden")
            randomHex()
        } else if (btn === hardbtn) {
            difficulty = "hard"
            landiffsect.classList.add("done")
            opts.classList.add("grid-rows-3")
        }
        h_hstreak.parentElement.parentElement.classList.remove("hidden")
        randomHex()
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

function randomHex() {
    const num = Math.floor(Math.random() * 0x1000000);
    randHex.innerHTML = "#" + num.toString(16).padStart(6, "0");
    randomizeOpts(randHex.innerHTML)
}


function rgbStringToHex(rgb) {
    const values = rgb.match(/\d+/g);
    if (!values || values.length < 3) return null;

    return '#' + values
        .slice(0, 3)
        .map(x => Number(x).toString(16).padStart(2, '0'))
        .join('');
};

function randomizeOpts(generatedhex) {
    const children = opts.children
    const randindx = Math.floor(Math.random() * children.length);
    const randchild = children[randindx]
    randchild.style.backgroundColor = generatedhex
 
    Array.from(children).forEach((child) => {
        if (!(rgbStringToHex(child.style.backgroundColor) === generatedhex)) {
            const num = Math.floor(Math.random() * 0x1000000);
            let newhex = "#" + num.toString(16).padStart(6, "0");
            child.style.backgroundColor = newhex
        }
    })
}

options.forEach(btn => {
    btn.addEventListener("click", () => {
        if (rgbStringToHex(btn.style.backgroundColor) == randHex.innerHTML) {
            indicators.style.backgroundColor = "#23db3f"
            cur_streak++
            streak.innerHTML = cur_streak

            if (difficulty === "easy") {
                if (cur_streak > e_highest_streak) {
                    console.log("hi")
                    e_highest_streak = cur_streak
                    hstreak.innerHTML = e_highest_streak
                    localStorage.setItem("e_hstreak", e_highest_streak)
                }
            } else if (difficulty === "average") {
                if (cur_streak > a_highest_streak) {
                    console.log("hi")
                    a_highest_streak = cur_streak
                    hstreak.innerHTML = a_highest_streak
                    localStorage.setItem("a_hstreak", a_highest_streak)
                }
            } else if (difficulty === "hard") {
                if (cur_streak > h_highest_streak) {
                    console.log("hi")
                    h_highest_streak = cur_streak
                    hstreak.innerHTML = h_highest_streak
                    localStorage.setItem("h_hstreak", h_highest_streak)
                }
            }
        } else {
            indicators.style.backgroundColor = "#bf3232"
            cur_streak = 0
            streak.innerHTML = cur_streak
        }
        randomHex()
        indicators.classList.add("anim")
        indicators.addEventListener("animationend", () => {
            indicators.classList.remove("anim")
        })
    })
})