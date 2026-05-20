const form = document.getElementById('reservation-form')
const successMessage = document.getElementById('success-msg')

if (form && successMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    successMessage.hidden = false
    form.reset()
  })
}
