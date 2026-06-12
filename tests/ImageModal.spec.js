import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ImageModal from '@/components/ImageModal.vue';

describe('ImageModal component', () => {
    const mockItem = {
        image: 'https://example.com/image.jpg',
        title: 'Test Image Title',
    };

    it('should display the image and title', async () => {
      const wrapper = mount(ImageModal, {
          props: {
              item: mockItem,
          },
      });

        const image = wrapper.find('img');
        const title = wrapper.find('figcaption');

        expect(image.exists()).toBe(true);
        expect(image.attributes('src')).toBe(mockItem.image);
        expect(title.exists()).toBe(true);
        expect(title.text()).toBe(mockItem.title);
    });

    it('should close the modal when close button is clicked', async () => {
        const wrapper = mount(ImageModal, {
            props: {
                item: mockItem,
            },
        });

        const closeButton = wrapper.find('button');
        await closeButton.trigger('click');
        expect(wrapper.emitted('close')).toHaveLength(1);
    });
});