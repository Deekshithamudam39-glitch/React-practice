import React from 'react'
import Rightcard from './rightcard'

const Rightcontent = (props) => {
  console.log(props.users)
  return (
    <div className='w-3/4 h-full flex flex-nowrap gap-6 p-6 overflow-auto'>
      {props.users.map(function (elem, index) {
        return <Rightcard key={index} img={elem.img} tag={elem.tag} num={index + 1} />
      })}
    </div>
  )
}

export default Rightcontent