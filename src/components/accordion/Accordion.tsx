"use client";

import React from "react";
import * as RadixAccordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";

type AccordionRootElement = React.ComponentRef<typeof RadixAccordion.Root>;
export type AccordionRootProps = 
  | (RadixAccordion.AccordionSingleProps & React.RefAttributes<HTMLDivElement>)
  | (RadixAccordion.AccordionMultipleProps & React.RefAttributes<HTMLDivElement>);

const AccordionRoot = React.forwardRef<AccordionRootElement, AccordionRootProps>(
  ({ className, children, ...rootProps }, ref) => {
    return (
      <RadixAccordion.Root ref={ref} className={cn("w-full", className)} {...rootProps}>
        {children}
      </RadixAccordion.Root>
    );
  }
);
AccordionRoot.displayName = "AccordionRoot";

type AccordionItemElement = React.ComponentRef<typeof RadixAccordion.Item>;
export interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof RadixAccordion.Item> {
  value: string;
}

const AccordionItem = React.forwardRef<AccordionItemElement, AccordionItemProps>(
  (props, ref) => {
    const { children, className, value, ...itemProps } = props;

    return (
        <RadixAccordion.Item
            ref={ref}
            className={cn("group mt-4 overflow-hidden first:mt-0", className)}
            value={value}
            {...itemProps}
        >
            <div className="bg-elevation-1">
                {children}
            </div>
        </RadixAccordion.Item>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

type AccordionTriggerElement = React.ComponentRef<typeof RadixAccordion.Trigger>;
export type AccordionTriggerProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Trigger>

const AccordionTrigger = React.forwardRef<AccordionTriggerElement, AccordionTriggerProps>(
  (props, ref) => {
    const { children, className, ...triggerProps } = props;

    return (
      <RadixAccordion.Header className="flex justify-between px-6 font-heading font-bold transition-all duration-300 hover:bg-elevation-2">
        <RadixAccordion.Trigger
          ref={ref}
          className={cn("flex w-full items-center justify-between py-4 text-left font-medium text-foreground transition-all", className)}
          {...triggerProps}
        >
          {children}
          <ChevronDownIcon
            className="h-5 w-5 shrink-0 text-foreground transition-transform duration-300 group-data-[state=open]:rotate-180"
            aria-hidden
          />
        </RadixAccordion.Trigger>
      </RadixAccordion.Header>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

type AccordionContentElement = React.ComponentRef<typeof RadixAccordion.Content>;
export type AccordionContentProps = React.ComponentPropsWithoutRef<typeof RadixAccordion.Content>

const AccordionContent = React.forwardRef<AccordionContentElement, AccordionContentProps>(
  (props, ref) => {
    const { children, className, ...contentProps } = props;

    return (
      <RadixAccordion.Content
        ref={ref}
        className={cn(
          "overflow-hidden font-body text-foreground data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown",
          className,
        )}
        {...contentProps}
      >
        <div className="px-6 py-4">
          {children}
        </div>
      </RadixAccordion.Content>
    );
  }
);
AccordionContent.displayName = "AccordionContent";

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
};
