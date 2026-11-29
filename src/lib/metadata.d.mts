import type { Project, Locale } from './validation';
export function metadataLabel(value: string): string;
export function topicLabels(values: string[] | null | undefined, limit: number, title?: string): string[];
export function skillLabels(values: string[] | null | undefined, title?: string): string[];
export function projectMetadata(project: Project, surface: 'home' | 'listing' | 'detail', lang?: Locale): string[];
