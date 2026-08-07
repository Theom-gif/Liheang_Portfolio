<template>
    <section id="skills" class="section skills-section">
        <div class="container skills-container">
            <div class="skills-header">
                <span class="eyebrow">— MY FAVORITE SKILLS</span>
                <h2 class="title">
                    <span class="title-light">Exploring the Skills</span><br/>
                    <span class="title-bold">Behind My Designs</span>
                </h2>
            </div>

            <div class="skills-showcase">
                <div class="skill-pill-container" v-for="skill in tools" :key="skill.name">
                    <div class="skill-pill">
                        <div class="skill-icon-wrapper">
                             <div class="skill-icon" :style="{ color: skill.color }">
                                 {{ skill.short }}
                             </div>
                        </div>
                        <div class="skill-percentage">{{ skill.level }}%</div>
                    </div>
                    <p class="skill-name">{{ skill.name }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const tools = [
    { name: "CSS3 / SCSS", level: 90, short: "CSS", color: "#2563eb" },
    { name: "JavaScript", level: 70, short: "JS", color: "#eab308" },
    { name: "Vue.js", level: 75, short: "Vue", color: "#10b981" },
    { name: "GitHub", level: 85, short: "Git", color: "#1f2937" },
    { name: "Jira", level: 75, short: "Jira", color: "#2563eb" },
    { name: "Laravel", level: 70, short: "PHP", color: "#ef4444" },
    { name: "AWS", level: 65, short: "AWS", color: "#f97316" },
    { name: "WordPress", level: 78, short: "WP", color: "#3b82f6" }
];
</script>

<style scoped>
.skills-section {
    padding: 6rem 0;
    text-align: center;
}

.skills-header {
    margin-bottom: 4rem;
}

.eyebrow {
    color: var(--accent);
    font-weight: 600;
    font-size: 0.85rem;
    display: inline-block;
    margin-bottom: 1.5rem;
    letter-spacing: 0.05em;
    background-color: var(--surface-soft);
    border: 1px solid var(--border);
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
    font-weight: 400;
}

.title-bold {
    color: #111827;
    font-weight: 800;
}

.skills-showcase {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
    max-width: 900px;
    margin: 0 auto;
}

.skill-pill-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

.skill-pill {
    background-color: #f8f9fa;
    border-radius: 999px;
    padding: 10px 10px 24px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 100px;
    border: 1px solid rgba(0,0,0,0.03);
}

.skill-icon-wrapper {
    background-color: #ffffff;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    box-shadow: 0 4px 14px rgba(0,0,0,0.06);
}

.skill-icon {
    font-weight: 800;
    font-size: 1.25rem;
}

.skill-percentage {
    font-weight: 800;
    color: #111827;
    font-size: 1.15rem;
}

.skill-name {
    margin: 0;
    font-size: 0.95rem;
    color: #6b7280;
    font-weight: 500;
}
</style>
