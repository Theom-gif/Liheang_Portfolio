<template>
    <section id="home" class="hero-new">
        <div class="container hero-layout-new">
            <div class="hero-content">
                <div class="hello-badge">
                    <span class="corner top-left"></span>
                    <span class="corner top-right"></span>
                    <span class="corner bottom-left"></span>
                    <span class="corner bottom-right"></span>
                    Hello There!
                </div>
                
                <h1 class="hero-title">
                    I'm <span class="highlight">Liheang,</span><br/>
                    Web Developer<br/>
                    <span class="sub-highlight">Vue &amp; Laravel.</span>
                </h1>
                
                <p class="hero-desc" ref="heroDescRef">
                    {{ texts.description }}
                </p>
                
                <div class="hero-buttons">
                    <a href="#projects" class="btn-primary-new">
                        <span class="btn-text">View My Portfolio</span>
                        <span class="btn-icon">
                            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        </span>
                    </a>
                    <a href="#contact" class="btn-secondary-new">Start a Chat</a>
                    <a href="/docs/Liheang_Heng_CV_and_CL.pdf" class="btn-outline-new" download>Download CV</a>
                </div>
            </div>
            
            <div class="hero-image-wrapper">
                <div class="blob-bg"></div>
                <img src="/images/image copy 2.png" alt="Liheang portrait" class="portrait-img">
                
                <!-- Floating Badges -->
                <div class="floating-badge badge-1">
                    <div class="stamp-circle">
                        <div class="stamp-inner">HIRE<br/>ME</div>
                    </div>
                </div>
                
                <div class="floating-badge badge-2">
                    <span class="arrow-icon yellow-arrow">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11 2L20 12L11 22L7 18L13 12L7 6L11 2Z"/></svg>
                    </span>
                    <div class="badge-pill yellow-pill">Responsive Layouts</div>
                </div>
                
                <div class="floating-badge badge-3">
                    <span class="arrow-icon green-arrow">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11 2L20 12L11 22L7 18L13 12L7 6L11 2Z"/></svg>
                    </span>
                    <div class="badge-pill green-pill">Fast Builds</div>
                </div>
            </div>
        </div>
        
        <div class="hero-bottom-bar"></div>
        <div class="hero-bottom-yellow"></div>
    </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const heroDescRef = ref(null)

const texts = {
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
        if (heroDescRef.value) heroDescRef.value.textContent = texts.description;
        return;
    }

    await wait(400);
    await typeText(heroDescRef.value, texts.description, 15);
})
</script>

<style scoped>
.hero-new {
    position: relative;
    padding: 10rem 0 6rem;
    overflow: hidden;
    background-color: #ffffff;
}

.hero-layout-new {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: center;
    position: relative;
    z-index: 10;
}

.hello-badge {
    position: relative;
    display: inline-block;
    padding: 0.5rem 1.25rem;
    border: 1px solid #1f2937;
    font-size: 0.95rem;
    font-weight: 700;
    color: #4b5563;
    margin-bottom: 2.5rem;
}

.corner {
    position: absolute;
    width: 8px;
    height: 8px;
    background-color: #f59e0b;
    border: 1px solid #1f2937;
}

.top-left { top: -4px; left: -4px; }
.top-right { top: -4px; right: -4px; }
.bottom-left { bottom: -4px; left: -4px; }
.bottom-right { bottom: -4px; right: -4px; }

.hero-title {
    font-size: clamp(2.5rem, 4.5vw, 4.5rem);
    line-height: 1.15;
    color: #1f2937;
    margin-bottom: 1.5rem;
    font-family: var(--heading, 'Outfit', sans-serif);
    font-weight: 800;
}

.highlight {
    color: #f59e0b;
    font-style: italic;
    position: relative;
}

.highlight::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 5px;
    width: 100%;
    height: 4px;
    background-color: #f59e0b;
}

.sub-highlight {
    color: #1f2937;
}

.hero-desc {
    color: #6b7280;
    font-size: 1.05rem;
    line-height: 1.8;
    max-width: 480px;
    margin-bottom: 2.5rem;
    min-height: 80px;
}

.hero-buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
}

.btn-primary-new {
    display: flex;
    align-items: center;
    background-color: #14532d;
    color: white;
    border-radius: 999px;
    padding: 0.4rem 0.4rem 0.4rem 1.5rem;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    transition: transform 0.2s;
    box-shadow: 0 10px 20px rgba(20, 83, 45, 0.2);
}

.btn-primary-new:hover {
    transform: translateY(-3px);
}

.btn-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    background-color: #f59e0b;
    border-radius: 50%;
    margin-left: 1rem;
    color: #111827;
}

.btn-secondary-new, .btn-outline-new {
    display: inline-block;
    padding: 0.85rem 1.75rem;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    border: 1px solid #1f2937;
    color: #1f2937;
    transition: all 0.2s;
}

.btn-secondary-new:hover, .btn-outline-new:hover {
    background-color: #1f2937;
    color: white;
    transform: translateY(-3px);
}

/* Image Side */
.hero-image-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
}

.blob-bg {
    position: absolute;
    width: 95%;
    aspect-ratio: 1;
    background-color: #f59e0b;
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    z-index: 1;
    top: 2%;
    right: 2%;
    animation: blobMorph 8s ease-in-out infinite alternate;
}

@keyframes blobMorph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
}

.portrait-img {
    position: relative;
    z-index: 2;
    width: 95%;
    border-radius: 24px;
    border: 8px solid #ffffff;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.floating-badge {
    position: absolute;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.badge-1 {
    top: 15%;
    right: -5%;
}

.stamp-circle {
    width: 90px;
    height: 90px;
    background-color: #14532d;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    border: 2px dashed #f59e0b;
    text-align: center;
    transform: rotate(15deg);
}

.stamp-inner {
    font-size: 0.85rem;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: 0.1em;
}

.badge-2 {
    bottom: 25%;
    right: -10%;
}

.badge-3 {
    bottom: 10%;
    left: -10%;
    flex-direction: row-reverse;
}

.badge-pill {
    padding: 0.6rem 1.4rem;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.95rem;
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.yellow-pill {
    background-color: #f59e0b;
    color: #111827;
}

.green-pill {
    background-color: #14532d;
    color: white;
}

.arrow-icon {
    display: flex;
    align-items: center;
}

.yellow-arrow { color: #f59e0b; transform: rotate(135deg); }
.green-arrow { color: #14532d; transform: rotate(-45deg); }
.badge-3 .green-arrow { transform: rotate(45deg); }

.hero-bottom-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 30px;
    background-color: #14532d;
    clip-path: polygon(0 100%, 100% 100%, 100% 0, 0 80%);
    z-index: 2;
}

.hero-bottom-yellow {
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 15px;
    background-color: #f59e0b;
    clip-path: polygon(0 100%, 100% 100%, 100% 0, 0 80%);
    z-index: 1;
}

@media (max-width: 900px) {
    .hero-layout-new {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .hero-buttons {
        justify-content: center;
    }
    .hero-desc {
        margin: 0 auto 2.5rem;
    }
    .hero-image-wrapper {
        order: -1;
        margin-top: 1rem;
        margin-bottom: 2rem;
    }
    .badge-2 { right: 0; }
    .badge-3 { left: 0; }
    .badge-1 { right: 5%; }
}

.typing-text.is-typing::after {
    content: '';
    display: inline-block;
    width: 2px;
    height: 1em;
    margin-left: 4px;
    background: var(--text);
    vertical-align: -0.1em;
    animation: typing-cursor 0.85s steps(1) infinite;
}

@keyframes typing-cursor {
    50% { opacity: 0; }
}
</style>
