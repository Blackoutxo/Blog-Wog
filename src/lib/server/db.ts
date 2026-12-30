import Database from 'better-sqlite3';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const db = new Database('local.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS likes (
    post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    visitor TEXT NOT NULL,
    PRIMARY KEY (post_id, visitor)
  );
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

export function getPosts(visitor: string) {
	deleteExpired();

	const posts = db.prepare(`
    SELECT p.*, (SELECT COUNT(*) FROM likes WHERE post_id = p.id) AS likes,
    EXISTS(SELECT 1 FROM likes WHERE post_id = p.id AND visitor = ?) AS liked
		FROM posts p ORDER BY created_at DESC`)
    .all(visitor) as {

		id: number;
		title: string;
		message: string;
    likes: number;
    liked: number;
		created_at: number;
	}[];

  return posts.map((post) => ({
    ...post,
    html: sanitizeHtml(marked.parse(post.message, { async: false, breaks: true }))
  }));
}

const postExists = (id: number) => !!db.prepare('SELECT 1 FROM posts WHERE id = ?').get(id);

export function toggleLike(postId: number, visitor: string) {
  if (!postExists(postId)) return;
	const removed = db.prepare('DELETE FROM likes WHERE post_id = ? AND visitor = ?').run(postId, visitor);
  if (!removed.changes) db.prepare('INSERT INTO likes VALUES (?, ?)').run(postId, visitor);
}

setInterval(deleteExpired, 60 * 60 * 1000).unref();