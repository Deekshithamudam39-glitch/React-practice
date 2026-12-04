import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between w-full h-20 px-6 text-white bg-white p-10 '>
      <h4 className='bg-black text-white p-2 rounded-full uppercase tracking-widest text-xs'>Target Audience</h4>
      <button className='bg-gray-300 text-black px-4 py-2 hover:bg-gray-200 uppercase rounded-full tracking-widest text-xs'>Digital banking</button>
    </div>
  )
}

export default Navbar
