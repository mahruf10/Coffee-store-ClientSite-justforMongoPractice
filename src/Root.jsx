import React from 'react';
import Header from './Components/Header';
import App from './App.jsx'
import { Outlet } from 'react-router-dom';
const Root = () => {
    return (
        <>
        
          <Header></Header>
     <Outlet></Outlet>
          <App></App>

        </>
    
      
    );
};

export default Root;