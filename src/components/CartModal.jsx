import React from 'react'

function CartModal({closeCart, cartItems, removeFromCart}) { 
  return (
    <div className='fixed inset-0 backdrop-blur-xl bg-white/40 flex justify-center items-center'>  
      <div className='bg-white p-9 rounded-lg w-80 shadow-xl'>
        <h2 className='text-2xl font-bold text-center text-indigo-700 mb-5'>Your Cart</h2>
        {cartItems.length > 0 ? (
          <div>
            {cartItems.map((item) => (
              <div key={item.id} className='flex justify-between items-center mb-2'>
                <img src={item.image} alt={item.title} className='w-12 h-12' />      
                <div className='text-gray-700 w-full ml-3'>{item.title}</div>          
                <button onClick={() => removeFromCart(item.id)} className='bg-red-500 text-white px-2 py-2 rounded-lg cursor-pointer ml-3'>Remove</button>
              </div>
            ))}
          </div>
        ) : (<p className='text-red-500  text-center font-bold text-xl'>Your Cart is empty!!</p>) }
        <button onClick={closeCart} className='mt-4 bg-indigo-500 text-white w-full py-2 rounded-full cursor-pointer'>Close</button>
      </div>
    </div>
  )
}

export default CartModal
