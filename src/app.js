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
const hstreak = document.querySelector("#HIGHEST-STREAK-COUNTER");

let cur_streak = 0
let highest_streak

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme")) {
        body.dataset.theme = localStorage.getItem("theme");
    };
    // introbox.showModal();
    if (!(localStorage.getItem("has_visited"))) {
        introbox.showModal();
        localStorage.setItem("has_visited", true)
    }

    if (localStorage.getItem("hstreak") === null || localStorage.getItem("hstreak") === undefined) {
        highest_streak = 0
        hstreak.innerHTML = highest_streak
    } else {
        highest_streak = localStorage.getItem("hstreak")
        hstreak.innerHTML = highest_streak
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
            randomHex()
        } else if (btn === hardbtn) {
            difficulty = "hard"
            landiffsect.classList.add("done")
            opts.classList.add("grid-rows-3")
        }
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

            if (cur_streak > highest_streak) {
                console.log("hi")
                highest_streak = cur_streak
                hstreak.innerHTML = highest_streak
                localStorage.setItem("hstreak", highest_streak)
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