import React, { useEffect, useState } from 'react'

function ProductList({cartItems, setCartItems}) {
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')  
        .then(res => res.json()) 
        .then(data => setProducts(data)) 
    }, [])

    const addToCart = (product) => {
      if(cartItems.find((item) => item.id === product.id)) {
        alert('product already is in cart')
      }
      else{
        setCartItems([...cartItems, product])
      }
    }

    return (
    <div className='w-full h-screen grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-white'>
      {products.map((product) => ( 
        <div key={product.id} className='border border-gray-300 p-4 rounded-lg shadow-lg flex flex-col'> 
            <img src={product.image} alt={product.title} className='h-40 mx-auto mb-4' />
            <h2 className='text-lg font-semibold text-gray-700 mb-auto'>{product.title}</h2>
            <p className='text-lg text-red-600 font-bold'>${product.price}</p>
            <button onClick={() => addToCart(product)} className='bg-green-500 text-white w-full py-2 my-2 rounded-full hover:bg-green-600 cursor-pointer mt-auto'>
               Add to Cart
               {/* {
                cartItems.some((item) => item.id === product.id) ? "added" : "Add to Cart"
              } */}
            </button> 
        </div> 
       ) )}
    </div> 
  ) 
}

export default ProductList
