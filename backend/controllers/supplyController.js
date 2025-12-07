const db = require('../models');
const Supply = db.Supply;

// @desc    Get all supplies
// @route   GET /api/supply
// @access  Private
exports.getAllSupplies = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, category, search } = req.query;
    
    const offset = (page - 1) * limit;
    const where = {};

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Filter by category
    if (category) {
      where.category = category;
    }

    // Search by item name
    if (search) {
      where.itemName = {
        [db.Sequelize.Op.iLike]: `%${search}%`
      };
    }

    const { count, rows } = await Supply.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    console.error('Get all supplies error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching supplies',
      error: error.message
    });
  }
};

// @desc    Get single supply by ID
// @route   GET /api/supply/:id
// @access  Private
exports.getSupplyById = async (req, res) => {
  try {
    const { id } = req.params;
    const supply = await Supply.findByPk(id);

    if (!supply) {
      return res.status(404).json({
        success: false,
        message: 'Supply not found'
      });
    }

    res.status(200).json({
      success: true,
      data: supply
    });
  } catch (error) {
    console.error('Get supply by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching supply',
      error: error.message
    });
  }
};

// @desc    Create new supply
// @route   POST /api/supply
// @access  Private (Admin only)
exports.createSupply = async (req, res) => {
  try {
    const supplyData = req.body;
    const supply = await Supply.create(supplyData);

    res.status(201).json({
      success: true,
      message: 'Supply created successfully',
      data: supply
    });
  } catch (error) {
    console.error('Create supply error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating supply',
      error: error.message
    });
  }
};

// @desc    Update supply
// @route   PUT /api/supply/:id
// @access  Private (Admin only)
exports.updateSupply = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const supply = await Supply.findByPk(id);

    if (!supply) {
      return res.status(404).json({
        success: false,
        message: 'Supply not found'
      });
    }

    await supply.update(updateData);

    res.status(200).json({
      success: true,
      message: 'Supply updated successfully',
      data: supply
    });
  } catch (error) {
    console.error('Update supply error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating supply',
      error: error.message
    });
  }
};

// @desc    Delete supply
// @route   DELETE /api/supply/:id
// @access  Private (Admin only)
exports.deleteSupply = async (req, res) => {
  try {
    const { id } = req.params;
    const supply = await Supply.findByPk(id);

    if (!supply) {
      return res.status(404).json({
        success: false,
        message: 'Supply not found'
      });
    }

    await supply.destroy();

    res.status(200).json({
      success: true,
      message: 'Supply deleted successfully'
    });
  } catch (error) {
    console.error('Delete supply error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting supply',
      error: error.message
    });
  }
};

// @desc    Get supply statistics
// @route   GET /api/supply/stats
// @access  Private
exports.getSupplyStats = async (req, res) => {
  try {
    const totalSupplies = await Supply.count();
    const lowStock = await Supply.count({ where: { status: 'low_stock' } });
    const outOfStock = await Supply.count({ where: { status: 'out_of_stock' } });
    const available = await Supply.count({ where: { status: 'available' } });

    res.status(200).json({
      success: true,
      stats: {
        total: totalSupplies,
        available,
        lowStock,
        outOfStock
      }
    });
  } catch (error) {
    console.error('Get supply stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching supply statistics',
      error: error.message
    });
  }
};
