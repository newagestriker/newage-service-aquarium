export function extractJsonText(raw: string): string {
  let text = raw.trim();

  text = text.replace(/^```json\s*/i, '');
  text = text.replace(/^```\s*/i, '');
  text = text.replace(/\s*```$/, '');

  return text.trim();
}