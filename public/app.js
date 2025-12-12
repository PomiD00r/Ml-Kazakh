const dropZone = document.getElementById('dropZone')
const fileInput = document.getElementById('fileInput')
const imagePreview = document.getElementById('imagePreview')
const previewImg = document.getElementById('previewImg')
const recognizeBtn = document.getElementById('recognizeBtn')
const loading = document.getElementById('loading')
const resultSection = document.getElementById('resultSection')
const resultText = document.getElementById('resultText')
const copyBtn = document.getElementById('copyBtn')

let selectedFile = null

dropZone.addEventListener('click', () => {
	fileInput.click()
})

dropZone.addEventListener('dragover', e => {
	e.preventDefault()
	dropZone.classList.add('border-indigo-600', 'bg-indigo-100')
})

dropZone.addEventListener('dragleave', e => {
	e.preventDefault()
	dropZone.classList.remove('border-indigo-600', 'bg-indigo-100')
})

dropZone.addEventListener('drop', e => {
	e.preventDefault()
	dropZone.classList.remove('border-indigo-600', 'bg-indigo-100')

	const files = e.dataTransfer.files
	if (files.length > 0) {
		handleFile(files[0])
	}
})

fileInput.addEventListener('change', e => {
	const file = e.target.files[0]
	if (file) {
		handleFile(file)
	}
})

function handleFile(file) {
	if (!file.type.startsWith('image/')) {
		alert('Тек суреттер қана / Only images allowed!')
		return
	}

	selectedFile = file

	const reader = new FileReader()
	reader.onload = e => {
		previewImg.src = e.target.result
		imagePreview.classList.remove('hidden')
		recognizeBtn.classList.remove('hidden')
		resultSection.classList.add('hidden')
	}
	reader.readAsDataURL(file)
}

recognizeBtn.addEventListener('click', async () => {
	if (!selectedFile) {
		alert('Сурет жүктеңіз / Please upload an image!')
		return
	}

	loading.classList.remove('hidden')
	recognizeBtn.disabled = true
	resultSection.classList.add('hidden')

	setTimeout(() => {
		const demoText =
			'\nThis is a demo result.\nYou need to connect your OCR API here.'

		resultText.textContent = demoText
		resultSection.classList.remove('hidden')

		loading.classList.add('hidden')
		recognizeBtn.disabled = false
	}, 2000)
})

copyBtn.addEventListener('click', async () => {
	const text = resultText.textContent

	try {
		await navigator.clipboard.writeText(text)

		const originalText = copyBtn.textContent
		copyBtn.textContent = 'Көшірілді! / Copied!'
		copyBtn.classList.add('bg-green-700')

		setTimeout(() => {
			copyBtn.textContent = originalText
			copyBtn.classList.remove('bg-green-700')
		}, 2000)
	} catch (error) {
		alert('Көшіру мүмкін емес / Could not copy text')
	}
})
