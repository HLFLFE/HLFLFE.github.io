const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener("scroll", () => {

    let current = "";

    document
        .querySelectorAll("section")
        .forEach(section => {

            const top =
                section.offsetTop - 150;

            if(window.scrollY >= top) {
                current = section.id;
            }
        });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === `#${current}`
        ) {
            link.classList.add("active");
        }
    });
});