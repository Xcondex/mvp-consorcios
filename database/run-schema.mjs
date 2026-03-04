import pg from 'pg';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const DATABASE_URL = 'postgresql://postgres:tyCGZwHsZylgL5pd@db.rbygfqunqfpcgfyunpcl.supabase.co:5432/postgres';

const client = new pg.Client({
  connectionString: DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const sql = readFileSync(join(__dirname, 'schema.sql'), 'utf-8');

async function run() {
  try {
    console.log('Connecting to Supabase...');
    await client.connect();
    console.log('Connected! Running schema...\n');
    await client.query(sql);
    console.log('Schema applied successfully!');
    console.log('\nTables created:');
    console.log('  brokers, users, quotas, transactions, credit_leads');
    console.log('\nSeed data inserted:');
    console.log('  3 sample brokers (Consórcio Elite, ProntoCred, Líder)');
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

run();
