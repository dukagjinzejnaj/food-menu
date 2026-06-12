import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CartModal from '@/components/CartModal.vue';

describe('CartModal component', () => {
    const mockItems = [
        {
            image: 'https://foodish-api.com/images/pizza/pizza1.jpg',
            title: 'Item 1',
        },
        {
            image: 'https://foodish-api.com/images/burger/burger1.jpg',
            title: 'Item 2',
        },
    ];

    it('should display items with image and title', () => {
        const wrapper = mount(CartModal, {
            props: {
                items: mockItems,
            },
        });

        const images = wrapper.findAll('img');
        const titles = wrapper.findAll('figcaption');

        // Check if the correct number of images are displayed
        expect(images.length).toBe(2);
        expect(images[0].attributes('src')).toBe(mockItems[0].image);
        expect(images[1].attributes('src')).toBe(mockItems[1].image);

        // Check if the correct number of titles are displayed
        expect(titles.length).toBe(2);
        expect(titles[0].text()).toBe(mockItems[0].title);
        expect(titles[1].text()).toBe(mockItems[1].title);
    });

    it('should close the modal when close button is clicked', async () => {
        const wrapper = mount(CartModal, {
            props: {
                items: mockItems,
            },
        });

        // Simulate clicking the close button
        const closeButton = wrapper.find('button');
        await closeButton.trigger('click');

        // Check if the `close` event has been emitted
        expect(wrapper.emitted('close')).toHaveLength(1);
    });

    it('should emit remove-item event when delete button is clicked', async () => {
        const wrapper = mount(CartModal, {
            props: {
                items: mockItems,
            },
        });

        // Simulate clicking the delete button of the first item
        const deleteButton = wrapper.findAll('button.bg-red-500')[0]; // Delete button for the first item
        await deleteButton.trigger('click');

        // Check if the `remove-item` event was emitted with the correct index (0)
        expect(wrapper.emitted('remove-item')[0]).toEqual([0]);
    });

    it('should emit clear-cart event when clear all button is clicked', async () => {
        const wrapper = mount(CartModal, {
            props: {
                items: mockItems,
            },
        });

        const clearButton = wrapper.find('button.bg-red-600');
        expect(clearButton.exists()).toBe(true);
        await clearButton.trigger('click');

        // Check if the `clear-cart` event was emitted with the correct index (1)
        expect(wrapper.emitted('clear-cart')).toHaveLength(1);
    });

    it('should not display clear all button when cart is empty', () => {
        const wrapper = mount(CartModal, {
            props: {
                items: [],
            },
        });

        const clearButton = wrapper.find('button.bg-red-600');
        expect(clearButton.exists()).toBe(false);
    });

    it('should display "Your cart is empty" when no items are in the cart', () => {
        const wrapper = mount(CartModal, {
            props: {
                items: [],
            },
        });

        // Check if the "Your cart is empty" message is displayed
        const emptyMessage = wrapper.find('p');
        expect(emptyMessage.exists()).toBe(true);
        expect(emptyMessage.text()).toBe('Your cart is empty.');
    });
});