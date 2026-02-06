import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-white shadow">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div className="text-xl font-bold text-gray-800">
                    <Link to="/">HRMS Lite</Link>
                </div>
                <div className="flex space-x-4">
                    <Link to="/" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
                    <Link to="/employees" className="text-gray-600 hover:text-gray-900">Employees</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
