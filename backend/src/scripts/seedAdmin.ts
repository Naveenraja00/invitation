import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import db from '../db';

dotenv.config();

const email = process.env.ADMIN_EMAIL || 'admin@local';
const password = process.env.ADMIN_PASSWORD || 'admin123';
const name = process.env.ADMIN_NAME || 'Admin';

async function run() {
  try {
    const hashed = bcrypt.hashSync(password, 10);
    const u = await db.seedAdmin(email, name, hashed);
    console.log(`Seeded admin: ${u.email} (id=${u.id})`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

run();
