import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from '@/components/Card.vue'

describe('Card component', () => {
    /* Search functionality */
    it('should filter food data based on search input', async () => {
        const wrapper = mount(Card, {
            global: {
                provide: {
                    emit: vi.fn(), // Mock for the event system
                },
            },
        })

        const searchInput = wrapper.find('#search')
        expect(wrapper.text()).toContain('Menus') // Test if the menu text is present
        await searchInput.setValue('Pizza') // Simulate search input

        // Test: After entering "Pizza", only results with "Pizza" should be displayed
        expect(wrapper.text()).toContain('Pizza')
        expect(wrapper.text()).not.toContain('Burger')
        expect(wrapper.text()).not.toContain('Biryani')

        // Test: Another input (e.g., "Burger")
        await searchInput.setValue('Burger')
        expect(wrapper.text()).toContain('Burger')
        expect(wrapper.text()).not.toContain('Pizza')
    })

    beforeEach(() => {
        localStorage.clear() // Clear localStorage before each test
    })

    /* Ratings */
    it('should save ratings to localStorage', async () => {
        const wrapper = mount(Card)
        const foodItem = wrapper.vm.foodData[0] // The first food item (e.g., Pizza)
        await wrapper.vm.setRating(foodItem, 4) // Set a rating (e.g., 4 stars)

        // Check if the rating is saved in localStorage
        const savedRatings = JSON.parse(localStorage.getItem('foodRatings'))
        expect(savedRatings[foodItem.title]).toBe(4)
    })

    it('should load ratings from localStorage on component mount', async () => {
        const savedRatings = {
            Pizza: 5,
            Burger: 3,
        }
        // Before the test: Save ratings to localStorage
        localStorage.setItem('foodRatings', JSON.stringify(savedRatings))

        const wrapper = mount(Card)

        // Check if the ratings are loaded when the component mounts
        const pizzaItem = wrapper.vm.foodData.find(item => item.title === 'Pizza')
        const burgerItem = wrapper.vm.foodData.find(item => item.title === 'Burger')

        expect(pizzaItem.rating).toBe(5)
        expect(burgerItem.rating).toBe(3)
    })
})