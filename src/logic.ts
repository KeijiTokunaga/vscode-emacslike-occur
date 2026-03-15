export function generateOccurLines(text: string, searchPattern: string): string {
  if (!searchPattern) {
    return "";
  }
  let matchlines: string = "";
  const regexp = new RegExp(searchPattern);
  const lines = text.split("\n");
  lines.forEach((x, index) => {
    const found = x.match(regexp);
    if (found) {
      matchlines += `${index + 1}:${x}\n`;
    }
  });
  return matchlines;
}
