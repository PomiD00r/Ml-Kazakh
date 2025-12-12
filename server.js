const express = require('express')
const path = require('path')

const app = express()
const PORT = 3000

// Middleware
app.use(express.static('public'))
app.use(express.json())

// Главная страница
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
	console.log(`Сервер запущен на http://localhost:${PORT}`)
	console.log(
		`Откройте браузер и перейдите по адресу: http://localhost:${PORT}`
	)
})
