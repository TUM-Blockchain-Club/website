"use client"

import { Slideshow } from "@/components/slideshow";
import { useEffect, useState } from "react";
import { VISION_TABS } from "@/content/site";

/** Homepage "Our Vision" slideshow: vertical on small screens, horizontal from `md` up. */
export const VisionSlideshow = () => {
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("horizontal");

  useEffect(() => {
    // Function to update orientation based on screen size
    const updateOrientation = () => {
      setOrientation(window.innerWidth < 768 ? "vertical" : "horizontal");
    };

    // Set initial orientation
    updateOrientation();

    // Add event listener for resize events
    window.addEventListener("resize", updateOrientation);

    // Clean up event listener
    return () => window.removeEventListener("resize", updateOrientation);
  }, []);

  return (
    <Slideshow.Root orientation={orientation}>
      {VISION_TABS.map((item, index) => (
        <Slideshow.Item key={item.title} index={index} title={item.title} image={item.image ?? undefined}>
          <Slideshow.Content>
            <div className='absolute w-full overflow-x-hidden h-full bottom-0 left-0 z-10 p-4 flex items-end' style={{ background: 'linear-gradient(0deg, rgba(10, 0, 22, 0.75) 30%, rgba(10, 0, 22, 0.00) 100%)' }}>
                <div className='flex lg:min-w-96 w-[360px] flex-col gap-4 justify-end'>
                  <h3 className='font-heading font-bold lg:text-2xl'>{item.title}</h3>
                  <p className='text-md text-wrap'>
                    {item.text}
                  </p>
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit min-h-11 inline-flex items-center font-bold underline underline-offset-4 hover:decoration-2 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.link.label}
                  </a>
                </div>
            </div>  
          </Slideshow.Content>
        </Slideshow.Item>
      ))}
    </Slideshow.Root>
  )
}