// require('dotenv').config();
// const express = require('express');
// const router = express.Router();
// const fs = require('fs');
// const path = require('path');

// const categoriesFilePath = path.join(__dirname, '..', 'data', 'categories.json');

// // Existing route to get all categories
// router.get('/', (req, res) => {
//   fs.readFile(categoriesFilePath, 'utf8', (err, data) => {
//     if (err) {
//       return res.status(500).json({ error: 'Failed to read categories data' });
//     }
//     const categories = JSON.parse(data);
//     res.json(categories);
//   });
// });

// // New route to search categories
// router.get('/search', (req, res) => {
//   const { query } = req.query;
//   if (!query) {
//     return res.status(400).json({ error: 'Query parameter is required' });
//   }

//   fs.readFile(categoriesFilePath, 'utf8', (err, data) => {
//     if (err) {
//       return res.status(500).json({ error: 'Failed to read categories data' });
//     }

//     const categories = JSON.parse(data);
//     const filteredCategories = categories.filter(category =>
//       category.name.toLowerCase().includes(query.toLowerCase())
//     );
//     res.json(filteredCategories);
//   });
// });

// module.exports = router;
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
// const shoppingListRoutes = require('./routes/shoppingListRoutes');
const app = express();
const port = process.env.PORT || 3000;

// Middleware Setup
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname,'uploads'))); // Serve static files from the 'uploads' directory
app.use('/profilePicture', express.static(path.join(__dirname, 'profilePicture')));
// app.use('/api/shoppingList', shoppingListRoutes);


// Routes Setup
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const mealRoutes = require('./routes/mealRoutes');


app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/meal', mealRoutes);

// Start the server 
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});