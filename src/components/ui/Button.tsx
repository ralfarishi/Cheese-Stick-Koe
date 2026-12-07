"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[transform,background-color,color,border-color,box-shadow] duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
	{
		variants: {
			variant: {
				primary:
					"bg-primary text-primary-foreground shadow-sm [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary-hover [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md",
				secondary:
					"bg-surface text-surface-foreground border border-surface-20 shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface-20/60",
				outline:
					"border-2 border-primary bg-transparent text-primary [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary [@media(hover:hover)_and_(pointer:fine)]:hover:text-primary-foreground",
				ghost:
					"text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface-20/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
				link: "text-primary underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline",
			},
			size: {
				default: "h-11 px-6 py-2",
				sm: "h-9 px-4 text-xs",
				lg: "h-13 px-8 text-base",
				icon: "h-10 w-10",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "default",
		},
	}
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
	isSuccess?: boolean;
	successText?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant,
			size,
			asChild = false,
			isSuccess = false,
			successText,
			children,
			...props
		},
		ref
	) => {
		if (asChild) {
			return (
				<Slot
					className={cn(buttonVariants({ variant, size, className }))}
					ref={ref}
					{...props}
				>
					{children}
				</Slot>
			);
		}

		if (successText === undefined) {
			return (
				<button
					type="button"
					className={cn(buttonVariants({ variant, size, className }))}
					ref={ref}
					{...props}
				>
					{children}
				</button>
			);
		}

		return (
			<button
				type="button"
				className={cn(
					buttonVariants({ variant, size, className }),
					"relative overflow-hidden",
					isSuccess && "bg-success text-success-foreground"
				)}
				ref={ref}
				{...props}
			>
				<span
					className={cn(
						"inline-flex items-center gap-2 transition-[transform,opacity,filter] duration-180 ease-[var(--ease-out-strong)]",
						isSuccess
							? "-translate-y-2 opacity-0 blur-[2px]"
							: "translate-y-0 opacity-100 blur-0"
					)}
					aria-hidden={isSuccess}
				>
					{children}
				</span>
				<span
					className={cn(
						"pointer-events-none absolute inset-0 inline-flex items-center justify-center gap-2 transition-[transform,opacity,filter] duration-180 ease-[var(--ease-out-strong)]",
						isSuccess
							? "translate-y-0 opacity-100 blur-0"
							: "translate-y-2 opacity-0 blur-[2px]"
					)}
					aria-hidden={!isSuccess}
				>
					<Check className="h-4 w-4 shrink-0" />
					<span>{successText}</span>
				</span>
			</button>
		);
	}
);
Button.displayName = "Button";

export { buttonVariants };
