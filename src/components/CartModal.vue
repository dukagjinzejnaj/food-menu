<script setup>
defineProps({
    items: Array
});

/* Send to App.vue */
const emit = defineEmits(['close', 'remove-item', 'clear-cart']);
</script>

<template>
    <div
        class="fixed inset-0 drop-shadow-2xl/50 flex justify-center items-center z-50"
        @click.self="emit('close')"
    >
        <div class="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 w-7/8 lg:w-1/3 relative overflow-y-auto">
            <button
                @click="emit('close')"
                class="absolute top-2 right-2 text-2xl text-neutral-400 hover:text-neutral-800 dark:hover:text-white"
            >
            ✕
            </button>

            <div class="flex items-center justify-between mb-8">
                <h2 class="text-xl font-bold dark:text-white">
                    🛒 Your Cart ({{ items.length }})
                </h2>

                <button
                    v-if="items.length"
                    @click="emit('clear-cart')"
                    class="bg-red-600 hover:bg-red-800 text-white px-3 py-2 rounded-lg text-sm transition duration-300"
                >
                    🗑️ Clear All
                </button>
            </div>

            <p v-if="items.length === 0" class="text-center text-neutral-400 dark:text-white">
                Your cart is empty.
            </p>

            <ul v-else class="space-y-4">
                <li
                    v-for="(item, index) in items"
                    :key="index"
                    class="flex items-center justify-between gap-4"
                >
                    <figure class="flex items-center gap-3">
                        <img
                            :src="item.image"
                            alt="item image"
                            class="w-12 h-12 rounded-lg border-1 border-neutral-400 object-cover"
                        />
                        <figcaption class="dark:text-white font-medium">
                            {{ item.title }}
                        </figcaption>
                    </figure>

                    <button
                        @click="emit('remove-item', index)"
                        class="bg-red-500 hover:bg-red-700 text-white text-sm px-2 py-2 rounded-lg focus:outline-none focus:bg-red-700 transition duration-300"
                        title="Delete item"
                    >
                        🗑️ Delete
                    </button>
                </li>
            </ul>
        </div>
    </div>
</template>