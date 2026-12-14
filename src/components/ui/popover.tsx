import type { ComponentProps } from 'react';
import { Popover as Primitive } from 'radix-ui';
import { cn } from '../../lib/utils';

export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverClose = Primitive.Close;

export function PopoverContent({
  className, align = 'center', sideOffset = 4, ...props
}: ComponentProps<typeof Primitive.Content>) {
  return <Primitive.Portal>
    <Primitive.Content
      data-slot="popover-content"
      align={align}
      sideOffset={sideOffset}
      className={cn('bg-popover text-popover-foreground z-50 rounded-md border p-2 shadow-md outline-none', className)}
      {...props}
    />
  </Primitive.Portal>;
}
