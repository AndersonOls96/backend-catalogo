const db = require('../database')

exports.addToCart = (req, res) => {
  const { product_id } = req.body

  // Verificar se produto já está no carrinho
  db.get('SELECT id FROM cart WHERE product_id = ?', [product_id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }

    if (row) {
      // Aumentar quantidade
      db.run(
        'UPDATE cart SET quantity = quantity + 1 WHERE product_id = ?',
        [product_id],
        (err) => {
          if (err) return res.status(500).json({ error: err.message })
          res.json({ message: 'Quantidade atualizada' })
        }
      )
    } else {
      // Adicionar novo item
      db.run(
        'INSERT INTO cart (product_id, quantity) VALUES (?, 1)',
        [product_id],
        (err) => {
          if (err) return res.status(500).json({ error: err.message })
          res.json({ message: 'Produto adicionado ao carrinho' })
        }
      )
    }
  })
}

exports.removeFromCart = (req, res) => {
  const { product_id } = req.params
  db.run('DELETE FROM cart WHERE product_id = ?', [product_id], (err) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ message: 'Produto removido do carrinho' })
  })
}

exports.updateCartQuantity = (req, res) => {
  const { product_id } = req.params
  const { quantity } = req.body

  if (quantity <= 0) {
    db.run('DELETE FROM cart WHERE product_id = ?', [product_id], (err) => {
      if (err) return res.status(500).json({ error: err.message })
      res.json({ message: 'Produto removido' })
    })
  } else {
    db.run(
      'UPDATE cart SET quantity = ? WHERE product_id = ?',
      [quantity, product_id],
      (err) => {
        if (err) return res.status(500).json({ error: err.message })
        res.json({ message: 'Quantidade atualizada' })
      }
    )
  }
}

exports.getCartItems = (req, res) => {
  db.all(`
    SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.image, p.category, p.description, p.stock
    FROM cart c
    JOIN products p ON c.product_id = p.id
    ORDER BY c.id
  `, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
}

exports.clearCart = (req, res) => {
  db.run('DELETE FROM cart', (err) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ message: 'Carrinho limpo' })
  })
}

exports.getCartTotal = (req, res) => {
  db.get(`
    SELECT SUM(c.quantity * p.price) as total
    FROM cart c
    JOIN products p ON c.product_id = p.id
  `, (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ total: row.total || 0 })
  })
}

exports.getCartCount = (req, res) => {
  db.get('SELECT SUM(quantity) as count FROM cart', (err, row) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ count: row.count || 0 })
  })
}