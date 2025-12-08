/**
 * Initialize Database Schema
 * Run this script to create all tables
 * Usage: node init-db.js
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '../backend/.env' });

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'company_management',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres'
};

async function initializeDatabase() {
  const client = new Client(dbConfig);

  try {
    console.log('Connecting to database...');
    await client.connect();
    console.log('Connected successfully!');

    // Read the SQL file
    const sqlPath = path.join(__dirname, 'init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('\nExecuting SQL schema...');
    await client.query(sql);
    
    console.log('\n✅ Database schema initialized successfully!');
    console.log('\nTables created:');
    console.log('  - users');
    console.log('  - supplies');
    console.log('\nYou can now run: npm run seed');

  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    
    if (error.code === '3D000') {
      console.log('\n⚠️  Database does not exist. Please create it first:');
      console.log('   1. Open pgAdmin');
      console.log('   2. Right-click Databases → Create → Database');
      console.log('   3. Name it: company_management');
      console.log('   4. Run this script again');
    }
    
    process.exit(1);
  } finally {
    await client.end();
    console.log('\nDatabase connection closed.');
  }
}

// Run the initialization
initializeDatabase();
