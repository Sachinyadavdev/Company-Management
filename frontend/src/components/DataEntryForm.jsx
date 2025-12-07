import React, { useState } from 'react';
import '../styles/index.css';

const DataEntryForm = ({ onSubmit, initialData = {}, fields = [], title = 'Data Entry' }) => {
    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value
        }));

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        fields.forEach(field => {
            if (field.required && !formData[field.name]) {
                newErrors[field.name] = `${field.label} is required`;
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onSubmit(formData);
            // Reset form if no initial data (creating new entry)
            if (!initialData.id) {
                setFormData({});
            }
        }
    };

    return (
        <div className="data-entry-form">
            <h2>{title}</h2>
            <form onSubmit={handleSubmit}>
                {fields.map((field) => (
                    <div key={field.name} className="form-group">
                        <label htmlFor={field.name}>
                            {field.label}
                            {field.required && <span className="required">*</span>}
                        </label>

                        {field.type === 'select' ? (
                            <select
                                id={field.name}
                                name={field.name}
                                value={formData[field.name] || ''}
                                onChange={handleChange}
                                required={field.required}
                            >
                                <option value="">Select {field.label}</option>
                                {field.options?.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        ) : field.type === 'textarea' ? (
                            <textarea
                                id={field.name}
                                name={field.name}
                                value={formData[field.name] || ''}
                                onChange={handleChange}
                                placeholder={field.placeholder}
                                rows={field.rows || 4}
                            />
                        ) : (
                            <input
                                id={field.name}
                                type={field.type || 'text'}
                                name={field.name}
                                value={formData[field.name] || ''}
                                onChange={handleChange}
                                placeholder={field.placeholder}
                                required={field.required}
                                min={field.min}
                                max={field.max}
                                step={field.step}
                            />
                        )}

                        {errors[field.name] && (
                            <span className="error-message">{errors[field.name]}</span>
                        )}
                    </div>
                ))}

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {initialData.id ? 'Update' : 'Create'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DataEntryForm;
