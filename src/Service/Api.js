import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const Api = createApi({
    reducerPath: 'Api',
    baseQuery: fetchBaseQuery({baseUrl:'http://localhost:3000'}),
    tagTypes: ['Product'],
    endpoints: () => ({})
})