import hamburgerMenu from "./dom/menu_hamburger.js";
import {clock, alarm} from "./dom/clock_alarm.js";

const d = document;

d.addEventListener("DOMContentLoaded", (e) => {

    hamburgerMenu(".panel-btn", ".panel", ".menu a");
    clock("#clock", "#start-clock", "#stop-clock");
    alarm("#audio", "#start-alarm", "#stop-alarm")
})
