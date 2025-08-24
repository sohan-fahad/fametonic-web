<script lang="ts">
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	// Define types for custom props
	interface TextProps extends HTMLAttributes<HTMLElement> {
		variant?:
			| 'heading1'
			| 'heading2'
			| 'heading3'
			| 'heading4'
			| 'heading5'
			| 'body'
			| 'small'
			| 'extra-small';
		color?: 'primary' | 'secondary' | 'white' | 'black';
		class?: string;
		className?: string;
		children?: any;
		onClick?: (event: MouseEvent) => void;
	}

	let {
		class: className,
		variant = 'body',
		color = 'white',
		children,
		...restProps
	}: TextProps = $props();

	// Map variant to HTML elements
	const elementMap = {
		heading1: 'h1',
		heading2: 'h2',
		heading3: 'h3',
		heading4: 'h4',
		heading5: 'h5',
		body: 'p',
		caption: 'span',
		small: 'span',
		'extra-small': 'span'
	};

	// Map variants and colors to classes
	const textVariants = {
		heading1: 'text-2xl sm:text-3xl lg:text-4xl font-bold',
		heading2: 'text-xl sm:text-2xl lg:text-3xl font-bold',
		heading3: 'text-lg sm:text-xl lg:text-2xl font-bold',
		heading4: 'text-lg lg:text-xl font-semibold',
		heading5: 'text-base lg:text-lg font-semibold',
		body: 'text-base font-normal',
		small: 'text-xs lg:text-sm font-normal',
		'extra-small': 'text-xs font-normal'
	};

	const colorVariants = {
		primary: 'text-primary',
		secondary: 'text-secondary',
		white: 'text-white',
		black: 'text-black'
	};

	// Determine the HTML element to use
	let Element = elementMap[variant] || 'p';

	// Combine classes reactively with $derived or $effect
	let combinedClass = cn(
		'transition-colors',
		textVariants[variant],
		colorVariants[color],
		className
	);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore slot_element_deprecated -->
<svelte:element this={Element} class={combinedClass} {...restProps}>
	{@render children?.()}
</svelte:element>
