import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import Category from './models/Category.js';
import Product from './models/Product.js';

// Загружаем переменные окружения из .env
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// POST /categories — добавить категорию
app.post('/categories', async (req, res) => {
  try {
    const category = await Category.create({ name: req.body?.name });
    res.status(201).json(category);
  } catch (error) {
    // ValidationError — например, не передали name
    const status = error.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ error: error.message });
  }
});

// GET /categories — список категорий (удобно, чтобы взять их _id)
app.get('/categories', async (req, res) => {
  try {
    res.json(await Category.find());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /products — добавить продукт с указанием категории (ObjectId)
app.post('/products', async (req, res) => {
  try {
    const { name, price, category } = req.body || {};

    if (category) {
      if (!mongoose.isValidObjectId(category)) {
        return res.status(400).json({ error: 'Некорректный id категории' });
      }
      const exists = await Category.exists({ _id: category });
      if (!exists) return res.status(404).json({ error: 'Категория не найдена' });
    }

    const product = await Product.create({ name, price, category });
    res.status(201).json(product);
  } catch (error) {
    const status = error.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ error: error.message });
  }
});

// GET /products — продукты с данными категории (populate)
app.get('/products', async (req, res) => {
  try {
    const products = await Product.find().populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Подключение к MongoDB по URL из .env, затем запуск сервера
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Подключение к MongoDB успешно');
    app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('Ошибка подключения к MongoDB:', error.message);
    process.exit(1);
  });
