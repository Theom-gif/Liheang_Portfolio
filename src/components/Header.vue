<template>
    <header class="header">
        <nav class="nav">
            <div class="logo">Liheang<span> HENG</span></div>
            <ul class="nav-links">
                <li v-for="link in navLinks" :key="link.name">
                    <a :href="link.href">{{ link.name }}</a>
                </li>
            </ul>
        </nav>
    </header>
</template>

<script setup>
import { ref } from 'vue'

const navLinks = ref([
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
])
</script>
