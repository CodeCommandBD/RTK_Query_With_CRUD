import { nanoid } from 'nanoid'
import React, { useEffect } from 'react'
import { useForm } from "react-hook-form"
import { useAddProductMutation, useEditProductMutation } from '../../Service/ProductApi'



const ProductForm = ({ editingProduct, onCancelEdit, onEditComplete }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm()

  const [addProduct] = useAddProductMutation()
  const [editProduct] = useEditProductMutation()

  // Populate form when editing product
  useEffect(() => {
    if (editingProduct) {
     setValue('title', editingProduct.title)
     setValue('category', editingProduct.category)
     setValue('description', editingProduct.description)
     setValue('price', editingProduct.price)
    } else {
      reset()
    }
  }, [editingProduct, reset, setValue])



  const onSubmit = async (data) => {
    try {
      if (editingProduct) {
        // Update existing product
        await editProduct({
          id: editingProduct.id,
          updateProduct: data
        })
        onEditComplete() // Clear editing state
      } else {
        // Add new product
        await addProduct({...data, id: nanoid()})
      }
    } catch (error) {
        console.error('error', error)
    }

    reset()
  }



  return (
    <div className='col-span-1'>
      <div className='bg-white rounded-xl shadow-lg border border-gray-100 p-6'>
        <div className='mb-6'>
          <h2 className='text-2xl font-bold text-gray-800 mb-2'>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className='text-sm text-gray-600'>
            {editingProduct ? 'Update the product details below' : 'Fill in the details below to add a new product'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
          {/* Product Title */}
          <div>
            <label htmlFor='title' className='block text-sm font-medium text-gray-700 mb-2'>
              Product Title *
            </label>
            <input
              type='text'
              id='title'
              name='title'
              {...register("title", { required: true })}
              placeholder='Enter product title...'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 placeholder-gray-400'
            />
            {errors.title && <span className='text-red-500'>This field is required*</span>}
          </div>

          {/* Description */}
          <div>
            <label htmlFor='description' className='block text-sm font-medium text-gray-700 mb-2'>
              Description *
            </label>
            <textarea
              id='description'
              name='description'
              placeholder='Enter product description...'
              {...register("description", { required: true })}
              rows='4'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 placeholder-gray-400 resize-none'
            />
            {errors.description && <span className='text-red-500'>This field is required*</span>}
          </div>

          {/* Category */}
          <div>
            <label htmlFor='category' className='block text-sm font-medium text-gray-700 mb-2'>
              Category *
            </label>
            <select
              id='category'
              name='category'
              {...register("category", { required: true })}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-white'
            >
              <option value=''>Select a category</option>
              <option value='beauty'>Beauty</option>
              <option value='electronics'>Electronics</option>
              <option value='clothing'>Clothing</option>
              <option value='books'>Books</option>
              <option value='home'>Home & Garden</option>
              <option value='sports'>Sports</option>
              <option value='toys'>Toys & Games</option>
              <option value='health'>Health & Wellness</option>
            </select>
            {errors.category && <span className='text-red-500'>This field is required*</span>}
          </div>

          {/* Price */}
          <div>
            <label htmlFor='price' className='block text-sm font-medium text-gray-700 mb-2'>
              Price *
            </label>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium'>$</span>
              <input
                type='number'
                id='price'
                name='price'
                {...register("price", { required: true })}
                placeholder='0.00'
                step='0.01'
                min='0'
                className='w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 placeholder-gray-400'
              />
              {errors.price && <span className='text-red-500'>This field is required*</span>}
            </div>
          </div>
                     {/* Submit Button */}
           <div className="flex gap-2">
             <button
               type="submit"
               className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors font-medium"
             >
               {editingProduct ? 'Update Product' : 'Add Product'}
             </button>
             {editingProduct && (
               <button
                 type="button"
                 onClick={onCancelEdit}
                 className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md transition-colors font-medium"
               >
                 Cancel
               </button>
             )}
           </div>
        </form>


      </div>
    </div>
  )
}

export default ProductForm