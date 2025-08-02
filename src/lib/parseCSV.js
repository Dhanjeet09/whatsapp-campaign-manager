export function parseCSVContacts(csvText) {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  return lines.slice(1).map(line => {
    const values = line.split(',');
    return headers.reduce((acc, header, i) => {
      acc[header] = values[i]?.trim();
      return acc;
    }, {});
  });
}
