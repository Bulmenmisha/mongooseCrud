# ДЗ 14: Mongoose, связь один ко многим, populate

## Запуск
1. Запусти локальный MongoDB (`mongod`).
2. ```bash
   npm install
   node app.js
   ```

## Проверка
```bash
# 1. категории
curl -X POST localhost:3000/categories -H "Content-Type: application/json" -d '{"name":"Electronics"}'
curl -X POST localhost:3000/categories -H "Content-Type: application/json" -d '{"name":"Books"}'
curl localhost:3000/categories      # возьми отсюда _id категорий

# 2. продукты (подставь _id категорий)
curl -X POST localhost:3000/products -H "Content-Type: application/json" -d '{"name":"iPhone","price":999,"category":"<id Electronics>"}'
curl -X POST localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Clean Code","price":35,"category":"<id Books>"}'

# 3. продукты с полной информацией о категории
curl localhost:3000/products
```
