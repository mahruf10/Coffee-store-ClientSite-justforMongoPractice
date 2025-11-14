import React from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';

const UpdatedCoffee = () => {
    const coffee=useLoaderData()
      const {_id,coffeeName,quantity,category,details,supplierName,taste,photo}=coffee

const handleform=(e)=>{
  e.preventDefault()
  const form=e.target
  const coffeeName=form.coffeeName.value
  const quantity=form.quantity.value
  const category=form.category.value 
  const details=form.details.value 
  const supplierName=form.supplier.value 
  const taste=form.taste.value
  const photo=form.Photo.value
  const Updatedcoffee={coffeeName,quantity,category,details,supplierName,taste,photo}
  console.log(Updatedcoffee);
  fetch(`http://localhost:5000/items/${_id}`,{
method:'PUT',
headers:{
  'content-type':'application/json',
},
body: JSON.stringify(Updatedcoffee)
  })
  .then(res=>res.json())
  .then(result=>{
    console.log(result);

  if(result.modifiedCount >0){
Swal.fire({
  title: 'success!',
  text: 'your data is successfully Updated!',
  icon: 'success',
  confirmButtonText: 'Done'
})
  }
  })

}
    return (
        <div className="w-11/12 mx-auto bg-[#f4f3f0] p-20">
  <h2 className="text-5xl mb-4">Update Coffee:{coffeeName}</h2>
  <p className="mb-8">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, facere dolor laudantium ipsam distinctio numquam.
  </p>

  <form onSubmit={handleform} className="space-y-6">
    <div className="grid grid-cols-2 gap-3">
     
      <input type="text" name='coffeeName' defaultValue={coffeeName} placeholder="Coffee Name" className="input input-md w-full" />
   
      <input type="text" name='quantity' defaultValue={quantity} placeholder="Quantity of Coffee" className="input input-md w-full" />
    </div>

    <div className="grid grid-cols-2 gap-3">
    
      <input type="text" defaultValue={category} name='category' placeholder="Category" className="input input-md w-full" />
      
      <input type="text" defaultValue={details} name='details' placeholder="Details" className="input input-md w-full" />
    </div>

    <div className="grid grid-cols-2 gap-3">
      
      <input name='supplier' defaultValue={supplierName} type="text" placeholder="Supplier Name" className="input input-md w-full" />
     
      <input name='taste' type="text" defaultValue={taste} placeholder="Taste" className="input input-md w-full" />
    </div>
     <div>
    
        <input  type="text" defaultValue={photo} className="input input-md w-full" name="Photo" placeholder='Photo URL' />
     </div>
    <button type="submit" className="btn btn-block">Update Coffee</button>
  </form>
</div>
    );
};

export default UpdatedCoffee;