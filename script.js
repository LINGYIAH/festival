// wait for page to load then run carousel
function initCarousel() {
    let slides = [
        { img: "spring.jpg", title: "Spring Festival", caption: "family reunion + fireworks" },
        { img: "lantern.jpg", title: "Lantern Festival", caption: "lanterns & sweet balls" },
        { img: "longzhou.jpg", title: "Dragon Boat Festival", caption: "boat races & zongzi" },
        { img: "midautumn.jpg", title: "Mid-Autumn Festival", caption: "mooncakes & full moon" },
        { img: "doubleninth.jpg", title: "Double Ninth Festival", caption: "climbing & chrysanthemums" },
        { img: "laba.jpg", title: "Laba Festival", caption: "porridge & garlic" }
    ];
    let idx = 0;
    let timer = null;
    const delay = 3800;

    let container = document.getElementById("carouselSlides");
    let prevBtn = document.getElementById("prevBtn");
    let nextBtn = document.getElementById("nextBtn");
    let dotsBox = document.getElementById("carouselDots");
    let captionEl = document.getElementById("carouselCaption");
    let wrapper = document.getElementById("carouselWrapper");

    if (!container) return;

    function build() {
        container.innerHTML = "";
        for (let i = 0; i < slides.length; i++) {
            let div = document.createElement("div");
            div.className = "slide";
            if (i === 0) div.classList.add("active");
            let img = document.createElement("img");
            img.src = slides[i].img;
            img.alt = slides[i].title;
            img.onerror = function() { this.style.background = "#dac2a6"; };
            div.appendChild(img);
            container.appendChild(div);
        }
        if (dotsBox) {
            dotsBox.innerHTML = "";
            for (let i = 0; i < slides.length; i++) {
                let dot = document.createElement("span");
                dot.className = "dot";
                if (i === idx) dot.classList.add("active-dot");
                dot.addEventListener("click", function() {
                    goTo(i);
                    resetTimer();
                });
                dotsBox.appendChild(dot);
            }
        }
        update();
    }

    function update() {
        let allSlides = document.querySelectorAll(".slide");
        for (let i = 0; i < allSlides.length; i++) {
            if (i === idx) allSlides[i].classList.add("active");
            else allSlides[i].classList.remove("active");
        }
        let dots = document.querySelectorAll(".dot");
        for (let i = 0; i < dots.length; i++) {
            if (i === idx) dots[i].classList.add("active-dot");
            else dots[i].classList.remove("active-dot");
        }
        if (captionEl) captionEl.innerText = slides[idx].title + " · " + slides[idx].caption;
    }

    function goTo(i) {
        if (i < 0) i = slides.length - 1;
        if (i >= slides.length) i = 0;
        idx = i;
        update();
    }

    function next() { goTo(idx + 1); }
    function prev() { goTo(idx - 1); }

    function start() {
        if (timer) clearInterval(timer);
        timer = setInterval(() => next(), delay);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function resetTimer() { stop(); start(); }

    // replace old buttons to avoid double binding
    let newPrev = prevBtn.cloneNode(true);
    let newNext = nextBtn.cloneNode(true);
    if (prevBtn && prevBtn.parentNode) prevBtn.parentNode.replaceChild(newPrev, prevBtn);
    if (nextBtn && nextBtn.parentNode) nextBtn.parentNode.replaceChild(newNext, nextBtn);
    
    newPrev.addEventListener("click", (e) => {
        e.preventDefault();
        prev();
        resetTimer();
    });
    newNext.addEventListener("click", (e) => {
        e.preventDefault();
        next();
        resetTimer();
    });

    if (wrapper) {
        wrapper.addEventListener("mouseenter", stop);
        wrapper.addEventListener("mouseleave", start);
    }

    build();
    start();
}

// vue app
const { createApp, ref, computed } = Vue;
createApp({
    setup() {
        // festival data for cards, table, modal
        const festivals = ref([
            { id: "spring", name: "Spring Festival", lunar: "1st day of 1st lunar month", date2026: "Feb 17, 2026", brief: "Family reunion, firecrackers, red envelopes", imgSrc: "spring.jpg", origin: "Started from ancient year-end rituals.", customs: "Pasting couplets, staying up late, giving hongbao", food: "Dumplings, rice cake", legend: "Nian monster fears red and loud noises.", customsShort: "Reunion, red envelopes" },
            { id: "lantern", name: "Lantern Festival", lunar: "15th day of 1st lunar month", date2026: "Mar 3, 2026", brief: "Watching lanterns, guessing riddles, eating tangyuan", imgSrc: "lantern.jpg", origin: "Han Dynasty Buddhist influence.", customs: "Lantern displays, lion dances", food: "Sweet rice balls", legend: "Emperor Ming promoted it.", customsShort: "Lanterns, tangyuan" },
            { id: "dragonboat", name: "Dragon Boat Festival", lunar: "5th day of 5th lunar month", date2026: "Jun 19, 2026", brief: "Dragon boat racing, zongzi, hanging wormwood", imgSrc: "longzhou.jpg", origin: "In memory of poet Qu Yuan.", customs: "Boat racing, wearing perfume pouches", food: "Zongzi", legend: "Qu Yuan drowned; people threw rice to save his body.", customsShort: "Dragon boat, zongzi" },
            { id: "qixi", name: "Qixi Festival", lunar: "7th day of 7th lunar month", date2026: "Aug 19, 2026", brief: "Chinese Valentine's Day, needlework contests", imgSrc: "qixi.jpg", origin: "Cowherd and Weaver Girl legend.", customs: "Threading needles, praying for skills", food: "Qiaoguo", legend: "Separated by Milky Way, magpies make a bridge once a year.", customsShort: "Needlework, romance" },
            { id: "midautumn", name: "Mid-Autumn Festival", lunar: "15th day of 8th lunar month", date2026: "Sep 25, 2026", brief: "Moon gazing, mooncakes, family togetherness", imgSrc: "midautumn.jpg", origin: "Autumn equinox moon worship.", customs: "Eating mooncakes, appreciating the moon", food: "Mooncakes, pomelos", legend: "Chang'e flies to the moon.", customsShort: "Mooncakes, family" },
            { id: "double9", name: "Double Ninth Festival", lunar: "9th day of 9th lunar month", date2026: "Oct 28, 2026", brief: "Hiking, admiring chrysanthemums, respecting elders", imgSrc: "doubleninth.jpg", origin: "Belief in two yang numbers.", customs: "Climbing mountains, drinking chrysanthemum wine", food: "Chongyang cake", legend: "Huan Jing climbed to avoid plague.", customsShort: "Climbing, honoring elders" },
            { id: "laba", name: "Laba Festival", lunar: "8th day of 12th lunar month", date2026: "Jan 26, 2026", brief: "Eating Laba porridge, pickling Laba garlic", imgSrc: "laba.jpg", origin: "Buddha's enlightenment story.", customs: "Cooking Laba porridge, making Laba garlic", food: "Laba porridge (mixed grains)", legend: "Zhu Yuanzhang found grains in a rat hole and made porridge.", customsShort: "Porridge, garlic" }
        ]);

        // accordion items
        const accordionItems = ref([
            { title: "Spring Festival", body: "Family reunions, red envelopes, firecrackers, dumplings." },
            { title: "Lantern Festival", body: "Lanterns, riddles, sweet tangyuan." },
            { title: "Dragon Boat Festival", body: "Boat races, zongzi, wormwood." },
            { title: "Qixi Festival", body: "Needlework contests, love story." },
            { title: "Mid-Autumn Festival", body: "Mooncakes, family gatherings." },
            { title: "Double Ninth Festival", body: "Climbing mountains, chrysanthemum wine." },
            { title: "Laba Festival", body: "Mixed grain porridge, pickled garlic. Starts New Year prep." }
        ]);

        // table show/hide
        const tableVisible = ref(false);
        const toggleTable = () => { tableVisible.value = !tableVisible.value; };

        // search filter
        const searchKeyword = ref("");
        const filteredFestivals = computed(() => {
            let kw = searchKeyword.value.trim().toLowerCase();
            if (!kw) return festivals.value;
            return festivals.value.filter(f =>
                f.name.toLowerCase().includes(kw) ||
                f.brief.toLowerCase().includes(kw) ||
                f.customs.toLowerCase().includes(kw)
            );
        });

        // tiny email form (kept for requirement)
        const subscribeEmail = ref("");
        const subscribeMsg = ref("");
        const subscribe = () => {
            if (!subscribeEmail.value || !subscribeEmail.value.includes("@")) {
                subscribeMsg.value = "need a valid email :/";
            } else {
                subscribeMsg.value = "thanks! (demo)";
                subscribeEmail.value = "";
                setTimeout(() => { subscribeMsg.value = ""; }, 2000);
            }
        };

        // modal for card click
        const modal = document.createElement("div");
        modal.id = "detailModal";
        modal.className = "modal";
        modal.innerHTML = `<div class="modal-inner"><span class="modal-close" id="modalCloseBtn">&times;</span><div class="modal-title" id="modalFestTitle"></div><div class="modal-detail" id="modalFestDetail"></div></div>`;
        document.body.appendChild(modal);
        const closeBtn = document.getElementById("modalCloseBtn");
        const modalTitle = document.getElementById("modalFestTitle");
        const modalBody = document.getElementById("modalFestDetail");
        const closeModal = () => { modal.style.display = "none"; };
        if (closeBtn) closeBtn.addEventListener("click", closeModal);
        window.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

        const openModal = (fest) => {
            modalTitle.innerText = fest.name;
            let foodImg = `${fest.id}_food.jpg`;
            let legendImg = `${fest.id}_legend.jpg`;
            modalBody.innerHTML = `
                <p><strong>Origin</strong><br>${fest.origin}</p>
                <p><strong>Customs</strong><br>${fest.customs}</p>
                <p><strong>Food</strong><br>${fest.food}</p>
                <img src="${foodImg}" alt="${fest.name} food" style="max-width:100%; border-radius:16px; margin:8px 0;">
                <p><strong>Legend</strong><br>${fest.legend}</p>
                <img src="${legendImg}" alt="${fest.name} legend" style="max-width:100%; border-radius:16px; margin:8px 0;">
                <hr>
                <p>${fest.lunar} (${fest.date2026})</p>
            `;
            modal.style.display = "flex";
        };

        return { festivals, accordionItems, tableVisible, toggleTable, searchKeyword, filteredFestivals, subscribeEmail, subscribeMsg, subscribe, openModal };
    }
}).mount('#app');

// smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        let targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            let targetEl = document.getElementById(targetId.substring(1));
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// start carousel after a short delay to be safe
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initCarousel, 100));
} else {
    setTimeout(initCarousel, 100);
}