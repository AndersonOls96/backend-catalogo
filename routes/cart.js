const express = require('express')
const router = express.Router()
const cartController = require('../controllers/cartController')

router.post('/add', cartController.addToCart)
router.delete('/remove/:product_id', cartController.removeFromCart)
router.put('/update/:product_id', cartController.updateCartQuantity)
router.get('/items', cartController.getCartItems)
router.delete('/clear', cartController.clearCart)
router.get('/total', cartController.getCartTotal)
router.get('/count', cartController.getCartCount)

module.exports = router