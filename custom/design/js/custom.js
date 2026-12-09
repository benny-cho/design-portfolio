//ScrollMagic - Adds is-visible class to elements when they are scrolled into view//
//Add the class .scroll-animation to a div to trigger//

document.addEventListener("DOMContentLoaded", function () {


    //FANCYBOX for modals//

    Fancybox.bind('[data-fancybox]');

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




    const name = document.querySelectorAll('.my-work-filters-tags .category');

    name.forEach((e) => {
        e.addEventListener('click', () => {

            if (e.classList.contains('active')) {
                e.classList.remove('active');
            } else {
                e.classList.add('active');
            }
            
            const unmatchingDivs = document.querySelectorAll(`.main-group:not(.${e.id})`);

            unmatchingDivs.forEach(div => {
                if (div.classList.contains('hide-me')) {
                    div.classList.remove('hide-me', 'locked');
                } else {
                    div.classList.add('hide-me');
                }
            });


            const matchingDivs = document.querySelectorAll(`.main-group.${e.id}`);

            matchingDivs.forEach(div => {
                if (div.classList.contains('locked')) {
                    div.classList.remove('locked');
                } else {
                    div.classList.add('locked');
                }
            });
        });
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




function loadingAnimation() {
    
    document.querySelector('body').classList.add('hold');
    document.querySelector('.hp-banner-image').classList.add('loaded');
    document.querySelector('.loading-animation').classList.add('loaded');
    document.querySelector('nav').classList.remove('loaded');
    
    setTimeout(() => {
        document.querySelector('.hp-banner-image').classList.remove('loaded');
        document.querySelector('.loading-animation').classList.remove('loaded');
        document.querySelector('body').classList.remove('hold');
    }, 3000);
    setTimeout(() => {
        document.querySelector('nav').classList.add('loaded');
    }, 3500);
    
    sessionStorage.setItem('hasRun', 'true');

}

