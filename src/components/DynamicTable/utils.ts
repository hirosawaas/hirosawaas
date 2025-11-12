// ユーティリティ関数（TypeScript）
export function safeStringify(value: any): string {
  if (value === null) return 'null';
  if (value === undefined) return '';
  if (typeof value === 'object') {
    try {
      const s = JSON.stringify(value);
      return s.length > 200 ? s.slice(0, 197) + '...' : s;
    } catch (e) {
      return String(value);
    }
  }
  return String(value);
}

export function sortData<T extends Record<string, any>>(data: T[], key: string, direction: 'asc' | 'desc' = 'asc'): T[] {
  if (!Array.isArray(data)) return data;
  const dir = direction === 'desc' ? -1 : 1;
  const copy = data.slice();
  copy.sort((a: T, b: T) => {
    const va = a && (a as any)[key];
    const vb = b && (b as any)[key];
    if (va === undefined || va === null) return 1 * dir;
    if (vb === undefined || vb === null) return -1 * dir;
    if (typeof va === 'number' && typeof vb === 'number') {
      return (va - vb) * dir;
    }
    const da = Date.parse(String(va));
    const db = Date.parse(String(vb));
    if (!Number.isNaN(da) && !Number.isNaN(db)) {
      return (da - db) * dir;
    }
    return String(va).localeCompare(String(vb)) * dir;
  });
  return copy;
}