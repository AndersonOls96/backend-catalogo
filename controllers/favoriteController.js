const db = require('../database')

exports.addToFavorites = (req, res) => {
  const { product_id } = req.body

  db.run(
    'INSERT OR IGNORE INTO favorites (product_id) VALUES (?)',
    [product_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message })
      res.json({ message: 'Adicionado aos favoritos' })
    }
  )
}

exports.removeFromFavorites = (req, res) => {
  const { product_id } = req.params
  db.run('DELETE FROM favorites WHERE product_id = ?', [product_id], (err) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ message: 'Removido dos favoritos' })
  })
}

exports.isFavorite = (req, res) => {
  const { product_id } = req.params
  db.get('SELECT id FROM favorites WHERE product_id = ?', [product_id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ isFavorite: !!row })
  })
}

exports.getFavorites = (req, res) => {
  db.all(`
    SELECT p.id, p.name, p.price, p.image, p.category, p.description, p.stock
    FROM favorites f
    JOIN products p ON f.product_id = p.id
    ORDER BY f.id
  `, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
}

exports.getFavoritesCount = (req, res) => {
  db.get('SELECT COUNT(*) as count FROM favorites', (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ count: row.count })
  })
}