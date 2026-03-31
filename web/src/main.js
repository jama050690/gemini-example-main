import "./main.css"

import { markdown } from "markdown"

const textarea = document.getElementById( "textarea" )
const messages = document.getElementById( "messages" )
const sendBtn = document.getElementById( "send-btn" )
<<<<<<< HEAD
const imageBtn = document.getElementById( "image-btn" )
const imageInput = document.getElementById( "image-input" )
const themeToggle = document.getElementById( "theme-toggle" )
const themeIcon = document.querySelector( ".theme-icon" )

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024

let selectedImageDataUrl = ""
let isSending = false

async function handleSend() {

	if ( isSending ) {
		return
	}

	const text = textarea.value.trim()

	if ( !text && !selectedImageDataUrl ) {
		return
	}

	const userMessage = text || "Rasm yuborildi."
	const imagePayload = selectedImageDataUrl ? buildImagePayload( selectedImageDataUrl ) : null

	createMessageItem( userMessage, {
		type: "user",
		imageUrl: selectedImageDataUrl || null,
	} )

	textarea.value = ""
	clearSelectedImage()
	textarea.focus()

	await sendPrompt( text, imagePayload )
=======
const themeToggle = document.getElementById( "theme-toggle" )
const themeIcon = document.querySelector( ".theme-icon" )

function handleSend() {
	const text = textarea.value.trim()
	if ( text ) {
		createMessageItem( text, { type: "user" } )
		sendPrompt( text )
		textarea.value = ""
		textarea.focus()
	}
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159
}

textarea.onkeyup = event => {
	if ( event.code === "Enter" && !event.shiftKey ) {
		event.preventDefault()
<<<<<<< HEAD
		void handleSend()
=======
		handleSend()
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159
	}
}

sendBtn.onclick = () => {
<<<<<<< HEAD
	void handleSend()
=======
	handleSend()
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159
}

window.addEventListener( "keyup", event => {
	if ( textarea.value.length === 0 && event.code.startsWith( "Key" ) ) {
		textarea.value += event.key
		textarea.focus()
	}
} )

// Theme functionality
function initTheme() {
	const savedTheme = localStorage.getItem( "theme" ) || "light"
	document.documentElement.setAttribute( "data-theme", savedTheme )
	updateThemeIcon( savedTheme )
}

function toggleTheme() {
	const currentTheme = document.documentElement.getAttribute( "data-theme" )
	const newTheme = currentTheme === "dark" ? "light" : "dark"

	document.documentElement.setAttribute( "data-theme", newTheme )
	localStorage.setItem( "theme", newTheme )
	updateThemeIcon( newTheme )
}

function updateThemeIcon( theme ) {
	themeIcon.textContent = theme === "dark" ? "☀️" : "🌙"
}

themeToggle.onclick = toggleTheme

// Initialize theme on page load
initTheme()

<<<<<<< HEAD
imageBtn.onclick = () => imageInput.click()
imageInput.onchange = handleImageChange

function handleImageChange( event ) {

	const file = event.target.files?.[ 0 ]
	if ( !file ) {
		return
	}

	if ( !file.type.startsWith( "image/" ) ) {
		createMessageItem( "Xatolik: Faqat rasm fayllarini yuborish mumkin.", { type: "bot" } )
		clearSelectedImage()
		return
	}

	if ( file.size > MAX_IMAGE_SIZE_BYTES ) {
		createMessageItem( "Xatolik: Rasm hajmi 5MB dan oshmasligi kerak.", { type: "bot" } )
		clearSelectedImage()
		return
	}

	const reader = new FileReader()
	reader.onload = () => {
		selectedImageDataUrl = String( reader.result || "" )
		setImageButtonState( true )
	}
	reader.onerror = () => {
		createMessageItem( "Xatolik: Rasmni o'qib bo'lmadi.", { type: "bot" } )
		clearSelectedImage()
	}
	reader.readAsDataURL( file )
}

function clearSelectedImage() {
	selectedImageDataUrl = ""
	imageInput.value = ""
	setImageButtonState( false )
}

function setImageButtonState( isActive ) {
	imageBtn.classList.toggle( "is-active", isActive )
}

function buildImagePayload( dataUrl ) {

	const separatorIndex = dataUrl.indexOf( "," )
	if ( separatorIndex === -1 ) {
		return null
	}

	const meta = dataUrl.slice( 0, separatorIndex )
	const data = dataUrl.slice( separatorIndex + 1 )
	const mimeMatch = meta.match( /data:(.*?);base64/ )
	const mimeType = mimeMatch?.[ 1 ] || "image/jpeg"

	return {
		mimeType,
		data,
	}
}

function setSendingState( sending ) {
	isSending = sending
	sendBtn.disabled = sending
	imageBtn.disabled = sending
	textarea.disabled = sending
}

async function sendPrompt( promptText, imagePayload = null ) {

	try {
		setSendingState( true )

		const response = await fetch( "http://localhost:3000/prompt", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify( {
				prompt: promptText,
				image: imagePayload,
			} )
		} )

		const contentType = response.headers.get( "content-type" ) || ""
		const isJson = contentType.includes( "application/json" )
		const payload = isJson ? await response.json() : { error: await response.text() }

		if ( !response.ok ) {
			const errorMessage = payload?.error || `Server xatoligi: ${ response.status }`
			createMessageItem( `Xatolik: ${ errorMessage }`, { type: "bot" } )
			return
		}

		createMessageItem( payload.answer, { type: "bot" } )
	}
	catch ( error ) {
		createMessageItem( `Xatolik: ${ error.message }`, { type: "bot" } )
	}
	finally {
		setSendingState( false )
	}
=======
async function sendPrompt( promptText ) {

	const response = await fetch( "http://localhost:3000/prompt", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify( { prompt: promptText } )
	} )

	const json = await response.json()

	createMessageItem( json.answer, { type: "bot" } )
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159
}

function createMessageItem( message, options ) {
	const li = document.createElement( "li" )
	li.className = `message message-${options.type}`

	const content = document.createElement( "div" )
	content.className = "message-content"
<<<<<<< HEAD

	if ( options.imageUrl ) {
		const image = document.createElement( "img" )
		image.className = "message-image"
		image.src = options.imageUrl
		image.alt = "Yuborilgan rasm"
		content.appendChild( image )
	}

	if ( message ) {
		const text = document.createElement( "div" )
		text.innerHTML = markdown.toHTML( message )
		content.appendChild( text )
	}
=======
	content.innerHTML = markdown.toHTML( message )
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159

	const label = document.createElement( "div" )
	label.className = "message-label"
	label.textContent = options.type === "user" ? "Siz" : "Bot"

	li.appendChild( label )
	li.appendChild( content )
	messages.appendChild( li )

	// Scroll to bottom
	li.scrollIntoView({ behavior: "smooth" })
}
