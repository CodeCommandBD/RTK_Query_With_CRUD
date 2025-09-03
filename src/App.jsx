import React, { useState } from 'react'
import ProductView from './Feature/Products/ProductView'
import ProductForm from './Feature/Products/ProductForm'

const App = () => {
  const [editingProduct, setEditingProduct] = useState(null)

  const handleEditProduct = (product) => {
    setEditingProduct(product)
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  return (
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
      <ProductView onEditProduct={handleEditProduct}></ProductView>
      <ProductForm 
        editingProduct={editingProduct} 
        onCancelEdit={handleCancelEdit}
        onEditComplete={setEditingProduct}
      ></ProductForm>
    </div>
  )
}

export default App
