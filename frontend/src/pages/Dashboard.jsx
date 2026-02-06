import React, { useEffect, useState } from 'react';
import api from '../api';
import { Users, Calendar } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({ total_employees: 0, present_today: 0 });
    const [presentEmployees, setPresentEmployees] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsRes = await api.get('/stats/');
                setStats(statsRes.data);

                const presentRes = await api.get('/attendance/today/');
                setPresentEmployees(presentRes.data);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };
        fetchData();
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const formatDate = () => {
        return new Date().toLocaleDateString('en-GB', {
            weekday: 'long',
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="p-6">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">{getGreeting()}, HR</h1>
                    <p className="text-gray-500 mt-1 text-lg">{formatDate()}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between border-l-4 border-blue-500">
                    <div>
                        <p className="text-gray-500 text-sm font-medium uppercase">Total Employees</p>
                        <p className="text-3xl font-bold text-gray-800">{stats.total_employees}</p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-full">
                        <Users className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between border-l-4 border-green-500">
                    <div>
                        <p className="text-gray-500 text-sm font-medium uppercase">Present Today</p>
                        <p className="text-3xl font-bold text-gray-800">{stats.present_today}</p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-full">
                        <Calendar className="w-8 h-8 text-green-500" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Who is Present Today?</h2>
                    {presentEmployees.length > 0 ? (
                        <ul className="divide-y divide-gray-200">
                            {presentEmployees.map(emp => (
                                <li key={emp.id} className="py-3 flex items-center">
                                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold mr-3">
                                        {emp.full_name.charAt(0)}
                                    </div>
                                    <span className="text-gray-700">{emp.full_name}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500 italic">No employees marked present yet.</p>
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Quick Actions</h2>
                    <p className="text-gray-600 mb-4">
                        Manage your employees and track attendance efficiently. Use the navigation bar or the buttons below.
                    </p>
                    {/* Placeholder for future quick actions if needed */}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
