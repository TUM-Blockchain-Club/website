import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./Button.module.css";

const buttonVariants = cva(
  "font-sans flex justify-center items-center gap-2 transition-all duration-200 select-none",
  {
    variants: {
      buttonType: {
        cta: styles.cta,
        outline: styles.outline,
        primary: styles.primary,
        secondary: styles.secondary,
        link: styles.link,
        glow: styles.glow,
      },
    },
    defaultVariants: {
      buttonType: "primary",
    },
  },
);
type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonElement = React.ComponentRef<"button">;
export interface ButtonProps
  extends React.ComponentPropsWithoutRef<"button">,
    ButtonVariantProps {
  asChild?: undefined | true;
  Icon?: React.ComponentType;
}

export const Button = React.forwardRef<ButtonElement, ButtonProps>(
  (props, ref) => {
    const { asChild, buttonType, disabled, className, children, Icon, ...buttonProps } = props;

    const content = asChild ? children : <>{children} {Icon && <Icon />}</>;

    const Comp = asChild ? Slot : "button";


    return (
      <Comp
        data-disabled={disabled || undefined}
        {...buttonProps}
        disabled={disabled}
        className={buttonVariants({
          className: cn(className, disabled && "opacity-50 cursor-not-allowed"),
          buttonType,
        })}
        ref={ref}
      >
        {content}
      </Comp>
    );
  },
);
Button.displayName = "Button";