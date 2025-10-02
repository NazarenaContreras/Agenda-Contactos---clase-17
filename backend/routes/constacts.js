const express = require('express')
const cors = require('cors')
const path = require('path')
const router = express.Router()
const fs = require('fs')

const dataPath = path.join(__dirname, '../data/contacts.json')
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, '[]')
}

//RUTAS

// Obtener todos los contactos (GET)
router.get('/', (req, res) => {
    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
    res.json(contacts)
})

// Agregar un nuevo contacto (POST)
router.post('/', (req, res) => {
    const newContact = req.body
    const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
    contacts.push(newContact) 
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2))
    res.json({ message: 'Contacto agregado', contact: newContact})
})


// Actualizar un contacto (PUT)
router.put('/:id', (req, res) => {
    const {id} = req.params
    const updateContact = req.body
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
    contacts = contacts.map(contact => (contacts.id === id ? updateContact : contact))
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2))
    res.json({ message: 'Contacto actualizado', contact: updateContact})
})


// Eliminar un contacto (DELETE)
router.delete('/:id', (req, res) => {
    const {id} = req.params
    let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
    contacts = contacts.filter(contact => contact.id !== id )
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2))
    res.json({ message: 'Contacto borrado'})
})


module.exports = router