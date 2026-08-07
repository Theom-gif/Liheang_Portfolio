<template>
    <section id="projects" class="section projects-section">
        <div class="container projects-container">
            <div class="projects-header">
                <span class="eyebrow">— Selected Work</span>
                <h2 class="title">
                    <span class="title-light">Exploring my</span><br/>
                    <span class="title-bold">Recent Projects</span>
                </h2>
            </div>

            <div class="projects-grid">
                <!-- Column 1 -->
                <div class="experience-card">
                    <div class="card-header">
                        <div class="icon-circle">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                                <polyline points="2 17 12 22 22 17"></polyline>
                                <polyline points="2 12 12 17 22 12"></polyline>
                            </svg>
                        </div>
                        <h3>Full-Stack Apps</h3>
                    </div>
                    <div class="timeline">
                        <div class="timeline-item" v-for="(project, index) in fullstackProjects" :key="index">
                            <span class="timeline-date">{{ project.tags }}</span>
                            <h4 class="timeline-title">{{ project.title }}</h4>
                            <p class="timeline-desc">{{ project.description }}</p>
                            <div class="timeline-links">
                                <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" class="timeline-link">
                                    {{ link.text }} &rarr;
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Column 2 -->
                <div class="experience-card">
                    <div class="card-header">
                        <div class="icon-circle">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="3" y1="9" x2="21" y2="9"></line>
                                <line x1="9" y1="21" x2="9" y2="9"></line>
                            </svg>
                        </div>
                        <h3>Frontend Projects</h3>
                    </div>
                    <div class="timeline">
                        <div class="timeline-item" v-for="(project, index) in frontendProjects" :key="index">
                            <span class="timeline-date">{{ project.tags }}</span>
                            <h4 class="timeline-title">{{ project.title }}</h4>
                            <p class="timeline-desc">{{ project.description }}</p>
                            <div class="timeline-links">
                                <a v-for="link in project.links" :key="link.url" :href="link.url" target="_blank" class="timeline-link">
                                    {{ link.text }} &rarr;
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const fullstackProjects = [
    {
        title: 'E-Library System',
        description: 'A full web-based e-library platform built with React.js and Laravel, focused on smooth browsing, book management, and a clean user experience.',
        tags: 'React.js / Laravel / Full-Stack',
        links: [
            { text: 'Live Demo', url: 'https://e-library.app/' },
            { text: 'Portal Login', url: 'https://e-library-portal.app/login' }
        ]
    },
    {
        title: 'E-Commerce Web App',
        description: 'A full-stack e-commerce application built with Laravel and MySQL, featuring an admin dashboard, product management, and order tracking.',
        tags: 'Laravel / MySQL / Backend',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Theom-gif/E-commerce_server.git' }
        ]
    }
];

const frontendProjects = [
    {
        title: 'Quiz App',
        description: 'A collaborative quiz application built with 3 team members, helping build the interface and app logic with HTML, CSS, and JavaScript.',
        tags: 'HTML / CSS / JavaScript',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Thalita-168/A1-Quiz_App.git' }
        ]
    },
    {
        title: 'Coffee of Thoughts',
        description: 'An individual e-commerce website built with HTML, CSS, and responsive design for a clean shopping experience across devices.',
        tags: 'HTML / CSS / Design',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Theom-gif/Coffee-of-Thoughts.git' }
        ]
    },
    {
        title: 'POS System',
        description: 'An individual point-of-sale system built with HTML, CSS, and algorithmic logic to support sales processing and a smooth checkout.',
        tags: 'HTML / CSS / Algorithms',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Theom-gif/POS_SYSTEM.git' }
        ]
    }
];
</script>

<style scoped>
.projects-section {
    padding: 6rem 0;
    text-align: center;
    background-color: #ffffff;
}

.projects-header {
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

.projects-grid {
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
    background-color: var(--accent);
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
    gap: 2.5rem;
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
    font-weight: 600;
    margin-bottom: 0.25rem;
}

.timeline-title {
    margin: 0 0 0.5rem 0;
    font-size: 1.15rem;
    color: #111827;
    font-weight: 700;
}

.timeline-desc {
    margin: 0 0 1rem 0;
    font-size: 0.95rem;
    color: #6b7280;
    line-height: 1.6;
}

.timeline-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.timeline-link {
    font-size: 0.85rem;
    color: var(--primary);
    font-weight: 600;
    text-decoration: none;
    transition: color 0.2s ease;
}

.timeline-link:hover {
    color: var(--accent);
}
</style>
