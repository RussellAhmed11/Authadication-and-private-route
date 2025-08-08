import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContex } from './Providers/AuthProvider';

const Register = () => {
    const { createUser } = useContext(AuthContex);
    const navigate = useNavigate()
    const handleRegister = e => {
        e.preventDefault();
        const userName = e.target.userName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        createUser(email, password)
            .then(() => {
                e.target.reset();
                navigate('/')
            })
            .catch(error => console.log(error))

    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>

                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <form onSubmit={handleRegister} className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">User Name</label>
                            <input type="text" name='userName' className="input" placeholder="User Name" />
                            <label className="label">Email</label>
                            <input type="email" name='email' className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Register</button>
                        </fieldset>
                    </form>
                    <p className='ml-4 mb-4 mr-4'>Already have account? please <Link to="/login">login Now</Link>.</p>
                </div>
            </div>
        </div>
    );
};

export default Register;