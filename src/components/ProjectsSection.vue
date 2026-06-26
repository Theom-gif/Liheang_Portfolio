<template>
    <section id="projects" class="section">
        <div class="container">
            <h2 class="section-title">Recent Projects</h2>
            <div class="projects-grid">
                <div class="project-card" v-for="project in projects" :key="project.title">
                    <div class="project-thumb" :class="project.thumbClass" :style="{ backgroundImage: `url('${project.image}')` }"></div>
                    <div class="project-info">
                        <h3>{{ project.title }}</h3>
                        <p>{{ project.description }}</p>
                        <div class="tags">{{ project.tags }}</div>
                        <div class="project-links">
                            <template v-for="(link, index) in project.links" :key="index">
                                <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.text }}</a>
                                <template v-if="index < project.links.length - 1"> / </template>
                            </template>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
    {
        title: 'E-Library System',
        description: 'A full web-based e-library platform built with React.js and Laravel, focused on smooth browsing, book management, and a clean user experience. I worked with GitHub and Jira, and served as Scrum Master during the project.',
        tags: 'React.js / Laravel / GitHub / Jira / Scrum Master',
        image: '/images/image.png',
        links: [
            { text: 'Live Demo', url: 'https://e-library.app/' },
            { text: 'Portal Login', url: 'https://e-library-portal.app/login' }
        ]
    },
    {
        title: 'Quiz App',
        description: 'A collaborative quiz application built with 3 team members. I worked as a developer on the project, helping build the interface and app logic with HTML, CSS, and JavaScript.',
        tags: 'HTML / CSS / JavaScript / Team of 3',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Thalita-168/A1-Quiz_App.git' }
        ]
    },
    {
        title: 'Coffee of Thoughts',
        description: 'An individual e-commerce website built with HTML, CSS, and responsive design. I handled the full layout and user interface to create a clean shopping experience across devices.',
        tags: 'HTML / CSS / Responsive Design / Solo Project',
        image: '/images/image copy 3.png',
        thumbClass: 'project-thumb-contain',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Theom-gif/Coffee-of-Thoughts.git' }
        ]
    },
    {
        title: 'POS System',
        description: 'An individual point-of-sale system built with HTML, CSS, and algorithmic logic. I handled the full interface and core flow to support sales processing and a smooth checkout experience.',
        tags: 'HTML / CSS / Algorithms / Solo Project',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
        links: [
            { text: 'GitHub Repo', url: 'https://github.com/Theom-gif/POS_SYSTEM.git' }
        ]
    }
])
</script>
