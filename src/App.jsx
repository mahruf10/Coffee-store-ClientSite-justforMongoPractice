
import { NavLink } from 'react-router-dom'
import { useLoaderData } from "react-router";
import './App.css'
import Card from './Card';
import { useState } from 'react';


function App() {
const data=useLoaderData()
const [coffees,setcoffees]=useState(data)

  return (
    <>
   
      <h1 className='text-6xl text-purple-600 text-center space-y-3'>Coffee House</h1>

  
<div className='grid md:grid-cols-2 '>
    {coffees.map(coffee=><Card key={coffee._id} coffee={coffee} coffees={coffees} setcoffees={setcoffees}></Card> )}
</div>

    </>
  )
}

export default App
