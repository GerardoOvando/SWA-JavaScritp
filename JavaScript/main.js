const $html = document;

$html.addEventListener("DOMContentLoaded", () => {

    const $hamburger = document.querySelector(".hamburger"),
        $modalNav = document.getElementById("modal-nav"),
        $dialog = document.getElementById("modal-nav");

    $hamburger.addEventListener("click", () => {
        $modalNav.show();
    });
})