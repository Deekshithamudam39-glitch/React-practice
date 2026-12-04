import React from 'react'
import { ArrowRight, Menu } from 'lucide-react'


const Leftcontent = () => {
  return (
    <div className='w-1/3 h-full'>
        <div className='p-5'>
            {/* <h3 className='mb-8 text-6xl font-bold leading-[1.3]'>Prospective <br /><span className='bg-amber-50 leading-[1.4] text-6xl font-bold px-4 rounded-full'>customer</span><br />Segmentation</h3> */}
            <h1 className='text-6xl font-bold leading-[1.3]'>
  Prospective <span className='bg-yellow-50 rounded-full px-4'>customer</span> Segmentation
</h1>
            <p className='text-lg text-gray-700 '>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Temporibus, ullam quisquam voluptatibus commodi eveniet natus laboriosam est! Atque, similique esse.
            </p>
        </div>
        <div className='text-9xl'>
            <ArrowRight className='w-8 h-8 text-9xl' />
        </div>
       
    </div>
  )
}

export default Leftcontent
