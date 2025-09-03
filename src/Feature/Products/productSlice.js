import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    {
        isLoading: false,
        products: [],
        error: null
    }
]

const BASE_URL = 'https://dummyjson.com/products'

const ProductSlice = createSlice({
    name:'products',
    initialState,

})

export default ProductSlice.reducer