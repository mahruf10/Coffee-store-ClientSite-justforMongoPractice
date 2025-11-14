import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { RiDeleteBin6Fill } from "react-icons/ri";
import Swal from 'sweetalert2';
const Customer = () => {
    const data=useLoaderData()

    const [currentUser,setcurrentUser]=useState(data)
const handledelete=(id)=>{
console.log('delete this id',id);
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
})
.then((result)=>{
    if(result.isConfirmed){
 fetch(`http://localhost:5000/users/${id}`,{
    method:'DELETE'
   }).then(res=>res.json())
   .then(data=>{
    if(data.deletedCount > 0)
         Swal.fire({
              title: "Deleted!",
              text: "User has been deleted.",
              icon: "success"
            });
    const remaining=currentUser.filter(user=>user._id!==id)
    setcurrentUser(remaining)
   })
    }
})


 
   
}

    return (
        <div className='w-11/12 mx-auto my-10 '>
            <ul className="list bg-base-100 rounded-box shadow-sm space-y-5 w-[800px] md:mx-30 md:my-25">
  
  <h2 className="text-3xl p-5">Total Customers:{data.length}</h2>
  

{
    currentUser.map(user=>  <li key={user._id} className="list-row">
    <div>{user.image ? <img className='size-10 rounded-box' src={user.image}></img>:<img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp"/>}</div>
    <div>
      <div className='uppercase font-semibold'>{user.name}</div>
      <div className="text-xs   opacity-60">{user.email}</div>
    </div>
    <p className='text-purple-600'>SignUp at:{user.time ? user.time:'Not yet'}</p>
     <button onClick={()=>handledelete(user._id)} className="btn btn-ghost">
             <RiDeleteBin6Fill></RiDeleteBin6Fill>
    </button>
  </li>  )
}


</ul> 
        </div>
    
    );
};

export default Customer;