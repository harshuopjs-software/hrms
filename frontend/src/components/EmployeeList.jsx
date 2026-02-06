import React, { useEffect, useState } from 'react';
import api from '../api';
import { Trash2, CheckCircle, Loader, History } from 'lucide-react';
import MarkAttendanceModal from './MarkAttendanceModal';
import AttendanceHistory from './AttendanceHistory';

const EmployeeList = ({ refreshKey }) => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEmployeeForAttendance, setSelectedEmployeeForAttendance] = useState(null);
    const [selectedEmployeeForHistory, setSelectedEmployeeForHistory] = useState(null);

    const fetchEmployees = async () => {
        setLoading(true);
        try {
            const response = await api.get('/employees/');
            setEmployees(response.data);
        } catch (error) {
            console.error('Error fetching employees:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [refreshKey]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                fetchEmployees();
            } catch (error) {
                console.error('Error deleting employee:', error);
            }
        }
    };

    const handleAttendanceSuccess = () => {
        // Optional: Refresh list or show success message if needed globally
        alert('Attendance marked successfully!');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-32">
                <Loader className="animate-spin h-8 w-8 text-blue-500" />
            </div>
        );
    }

    if (employees.length === 0) {
        return (
            <div className="text-center p-8 bg-white rounded-lg shadow">
                <p className="text-gray-500 text-lg">No employees found.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
            {selectedEmployeeForAttendance && (
                <MarkAttendanceModal
                    employee={selectedEmployeeForAttendance}
                    onClose={() => setSelectedEmployeeForAttendance(null)}
                    onSuccess={handleAttendanceSuccess}
                />
            )}

            {selectedEmployeeForHistory && (
                <AttendanceHistory
                    employee={selectedEmployeeForHistory}
                    onClose={() => setSelectedEmployeeForHistory(null)}
                />
            )}

            <table className="min-w-full leading-normal">
                <thead>
                    <tr>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            ID
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Name
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Email
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Dept
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                {employee.id}
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <p className="text-gray-900 whitespace-no-wrap">{employee.full_name}</p>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <p className="text-gray-900 whitespace-no-wrap">{employee.email}</p>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <p className="text-gray-900 whitespace-no-wrap">{employee.department}</p>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm flex gap-2">
                                <button
                                    onClick={() => setSelectedEmployeeForAttendance(employee)}
                                    className="text-green-600 hover:text-green-900"
                                    title="Mark Attendance"
                                >
                                    <CheckCircle className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setSelectedEmployeeForHistory(employee)}
                                    className="text-blue-600 hover:text-blue-900"
                                    title="View History"
                                >
                                    <History className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => handleDelete(employee.id)}
                                    className="text-red-600 hover:text-red-900"
                                    title="Delete Employee"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeList;
