import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Authcontext } from './Authprovider';

const Header = () => {
  const {user,logout,loading}=useContext(Authcontext)

const handlelogout=()=>{
  logout()
  .then(()=>{
    alert('User logged out')
  })
}

    const links=<>
    <li><NavLink className={'underline'} to={'/'}> Home  </NavLink>   </li>
   <li><NavLink className={'underline'} to={'/addCoffee'}> Add coffee  </NavLink>   </li>
  <li><NavLink className={'underline'} to={'/customer'}> Customers  </NavLink>   </li>
   {
    user ? <li className='btn' onClick={handlelogout}> sign Out </li>: <li><NavLink to={'/signin'}> Sign In </NavLink>   </li>
    
   }
    </>
    if (loading) {
    return (
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex justify-center w-full p-3">
          <span className="loading loading-spinner text-primary"></span>
          <p className="ml-2">Loading...</p>
        </div>
      </div>
    );
  }
    return (
      <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {links}
    </ul>
  </div>
  <div className="navbar-end">
  <a className="btn">{user ? user.email:'Please login' }</a>
  </div>
</div>
    );
};

export default Header;