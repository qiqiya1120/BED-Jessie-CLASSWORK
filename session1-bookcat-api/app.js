require('dotenv').config();

const express = require('express');
const sql = require('mssql');
const app = express();
app.use(express.json());

const dbConfig ={
    server: 'localhost',
    port: 1433,
    database: 'NPBookstore',
    user: 'qiqi',
    password: '1120',
    options: { trustServerCertificate: true },
};


app.get('/', (req, res) => {
res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
res.json([
{ id: 1, name: 'Fiction' },
{ id: 2, name: 'Non-Fiction' },
{ id: 3, name: 'Biography' }
]);
})

app.get('/about', (req, res) => {
res.json({
title: 'Book Category API',
description: 'A simple API for managing book categories'
});
});



app.listen(3000, () => {
console.log('Listening on port 3000');
});