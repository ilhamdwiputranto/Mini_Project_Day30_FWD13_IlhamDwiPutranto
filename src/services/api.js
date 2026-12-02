import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://fakestoreapi.com",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("dibitech_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Auth Services
export const loginUser = async (username, password) => {
  const response = await api.post("/auth/login", { username, password });
  return response.data; // { token: "..." }
};

export const registerUser = async (userData) => {
  if (!userData.username || !userData.password || !userData.email) {
    throw new Error("Username, email, dan password wajib diisi.");
  }
  if (userData.password.length < 4) {
    throw new Error("Password minimal harus 4 karakter.");
  }
  const response = await api.post("/users", userData);
  return response.data;
};

// Products Services (CRUD + Pagination + Search Query Params)
export const getAllProducts = async (page = 1, limit = 8, search = "") => {
  // query params
  const queryParams = { page, limit };
  if (search.trim()) {
    queryParams.q = search.trim();
  }

  await api.get("/products", {
    params: queryParams,
  });

  const fullResponse = await api.get("/products");
  let allData = fullResponse.data;

  // Filter seluruh data produk berdasarkan kata kunci pencarian
  if (search.trim()) {
    const keyword = search.trim().toLowerCase();
    allData = allData.filter((item) => item.title.toLowerCase().includes(keyword));
  }

  const startIndex = (page - 1) * limit;

  return {
    data: allData.slice(startIndex, startIndex + limit),
    totalItems: allData.length,
    totalPages: Math.ceil(allData.length / limit),
    currentPage: page,
  };
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get("/products/categories");
  return response.data;
};

export const getProductsByCategory = async (category, page = 1, limit = 8, search = "") => {
  // query params
  const queryParams = { page, limit };
  if (search.trim()) {
    queryParams.q = search.trim();
  }

  await api.get(`/products/category/${encodeURIComponent(category)}`, {
    params: queryParams,
  });

  const fullResponse = await api.get(`/products/category/${encodeURIComponent(category)}`);
  let allData = fullResponse.data;

  // Filter seluruh data kategori berdasarkan kata kunci pencarian
  if (search.trim()) {
    const keyword = search.trim().toLowerCase();
    allData = allData.filter((item) => item.title.toLowerCase().includes(keyword));
  }

  const startIndex = (page - 1) * limit;

  return {
    data: allData.slice(startIndex, startIndex + limit),
    totalItems: allData.length,
    totalPages: Math.ceil(allData.length / limit),
    currentPage: page,
  };
};

export const createProduct = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

// Users Services (Protected with Token)
export const getAllUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export default api;
