<script lang="ts">
	// ml-labs, лаба 4: «живой» аватар всегда на экране.
	// В покое крутится видео лица без речи (speech /media/idle.mp4). Когда приходит ответ с <video>URL</video>,
	// аватар проигрывает его со звуком и возвращается в покой. Клик по аватару — повторить последний ответ.
	import { tick } from 'svelte';

	export let history: any;

	const SPEECH = `${location.protocol}//${location.hostname}:9000`;
	const IDLE = `${SPEECH}/media/idle.mp4`;
	const VIDEO_RE = /<video>\s*([^<\s]+)\s*<\/video>/;

	let video: HTMLVideoElement;
	let src = IDLE;
	let talking = false;
	let ready = false;
	const played = new Set<string>();

	$: last = history?.currentId ? history.messages?.[history.currentId] : null;
	$: thinking = !!last && last.role === 'assistant' && !last.done;
	$: url =
		last && last.role === 'assistant' && last.done
			? ((last.content ?? '').match(VIDEO_RE)?.[1] ?? null)
			: null;

	// при открытии старого чата его последний ответ не проигрываем — только новые
	$: if (!ready && history) {
		if (url) played.add(url);
		ready = true;
	}
	$: if (ready && url && !played.has(url)) {
		played.add(url);
		speak(url);
	}

	const speak = async (u: string) => {
		talking = true;
		src = u;
		await tick();
		if (!video) return;
		video.loop = false;
		video.muted = false;
		video.load();
		video.play().catch(() => {
			// браузер запретил звук без клика — играем без звука, звук включится по клику
			video.muted = true;
			video.play().catch(() => {});
		});
	};

	const idle = async () => {
		talking = false;
		src = IDLE;
		await tick();
		if (!video) return;
		video.loop = true;
		video.muted = true;
		video.load();
		video.play().catch(() => {});
	};

	const replay = () => {
		const lastUrl = url ?? [...played].pop();
		if (lastUrl) speak(lastUrl);
	};
</script>

<div class="w-full flex flex-col items-center pt-14 pb-1 shrink-0 select-none">
	<button
		class="relative rounded-3xl overflow-hidden bg-black shadow-lg ring-1 ring-gray-200 dark:ring-gray-800"
		style="height: min(40vh, 400px); aspect-ratio: 9 / 20;"
		on:click={replay}
		title="Повторить последний ответ"
		aria-label="Аватар"
	>
		<!-- svelte-ignore a11y-media-has-caption -->
		<video
			bind:this={video}
			{src}
			class="h-full w-full object-cover"
			autoplay
			muted
			loop
			playsinline
			on:ended={idle}
		></video>
		<div class="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none">
			{#if thinking}
				<span class="px-2.5 py-0.5 rounded-full text-xs bg-black/60 text-white animate-pulse"
					>думаю и записываю видео…</span
				>
			{:else if talking}
				<span class="px-2.5 py-0.5 rounded-full text-xs bg-red-600/80 text-white">● говорю</span>
			{/if}
		</div>
	</button>
</div>
