import React, { useEffect, useState } from 'react';
import api from '../api';
import { X, Loader } from 'lucide-react';

const AttendanceHistory = ({ employee, onClose }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (employee) {
            const fetchHistory = async () => {
                try {
                    const response = await api.get(`/attendance/${employee.id}`);
                    // Sort by date descending
                    const sortedHistory = response.data.sort((a, b) => new Date(b.date) - new Date(a.date));
                    setHistory(sortedHistory);
                } catch (error) {
                    console.error('Error fetching history:', error);
                } finally {
                    setLoading(false);
                }
            };
            fetchHistory();
        }
    }, [employee]);

    if (!employee) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50">
            <div className="relative bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                    <X className="w-6 h-6" />
                </button>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Attendance History: {employee.full_name}
                </h3>

                <div className="flex-1 overflow-y-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-40">
                            <Loader className="animate-spin h-8 w-8 text-blue-500" />
                        </div>
                    ) : history.length === 0 ? (
                        <p className="text-gray-500 text-center py-4">No attendance records found.</p>
                    ) : (
                        <table className="min-w-full leading-normal">
                            <thead className="sticky top-0 bg-white">
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map((record) => (
                                    <tr key={record.id}>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">
                                            {record.date}
                                        </td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm">
                                            <span
                                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'Present'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                    }`}
                                            >
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
                <div className="mt-6 text-right">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition duration-200"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AttendanceHistory;
