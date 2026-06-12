<script setup>
defineProps({
    item: Object
});

/* Send to App.vue */
const emit = defineEmits(['close']);
</script>

<template>
    <div
        class="fixed inset-0 drop-shadow-2xl/50 flex justify-center items-center z-50"
        @click.self="emit('close')"
    >
        <div class="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 w-6/8 md:w-1/3 relative">
            <button
                @click="emit('close')"
                class="absolute top-2 right-2 text-2xl text-neutral-400 hover:text-neutral-800 dark:hover:text-white"
            >
            ✕
            </button>
            <figure>
                <img v-if="item" :src="item.image" alt="food image" class="max-w-full max-h-full object-cover rounded-lg mb-4" />
                <figcaption v-if="item" class="text-2xl font-bold text-center dark:text-white">{{ item.title }}</figcaption>
            </figure>
        </div>
    </div>
</template>