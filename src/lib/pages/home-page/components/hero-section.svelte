<script lang="ts">
	import Text from '$lib/components/ui/text/text.svelte';

	interface Props {
		buttonClickedCount: number;
		handleClickCount: () => void;
	}

	const { buttonClickedCount, handleClickCount }: Props = $props();
</script>

<div class="hero-section">
	<div class="wrapper container">
		<div class="relative z-10 w-full lg:w-1/2">
			<div class="space-y-4">
				<div>
					<Text
						class="text-center !font-urbanist text-2xl font-bold text-white lg:text-left lg:text-4xl"
					>
						Want to Turn Social Media Into a Profitable Career?
					</Text>
					<Text
						class="relative text-center font-urbanist text-2xl font-bold !text-secondary text-shadow-primary lg:text-left lg:text-4xl"
					>
						Discover your way to success with Fametonic
					</Text>
				</div>

				<ul class="items">
					<li class="item">
						<span>✨</span>
						<span>Start growing your influence right away—no waiting required!</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Create viral TikToks and Reels step by step with easy-to-follow lessons</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Use a Personal AI Worker to boost your content</span>
					</li>
					<li class="item">
						<span>✨</span>
						<span>Learn from expert-led courses designed for aspiring influencers</span>
					</li>
				</ul>
			</div>

			<div class="flex flex-col-reverse items-start lg:flex-col">
				<div class="get-started">
					<button onclick={handleClickCount}>
						{#if buttonClickedCount === 0}
							<Text class="text-xl font-black uppercase">Get Started</Text>
							<svg
								viewBox="0 0 24 24"
								stroke-width="2"
								stroke="currentColor"
								fill="none"
								stroke-linecap="round"
								stroke-linejoin="round"
								><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M9 6l6 6l-6 6" /></svg
							>
						{:else}
							<Text class="text-xl font-black uppercase"
								>CLICKED {buttonClickedCount} {buttonClickedCount === 1 ? 'TIME' : 'TIMES'}</Text
							>
						{/if}
					</button>
					<span class="pt-1 text-center text-xs text-white"
						>1-minute quiz for personalized Insights</span
					>
				</div>

				<div class="mt-5 space-y-2 pb-10 lg:mt-8 lg:pb-0">
					<Text class="text-center text-xs text-white/80 lg:text-left">
						By clicking "Get Started", you agree with Terms and Conditions, Privacy Policy,
						Subscription Terms
					</Text>

					<Text class="pt-3 text-center text-[10px] text-white/80 lg:pt-2 lg:text-left">
						Fametonic 2025 ©All Rights Reserved.
					</Text>
				</div>
			</div>
		</div>
		<div class="relative lg:absolute lg:-top-20 lg:right-0">
			<img src="/hero-image.png" alt="" class="w-96 object-cover lg:w-full" />
		</div>
	</div>
</div>

<style lang="postcss">
	.hero-section {
		@apply relative flex flex-1 items-center justify-center overflow-hidden bg-black;

		.wrapper {
			@apply relative mx-auto flex flex-col-reverse items-center justify-between gap-8 lg:flex-row lg:gap-16;

			.items {
				@apply space-y-3 font-semibold text-white;

				.item {
					@apply flex items-start gap-3 font-medium;
				}
			}

			.get-started {
				@apply flex w-full flex-col items-center gap-2 pb-6 lg:w-80 lg:pt-8 lg:pb-0;

				button {
					@apply flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary backdrop-blur-2xl;

					box-shadow: 2px 2px 10px var(--secondary);

					svg {
						@apply h-6 w-6 stroke-white stroke-3;
					}
				}
			}
		}
	}
</style>
