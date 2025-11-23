
export async function fetchMeals(url,arrayName) {
  const response = await fetch(url);
  const data = await response.json();
  return data[arrayName] || [];
}
