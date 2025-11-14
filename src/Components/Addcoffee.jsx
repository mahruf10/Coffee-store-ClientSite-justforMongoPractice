import Swal from "sweetalert2"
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
  const Coffee={coffeeName,quantity,category,details,supplierName,taste,photo}
  console.log(Coffee);
  fetch('http://localhost:5000/items',{
method:'POST',
headers:{
  'content-type':'application/json',
},
body: JSON.stringify(Coffee)
  })
  .then(res=>res.json())
  .then(result=>{
    console.log(result);

  if(result.insertedId){
Swal.fire({
  title: 'success!',
  text: 'your data is successfully added!',
  icon: 'success',
  confirmButtonText: 'Done'
})
  }
  })

}



const Addcoffee = () => {
    return (
       <div className="w-11/12 mx-auto bg-[#f4f3f0] p-20">
  <h2 className="text-5xl mb-4">Add New Coffee</h2>
  <p className="mb-8">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, facere dolor laudantium ipsam distinctio numquam.
  </p>

  <form onSubmit={handleform} className="space-y-6">
    <div className="grid grid-cols-2 gap-3">
     
      <input type="text" name='coffeeName' placeholder="Coffee Name" className="input input-md w-full" />
   
      <input type="text" name='quantity' placeholder="Quantity of Coffee" className="input input-md w-full" />
    </div>

    <div className="grid grid-cols-2 gap-3">
    
      <input type="text" name='category' placeholder="Category" className="input input-md w-full" />
      
      <input type="text" name='details' placeholder="Details" className="input input-md w-full" />
    </div>

    <div className="grid grid-cols-2 gap-3">
      
      <input name='supplier' type="text" placeholder="Supplier Name" className="input input-md w-full" />
     
      <input name='taste' type="text" placeholder="Taste" className="input input-md w-full" />
    </div>
     <div>
    
        <input  type="text" className="input input-md w-full" name="Photo" placeholder='Photo URL' />
     </div>
    <button type="submit" className="btn btn-block">Add Coffee</button>
  </form>
</div>

    );
};

export default Addcoffee;