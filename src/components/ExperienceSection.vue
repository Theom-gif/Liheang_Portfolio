<template>
    <section id="experience" class="section experience-section">
        <div class="container experience-container">
            <div class="experience-header">
                <span class="eyebrow">— Education & Work</span>
                <h2 class="title">
                    <span class="title-light">My Academic and</span><br/>
                    <span class="title-bold">Professional Journey</span>
                </h2>
            </div>

            <div class="experience-grid">
                <!-- Education Column -->
                <div class="experience-card">
                    <div class="card-header">
                        <div class="icon-circle">
                            <!-- SVG for graduation cap -->
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                            </svg>
                        </div>
                        <h3>Education</h3>
                    </div>
                    <div class="timeline">
                        <div class="timeline-item" v-for="(item, index) in education" :key="index">
                            <span class="timeline-date">{{ item.date }}</span>
                            <h4 class="timeline-title">{{ item.title }}</h4>
                            <p class="timeline-desc">{{ item.description }}</p>
                        </div>
                    </div>
                </div>

                <!-- Work Experience Column -->
                <div class="experience-card">
                    <div class="card-header">
                        <div class="icon-circle">
                            <!-- SVG for briefcase -->
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                            </svg>
                        </div>
                        <h3>Work Experience</h3>
                    </div>
                    <div class="timeline">
                        <div class="timeline-item" v-for="(item, index) in work" :key="index">
                            <span class="timeline-date">{{ item.date }}</span>
                            <h4 class="timeline-title">{{ item.title }}</h4>
                            <p class="timeline-desc">{{ item.description }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const education = [
    { date: "2012-2014", title: "Harmony Institute", description: "Master in Visual Arts" },
    { date: "2008-2012", title: "Aurora Academy", description: "Master in Visual Arts" },
    { date: "1996-2008", title: "Crystalbrook", description: "Master in Visual Arts" }
];

const work = [
    { date: "2018-2024", title: "Insightlancer", description: "Master in Visual Arts" },
    { date: "2016-2018", title: "Self-Employed", description: "Master in Visual Arts" },
    { date: "2014-2016", title: "KG Graphics Studio", description: "Master in Visual Arts" }
];
</script>

<style scoped>
.experience-section {
    padding: 6rem 0;
    text-align: center;
    background-color: #ffffff;
}

.experience-header {
    margin-bottom: 4rem;
}

.eyebrow {
    color: #f59e0b;
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-block;
    margin-bottom: 1.5rem;
    letter-spacing: 0.05em;
    background-color: #f0f5ff;
    border: 1px solid #dbeafe;
    padding: 0.4rem 1.2rem;
    border-radius: 999px;
    text-transform: uppercase;
}

.title {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.2;
    margin: 0;
    font-family: var(--heading, 'Outfit', sans-serif);
}

.title-light {
    color: #f59e0b;
    font-style: italic;
    font-weight: 400;
}

.title-bold {
    color: #111827;
    font-weight: 800;
}

.experience-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
    max-width: 1000px;
    margin: 0 auto;
    text-align: left;
}

.experience-card {
    background-color: #f8f9fa;
    border-radius: 12px;
    padding: 2.5rem;
    border: 1px solid rgba(0,0,0,0.03);
}

.card-header {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-bottom: 2.5rem;
}

.icon-circle {
    background-color: #f59e0b;
    color: #ffffff;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.card-header h3 {
    margin: 0;
    font-size: 1.5rem;
    color: #111827;
    font-weight: 700;
}

.timeline {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    position: relative;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background-color: #e5e7eb;
}

.timeline-item {
    padding-left: 1.5rem;
    position: relative;
}

.timeline-item::before {
    content: '';
    position: absolute;
    left: -4px;
    top: 6px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #ffffff;
    border: 2px solid #e5e7eb;
}

.timeline-date {
    display: block;
    font-size: 0.85rem;
    color: #9ca3af;
    font-weight: 500;
    margin-bottom: 0.25rem;
}

.timeline-title {
    margin: 0 0 0.25rem 0;
    font-size: 1.15rem;
    color: #111827;
    font-weight: 700;
}

.timeline-desc {
    margin: 0;
    font-size: 0.95rem;
    color: #6b7280;
}
</style>
