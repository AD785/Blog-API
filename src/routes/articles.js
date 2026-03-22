const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/articleController');

/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un article
 *
 */
router.post('/', ctrl.creerArticle);
router.get('/', ctrl.getArticles);
router.get('/search', ctrl.rechercherArticles);
router.get('/:id', ctrl.getArticleById);
router.put('/:id', ctrl.modifierArticle);
router.delete('/:id', ctrl.supprimerArticle);

module.exports = router;
