<script lang="ts">
	// ml-labs: вкладки лабораторных работ в боковой панели.
	// Каждая лаба — это модель из labs-api (OpenAI-совместимый сервис).
	// Клик открывает новый чат с уже выбранной моделью этой лабы.
	import { page } from '$app/stores';
	import { chatId, mobile, models, showSidebar } from '$lib/stores';
	import { LABS } from '$lib/labs';

	export let selectedChatId = null;

	$: currentModel = $page.url.searchParams.get('model');
	$: available = new Set(($models ?? []).map((m) => m.id));

	const open = () => {
		selectedChatId = null;
		chatId.set('');
		if ($mobile) {
			showSidebar.set(false);
		}
	};
</script>

<div class="mt-0.5 pb-1.5" role="list" aria-label="Лабораторные работы">
	{#each LABS.filter((l) => l.href) as lab (lab.id)}
		{@const ready = lab.model && available.has(lab.model)}
		<div class="flex text-gray-800 dark:text-gray-200" role="listitem">
			{#if ready}
				<a
					class="grow flex items-center gap-2 rounded-xl px-2 py-[0.4375rem] transition hover:bg-gray-100 dark:hover:bg-gray-900 {currentModel ===
					lab.model
						? 'bg-gray-100 dark:bg-gray-900 font-medium'
						: ''}"
					href="/?model={lab.model}"
					aria-current={currentModel === lab.model ? 'page' : undefined}
					on:click={open}
					draggable="false"
				>
					<span class="shrink-0 w-4 text-center" aria-hidden="true">{lab.icon}</span>
					<span class="text-[0.8125rem] leading-5 line-clamp-1">{lab.title}</span>
				</a>
			{:else if lab.href}
				<a
					class="grow flex items-center gap-2 rounded-xl px-2 py-[0.4375rem] transition hover:bg-gray-100 dark:hover:bg-gray-900"
					href={lab.href}
					target="_blank"
					rel="noopener"
					title="Откроется в новой вкладке"
				>
					<span class="shrink-0 w-4 text-center" aria-hidden="true">{lab.icon}</span>
					<span class="text-[0.8125rem] leading-5 line-clamp-1">{lab.title}</span>
					<span class="ml-auto text-[0.6875rem] text-gray-400">↗</span>
				</a>
			{:else}
				<div
					class="grow flex items-center gap-2 rounded-xl px-2 py-[0.4375rem] text-gray-400 dark:text-gray-600 cursor-not-allowed"
					title="Лаба ещё не подключена"
				>
					<span class="shrink-0 w-4 text-center grayscale" aria-hidden="true">{lab.icon}</span>
					<span class="text-[0.8125rem] leading-5 line-clamp-1">{lab.title}</span>
					<span class="ml-auto text-[0.6875rem]">скоро</span>
				</div>
			{/if}
		</div>
	{/each}
</div>
