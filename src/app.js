const body = document.querySelector("body")
const darkmodebtn = document.querySelector("#DARK-MODE-LABEL");

darkmodebtn.addEventListener("click", () => {
    if (!(body.dataset.theme === "dark")) {
        body.dataset.theme = "dark"
    } else {
        body.dataset.theme = "light"
    }
});