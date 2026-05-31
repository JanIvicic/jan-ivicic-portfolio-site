const items = document.querySelectorAll(".item");
const sections = document.querySelectorAll(".section");

let activeId = null;
let isSnapping = false;

function setActive(id) {
    if (activeId === id) return;
    activeId = id;

    items.forEach(i => i.classList.remove("active"));
    const item = document.querySelector(`[data-target="${id}"]`);
    if (item) item.classList.add("active");

    const sec = document.getElementById(id);
    if (sec) {
        document.body.style.background = sec.dataset.color;
    }
}

function getClosestSection() {
    const center = window.innerHeight / 2;

    let closest = null;
    let minDist = Infinity;

    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        const secCenter = rect.top + rect.height / 2;
        const dist = Math.abs(center - secCenter);

        if (dist < minDist) {
            minDist = dist;
            closest = sec;
        }
    });

    return closest;
}

function snapTo(section) {
    if (!section || isSnapping) return;

    isSnapping = true;

    section.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    setTimeout(() => {
        isSnapping = false;
    }, 500);
}

let ticking = false;

window.addEventListener("scroll", () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
        const closest = getClosestSection();

        if (closest && closest.id !== activeId) {
            setActive(closest.id);
            snapTo(closest);
        }

        ticking = false;
    });
});

items.forEach(item => {
    item.addEventListener("click", () => {
        const sec = document.getElementById(item.dataset.target);

        setActive(sec.id);
        snapTo(sec);
    });
});

window.addEventListener("load", () => {
    const intro = document.getElementById("intro");
    setActive("intro");

    document.body.style.background = intro.dataset.color;
});