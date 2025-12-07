const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Supply = sequelize.define('Supply', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  itemName: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  category: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  unit: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'pcs'
  },
  supplier: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  costPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  totalCost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  purchaseDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  expiryDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  location: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('available', 'low_stock', 'out_of_stock', 'expired'),
    defaultValue: 'available'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'supplies',
  timestamps: true,
  hooks: {
    beforeSave: (supply) => {
      // Auto-calculate total cost if both quantity and costPerUnit are provided
      if (supply.quantity && supply.costPerUnit) {
        supply.totalCost = supply.quantity * supply.costPerUnit;
      }
      
      // Auto-update status based on quantity
      if (supply.quantity === 0) {
        supply.status = 'out_of_stock';
      } else if (supply.quantity < 10) {
        supply.status = 'low_stock';
      } else {
        supply.status = 'available';
      }
    }
  }
});

module.exports = Supply;
