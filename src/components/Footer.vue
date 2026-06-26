<template>
    <footer>
        <p>&copy; {{ currentYear }} Liheang HENG. Made with &hearts; and lots of code.</p>
    </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>
