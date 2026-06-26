<template>
    <section id="skills" class="section bg-light">
        <div class="container">
            <h2 class="section-title">My Skills</h2>
            <p class="skills-intro">The tools and technologies I use to bring ideas to life.</p>
            
            <div class="skills-tabs-container">
                <div class="skills-tabs" role="tablist" aria-label="Skill categories">
                    <button 
                        type="button" 
                        v-for="tab in tabs" 
                        :key="tab.filter"
                        class="skill-tab" 
                        :class="{ 'is-active': activeFilter === tab.filter }" 
                        @click="setFilter(tab.filter)"
                    >
                        {{ tab.label }}
                    </button>
                </div>
            </div>

            <div class="skills-cards-simple">
                <div 
                    v-for="skill in filteredSkills" 
                    :key="skill.name"
                    class="skill-card-simple"
                >
                    <div class="skill-card-header">
                        <h3>{{ skill.name }}</h3>
                        <span class="skill-level-text">{{ skill.level }}%</span>
                    </div>
                    <div class="skill-track-simple">
                        <div class="skill-fill-simple" :style="{ width: `${skill.level}%` }"></div>
                    </div>
                    <p class="skill-desc-simple">{{ skill.description }}</p>
                    <div class="skill-tags-simple">
                        <span class="skill-tag-simple" v-for="tag in skill.tags" :key="tag">{{ tag }}</span>
                    </div>
                </div>
            </div>
            
            <p class="contact-intro" style="text-align: center; margin-top: 2rem;" v-if="filteredSkills.length === 0">
                No skills found for this category.
            </p>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const skillData = [
    { name: "CSS3 / SCSS", category: "frontend", level: 90, description: "Layouts, visual polish, responsive design, and reusable styling.", tags: ["Layout", "Animation", "Design"] },
    { name: "JavaScript", category: "frontend", level: 70, description: "Interactive logic, DOM updates, and dynamic UI behavior.", tags: ["ES6+", "DOM", "UI"] },
    { name: "Responsive Design", category: "frontend", level: 92, description: "Mobile-first interfaces that adapt smoothly to every screen.", tags: ["Mobile First", "Flexible", "Cross-device"] },
    { name: "Vue.js", category: "frontend", level: 75, description: "Component-driven interfaces with reactive data binding and a clean developer experience.", tags: ["Components", "Composition API", "Vite"] },
    { name: "GitHub", category: "tools", level: 85, description: "Code hosting, collaboration, pull requests, and project tracking.", tags: ["Repo", "PRs", "Collab"] },
    { name: "Jira", category: "productivity", level: 75, description: "Task tracking, sprint planning, and team workflow organization.", tags: ["Agile", "Tasks", "Sprint"] },
    { name: "Laravel", category: "backend", level: 70, description: "PHP application structure, routing, and backend feature delivery.", tags: ["PHP", "MVC", "API"] },
    { name: "AWS", category: "cloud", level: 65, description: "Basic cloud deployment, hosting, and infrastructure awareness.", tags: ["Deploy", "Cloud", "Services"] },
    { name: "WordPress", category: "backend", level: 78, description: "Site setup, customization, and content management workflows.", tags: ["CMS", "Themes", "Plugins"] }
];

const tabs = [
    { label: 'All', filter: 'all' },
    { label: 'Frontend', filter: 'frontend' },
    { label: 'Tools', filter: 'tools' },
    { label: 'Backend', filter: 'backend' },
    { label: 'Productivity', filter: 'productivity' },
    { label: 'Cloud', filter: 'cloud' }
]

const activeFilter = ref('all')

const filteredSkills = computed(() => {
    if (activeFilter.value === 'all') return skillData
    return skillData.filter(skill => skill.category === activeFilter.value)
})

function setFilter(filter) {
    activeFilter.value = filter
}
</script>
