import React, { useContext } from 'react';
import  { AuthContex } from '../Components/Providers/AuthProvider';
import { Navigate } from 'react-router-dom';

const PrivetRoute = ({children}) => {
    const {user,loading}=useContext(AuthContex)
    if(loading){
        return <span className="loading loading-infinity loading-xl"></span>
    }
    if(user){
        return children;
    }
    return (
        <Navigate to="/login"></Navigate>
    );
};

export default PrivetRoute;