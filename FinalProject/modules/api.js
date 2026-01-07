export async function getProducts() {
  const response = await fetch(
    "http://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"
  );
  const data = await response.json();
  return data.slice(0, 20);
}

export async function fetchDimeProducts() {
  try {
    const response = await fetch(
      "http://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"
    );
    if (!response.ok) throw new Error("Network response was not ok");
    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
