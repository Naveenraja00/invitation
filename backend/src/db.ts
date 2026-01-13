import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import path from 'path';
import fs from 'fs';

const DATA_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data.json');
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify({}));

type Schema = {
  users: any[];
  posts: any[];
  comments: any[];
  likes: any[];
  media: any[];
  settings: any[];
};

const adapter = new JSONFile<Schema>(DATA_FILE);
const db = new Low<Schema>(adapter, { users: [], posts: [], comments: [], likes: [], media: [], settings: [] });

const now = () => Math.floor(Date.now() / 1000);

async function load() {
  await db.read();
  db.data = db.data ?? { users: [], posts: [], comments: [], likes: [], media: [], settings: [] };
}

// initialize now (sync-friendly)
load();

const store = {
  async getUserByEmail(email: string) {
    await load();
    return db.data!.users.find((u) => u.email === email) || null;
  },
  async getUserById(id: number) {
    await load();
    return db.data!.users.find((u) => u.id === id) || null;
  },
  async createUser(user: { name?: string; email: string; password: string; role?: string }) {
    await load();
    const id = (db.data!.users.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
    const u = { id, name: user.name ?? null, email: user.email, password: user.password, role: user.role ?? 'guest', created_at: now() };
    db.data!.users.push(u);
    await db.write();
    return u;
  },
  async upsertUserByEmail(email: string, patch: any) {
    await load();
    let u = db.data!.users.find((x) => x.email === email);
    if (u) {
      Object.assign(u, patch);
    } else {
      u = Object.assign({ id: (db.data!.users.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1, created_at: now(), role: 'guest' }, patch, { email });
      db.data!.users.push(u);
    }
    await db.write();
    return u;
  },
  async listPosts(limit = 50) {
    await load();
    const posts = db.data!.posts.slice().sort((a, b) => (b.created_at || 0) - (a.created_at || 0)).slice(0, limit).map((p) => {
      const u = db.data!.users.find((x) => x.id === p.user_id) || null;
      return { ...p, user_id: p.user_id, user_name: u ? u.name : null };
    });
    return posts;
  },
  async createPost(userId: number, title: string, content: string) {
    await load();
    const id = (db.data!.posts.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
    const p = { id, user_id: userId, title, content, created_at: now() };
    db.data!.posts.push(p);
    await db.write();
    return p;
  },
  async getPost(id: number) {
    await load();
    const p = db.data!.posts.find((x) => x.id === id);
    if (!p) return null;
    const u = db.data!.users.find((x) => x.id === p.user_id) || null;
    return { ...p, user_id: p.user_id, user_name: u ? u.name : null };
  },
  async addComment(postId: number, userId: number, content: string) {
    await load();
    const id = (db.data!.comments.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
    const c = { id, post_id: postId, user_id: userId, content, created_at: now() };
    db.data!.comments.push(c);
    await db.write();
    return c;
  },
  async listComments(postId: number) {
    await load();
    return db.data!.comments.filter((c) => c.post_id === postId).map((c) => {
      const u = db.data!.users.find((x) => x.id === c.user_id) || null;
      return { ...c, user_id: c.user_id, user_name: u ? u.name : null };
    });
  },
  async toggleLike(postId: number, userId: number) {
    await load();
    const existing = db.data!.likes.find((l) => l.post_id === postId && l.user_id === userId);
    if (existing) {
      db.data!.likes = db.data!.likes.filter((l) => l !== existing);
      await db.write();
      return { liked: false };
    }
    const id = (db.data!.likes.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
    const info = { id, post_id: postId, user_id: userId, created_at: now() };
    db.data!.likes.push(info);
    await db.write();
    return { liked: true, id };
  },
  async createMedia(userId: number | null, filename: string, mime: string, size: number) {
    await load();
    const id = (db.data!.media.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
    const m = { id, user_id: userId, filename, mime, size, created_at: now() };
    db.data!.media.push(m);
    await db.write();
    return m;
  },
  async getSettings() {
    await load();
    const out: Record<string, any> = {};
    db.data!.settings.forEach((s) => {
      try { out[s.key] = JSON.parse(s.value); } catch { out[s.key] = s.value; }
    });
    return out;
  },
  async getSetting(key: string) {
    await load();
    const s = db.data!.settings.find((x) => x.key === key);
    if (!s) return null;
    try { return JSON.parse(s.value); } catch { return s.value; }
  },
  async upsertSetting(key: string, value: any) {
    await load();
    const str = typeof value === 'string' ? value : JSON.stringify(value);
    const existing = db.data!.settings.find((x) => x.key === key);
    if (existing) {
      existing.value = str; existing.updated_at = now();
    } else {
      const id = (db.data!.settings.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
      db.data!.settings.push({ id, key, value: str, created_at: now() });
    }
    await db.write();
    return { key, value };
  },
  async seedAdmin(email: string, name: string, passwordHash: string) {
    await load();
    let u = db.data!.users.find((x) => x.email === email);
    if (u) {
      u.name = name; u.password = passwordHash; u.role = 'admin';
    } else {
      const id = (db.data!.users.reduce((m, r) => Math.max(m, r.id || 0), 0) || 0) + 1;
      u = { id, name, email, password: passwordHash, role: 'admin', created_at: now() };
      db.data!.users.push(u);
    }
    await db.write();
    return u;
  }
};

export default store;
