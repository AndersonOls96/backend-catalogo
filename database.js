const sqlite3 = require('sqlite3').verbose()
const path = require('path')

// Caminho do banco de dados
const dbPath = path.join(__dirname, 'catalogo.db')

// Criar conexão
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Erro ao conectar ao banco:', err)
  } else {
    console.log('✅ Conectado ao SQLite')
    initDatabase()
  }
})

/**
 * Inicializa as tabelas do banco de dados
 */
function initDatabase() {
  // Tabela de produtos
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT,
      category TEXT,
      description TEXT,
      stock INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // Tabela de carrinho
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `)

  // Tabela de favoritos
  db.run(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `)

  // Inserir produtos padrão se a tabela estiver vazia
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (row.count === 0) {
      insertDefaultProducts()
    }
  })
}

/**
 * Insere os produtos padrão
 */
function insertDefaultProducts() {
  const products = [
    ['Notebook Dell', 3500.00, 'https://images.unsplash.com/photo-1588872657840-790ff3bde08c?w=400&h=300&fit=crop', 'Eletrônicos', 'Notebook Dell com processador Intel i7, 16GB RAM e 512GB SSD.', 5],
    ['Smartphone Samsung', 2500.00, 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=300&fit=crop', 'Eletrônicos', 'Smartphone Samsung Galaxy S21 com câmera 64MP.', 10],
    ['Fone Bluetooth', 450.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', 'Acessórios', 'Fone Bluetooth com cancelamento de ruído ativo.', 15],
    ['Teclado Mecânico', 350.00, 'https://images.unsplash.com/photo-1587829191301-4e8dbb507f2d?w=400&h=300&fit=crop', 'Periféricos', 'Teclado mecânico RGB com switches Cherry MX.', 8],
    ['Mouse Gamer', 250.00, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop', 'Periféricos', 'Mouse gamer com sensor óptico 16000 DPI.', 12],
    ['Monitor 4K', 1800.00, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop', 'Monitores', 'Monitor 4K 27 polegadas com taxa de atualização 60Hz.', 4],
    ['Webcam Full HD', 350.00, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop', 'Acessórios', 'Webcam Full HD 1080p com microfone integrado.', 9],
    ['Headset Gamer', 600.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop', 'Acessórios', 'Headset gamer com som surround 7.1.', 6]
  ]

  const stmt = db.prepare(`
    INSERT INTO products (name, price, image, category, description, stock )
    VALUES (?, ?, ?, ?, ?, ?)
  `)

  products.forEach(product => {
    stmt.run(product)
  })

  stmt.finalize()
  console.log('✅ Produtos padrão inseridos')
}

module.exports = db