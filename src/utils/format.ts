/** Compact lists put one task per line instead of one field per line. The result is valid JSON either way. */
export function formatTaskList(tasks: object[], compact?: boolean): string {
  if (!compact || tasks.length === 0) return JSON.stringify(tasks, null, 2);
  return `[\n${tasks.map((t) => JSON.stringify(t)).join(",\n")}\n]`;
}
