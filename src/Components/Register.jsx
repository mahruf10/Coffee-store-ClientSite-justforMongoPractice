import React, { useContext } from 'react';
import { Authcontext } from './Authprovider';

const Register = () => {
const {createUser}=useContext(Authcontext)
    const handleform=(e)=>{
        e.preventDefault()
        const email=e.target.email.value
        const password=e.target.password.value
        const name=e.target.name.value
    const image=e.target.photo.value
  createUser(email,password)
  .then((user)=>{
    console.log(user.user);
    const time=user.user.metadata.creationTime 
 
       const User={name,email,time,image}
       fetch('http://localhost:5000/users',{
           method:'POST',
           headers:{
            'content-type':'application/json'
           },
           body: JSON.stringify(User)
            })
            .then(res=>res.json())
            .then(data=>{
              console.log(data)
            })

  })
  .catch((error)=>{
    console.log(error.message);
    }
)
    }
    return (
    <form onSubmit={handleform} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 w-11/12 mx-auto my-10">
  <legend className="fieldset-legend">Register</legend>

  <label className="label">Name</label>
  <input name='name' type="text" className="input" placeholder="Mahruf" />

  <label className="label">Email</label>
  <input name='email' type="text" className="input" placeholder="hellovai@.com" />


  <label className="label">Photo URL</label>
 <label className="input validator">
<input
    type="url"
    // required
    placeholder="https://jlsueohgoapjfg"
   name='photo'
    pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
    title="Must be valid URL"
  />
 </label>

  <label className="label">Password</label>
  <input name='password' type="password" className="input" placeholder="******" />
    <button className="btn btn-neutral mt-4">Register</button>
</form>
    );
};

export default Register;