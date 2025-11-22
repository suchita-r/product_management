import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],

  setProducts: (products) => set({ products }),

  // Fetch all products
  fetchProducts: async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      if (!data.success) return;

      set({ products: data.data });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  },

  // Create a product
  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { success: false, message: "Please fill all fields" };
    }

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();
      if (!data.success) return data;

      set((state) => ({
        products: [data.data, ...state.products],
      }));

      return { success: true, message: "Product created successfully" };
    } catch (error) {
      return { success: false, message: "Server error" };
    }
  },

  // Delete product
  deleteProduct: async (pid) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${pid}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!data.success) return data;

      set((state) => ({
        products: state.products.filter((p) => p.id !== pid),
      }));

      return { success: true, message: data.message };
    } catch (error) {
      return { success: false, message: "Server error" };
    }
  },

  // Update product
  updateProduct: async (pid, updatedProduct) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${pid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      const data = await res.json();
      if (!data.success) return data;

      set((state) => ({
        products: state.products.map((p) =>
          p.id === pid ? data.data : p
        ),
      }));

      return { success: true, message: "Product updated successfully" };
    } catch (error) {
      return { success: false, message: "Server error" };
    }
  },
}));
