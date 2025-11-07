const db = require('../database')

exports.getAllProducts = (req, res) => {
  db.all('SELECT * FROM products ORDER BY id', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

exports.getProductById = (req, res) => {
  const { id } = req.params
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'Produto não encontrado' })
    }
    res.json(row)
  })
}

exports.getCategories = (req, res) => {
  db.all('SELECT DISTINCT category FROM products ORDER BY category', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    const categories = rows.map(r => r.category)
    res.json(categories)
  })
}

exports.getProductsByCategory = (req, res) => {
  const { category } = req.params
  db.all('SELECT * FROM products WHERE category = ? ORDER BY id', [category], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}