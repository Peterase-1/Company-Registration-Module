#!/usr/bin/env node

/**
 * Database Setup Script for Company Registration Module
 * This script helps set up the PostgreSQL database with the required schema
 */

import { Pool } from 'pg'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Database configuration
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'postgres', // Connect to default postgres database first
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
})

async function setupDatabase() {
  try {
    console.log('🚀 Starting database setup...')
    
    // Read the SQL schema file
    const sqlPath = path.join(__dirname, 'backend', 'database', 'company_db.sql')
    const sqlContent = fs.readFileSync(sqlPath, 'utf8')
    
    console.log('📄 SQL schema file loaded')
    
    // Create the database if it doesn't exist
    const dbName = process.env.DB_NAME || 'company_registration'
    console.log(`📊 Creating database: ${dbName}`)
    
    try {
      await pool.query(`CREATE DATABASE ${dbName}`)
      console.log('✅ Database created successfully')
    } catch (error) {
      if (error.code === '42P04') {
        console.log('ℹ️  Database already exists, continuing...')
      } else {
        throw error
      }
    }
    
    // Close the current connection and connect to the new database
    await pool.end()
    
    // Create new connection to the specific database
    const dbPool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: dbName,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    })
    
    console.log('🔗 Connected to the new database')
    
    // Execute the SQL schema
    console.log('📝 Executing database schema...')
    await dbPool.query(sqlContent)
    console.log('✅ Database schema executed successfully')
    
    // Test the connection
    const result = await dbPool.query('SELECT NOW() as current_time')
    console.log('🕐 Database time:', result.rows[0].current_time)
    
    // Close the connection
    await dbPool.end()
    
    console.log('🎉 Database setup completed successfully!')
    console.log('📋 Next steps:')
    console.log('   1. Update your .env file with the correct database credentials')
    console.log('   2. Start the backend server with: npm run dev')
    console.log('   3. Test the API endpoints')
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    console.error('💡 Make sure PostgreSQL is running and credentials are correct')
    process.exit(1)
  }
}

// Run the setup
setupDatabase()
