// Close the mobile navigation menu automatically when a link is tapped.
document.addEventListener("DOMContentLoaded", function () {

    var collapseEl = document.getElementById("mainNavigation");
    if (!collapseEl) return;

    var navLinks = collapseEl.querySelectorAll(".nav-link, .appointment-btn");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (collapseEl.classList.contains("show") && window.bootstrap) {
                var instance = window.bootstrap.Collapse.getOrCreateInstance(collapseEl);
                instance.hide();
            }
        });
    });

});


// Reveal sections as they scroll into view. Skipped entirely for users
// who prefer reduced motion — their content is already visible via CSS.
document.addEventListener("DOMContentLoaded", function () {

    var prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) {
            el.classList.add("is-visible");
        });
        return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    revealEls.forEach(function (el) {
        observer.observe(el);
    });

});

