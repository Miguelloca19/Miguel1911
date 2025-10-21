const express = require('express');
const app = express();
app.get('/', (req,res)=> res.send('Hola desde Termux + Express'));
app.listen(3000, ()=> console.log('Escuchando en 3000'));
console.log("Estoy en la rama de pruebas!");
