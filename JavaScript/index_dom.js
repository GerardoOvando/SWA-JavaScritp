import hamburgerMenu from "./dom/menu_hamburger.js";
import clock from "./dom/clock_alarm.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {

    hamburgerMenu(".panel-btn", ".panel", ".menu a");
    clock("#start-clock");
})
