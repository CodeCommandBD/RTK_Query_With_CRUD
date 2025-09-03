import React from 'react'
import { useDeleteProductMutation, useGetProductQuery } from '../../Service/ProductApi'

const ProductView = ({ onEditProduct }) => {
  const { data: products, isLoading, isError } = useGetProductQuery()

  const [deleteProduct] = useDeleteProductMutation()
  
  const handleDelete = async (id) => {
   await deleteProduct(id)
  }
  
  const handleEdit = (product) => {
    onEditProduct(product)
  }
  
  return (
    <div className="min-h-screen col-span-2 bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Products</h1>
        
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-4 text-gray-600">Loading products...</p>
          </div>
        )}
        
        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600">Error: {isError.message}</p>
          </div>
        )}
        
        {!isLoading && !isError && products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Product Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <div className="mb-3">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                      {product.category}
                    </span>
                  </div>
                  
                  {/* Product Title */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.title}
                  </h3>
                  
                  {/* Product Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {product.description}
                  </p>
                  
                  {/* Price and Action */}
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-green-600">
                      ${product.price}
                    </div>
                    <div className='flex items-center gap-2'>
                    <button onClick={()=>handleEdit(product)} className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                      Edit
                    </button>
                    <button onClick={()=>handleDelete(product.id)} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                      Delete
                    </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !isLoading && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📦</div>
              <p className="text-gray-600 text-lg">No products available at the moment</p>
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default ProductView
