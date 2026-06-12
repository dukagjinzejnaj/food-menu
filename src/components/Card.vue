<script setup>
import { ref, computed, onMounted } from 'vue';

/* Send to App.vue */
const emit = defineEmits(['add-to-cart', 'open-image']);

/* Search food */
const search = ref('');

const foodData = ref([
    { title: "Pizza", image: "https://foodish-api.com/images/pizza/pizza1.jpg", rating: 0, hoverRating: 0 },
    { title: "Burger", image: "https://foodish-api.com/images/burger/burger1.jpg", rating: 0, hoverRating: 0 },
    { title: "Biryani", image: "https://foodish-api.com/images/biryani/biryani1.jpg", rating: 0, hoverRating: 0 },
    { title: "Rice", image: "https://foodish-api.com/images/rice/rice1.jpg", rating: 0, hoverRating: 0 },
    { title: "Butter Chicken", image: "https://foodish-api.com/images/butter-chicken/butter-chicken1.jpg", rating: 0, hoverRating: 0 },
    { title: "Dosa", image: "https://foodish-api.com/images/dosa/dosa1.jpg", rating: 0, hoverRating: 0 },
    { title: "Idly", image: "https://foodish-api.com/images/idly/idly1.jpg", rating: 0, hoverRating: 0 },
    { title: "Pasta", image: "https://foodish-api.com/images/pasta/pasta1.jpg", rating: 0, hoverRating: 0 },
    { title: "Samosa", image: "https://foodish-api.com/images/samosa/samosa1.jpg", rating: 0, hoverRating: 0 },
    { title: "Dessert", image: "https://foodish-api.com/images/dessert/dessert1.jpg", rating: 0, hoverRating: 0 }
]);

const searchFood = computed(() =>
    foodData.value.filter(food =>
        food.title.toLowerCase().includes(search.value.toLowerCase())
    )
);

/* Rating */
const setHoverRating = (item, value) => {
    item.hoverRating = value;
};

const clearHoverRating = (item) => {
    item.hoverRating = 0;
};

const setRating = (foodItem, value) => {
    foodItem.rating = value;
    saveRatingsToLocalStorage();
};

const loadRatingsFromLocalStorage = () => {
    const savedRatings = JSON.parse(localStorage.getItem('foodRatings') || '{}');
    foodData.value.forEach(item => {
        if (savedRatings[item.title] !== undefined) {
            item.rating = savedRatings[item.title];
        }
    });
};

const saveRatingsToLocalStorage = () => {
    const ratings = {};
    foodData.value.forEach(item => {
        ratings[item.title] = item.rating;
    });
    localStorage.setItem('foodRatings', JSON.stringify(ratings));
};

onMounted(() => {
    foodData.value.forEach(item => {
        item.hoverRating = 0;
    });
    loadRatingsFromLocalStorage();
});
</script>

<template>
    <main class="bg-gray-200 dark:bg-emerald-950 min-h-screen pt-30 pb-20 transition duration-300">
        <section class="text-center pb-2">
            <h1 class="text-5xl dark:text-white font-semibold mt-14">Welcome!👋</h1>
        </section>

        <section class="text-center pt-8 pb-2">
            <input
                id="search"
                type="text"
                v-model="search"
                placeholder="Search food..."
                class="w-64 px-4 py-2 border-4 border-green-600 bg-white dark:bg-emerald-950 text-neutral-400 rounded-lg focus:outline-none focus:border-green-400 transition duration-300"
            />
            <h2 class="text-3xl dark:text-white font-semibold mt-14">Menus<br>👇</h2>
            <p v-if="searchFood.length === 0" class="mt-4 text-neutral-400 dark:text-white">
                Unfortunately, no results were found.
            </p>
        </section>

        <section class="dark:text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
            <div
                v-for="food in searchFood"
                :key="food.title"
                class="bg-green-200 dark:bg-neutral-900 border-t-8 border-green-600 shadow-lg overflow-hidden transition duration-300"
            >
                <img
                    :src="food.image"
                    alt="food image"
                    loading="lazy"
                    class="w-full h-64 object-cover cursor-pointer"
                    @click="emit('open-image', food)"
                />
                <div class="p-4">
                    <h3 class="text-lg font-semibold mb-2">{{ food.title }}</h3>
                    <span
                        v-for="star in 5"
                        :key="star"
                        @click="setRating(food, star)"
                        @mouseover="setHoverRating(food, star)"
                        @mouseleave="clearHoverRating(food)"
                        class="cursor-pointer text-2xl transition-colors duration-200"
                        :class="{
                            'text-yellow-400': star <= food.hoverRating || (food.hoverRating === 0 && star <= food.rating),
                            'text-neutral-400': star > food.hoverRating && (food.hoverRating === 0 || star > food.rating)
                        }"
                    >
                        ★
                    </span>
                    <button
                        class="block w-36 mt-2 px-4 py-2 bg-green-900 text-white hover:bg-green-700 transition duration-300 rounded-lg focus:outline-none focus:bg-green-400"
                        @click="emit('add-to-cart', food)"
                        title="Add to cart"
                    >
                        🛒 Add to cart
                    </button>
                </div>
            </div>
        </section>
    </main>
</template>