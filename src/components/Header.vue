<script setup>
defineProps({
    switchMode: String,
    cartCount: Number
});

/* Send to App.vue */
const emit = defineEmits(['btn-click-darkMode', 'open-cart']);
</script>

<template>
    <header class="bg-green-500 dark:bg-neutral-950 dark:text-white flex items-center justify-center fixed w-full min-h-24 transition duration-300">
        <div class="flex justify-between items-center w-full py-4 px-6 flex-wrap">
            <span class="text-4xl text-green-900 pb-2">Food Menu 🍔</span>

            <div class="flex gap-4 items-center">
                <button
                    @click="emit('open-cart')"
                    class="relative bg-green-900 text-white rounded-lg py-2 px-4 hover:bg-green-700 focus:outline-none focus:border-green-400 transition duration-300"
                    title="Show cart"
                >
                    🛒 Shopping Cart
                    <span
                        v-if="cartCount > 0"
                        data-testid="cart-count"
                        class="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2 py-0.5"
                    >
                    {{ cartCount }}
                    </span>
                </button>

                <button
                    class="bg-slate-700 text-white rounded-lg py-2 px-4 hover:bg-slate-500 focus:outline-none focus:border-slate-400 transition duration-300"
                    @click="emit('btn-click-darkMode')"
                    title="Switch mode"
                >
                    {{ switchMode }}
                </button>
            </div>
        </div>
    </header>
</template>