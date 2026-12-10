//ScrollMagic - Adds is-visible class to elements when they are scrolled into view//
//Add the class .scroll-animation to a div to trigger//

document.addEventListener("DOMContentLoaded", function () {


    //FANCYBOX for modals//

    Fancybox.bind('[data-fancybox]');


    //ScrollMagic//

    if (!document.querySelector('html').classList.contains('homepage')) {
        document.querySelector('nav').classList.add('scrolled');
    }

    if (typeof ScrollMagic === "undefined") {
        console.error("ScrollMagic did not load.");
        return;
    }

    const controller = new ScrollMagic.Controller();
    const animationElements = document.querySelectorAll(".scroll-animation");

    animationElements.forEach(function (element) {
        new ScrollMagic.Scene({
            triggerElement: element,
            triggerHook: 0.88,
            reverse: true
        })
        .setClassToggle(element, "is-visible")
        .addTo(controller);
    });




    //Project Filters//
    const categories = document.querySelectorAll("span.category");
    const groups = document.querySelectorAll("div.main-group");
    const clearButton = document.getElementById("clearFilters");

    let selectedCategories = [];

    function filterGroups() {

        groups.forEach(group => {

            const groupCategories = group.dataset.categories
                .split(/\s+/);

            const matches = selectedCategories.length === 0 ||
                selectedCategories.some(cat =>
                    groupCategories.includes(cat)
                );

            group.style.display = matches ? "" : "none";

        });

    }

    // Category selection
    categories.forEach(category => {

        category.addEventListener("click", function () {

            const value = this.dataset.category;

            if (selectedCategories.includes(value)) {

                selectedCategories = selectedCategories.filter(
                    item => item !== value
                );

                this.classList.remove("active");

            } else {

                selectedCategories.push(value);
                this.classList.add("active");

            }

            filterGroups();

        });

    });

    // Clear all filters
    clearButton.addEventListener("click", function () {

        selectedCategories = [];

        categories.forEach(category => {
            category.classList.remove("active");
        });

        filterGroups();

    });


});




document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector("nav");

    if (!nav) return;

    if (document.querySelector('html').classList.contains('homepage')) {
        function updateNav() {
            nav.classList.toggle("scrolled", window.scrollY >= 50);
        }
    
        window.addEventListener("scroll", updateNav);
        updateNav();
    }

});




// function loadingAnimation() {
    
//     document.querySelector('body').classList.add('hold');
//     document.querySelector('.hp-banner-image').classList.add('loaded');
//     document.querySelector('.loading-animation').classList.add('loaded');
//     document.querySelector('nav').classList.remove('loaded');
    
//     setTimeout(() => {
//         document.querySelector('.hp-banner-image').classList.remove('loaded');
//         document.querySelector('.loading-animation').classList.remove('loaded');
//         document.querySelector('body').classList.remove('hold');
//     }, 3000);
//     setTimeout(() => {
//         document.querySelector('nav').classList.add('loaded');
//     }, 3500);
    
//     sessionStorage.setItem('hasRun', 'true');

// }

