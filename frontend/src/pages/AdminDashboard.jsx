import React, { useState, useEffect } from 'react';
import api from '../services/api';
import DataEntryForm from '../components/DataEntryForm';
import '../styles/index.css';

const AdminDashboard = ({ user }) => {
    const [supplies, setSupplies] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingSupply, setEditingSupply] = useState(null);

    useEffect(() => {
        fetchSupplies();
        fetchStats();
    }, []);

    const fetchSupplies = async () => {
        try {
            const response = await api.get('/supply');
            setSupplies(response.data.data);
        } catch (error) {
            console.error('Error fetching supplies:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await api.get('/supply/stats');
            setStats(response.data.stats);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleCreateSupply = async (formData) => {
        try {
            await api.post('/supply', formData);
            fetchSupplies();
            fetchStats();
            setShowForm(false);
            alert('Supply created successfully!');
        } catch (error) {
            console.error('Error creating supply:', error);
            alert('Error creating supply');
        }
    };

    const handleUpdateSupply = async (formData) => {
        try {
            await api.put(`/supply/${editingSupply.id}`, formData);
            fetchSupplies();
            fetchStats();
            setEditingSupply(null);
            alert('Supply updated successfully!');
        } catch (error) {
            console.error('Error updating supply:', error);
            alert('Error updating supply');
        }
    };

    const handleDeleteSupply = async (id) => {
        if (window.confirm('Are you sure you want to delete this supply?')) {
            try {
                await api.delete(`/supply/${id}`);
                fetchSupplies();
                fetchStats();
                alert('Supply deleted successfully!');
            } catch (error) {
                console.error('Error deleting supply:', error);
                alert('Error deleting supply');
            }
        }
    };

    const supplyFields = [
        { name: 'itemName', label: 'Item Name', type: 'text', required: true },
        { name: 'category', label: 'Category', type: 'text', required: true },
        { name: 'quantity', label: 'Quantity', type: 'number', required: true, min: 0 },
        { name: 'unit', label: 'Unit', type: 'text', required: true, placeholder: 'e.g., pcs, kg, liters' },
        { name: 'supplier', label: 'Supplier', type: 'text' },
        { name: 'costPerUnit', label: 'Cost Per Unit', type: 'number', step: '0.01', min: 0 },
        { name: 'purchaseDate', label: 'Purchase Date', type: 'date' },
        { name: 'expiryDate', label: 'Expiry Date', type: 'date' },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'notes', label: 'Notes', type: 'textarea' }
    ];

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <h2>Admin Dashboard</h2>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Cancel' : 'Add New Supply'}
                </button>
            </div>

            {stats && (
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Supplies</h3>
                        <p className="stat-value">{stats.total}</p>
                    </div>
                    <div className="stat-card success">
                        <h3>Available</h3>
                        <p className="stat-value">{stats.available}</p>
                    </div>
                    <div className="stat-card warning">
                        <h3>Low Stock</h3>
                        <p className="stat-value">{stats.lowStock}</p>
                    </div>
                    <div className="stat-card danger">
                        <h3>Out of Stock</h3>
                        <p className="stat-value">{stats.outOfStock}</p>
                    </div>
                </div>
            )}

            {showForm && (
                <DataEntryForm
                    title="Add New Supply"
                    fields={supplyFields}
                    onSubmit={handleCreateSupply}
                />
            )}

            {editingSupply && (
                <div className="modal-overlay" onClick={() => setEditingSupply(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <DataEntryForm
                            title="Edit Supply"
                            fields={supplyFields}
                            initialData={editingSupply}
                            onSubmit={handleUpdateSupply}
                        />
                    </div>
                </div>
            )}

            <div className="supplies-table-container">
                <h3>Supply Inventory</h3>
                <table className="supplies-table">
                    <thead>
                        <tr>
                            <th>Item Name</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Unit</th>
                            <th>Status</th>
                            <th>Supplier</th>
                            <th>Location</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {supplies.map(supply => (
                            <tr key={supply.id}>
                                <td>{supply.itemName}</td>
                                <td>{supply.category}</td>
                                <td>{supply.quantity}</td>
                                <td>{supply.unit}</td>
                                <td>
                                    <span className={`status-badge status-${supply.status}`}>
                                        {supply.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td>{supply.supplier || 'N/A'}</td>
                                <td>{supply.location || 'N/A'}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={() => setEditingSupply(supply)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDeleteSupply(supply.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
