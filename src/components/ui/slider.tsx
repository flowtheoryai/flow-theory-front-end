import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /* Put id, aria-labelledby, aria-describedby and aria-valuetext here: the thumb is what screen readers meet. */
  thumbProps?: React.ComponentPropsWithoutRef<typeof SliderPrimitive.Thumb>;
}

/* The thumb and the filled part glide between steps, see .ft-slider in index.css. */
const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  ({ className, thumbProps, ...props }, ref) => (
    <SliderPrimitive.Root
      ref={ref}
      className={cn("ft-slider group relative flex h-9 w-full cursor-pointer touch-none select-none items-center", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-full bg-foreground/15 transition-colors group-hover:bg-foreground/25">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        {...thumbProps}
        className={cn(
          "relative block h-5 w-5 cursor-grab rounded-full border-[5px] border-primary bg-background shadow-[0_1px_4px_rgba(0,0,0,0.25)] transition-shadow duration-200 before:absolute before:-inset-4 before:content-[''] hover:shadow-[0_0_0_8px_hsl(var(--primary)/0.15)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_hsl(var(--background)),0_0_0_5px_hsl(var(--primary))] active:cursor-grabbing active:shadow-[0_0_0_11px_hsl(var(--primary)/0.2)] disabled:pointer-events-none disabled:opacity-50",
          thumbProps?.className,
        )}
      />
    </SliderPrimitive.Root>
  ),
);
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
