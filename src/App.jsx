import React from 'react'
import Page1 from './components/section1/page1'
import Page2 from './components/section2/page2'

const App = () => {
  const user = [
    {img:"https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      intro:'Satisfied',
      tag:''},
    {img:"https://plus.unsplash.com/premium_photo-1675731937217-019b090ca41e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      intro:'Underserved',
      tag:''},
    {img:"https://plus.unsplash.com/premium_photo-1664474607309-c8c0e743af7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      intro:'Underserved',
      tag:''}
  ]
  return (
    <div>
      <Page1 users={user} />
    </div>
  )
}

export default App
