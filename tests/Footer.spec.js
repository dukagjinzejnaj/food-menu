import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Footer from '@/components/Footer.vue';

describe('Footer component', () => {
    it('renders the footer with the correct copyright text', () => {
        const wrapper = mount(Footer);
        const currentYear = new Date().getFullYear();
        const footerText = wrapper.text();

        expect(footerText).toContain(`© ${currentYear} Dukagjin Zejnaj. Made with ❤️ using Vue & Tailwind.`);
    });

    it('sets the currentDate correctly', () => {
        const wrapper = mount(Footer);
        const currentDate = wrapper.vm.currentDate;
        const currentYear = new Date().getFullYear();

        expect(currentDate).toBe(String(currentYear));
    });
});