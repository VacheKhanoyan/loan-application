const BASE = 'https://dummyjson.com';

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE}/products/category-list`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function submitApplication(title: string) {
  const res = await fetch(`${BASE}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error('Failed to submit application');
  return res.json();
}
