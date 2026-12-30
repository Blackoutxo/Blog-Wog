import Database from 'better-sqlite3';

const db = new Database('local.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )
`);

const LIFETIME = 48 * 60 * 60 * 1000;

export function deleteExpired() {
  db.prepare('DELETE FROM posts WHERE created_at <= ?').run(Date.now() - LIFETIME);
}

export function addPost(title: string, message: string ) {
  deleteExpired();

  db.prepare('INSERT INTO posts (title, message, created_at) VALUES (?, ?, ?)')
  .run(title, message, Date.now());
}

export function getPosts() {
	deleteExpired();
	return db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all() as {
		id: number;
		title: string;
		message: string;
		created_at: number;
	}[];
}

setInterval(deleteExpired, 60 * 60 * 1000).unref();