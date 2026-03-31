import express from "express"
import cors from "cors"
<<<<<<< HEAD
import { GoogleGenerativeAI } from "@google/generative-ai"

const PORT = process.env.PORT || 3_000
const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-2.5-flash"
=======
import OpenAI from "openai"

const PORT = process.env.PORT || 3_000
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159

const app = express()

app.use( express.json() )

<<<<<<< HEAD
if ( !process.env.GEMINI_API_KEY ) {
	console.warn( "GEMINI API KEY is missing. /prompt will return 500 until it is configured." )
}

const genAI = new GoogleGenerativeAI( process.env.GEMINI_API_KEY )
const model = genAI.getGenerativeModel({ model: MODEL_NAME })
=======
const client = new OpenAI( {
	apiKey: process.env.GROQ_API_KEY,
	baseURL: "https://api.groq.com/openai/v1",
} )
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159

const context = []

app.use( cors() )

app.get( "/", ( req, res ) => {

	res.send( { ok: true } )
} )

app.post( "/prompt", async ( req, res ) => {

<<<<<<< HEAD
	try {
		const { prompt = "", image = null } = req.body || {}
		const userPrompt = typeof prompt === "string" ? prompt.trim() : ""
		const hasImage = Boolean(
			image &&
			typeof image === "object" &&
			typeof image.mimeType === "string" &&
			typeof image.data === "string" &&
			image.data.length > 0
		)

		if ( !process.env.GEMINI_API_KEY ) {
			return res.status( 500 ).json( { error: "Server API kaliti topilmadi. GEMINI API KEY ni sozlang." } )
		}

		if ( !userPrompt && !hasImage ) {
			return res.status( 400 ).json( { error: "Kamida matn yoki rasm yuborilishi kerak." } )
		}

		const chat = model.startChat( {
			history: context.map( msg => ( {
				role: msg.role === "assistant" ? "model" : msg.role,
				parts: [ { text: msg.content } ],
			} ) ),
		} )

		const userParts = []

		if ( userPrompt ) {
			userParts.push( { text: userPrompt } )
		}

		if ( hasImage ) {
			userParts.push( {
				inlineData: {
					mimeType: image.mimeType,
					data: image.data,
				},
			} )
		}

		const result = await chat.sendMessage( userParts )
		const response = await result.response
		const assistantMessage = response.text()

		context.push( { role: "user", content: userPrompt || "[Foydalanuvchi rasm yubordi]" } )
		context.push( { role: "assistant", content: assistantMessage } )

		return res.json( { answer: assistantMessage } )
	}
	catch ( error ) {
		console.error( "POST /prompt error:", error )
		const statusCode = Number.isInteger( error?.status ) ? error.status : 500
		const rawMessage = typeof error?.message === "string"
			? error.message
			: "So'rovni bajarishda xatolik yuz berdi."
		const errorMessage = rawMessage.includes( "<!DOCTYPE" )
			? "Gemini API ruxsat bermadi (403). API key va ruxsatlarni tekshiring."
			: rawMessage
		return res.status( statusCode ).json( {
			error: errorMessage,
		} )
	}
} )

app.listen( PORT, () => console.log( `Server ready at: ${ PORT } (model: ${ MODEL_NAME })`) )
=======
	const { prompt } = req.body

	context.push( { role: "user", content: prompt } )

	const response = await client.chat.completions.create( {
		model: "openai/gpt-oss-20b",
		messages: context,
		max_tokens: 1024,
	} )

	const assistantMessage = response.choices[0].message.content
	context.push( { role: "assistant", content: assistantMessage } )

	res.send( { answer: assistantMessage } )
} )

app.listen( PORT, () => console.log( `Server ready at: ${ PORT }`) )
>>>>>>> a02ced5e78a0b7b3b4c5439013badce2b158a159
