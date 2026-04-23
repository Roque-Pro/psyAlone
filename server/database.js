import initSqlJs from 'sql.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'psy.db')

let db = null
let SQL = null

async function initDB() {
  SQL = await initSqlJs()

  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  // Migração: adicionar coluna acolhimento se não existir
  try {
    db.exec(`ALTER TABLE diagnostics ADD COLUMN acolhimento TEXT`)
  } catch (e) {
    // Coluna já existe, ignora o erro
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT,
      role TEXT DEFAULT 'USER',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS diagnostics (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      area TEXT,
      description TEXT,
      status TEXT DEFAULT 'new',
      assigned_to TEXT,
      notes TEXT,
      psychologist_notes TEXT,
      acolhimento TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT,
      html_content TEXT,
      featured_image TEXT,
      category TEXT,
      tags TEXT,
      published BOOLEAN DEFAULT 0,
      views_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      email TEXT,
      name TEXT,
      role TEXT,
      verified BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  const user = db.prepare('SELECT COUNT(*) as cnt FROM users').getAsObject()
  if (user.cnt === 0) {
    const stmt = db.prepare(`INSERT INTO users (id, email, password, name, role) VALUES (?, ?, ?, ?, ?)`)
    stmt.bind(['user-1', 'dra@email.com', 'password123', 'Dra Glenda Marquez', 'PSYCHOLOGIST'])
    stmt.step()
    stmt.free()

    const stmt2 = db.prepare(`INSERT INTO profiles (id, email, name, role, verified) VALUES (?, ?, ?, ?, ?)`)
    stmt2.bind(['user-1', 'dra@email.com', 'Dra Glenda Marquez', 'PSYCHOLOGIST', 1])
    stmt2.step()
    stmt2.free()

    const stmt3 = db.prepare(`INSERT INTO blog_posts (id, title, slug, excerpt, html_content, category, tags, published, views_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    stmt3.bind(['post-1', 'Entendendo a Ansiedade', 'entendendo-ansiedade', 'Como lidar com ansiedade', '<h2>Ansiedade</h2><p>A ansiedade afeta muitas pessoas. Este artigo explora estratégias para gerenciá-la.</p>', 'Saúde Mental', '["ansiedade","saude"]', 1, 150])
    stmt3.step()
    stmt3.free()

    const stmt4 = db.prepare(`INSERT INTO blog_posts (id, title, slug, excerpt, html_content, category, tags, published, views_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    stmt4.bind(['post-2', 'Depressão: Um Guia', 'depressao-guia', 'Entenda melhor a depressão', '<h2>Depressão</h2><p>A depressão é mais comum do que você pensa.</p>', 'Saúde Mental', '["depressao","bem-estar"]', 1, 89])
    stmt4.step()
    stmt4.free()

    saveDB()
    console.log('✅ Dados iniciais inseridos')
  }

  console.log('✅ SQLite inicializado')
}

function saveDB() {
  if (db) {
    const data = db.export()
    fs.writeFileSync(dbPath, Buffer.from(data))
  }
}

const db_api = {
  users: {
    findByEmail(email) {
      const stmt = db.prepare('SELECT * FROM users WHERE email = ?')
      stmt.bind([email])
      const hasRow = stmt.step()
      const row = hasRow ? stmt.getAsObject() : null
      stmt.free()
      return row
    },
    findById(id) {
      const stmt = db.prepare('SELECT * FROM users WHERE id = ?')
      stmt.bind([id])
      const hasRow = stmt.step()
      const row = hasRow ? stmt.getAsObject() : null
      stmt.free()
      return row
    },
    updatePassword(id, newPassword) {
      const stmt = db.prepare('UPDATE users SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      stmt.bind([newPassword, id])
      stmt.step()
      stmt.free()
      saveDB()
      return this.findById(id)
    },
  },

  diagnostics: {
    getAll(assignedTo) {
      let query = 'SELECT * FROM diagnostics'
      const params = []
      if (assignedTo) {
        query += ' WHERE assigned_to = ?'
        params.push(assignedTo)
      }
      query += ' ORDER BY created_at DESC'

      const stmt = db.prepare(query)
      if (params.length > 0) stmt.bind(params)
      const results = []
      while (stmt.step()) results.push(stmt.getAsObject())
      stmt.free()
      return results
    },
    create(record) {
      const { name, email, phone, area, description, status = 'new', assigned_to, notes, psychologist_notes, acolhimento } = record
      const id = 'diag-' + Date.now()
      const stmt = db.prepare(`INSERT INTO diagnostics (id, name, email, phone, area, description, status, assigned_to, notes, psychologist_notes, acolhimento) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      stmt.bind([id, name, email, phone, area, description, status, assigned_to || null, notes || null, psychologist_notes || null, acolhimento || null])
      stmt.step()
      stmt.free()
      saveDB()

      const getStmt = db.prepare('SELECT * FROM diagnostics WHERE id = ?')
      getStmt.bind([id])
      getStmt.step()
      const row = getStmt.getAsObject()
      getStmt.free()
      return row
    },
    update(id, updates) {
      const keys = Object.keys(updates)
      const values = Object.values(updates)
      const setClause = keys.map(k => `${k} = ?`).join(', ')
      const stmt = db.prepare(`UPDATE diagnostics SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
      stmt.bind([...values, id])
      stmt.step()
      stmt.free()
      saveDB()

      const getStmt = db.prepare('SELECT * FROM diagnostics WHERE id = ?')
      getStmt.bind([id])
      getStmt.step()
      const row = getStmt.getAsObject()
      getStmt.free()
      return row
    },
  },

  blog_posts: {
    getAll(published) {
      let query = 'SELECT * FROM blog_posts'
      const params = []
      if (published !== undefined) {
        query += ' WHERE published = ?'
        params.push(published ? 1 : 0)
      }
      query += ' ORDER BY created_at DESC'

      const stmt = db.prepare(query)
      if (params.length > 0) stmt.bind(params)
      const results = []
      while (stmt.step()) results.push(stmt.getAsObject())
      stmt.free()
      return results
    },
    create(record) {
      const { title, slug, excerpt, html_content, featured_image, category, tags, published = false } = record
      const id = 'blog-' + Date.now()
      const stmt = db.prepare(`INSERT INTO blog_posts (id, title, slug, excerpt, html_content, featured_image, category, tags, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      stmt.bind([id, title, slug, excerpt || null, html_content, featured_image || null, category || null, JSON.stringify(tags || []), published ? 1 : 0])
      stmt.step()
      stmt.free()
      saveDB()

      const getStmt = db.prepare('SELECT * FROM blog_posts WHERE id = ?')
      getStmt.bind([id])
      getStmt.step()
      const row = getStmt.getAsObject()
      getStmt.free()
      return row
    },
    update(id, updates) {
      const fields = []
      const values = []
      
      if (updates.title !== undefined) {
        fields.push('title = ?')
        values.push(updates.title)
      }
      if (updates.excerpt !== undefined) {
        fields.push('excerpt = ?')
        values.push(updates.excerpt)
      }
      if (updates.html_content !== undefined) {
        fields.push('html_content = ?')
        values.push(updates.html_content)
      }
      if (updates.featured_image !== undefined) {
        fields.push('featured_image = ?')
        values.push(updates.featured_image)
      }
      if (updates.category !== undefined) {
        fields.push('category = ?')
        values.push(updates.category)
      }
      if (updates.tags !== undefined) {
        fields.push('tags = ?')
        values.push(JSON.stringify(updates.tags))
      }
      if (updates.published !== undefined) {
        fields.push('published = ?')
        values.push(updates.published ? 1 : 0)
      }
      if (updates.views_count !== undefined) {
        fields.push('views_count = ?')
        values.push(updates.views_count)
      }
      
      if (fields.length === 0) return null
      
      values.push(id)
      const query = `UPDATE blog_posts SET ${fields.join(', ')} WHERE id = ?`
      
      const stmt = db.prepare(query)
      stmt.bind(values)
      stmt.step()
      stmt.free()
      saveDB()
      
      const getStmt = db.prepare('SELECT * FROM blog_posts WHERE id = ?')
      getStmt.bind([id])
      if (getStmt.step()) {
        const row = getStmt.getAsObject()
        getStmt.free()
        return row
      }
      getStmt.free()
      return null
    },
    delete(id) {
      const getStmt = db.prepare('SELECT * FROM blog_posts WHERE id = ?')
      getStmt.bind([id])
      let row = null
      if (getStmt.step()) {
        row = getStmt.getAsObject()
      }
      getStmt.free()

      if (!row) return null

      const stmt = db.prepare('DELETE FROM blog_posts WHERE id = ?')
      stmt.bind([id])
      stmt.step()
      stmt.free()
      saveDB()

      return row
    },
  },

  profiles: {
    findById(id) {
      const stmt = db.prepare('SELECT * FROM profiles WHERE id = ?')
      stmt.bind([id])
      const hasRow = stmt.step()
      const row = hasRow ? stmt.getAsObject() : null
      stmt.free()
      return row
    },
  },
}

await initDB()

export default db_api
export { saveDB }
