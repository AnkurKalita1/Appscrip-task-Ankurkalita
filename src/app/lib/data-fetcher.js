/*
* Fetches product data from the Fake Store API.
 * This is set up to run on the server.
 */
export async function getProducts() {
  try {
    // Using the mock API URL provided in the task
    const res = await fetch('https://fakestoreapi.com/products');

    // Handle non-200 responses
    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
    }

    const products = await res.json();
    return products;

  } catch (error) {
    console.error('Error fetching products:', error);
    // In a real app, you might want to return a custom error object
    // or re-throw the error to be handled by the caller.
    return []; // Return an empty array on error to prevent crashes
  }
}
