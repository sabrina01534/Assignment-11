import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
           <Navbar></Navbar> 
           <div>
            <Outlet></Outlet>
           </div>
           
        </div>
    );
};

export default Root;