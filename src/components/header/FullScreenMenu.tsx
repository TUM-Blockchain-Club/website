"use client";

import React, { forwardRef, useState } from "react";
import { Button } from "@/components/button";
import Link from "next/link";
import { Cross1Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import classNames from "classnames";
import type { MenuLink } from "./types";

export interface MenuProps extends React.ComponentPropsWithoutRef<"div"> {
    menuLinks: MenuLink[];
}

export const FullScreenMenu = forwardRef<HTMLDivElement, MenuProps>((props, ref) => {
    const { menuLinks, className, ...rest } = props;
    const [isOpen, setIsOpen] = useState(false);

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                className="lg:hidden text-foreground p-2"
                aria-label="Open menu"
            >
                <HamburgerMenuIcon />
            </button>
        );
    }

    return (
        <div ref={ref} className={classNames("fixed inset-0 z-50 bg-accent flex justify-center items-center w-screen h-screen", className)} {...rest}>
            <div className="fixed top-0 right-0 mt-[35px] me-4 text-foreground">
                <button onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="p-2">
                    <Cross1Icon />
                </button>
            </div>
            <div className="flex flex-col gap-4 w-48 max-w-4/5 bg-accent">
                {menuLinks.map((link) => (
                    <Button asChild key={link.name} buttonType={link.buttonType}>
                        <Link href={link.url} className={`text-sm w-full`} target={link.target} onClick={() => setIsOpen(false)}>{link.name}</Link>
                    </Button>
                ))}
            </div>
        </div>
    );
});
FullScreenMenu.displayName = "FullScreenMenu";
