<script lang="ts">
	import Text from '$lib/components/ui/text/text.svelte';

	let { buttonClickedCount }: { buttonClickedCount: number } = $props();

	let isMobileMenuOpen = $state(false);
	let mobileMenuRef = $state<HTMLDivElement | null>(null);

	const toggleMobileMenu = () => {
		isMobileMenuOpen = !isMobileMenuOpen;
		if (mobileMenuRef) {
			mobileMenuRef.classList.toggle('hidden');
		}
	};
</script>

<!-- Promotional Banner -->
<div class="bg-linear-to-r from-primary via-primary/90 to-secondary">
	<div class="container mx-auto">
		<div class="flex flex-wrap items-center justify-center py-2 text-center">
			<Text variant="small" class="font-semibold text-secondary">
				🚀 FRESH BEGINNINGS SALE: <span class="font-semibold text-white">
					Extra 25% OFF, Limited Spots - start your journey today!
				</span>
			</Text>
		</div>
	</div>
</div>

<nav class="relative z-10 flex items-center bg-black py-4">
	<div class="container mx-auto flex h-full items-start justify-between">
		<div class="block md:hidden"></div>
		<img src="/logo.svg" alt="logo" class="w-28 md:w-44" />

		<div class="hidden items-center space-x-8 md:flex">
			<a href="#about">
				<Text class="text-gray-300 transition-colors hover:text-white">About us</Text>
			</a>
			<a href="#contact">
				<Text class="text-gray-300 transition-colors hover:text-white">Contact</Text>
			</a>

			{#if buttonClickedCount > 0}
				<a href="#signin">
					<Text class="text-gray-300 transition-colors hover:text-white">Sign in</Text>
				</a>
			{/if}
		</div>

		<!-- svelte-ignore a11y_consider_explicit_label -->
		<button
			class="flex h-6 w-6 flex-col items-center justify-center md:hidden"
			onclick={toggleMobileMenu}
		>
			<span class="mb-1 h-0.5 w-5 bg-white"></span>
			<span class="mb-1 h-0.5 w-5 bg-white"></span>
			<span class="h-0.5 w-5 bg-white"></span>
		</button>
	</div>

	<div
		bind:this={mobileMenuRef}
		class="absolute top-full left-0 hidden w-full border-t border-gray-800 bg-black md:hidden"
	>
		<div class="container mx-auto space-y-4 px-4 py-4">
			<a href="#about" class="block py-2">
				<Text class="text-gray-300 transition-colors hover:text-white">About us</Text>
			</a>
			<a href="#contact" class="block py-2">
				<Text class="text-gray-300 transition-colors hover:text-white">Contact</Text>
			</a>
			{#if buttonClickedCount > 0}
				<a href="#signin" class="block py-2">
					<Text class="text-gray-300 transition-colors hover:text-white">Sign in</Text>
				</a>
			{/if}
		</div>
	</div>
</nav>
