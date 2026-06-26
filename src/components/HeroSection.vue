<template>
    <section id="home" class="hero">
        <div class="hero-shape hero-shape-one"></div>
        <div class="hero-shape hero-shape-two"></div>
        <div class="container hero-layout">
            <div class="hero-copy">
                <p class="eyebrow" ref="eyebrowRef"></p>
                <h1>Hi, I'm <span>Liheang</span></h1>
                <p class="subtitle" ref="subtitleRef"></p>
                <p class="hero-description" ref="heroDescRef"></p>
                <div class="hero-actions">
                    <a href="#projects" class="btn btn-primary">View Projects</a>
                    <a href="#contact" class="btn btn-secondary">Start a Chat</a>
                    <a href="/docs/Liheang_Heng_CV_and_CL.pdf" class="btn btn-download" download="Liheang_Heng_CV_and_CL.pdf">Download CV &amp; CL</a>
                </div>
                <div class="hero-stats">
                    <div class="hero-stat">
                        <strong>5+</strong>
                        <span>Projects crafted</span>
                    </div>
                    <div class="hero-stat">
                        <strong>Responsive</strong>
                        <span>Mobile-first layouts</span>
                    </div>
                    <div class="hero-stat">
                        <strong>Fast</strong>
                        <span>Simple, efficient builds</span>
                    </div>
                </div>
            </div>
            <div class="hero-visual">
                <div class="hero-card">
                    <img src="/images/image copy 2.png" alt="Liheang portfolio portrait" class="hero-image" loading="lazy">
                    <div class="hero-card-body">
                        <p class="hero-card-label">Frontend Focus</p>
                        <h2>Modern design with clear UX</h2>
                        <p>I like making pages feel calm, readable, and visually balanced.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const eyebrowRef = ref(null)
const subtitleRef = ref(null)
const heroDescRef = ref(null)

const texts = {
    eyebrow: "Designing and shipping responsive web experiences",
    subtitle: "Web Developer | HTML / CSS / JavaScript",
    description: "I turn ideas into clean, responsive, and fast websites with clear structure, polished visuals, and smooth interactions."
}

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function typeText(element, text, speed) {
    if (!element) return Promise.resolve();
    
    const characters = Array.from(text);
    element.textContent = "";
    element.classList.add("typing-text", "is-typing");

    return new Promise((resolve) => {
        let index = 0;
        function step() {
            element.textContent = characters.slice(0, index).join("");
            index += 1;

            if (index <= characters.length) {
                const jitter = Math.floor(Math.random() * 18);
                setTimeout(step, speed + jitter);
            } else {
                element.classList.remove("is-typing");
                resolve();
            }
        }
        step();
    });
}

onMounted(async () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        if (eyebrowRef.value) eyebrowRef.value.textContent = texts.eyebrow;
        if (subtitleRef.value) subtitleRef.value.textContent = texts.subtitle;
        if (heroDescRef.value) heroDescRef.value.textContent = texts.description;
        return;
    }

    await wait(200);
    await typeText(eyebrowRef.value, texts.eyebrow, 22);
    await wait(180);
    await typeText(subtitleRef.value, texts.subtitle, 18);
    await wait(220);
    await typeText(heroDescRef.value, texts.description, 12);
})
</script>
