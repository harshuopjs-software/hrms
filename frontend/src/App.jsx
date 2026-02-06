import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <main className="container mx-auto py-6 flex-grow">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/employees" element={<Employees />} />
                    </Routes>
                </main>
                <footer className="bg-white shadow mt-auto py-4 text-center text-gray-600">
                    <p>Developed by Harsh Kumar Singh</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
