import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Header from '@/components/Header.vue';

describe('Header component', () => {
    /* Cart */
    it('displays the correct cart count when cartCount is passed as prop', async () => {
        const cartCount = 3; // Example value for the number of items in the cart
        const wrapper = mount(Header, {
          props: {
              cartCount
          }
        });

        // Check if the cart count is displayed in the Cart button
        const cartButton = wrapper.find('button[title="Show cart"]');
        expect(cartButton.text()).toContain(`🛒 Shopping Cart`);
        expect(wrapper.text()).toContain(cartCount.toString()); // Check if the cart count is displayed
    });

    it('does not display the cart count when cartCount is 0', async () => {
        const wrapper = mount(Header, {
            props: {
                cartCount: 0
            }
        });

        // Check that the cart count is not displayed
        const cartCount = wrapper.find('[data-testid="cart-count"]');
        expect(cartCount.exists()).toBe(false); // No span with the cart count should be shown
    });

    /* Switchmode Button */
    it('displays correct switchMode text when darkMode is active', async () => {
        const wrapper = mount(Header, {
            props: {
                switchMode: '🌕 Dark Mode', // Initial value that the Dark Mode can be toggled
                cartCount: 0
            }
        });

        // Check if the button shows the correct text for Dark Mode
        const modeButton = wrapper.find('button[title="Switch mode"]');
        expect(modeButton.text()).toBe('🌕 Dark Mode');
    });
});