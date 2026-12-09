// ml-labs: список лабораторных работ.
// model — id модели в labs-api (GET /v1/models). Пока модели нет в списке — вкладка серая «скоро».
export type Lab = {
	id: string;
	title: string;
	icon: string;
	model: string | null;
	/** внешняя ссылка вместо модели (открывается в новой вкладке) */
	href?: string;
};

export const LABS: Lab[] = [
	{ id: 'rag', title: 'Лаба 1 · RAG', icon: '📚', model: 'lab-rag' },
	{ id: 'voice', title: 'Лаба 2 · Голос', icon: '🎙️', model: 'lab-voice' },
	{ id: 'vision', title: 'Лаба 3 · Зрение', icon: '🖼️', model: 'lab-vision' },
	{ id: 'avatar', title: 'Лаба 4 · Аватар', icon: '🧑', model: 'lab-avatar' },
	{ id: 'course', title: 'Курсовая · ТН ВЭД', icon: '🎓', model: null, href: 'http://localhost:8501' }
];

export const LAB_MODEL_IDS = new Set(LABS.map((lab) => lab.model).filter(Boolean));
