import type { Project } from './validation';
export function rootProjects(projects: readonly Project[]): Project[];
export function childProjects(projects: readonly Project[], parentId: string): Project[];
export function projectPath(project: Project, projects: readonly Project[]): string;
export function nestedProjectParams(projects: readonly Project[]): {params:{parent:string;slug:string}}[];
