const contactList = document.getElementById('contact-list')
const form = document.getElementById('contact-form')

function cargarContactos() {
  fetch('/api/contacts')
    .then(res => res.json())
    .then(data => {
      contactList.innerHTML = ''
      data.forEach(contact => {
        const li = document.createElement('li')
        li.textContent = `${contact.name} - ${contact.email} - ${contact.phone}`

        const btn = document.createElement('button')
        btn.textContent = 'Eliminar'
        btn.onclick = () => eliminarContacto(contact.id)

        li.appendChild(btn)
        contactList.appendChild(li)
      })
    })
}

form.addEventListener('submit', e => {
  e.preventDefault()
  const name = document.getElementById('name').value.trim()
  const email = document.getElementById('email').value.trim()
  const phone = document.getElementById('phone').value.trim()
  const id = Date.now().toString()

  if (!name || !email || !phone) {
    alert('Por favor completá todos los campos')
    return
  }

  fetch('/api/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name, email, phone })
  })
    .then(res => res.json())
    .then(() => {
      form.reset()
      cargarContactos()
    })
})

function eliminarContacto(id) {
  fetch(`/api/contacts/${id}`, {
    method: 'DELETE'
  })
    .then(res => res.json())
    .then(() => cargarContactos())
}

cargarContactos()