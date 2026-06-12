<script setup>
import { ref, watch, onMounted } from 'vue';
import Header from './components/Header.vue';
import Card from './components/Card.vue';
import Footer from './components/Footer.vue';
import CartModal from './components/CartModal.vue';
import ImageModal from './components/ImageModal.vue';

/* Darkmode */
const darkMode = ref(false);

const toggleDarkMode = () => {
    darkMode.value = !darkMode.value;
};

watch(darkMode, (newVal) => {
    document.body.classList.toggle('dark', newVal);
    localStorage.setItem('darkMode', JSON.stringify(newVal));
});

// Monitoring the system theme (Dark Mode or Light Mode)
const systemDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

// Set dark mode based on the value stored in localStorage
onMounted(() => {
    const storedDarkMode = JSON.parse(localStorage.getItem('darkMode'));
    if (storedDarkMode !== null) {
        darkMode.value = storedDarkMode;
    } else {
        darkMode.value = systemDarkMode;
    }
    // Watch the system theme change and update the dark mode
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        darkMode.value = e.matches;
    });
});

/* Cart */
const cart = ref([]);
const isCartOpen = ref(false);

const openCart = () => {
    isCartOpen.value = true;
};

const closeCart = () => {
    isCartOpen.value = false;
};

const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cartItems') || '[]');
    cart.value = savedCart;
};

const saveCart = () => {
    localStorage.setItem('cartItems', JSON.stringify(cart.value));
};

const addToCart = (item) => {
    cart.value.push(item);
    saveCart();
};

const removeFromCart = (index) => {
    cart.value.splice(index, 1);
    saveCart();
};

const clearCart = () => {
    cart.value = [];
    saveCart();
};

watch(isCartOpen, (open) => {
    document.body.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
    const storedDarkMode = JSON.parse(localStorage.getItem('darkMode'));
    if (storedDarkMode !== null) {
        darkMode.value = storedDarkMode;
    }

    loadCart();
});

/* Image Modal */
const isImageModalOpen = ref(false);
const selectedImageItem = ref(null);

const openImageModal = (item) => {
    selectedImageItem.value = item;
    isImageModalOpen.value = true;
};

const closeImageModal = () => {
    isImageModalOpen.value = false;
};

watch(isImageModalOpen, (open) => {
    document.body.style.overflow = open ? 'hidden' : '';
});
</script>

<template>
    <div class="selection:bg-green-600">
        <Header
            :switchMode="darkMode ? '🌞 Light Mode' : '🌕 Dark Mode'"
            :cartCount="cart.length"
            @btn-click-darkMode="toggleDarkMode"
            @open-cart="openCart"
        />

        <Card @add-to-cart="addToCart" @open-image="openImageModal" />

        <CartModal
            :class="{
                'modal-open': isCartOpen,
                'modal-close': !isCartOpen
            }"
            :items="cart"
            @close="closeCart"
            @remove-item="removeFromCart"
            @clear-cart="clearCart"
        />

        <ImageModal
            :class="{
                'modal-open': isImageModalOpen,
                'modal-close': !isImageModalOpen
            }"
            :item="selectedImageItem"
            @close="closeImageModal"
        />
        
        <Footer />
    </div>
</template>