import pool from './src/config/database.js'
import fs from 'fs'
import path from 'path'

async function runMigration() {
  try {
    console.log('🔄 Running database migration...')

    // Read the migration file
    const migrationPath = path.join(process.cwd(), 'migrations', 'add_company_address_fields.sql')
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8')

    // Execute the migration
    await pool.query(migrationSQL)

    console.log('✅ Migration completed successfully!')
    console.log('📊 Added columns: city, state, country, postal_code, phone_number, email')

    // Test the migration by checking if columns exist
    const testQuery = await pool.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_name = 'company_profile' 
      AND column_name IN ('city', 'state', 'country', 'postal_code', 'phone_number', 'email')
    `)

    console.log('🔍 Migration verification - Found columns:', testQuery.rows.map(row => row.column_name))

  } catch (error) {
    console.error('❌ Migration failed:', error.message)
    console.error('Full error:', error)
  } finally {
    await pool.end()
  }
}

runMigration()


