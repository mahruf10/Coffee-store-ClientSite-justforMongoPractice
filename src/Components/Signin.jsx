import React, { useContext } from 'react';
import { Authcontext } from './Authprovider';
import { NavLink } from 'react-router-dom';

const Signin = () => {
    const {login}=useContext(Authcontext)

    const handleform=(e)=>{
        e.preventDefault()
        const email=e.target.email.value
        const password=e.target.password.value

        login(email,password)
        .then(result=>{
            console.log(result);   
            const lastSignInTime=result.user.metadata.lastSignInTime   
            const loginInfo={email,lastSignInTime}
fetch(`http://localhost:5000/user/${email}`,{
  method:'PATCH',
  headers:{
    'content-type':'application/json'
  },
  body:JSON.stringify(loginInfo)
}).then(res=>res.json())
.then(data=>{
  console.log('done',data);
})
        })
        .catch(error=>console.log(error.message))
    }
    
    return (
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">

    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleform} className="fieldset">
               <h1 className="text-5xl font-bold">Login now!</h1>
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label  className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p className='text-center'>Do you have an account? <NavLink to={'/register'} className={'underline'}> Register</NavLink></p>
        </form>
      </div>
    </div>
  </div>
</div>
    );
};

export default Signin;