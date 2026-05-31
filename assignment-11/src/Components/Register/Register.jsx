import React, { useState } from 'react';
import { auth } from '../../Firebase/Firebase.init';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const Register = () => {
    const [error,setError]=useState('')
    const[showPassword,setShowPassword]=useState(false)

    const handleRegister=(event)=>{
        event.preventDefault();
        const email=event.target.email.value;
        const password=event.target.password.value;

        createUserWithEmailAndPassword(auth,email,password)
        .then(result=>{
            console.log(result)
        })
        .catch(error=>{
            console.log('password should be 6 character')
            console.log(error)
        })
        setError(error.message);
    }
    const handleShowPassword=(event)=>{
        event.preventDefault();
        setShowPassword(!showPassword);
    }
    return (
        
      
    <div className="card bg-base-100 mx-auto mt-5 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Please Sign Up!</h1>
        <form onSubmit={ handleRegister}>
            <fieldset className="fieldset">
                {/* email  */}
          <label className="label text-black-500">Email</label>
          <input type="text" name='email' className="input" placeholder="Email" />
                 {/* name */}
           <label className="label">Name</label>
          <input type="email" name='name' className="input" placeholder="name" />
                {/* url */}
          <label className="label">Image Url</label>
          <input type="email" name='url' className="input" placeholder="url" />
                 {/* password */}
          <div>
            <label className="label">Password</label>
          <input type={showPassword ? "text":"password"} name="password" className="input" placeholder="Password" />
          <button onClick={ handleShowPassword }
           className="btn btn-xs absolute mt-2 right-12"><IoEyeOffSharp /></button>
          </div>
          
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Sign Up</button>
        
       </fieldset>
        </form>
        <p>Already have an Account?Please<Link className='text-blue-400 hover:text-blue-800 underline' to='/login'> login</Link></p>
      {
        error && <p className='text-red-500'>{error}</p>
      }
      </div>
    </div>
    );
};

export default Register;
