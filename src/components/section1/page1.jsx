import React from 'react'
import Navbar from './navbar'
import Page1content from './page1content'

const Page1 = (props) => {
  console.log(props.users)
  return (
    <div className='w-full h-screen bg-white-900'>
      <Navbar />
      <Page1content users={props.users} />
</div>
  )
}

export default Page1
