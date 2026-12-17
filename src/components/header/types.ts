import type { ComponentProps } from "react";
import type { ButtonProps } from "@/components/button";

/** A header navigation entry, rendered as a Button of the given type. */
export interface MenuLink extends Pick<ButtonProps, "buttonType">, Pick<ComponentProps<"a">, "target"> {
    name: string;
    url: string;
}
