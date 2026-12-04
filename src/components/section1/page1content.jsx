import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const Page1content = (props) => {
  return (
    <div className='py-10 h-[90vh]  px-18 flex gap-10'>
      <Leftcontent />
      <Rightcontent users={props.users} />
    </div>
  )
}

export default Page1content
