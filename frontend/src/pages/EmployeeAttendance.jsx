import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/index.css';

const EmployeeAttendance = ({ user }) => {
    const [attendance, setAttendance] = useState([]);
    const [todayAttendance, setTodayAttendance] = useState(null);

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        // This is a placeholder - you would need to create attendance endpoints
        // For now, showing a simple interface
        setAttendance([]);
    };

    const handleClockIn = async () => {
        try {
            // Placeholder for clock-in functionality
            const now = new Date();
            setTodayAttendance({
                clockIn: now.toLocaleTimeString(),
                date: now.toLocaleDateString()
            });
            alert('Clocked in successfully!');
        } catch (error) {
            console.error('Error clocking in:', error);
            alert('Error clocking in');
        }
    };

    const handleClockOut = async () => {
        try {
            // Placeholder for clock-out functionality
            const now = new Date();
            setTodayAttendance(prev => ({
                ...prev,
                clockOut: now.toLocaleTimeString()
            }));
            alert('Clocked out successfully!');
        } catch (error) {
            console.error('Error clocking out:', error);
            alert('Error clocking out');
        }
    };

    return (
        <div className="employee-attendance">
            <div className="attendance-header">
                <h2>Employee Attendance</h2>
                <p>Welcome, {user?.firstName || user?.username}!</p>
            </div>

            <div className="attendance-actions">
                <div className="time-card">
                    <h3>Today's Attendance</h3>
                    {todayAttendance ? (
                        <div className="time-info">
                            <p><strong>Date:</strong> {todayAttendance.date}</p>
                            <p><strong>Clock In:</strong> {todayAttendance.clockIn}</p>
                            {todayAttendance.clockOut && (
                                <p><strong>Clock Out:</strong> {todayAttendance.clockOut}</p>
                            )}
                        </div>
                    ) : (
                        <p>No attendance record for today</p>
                    )}

                    <div className="action-buttons">
                        <button
                            className="btn btn-primary"
                            onClick={handleClockIn}
                            disabled={todayAttendance !== null}
                        >
                            Clock In
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={handleClockOut}
                            disabled={!todayAttendance || todayAttendance.clockOut}
                        >
                            Clock Out
                        </button>
                    </div>
                </div>
            </div>

            <div className="attendance-history">
                <h3>Attendance History</h3>
                <div className="info-message">
                    <p>Attendance tracking feature is under development.</p>
                    <p>This section will display your attendance history, including:</p>
                    <ul>
                        <li>Daily clock-in and clock-out times</li>
                        <li>Total hours worked</li>
                        <li>Monthly summary</li>
                        <li>Leave requests and approvals</li>
                    </ul>
                </div>
            </div>

            <div className="supply-view">
                <h3>Available Supplies</h3>
                <p className="info-message">
                    View-only access to supply inventory. Contact administrator for supply requests.
                </p>
            </div>
        </div>
    );
};

export default EmployeeAttendance;
