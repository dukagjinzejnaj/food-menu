<script setup>
import { ref } from 'vue';

const currentDate = ref('');

const getCurrentDate = () => {
    const current = new Date();
    currentDate.value = `${current.getFullYear()}`;
};

getCurrentDate();
</script>

<template>
    <footer class="bg-green-500 dark:bg-neutral-950 dark:text-white flex items-center justify-center bottom-0 w-full min-h-24 transition duration-300">
        <div class="text-center px-6">
            <p>© {{ currentDate }} Dukagjin Zejnaj. Made with ❤️ using Vue & Tailwind.</p>
        </div>
    </footer>
</template>