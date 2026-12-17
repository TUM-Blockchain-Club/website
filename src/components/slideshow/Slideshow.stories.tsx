import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Slideshow, SlideshowRootProps } from './Slideshow';

interface SlideshowStoryArgs extends SlideshowRootProps { 
  width: number;
  height: number;
} 

const meta = {
  title: 'Slideshow',
  component: Slideshow.Root,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'number' },
    height: { control: 'number' },  
  },
} satisfies Meta<SlideshowStoryArgs>;

export default meta;
type Story = StoryObj<SlideshowStoryArgs>;

const items = [
  { title: 'Item 1', content: 'Content 1', image: '/images/home/tab-conference.webp' },
  { title: 'Item 2', content: 'Content 2', image: '/images/home/tab-hackathon.webp' },
  { title: 'Item 3', content: 'Content 3', image: '/images/home/tab-industry-projects.webp' },
];

export const Vertical: Story = {
  render: (args) => (
    <div className="block" style={{ width: args.width + "px", height: args.height + "px" }}>
      <Slideshow.Root orientation={"vertical"}>
        {items.map((item, index) => (
          <Slideshow.Item key={index} index={index} title={item.title} image={item.image}>
            <Slideshow.Content>
              {item.content}
            </Slideshow.Content>
          </Slideshow.Item>
        ))}
      </Slideshow.Root>
    </div>
  ),
  args: {
    orientation: 'vertical',
    width: 300,
    height: 500,
  },
};

export const Horizontal: Story = {
  render: (args) => (
    <div className="block" style={{ width: args.width + "px", height: args.height + "px" }}>
      <Slideshow.Root orientation={"horizontal"}>
        {items.map((item, index) => (
          <Slideshow.Item key={index} index={index} title={item.title} image={item.image}>
            <Slideshow.Content>
              <div className='absolute w-full overflow-x-hidden h-full bottom-0 left-0 z-10 p-4 flex items-end' style={{ background: 'linear-gradient(0deg, rgba(10, 0, 22, 0.75) 30%, rgba(10, 0, 22, 0.00) 100%)' }}>
                <div className='flex min-w-96 w-96 flex-col gap-4 justify-end'>
                  <h3 className='font-heading font-bold text-xl'>{item.content}</h3>
                  <p className='text-md'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                    Expedita perferendis, aperiam minima tempore ipsa quas dicta consequatur nulla velit
                  </p>
                  
                </div>
              </div>
            </Slideshow.Content>
          </Slideshow.Item>
        ))}
      </Slideshow.Root>
    </div>
  ),
  args: {
    orientation: 'horizontal',
    width: 720,
    height: 300,
  },
};