import React from 'react'

function Navbar({openCart, cartCount}) {
  return (
    <nav className='p-4 bg-indigo-500 text-white flex justify-between items-center'>
      <h1 className='text-2xl font-bold cursor-pointer'>A1-STORE</h1>
      <button onClick={openCart} className='bg-yellow-400 text-black font-bold px-4 py-2 rounded-xl cursor-pointer'>  Cart : {cartCount} </button> 
    </nav>
  )
}

export default Navbar  