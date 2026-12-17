"use client";

import React, { forwardRef, useState, useEffect } from "react";
import { Button } from "@/components/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { BRAND_NAME } from "@/content/site";
import { FullScreenMenu } from "./FullScreenMenu";
import type { MenuLink } from "./types";



// Dark gradient behind the header; on large screens it slides down a little on hover.
const gradientBackdrop =
    "before:absolute before:bottom-0 before:left-0 before:z-[-1] before:h-full before:w-full before:bg-linear-to-b/srgb before:from-[#030007] before:via-[rgba(3,0,7,0.75)] before:to-[rgba(3,0,7,0)] before:content-[''] lg:before:h-[150px] lg:before:transition-all lg:before:duration-300 lg:hover:before:bottom-[-30px]";

export type HeaderElement = React.ComponentRef<"header">;
export interface HeaderProps extends React.ComponentPropsWithoutRef<"header"> {
    logo?: string;
    menuLinks?: MenuLink[];
}

export const Header = forwardRef<HeaderElement, HeaderProps>((props, ref) => {
    const { logo, menuLinks = [], className, ...rest } = props;

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        // scrollY is only negative while overscrolling (e.g. iOS rubber-banding);
        // otherwise the header keeps its 60px top padding.
        const handleScroll = () => {
            if (window.scrollY < 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header 
            ref={ref} 
            className={cn(
                gradientBackdrop,
                "z-20 fixed w-screen",
                { 'pt-[35px]': scrolled, 'pt-[60px]': !scrolled },
                className
            )}
            {...rest}
        >
            <div className="container mx-auto lg:-translate-x-2 max-w-6xl flex items-center justify-between px-4 lg:px-0">
                {/* Logo */}
                <Link href="/" className="font-bold text-xl w-36 h-12 relative">
                    <Image src={logo ?? ""} alt={BRAND_NAME} fill className="object-contain"/>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex gap-4 xl:gap-6 items-center whitespace-nowrap">
                    {menuLinks.map((link) => (
                        <Button 
                            key={link.name} 
                            buttonType={link.buttonType} 
                            asChild
                        >
                            <Link href={link.url} target={link.target}>
                                {link.name}
                            </Link>
                        </Button>
                    ))}
                </nav>

                {/* Mobile Menu */}
                <div className="lg:hidden">
                    <FullScreenMenu menuLinks={menuLinks} />
                </div>
            </div>
        </header>
    );
});
Header.displayName = "Header";