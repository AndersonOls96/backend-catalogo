const express = require('express')
const router = express.Router()
const favoriteController = require('../controllers/favoriteController')

router.post('/add', favoriteController.addToFavorites)
router.delete('/remove/:product_id', favoriteController.removeFromFavorites)
router.get('/check/:product_id', favoriteController.isFavorite)
router.get('/list', favoriteController.getFavorites)
router.get('/count', favoriteController.getFavoritesCount)

module.exports = router