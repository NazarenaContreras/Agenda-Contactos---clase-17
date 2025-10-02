// Archivo para configurar el servidor 

const express = require('express')
const cors = require('cors')
const path = require('path')
const contactsRoutes = require('../backend/routes/constacts')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors()) // comunicacion B y F
app.use(express.json()) // habilitar la lectura del json

app.use(express.static(path.join(__dirname, '../public')))

app.use('/api/contacts', contactsRoutes)

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
}) 

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
})