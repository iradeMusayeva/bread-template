window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.style.background = window.scrollY > 100 ? "white" : "transparent";
    header.style.color = window.scrollY > 100 ? "black" : "white";
});
const headOne = document.querySelector("header .header .logo h1");
const nav = document.querySelectorAll("header .header nav ul li a");
window.addEventListener("scroll", () => {
    // const header = document.querySelector("header");
    if (window.scrollY > 100) {

        headOne.classList.add("black");
        nav.forEach(link => link.classList.add("black"));
    } else {
        headOne.classList.remove("black");
        nav.forEach(link => link.classList.remove("black"));
    }
});