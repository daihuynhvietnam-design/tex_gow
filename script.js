function toggleMenu() {
    const menu = document.querySelector(".menu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.position = "absolute";
        menu.style.top = "82px";
        menu.style.left = "0";
        menu.style.width = "100%";
        menu.style.background = "white";
        menu.style.padding = "20px";
    }
}