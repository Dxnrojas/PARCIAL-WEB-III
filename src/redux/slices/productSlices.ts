import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

type InitialState = {
  products: Product[]
  cart: Product[]
}

//Estado inicial
const initialState: InitialState = {
  products: [],
  cart:[]
};


export const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    saveProducts: (state, action: PayloadAction<[]>) => {
      state.products = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => { 
      state.products = [...state.products, action.payload];
    },
    deleteProduct: (state, action: PayloadAction<number>) => { 
      state.products = state.products.filter(
        (products) => products.id !== action.payload
      );
    },
      createProduct: (state, action: PayloadAction<Product>) => { 
      state.products = [...state.products, action.payload];
    },

  },
});


export const { saveProducts, addProduct, deleteProduct, createProduct  } = productSlice.actions;
export default productSlice.reducer;