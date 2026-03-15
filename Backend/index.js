const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise')

const app = express();
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());

const port = 8700;

let conn = null;
const initMySQL = async() => {
    conn = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'StockPro',
        port: 8100
    }); 
    console.log('connected to StockPro');
}

app.get('/getProducts',async (req,res) => {
    const results = await conn.query('SELECT * FROM Products ');
    res.json(results[0]);
})

app.get('/getProducts/:id',async (req,res) => {
    let Products_id = req.params.id;
    const results  = await conn.query('SELECT * FROM Products WHERE Products_id  = ?',Products_id);
    if (results[0].lenght === 0){
        throw {statusCode: 404,message:'Products not found'};
    }
    res.json(results[0][0]);
})

app.post('/postProducts',async (req,res) => {
    let products = req.body;
    const results = await conn.query('Insert into Products set ?',products);
    res.json(results[0]);
})

app.

app.listen(port,async () => {
    await initMySQL();
    console.log(`Server is running on http://localhost:${port}`);
});