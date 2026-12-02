
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

export const api = {
  getDashboard: () => request("/dashboard"),

getProducts:(active)=>request(active ? `/products?active=${active}` : "/products"),
getVendors:(active)=>request(active ? `/vendors?active=${active}` : "/vendors"),
  getRolls: () => request("/rolls"),

  getHistory: () => request("/history"),

  receiveStock: (data) =>
    request("/stock/receive", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  cutStock: (data) =>
    request("/cuts", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  adjustStock: (data) =>
    request("/adjustments", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  damageStock: (data) =>
    request("/damage", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  createProduct: (data) =>
    request("/products", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  updateProduct: (id, data) =>
    request(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data)
    }),

  deactivateProduct: (id) =>
    request(`/products/${id}/deactivate`, {
      method: "PATCH"
    }),

   createVendor:(data)=>request("/vendors",{method:"POST",body:JSON.stringify(data)}),

updateVendor:(id,data)=>request(`/vendors/${id}`,{
  method:"PUT",
  body:JSON.stringify(data)
}),

deactivateVendor:(id)=>request(`/vendors/${id}/deactivate`,{
  method:"PATCH"
})
};
