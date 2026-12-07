const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const dataFile = path.join(__dirname, 'data', 'animals.json');

function getData() {
    const fileContent = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(fileContent);
}

function saveData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), 'utf-8');
}

// 1. Отдаю данные о животном
app.get('/api/animal', (req, res) => {
    const data = getData();
    res.json(data.animal);
});

// 2. Отдаю список отзывов
app.get('/api/reviews', (req, res) => {
    const data = getData();
    res.json(data.reviews);
});

// 3. Принимаю новый отзыв
app.post('/api/reviews', (req, res) => {
    const newReview = req.body;

    // Проверяем только оставшиеся поля
    if (!newReview.name || !newReview.review || !newReview.rating) {
        return res.status(400).json({ error: 'Заполните все поля' });
    }

    const data = getData();
    newReview.id = Date.now(); 
    data.reviews.push(newReview); 
    saveData(data); 

    res.status(201).json(newReview); 
});

// 4. Удаление отзыва по ID
app.delete('/api/reviews/:id', (req, res) => {
    const reviewId = Number(req.params.id); 
    const data = getData();

    // Оставляем только те отзывы, чей ID не совпадает с удаляемым
    data.reviews = data.reviews.filter(review => review.id !== reviewId);
    
    saveData(data); 
    res.json({ success: true }); 
});

app.listen(PORT, () => {
    console.log(`✅ Сервер запущен: http://localhost:${PORT}`);
});