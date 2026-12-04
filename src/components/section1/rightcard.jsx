import React from 'react'

const Rightcard = (props) => {
  return (
    <div className='relative h-full w-[22rem] shrink-0 rounded-[2rem] overflow-hidden'>

      {/* Image */}
      <img
        className='absolute inset-0 w-full h-full object-cover object-top'
        src={props.img}
        alt=''
      />

      {/* Dark layer (stronger now) */}
      <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10'></div>

      {/* Content */}
      <div className='relative z-10 h-full p-4 flex flex-col justify-between'>
        <h2 className='w-12 h-12 rounded-full bg-white text-black text-2xl flex items-center justify-center'>
          {props.num}
        </h2>

        <div>
          <p className='text-white text-xl mb-4'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. In veniam autem molestiae, ut cum assumenda repellat minima repudiandae sint? Expedita.
          </p>
          <button className='bg-blue-700 text-white px-4 py-2 hover:bg-gray-900 uppercase rounded-full tracking-widest text-xs'>
            Satisfied
          </button>
        </div>
      </div>
    </div>
  )
}

export default Rightcard