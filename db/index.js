import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';
import migrations from '../drizzle/migrations';

const expoDb = openDatabaseSync('db.db');
const db = drizzle(expoDb, { schema });

// Apply migrations
// This is a simple way to apply migrations on app start
// In production, you might want to check if migrations are already applied
expoDb.withTransactionSync(() => {
  for (const migration of Object.values(migrations.migrations)) {
    try {
      expoDb.execSync(migration);
    } catch (error) {
      // Ignore if table already exists
      if (!error.message.includes('already exists')) {
        throw error;
      }
    }
  }
});

export default db;