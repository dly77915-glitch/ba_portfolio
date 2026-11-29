// Shared project hierarchy and locale-neutral paths. Input is validated content.
export function rootProjects(projects) {
  return projects.filter(p=>p.status==='published'&&!p.parent_project_id);
}
export function childProjects(projects,parentId) {
  return projects.filter(p=>p.status==='published'&&p.parent_project_id===parentId);
}
export function projectPath(project,projects) {
  if(!project.parent_project_id)return `/projects/${project.slug}/`;
  const parent=rootProjects(projects).find(p=>p.id===project.parent_project_id);
  if(!parent)throw new Error('Missing published root project');
  return `/projects/${parent.slug}/${project.slug}/`;
}
export function nestedProjectParams(projects) {
  return rootProjects(projects).flatMap(parent=>childProjects(projects,parent.id).map(child=>({params:{parent:parent.slug,slug:child.slug}})));
}
