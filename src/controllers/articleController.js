const Article = require('../models/Article');

// Créer un article
exports.creerArticle = async (req, res) => {
  try {
    const article = new Article(req.body);
    const saved = await article.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Lire tous les articles (avec filtres optionnels)
exports.getArticles = async (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const filtre = {};
    if (categorie) filtre.categorie = categorie;
    if (auteur) filtre.auteur = auteur;
    if (date) filtre.date = { $gte: new Date(date) };

    const articles = await Article.find(filtre);
    res.status(200).json({ articles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lire un article par ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Modifier un article
exports.modifierArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article mis à jour", article });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Supprimer un article
exports.supprimerArticle = async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Rechercher des articles
exports.rechercherArticles = async (req, res) => {
  try {
    const { query } = req.query;
    const articles = await Article.find({
      $or: [
        { titre: { $regex: query, $options: 'i' } },
        { contenu: { $regex: query, $options: 'i' } }
      ]
    });
    res.status(200).json({ articles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
