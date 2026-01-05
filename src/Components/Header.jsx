import React from 'react'
import { Link } from 'react-router-dom'
export default function Header() {
  return (
    <>
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top real-estate-nav">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#">
                    <i className="fa-regular fa-house"></i>Celtine<span className="text-accent">Properties</span>
                </a>

                <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse slide-down" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-lg-center">
                            <li className="nav-item">
                            <Link to='/' className='nav-link'>Home</Link>
                            </li>
                            <li className="nav-item">
                            <Link to='/properties' className='nav-link'>Properties</Link>
                            </li>
                            <li>
                                <Link to='/services' className='nav-link'>Services</Link>
                            </li>
                            <li>
                                <Link to='/about' className='nav-link'>About</Link>
                            </li>
                            <li>
                                <Link to='/testimonials' className='nav-link'>Testimonials</Link>
                            </li>
                            <li>
                                <Link to='/contact' className='nav-link'>Contact Us</Link>
                            </li>
                            <li>
                                <Link to='/login' className='nav-link'>Login</Link>
                            </li>
                            <li>
                                <Link to='/register' className='nav-link'>Register</Link>
                            </li>
                            {/* <li className="nav-item ms-lg-3">
                                <a className="btn btn-accent px-4" href="https://wa.me/+2347084598087">Contact Us</a>
                            </li> */}

                            <li>Li</li>
                            
                        </ul>
                </div>
            </div>
            
        </nav>
    </>
  )
}
