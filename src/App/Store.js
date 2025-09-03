import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../Feature/Products/productSlice'
import { Api } from '../Service/Api'
import { setupListeners } from '@reduxjs/toolkit/query'

export const store = configureStore({
  reducer: {
    productR: productReducer,
    [Api.reducerPath] : Api.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(Api.middleware),
})

setupListeners(store.dispatch)