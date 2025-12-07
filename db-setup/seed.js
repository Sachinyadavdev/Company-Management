/**
 * Database Seed Script
 * This script seeds the database with initial data including:
 * - Default admin user
 * - Sample supply data
 * 
 * Usage: node seed.js
 * Make sure to run this after the database has been initialized with init.sql
 */

const { Client } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '../backend/.env' });

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'company_management',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || ''
};

// Sample data
const seedData = {
  users: [
    {
      username: 'admin',
      email: 'admin@company.com',
      password: 'admin123',
      role: 'admin',
      firstName: 'Admin',
      lastName: 'User',
      isActive: true
    },
    {
      username: 'employee1',
      email: 'employee1@company.com',
      password: 'employee123',
      role: 'employee',
      firstName: 'John',
      lastName: 'Doe',
      isActive: true
    },
    {
      username: 'employee2',
      email: 'employee2@company.com',
      password: 'employee123',
      role: 'employee',
      firstName: 'Jane',
      lastName: 'Smith',
      isActive: true
    }
  ],
  supplies: [
    {
      itemName: 'Office Paper A4',
      category: 'Stationery',
      quantity: 500,
      unit: 'reams',
      supplier: 'Office Supplies Inc.',
      costPerUnit: 4.50,
      location: 'Storage Room A',
      status: 'available',
      notes: 'White, 80gsm'
    },
    {
      itemName: 'Ballpoint Pens (Blue)',
      category: 'Stationery',
      quantity: 200,
      unit: 'boxes',
      supplier: 'Stationery World',
      costPerUnit: 2.00,
      location: 'Storage Room A',
      status: 'available',
      notes: 'Pack of 10'
    },
    {
      itemName: 'Cleaning Supplies',
      category: 'Maintenance',
      quantity: 8,
      unit: 'sets',
      supplier: 'Clean Co.',
      costPerUnit: 15.00,
      location: 'Janitor Closet',
      status: 'low_stock',
      notes: 'Includes detergent, mop, and cleaners'
    },
    {
      itemName: 'Coffee Beans',
      category: 'Pantry',
      quantity: 0,
      unit: 'kg',
      supplier: 'Fresh Roast Coffee',
      costPerUnit: 12.00,
      location: 'Kitchen',
      status: 'out_of_stock',
      notes: 'Medium roast, Arabica'
    },
    {
      itemName: 'Printer Toner (Black)',
      category: 'Electronics',
      quantity: 15,
      unit: 'cartridges',
      supplier: 'Tech Supply Co.',
      costPerUnit: 45.00,
      location: 'IT Storage',
      status: 'available',
      notes: 'Compatible with HP LaserJet'
    }
  ]
};

async function seedDatabase() {
  const client = new Client(dbConfig);

  try {
    console.log('Connecting to database...');
    await client.connect();
    console.log('Connected successfully!');

    // Clear existing data
    console.log('\nClearing existing data...');
    await client.query('DELETE FROM supplies');
    await client.query('DELETE FROM users');
    console.log('Existing data cleared.');

    // Seed users
    console.log('\nSeeding users...');
    for (const user of seedData.users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      
      await client.query(
        `INSERT INTO users (username, email, password, role, "firstName", "lastName", "isActive")
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [user.username, user.email, hashedPassword, user.role, user.firstName, user.lastName, user.isActive]
      );
      
      console.log(`✓ Created user: ${user.username} (${user.role})`);
    }

    // Seed supplies
    console.log('\nSeeding supplies...');
    for (const supply of seedData.supplies) {
      const totalCost = supply.quantity * supply.costPerUnit;
      
      await client.query(
        `INSERT INTO supplies ("itemName", category, quantity, unit, supplier, "costPerUnit", "totalCost", location, status, notes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          supply.itemName,
          supply.category,
          supply.quantity,
          supply.unit,
          supply.supplier,
          supply.costPerUnit,
          totalCost,
          supply.location,
          supply.status,
          supply.notes
        ]
      );
      
      console.log(`✓ Created supply: ${supply.itemName}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nDefault credentials:');
    console.log('Admin - Username: admin, Password: admin123');
    console.log('Employee - Username: employee1, Password: employee123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await client.end();
    console.log('\nDatabase connection closed.');
  }
}

// Run the seed function
seedDatabase();
