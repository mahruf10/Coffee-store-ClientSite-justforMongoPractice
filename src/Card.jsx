import React from 'react';
import { BsFillEyeFill } from "react-icons/bs";
import { FiEdit2 } from "react-icons/fi";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
const Card = ({coffee,coffees,setcoffees}) => {
  
    const {_id,coffeeName,quantity,category,details,supplierName,teste,photo}=coffee
    const handleDelete=(id)=>{

    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {


   fetch(`http://localhost:5000/items/${id}`,{
      method:'DELETE'
     }).then(res=>res.json())
     .then(data=>{
 if(data.deletedCount>0){

   Swal.fire({
      title: "Deleted!",
      text: "Your coffee has been deleted.",
      icon: "success"
    });
    const remaining= coffees.filter(coff=>coff._id!==id)
setcoffees(remaining)

 }
     })

   
  }
});
    }
    return (
   <div className="w-[500px] mx-auto card card-side bg-base-100 shadow-xl m-8">
  <figure>
    <img
      src={photo}
      alt="coffee-items" />
  </figure>
  <div className="flex justify-between w-full pr-15">
    <div className='ml-5'>
         <h2 className="card-title">{coffeeName}</h2>
    <p>{supplierName}</p>
    <p>{quantity}</p>
    </div>
   
    <div className="card-actions justify-end">
      <div className="join join-vertical space-y-4">
  <button className="btn join-item"><BsFillEyeFill /></button>
   <Link to={`updatedCoffee/${_id}`}><button className="btn join-item"><FiEdit2 /></button> </Link>  
  <button onClick={()=>handleDelete(_id)} className="btn join-item"><RiDeleteBin6Fill /></button>
</div>
    </div>
  </div>
</div>
    );
};

export default Card;