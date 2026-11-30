import * as SQLite from 'expo-sqlite';
export type Profile = { firstName: string; lastName: string };
let connection: Promise<SQLite.SQLiteDatabase> | undefined;
export function database() {
 if (!connection) connection = (async () => {
  const db = await SQLite.openDatabaseAsync('ilmizlab.db');
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  await db.execAsync('CREATE TABLE IF NOT EXISTS local_profile (id INTEGER PRIMARY KEY CHECK(id = 1), first_name TEXT NOT NULL, last_name TEXT NOT NULL DEFAULT \'\');');
  return db;
 })().catch(error => { connection = undefined; throw error; });
 return connection;
}
export async function loadProfile(): Promise<Profile | null> {
 return (await database()).getFirstAsync<Profile>('SELECT first_name AS firstName, last_name AS lastName FROM local_profile WHERE id = 1');
}
export async function saveProfile(profile: Profile) {
 const first = profile.firstName.trim(), last = profile.lastName.trim();
 if (!first || first.length > 80 || last.length > 80) throw new Error('Ism va familiyani tekshiring.');
 await (await database()).runAsync('INSERT INTO local_profile (id, first_name, last_name) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET first_name=excluded.first_name,last_name=excluded.last_name', first, last);
}
