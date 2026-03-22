📝 Blog API

Une API REST backend pour gérer un blog simple, développée avec **Node.js**, **Express** et **MongoDB Atlas**.

* Technologies utilisées

- **Node.js** — Environnement d'exécution JavaScript
- **Express.js** — Framework web pour Node.js
- **MongoDB Atlas** — Base de données NoSQL cloud
- **Mongoose** — ODM pour MongoDB
- **Swagger UI** — Documentation interactive de l'API
- **dotenv** — Gestion des variables d'environnement
- **cors** — Gestion des requêtes cross-origin
- **nodemon** — Rechargement automatique en développement


* Structure du projet

```
BlogAPI/
├── src/
│   ├── models/
│   │   └── Article.js          # Modèle Mongoose
│   ├── routes/
│   │   └── articles.js         # Routes de l'API
│   ├── controllers/
│   │   └── articleController.js # Logique métier
│   ├── config/
│   │   └── swagger.js          # Configuration Swagger
│   └── server.js               # Point d'entrée
├── .env                        # Variables d'environnement
├── .gitignore
├── package.json
└── README.md
```

* Installation

 1. Cloner le dépôt

```bash
git clone https://github.com/TON_USERNAME/blog-api.git
cd blog-api
```

2. Installer les dépendances

```bash
npm install
```

3. Configurer les variables d'environnement

Crée un fichier `.env` à la racine du projet :

```env
PORT=3000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/blogdb?retryWrites=true&w=majority
```

> Remplace `USERNAME`, `PASSWORD` et `cluster` par tes informations MongoDB Atlas.

4. Lancer le serveur

```bash
# Mode développement
npm run dev

# Mode production
npm start
```

Le serveur démarre sur **http://localhost:3000** ✅

---

* Endpoints de l'API

Base URL : `http://localhost:3000/api`

---

* Articles

**Créer un article
```
POST /api/articles
```

**Body (JSON) :**
```json
{
  "titre": "Mon premier article",
  "contenu": "Contenu de l'article",
  "auteur": "Doriane",
  "categorie": "Tech",
  "tags": ["nodejs", "api", "mongodb"]
}
```

**Réponse : 201 Created**
```json
{
  "_id": "64abc123...",
  "titre": "Mon premier article",
  "contenu": "Contenu de l'article",
  "auteur": "Doriane",
  "categorie": "Tech",
  "tags": ["nodejs", "api", "mongodb"],
  "date": "2026-03-22T14:11:17.443Z",
  "__v": 0
}
```

---

* Lister tous les articles
```
GET /api/articles
```

**Filtres optionnels :**
```
GET /api/articles?categorie=Tech
GET /api/articles?auteur=Doriane
GET /api/articles?date=2026-01-01
```

**Réponse : 200 OK**
```json
{
  "articles": [...]
}
```

---

*  Rechercher des articles
```
GET /api/articles/search?query=MOT_CLE
```
Exemple :**
```
GET /api/articles/search?query=nodejs
```
Réponse : 200 OK**
```json
{
  "articles": [...]
}
```

---

* Lire un article par ID
```
GET /api/articles/:id
```

Exemple :**
```
GET /api/articles/64abc123def456
```

Réponse : 200 OK**
```json
{
  "_id": "64abc123...",
  "titre": "Mon premier article",
  ...
}
```

* Modifier un article
```
PUT /api/articles/:id
```

Body (JSON) :**
```json
{
  "titre": "Titre modifié",
  "contenu": "Nouveau contenu",
  "auteur": "Doriane",
  "categorie": "Développement",
  "tags": ["updated"]
}
```
Réponse : 200 OK**
```json
{
  "message": "Article mis à jour",
  "article": {...}
}
```

---

* Supprimer un article
```
DELETE /api/articles/:id
```
Réponse : 200 OK**
```json
{
  "message": "Article supprimé avec succès"
}
```


* Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| `200` | Succès |
| `201` | Ressource créée avec succès |
| `400` | Requête mal formée (Bad Request) |
| `404` | Ressource non trouvée (Not Found) |
| `500` | Erreur interne du serveur |


* Documentation Swagger

Une fois le serveur lancé, accède à la documentation interactive :

```
http://localhost:3000/api-docs
```

---

* Exemples avec curl

```bash
# Créer un article
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"titre":"Test","contenu":"Contenu","auteur":"Doriane","categorie":"Tech"}'

# Lister tous les articles
curl http://localhost:3000/api/articles

# Rechercher
curl http://localhost:3000/api/articles/search?query=nodejs

# Supprimer
curl -X DELETE http://localhost:3000/api/articles/TON_ID
```

---

* Bonnes pratiques appliquées

- Validation des entrées (titre, contenu, auteur obligatoires)
- Codes HTTP corrects selon les situations
- Séparation claire : routes / contrôleurs / modèles
- Variables d'environnement sécurisées via `.env`
- `.gitignore` pour ne pas exposer les données sensibles

