const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Read connection URL directly from .env.local
const envContent = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf8');
const directUrlLine = envContent.split('\n').find(line => line.trim().startsWith('DIRECT_URL='));
const directUrl = directUrlLine ? directUrlLine.split('=')[1].replace(/"/g, '').trim() : '';

if (!directUrl) {
  console.error("Failed to read DIRECT_URL from .env.local");
  process.exit(1);
}

console.log("Found Database Connection URL.");

async function migrate() {
  const client = new Client({
    connectionString: directUrl,
    ssl: {
      rejectUnauthorized: false
    }
  });

  console.log("Connecting to Supabase database...");
  await client.connect();
  console.log("Connected successfully!");

  const sqlPath = path.join(__dirname, 'supabase_schema.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  console.log("Reading schema queries from supabase_schema.sql...");

  console.log("Executing SQL Schema queries to create tables...");
  await client.query(sql);
  console.log("Tables created successfully on Supabase database!");

  // Force PostgREST cache reload
  console.log("Reloading PostgREST schema cache...");
  await client.query("NOTIFY pgrst, 'reload schema';");
  console.log("PostgREST schema cache reloaded successfully!");

  await client.end();
  console.log("Database migration script completed successfully.");
}

migrate().catch(err => {
  console.error("Database Migration failed:", err);
  process.exit(1);
});
