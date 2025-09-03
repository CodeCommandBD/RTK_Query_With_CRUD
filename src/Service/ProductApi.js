import { Api } from "./Api";

const productApi = Api.injectEndpoints({
  endpoints: (build) => ({
    getProduct: build.query({
      query: () => "/products",
      providesTags: (result) =>
        result
          ? 
            [
              ...result.map(({ id }) => ({ type: "Product", id })),
              { type: "Product", id: "LIST" },
            ]
          : 
            [{ type: "Product", id: "LIST" }],
    }),
    deleteProduct: build.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" }
      ],
    }),
    addProduct: build.mutation({
      query: (body) => ({
        url: '/products',
        method: "POST",
        body
      }),
      invalidatesTags:  [{ type: "Product", id: "LIST" }],
    }),
    editProduct: build.mutation({
      query: ({id, updateProduct}) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: updateProduct
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" }
      ]
    }),
  }),
});

export const { useGetProductQuery, useDeleteProductMutation, useAddProductMutation, useEditProductMutation } = productApi;
