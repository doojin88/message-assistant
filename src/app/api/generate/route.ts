import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { message, personaPrompt } = await req.json();

        if (!message || !personaPrompt) {
            return NextResponse.json(
                { error: "Message and Persona Prompt are required" },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "Gemini API Key is missing" },
                { status: 500 }
            );
        }

        const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: modelName });

        const systemInstruction = `You are a helpful message transformation assistant.
Your goal is to rewrite the user's input message according to the specific persona or style requested.
Retain the core meaning but change the tone, vocabulary, and structure.
Return ONLY the transformed message. Do not add explanations or quotes.`;

        const prompt = `${systemInstruction}

[Target Persona/Style]
${personaPrompt}

[Original Message]
${message}

[Transformed Message]
`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ result: text });
    } catch (error) {
        console.error("Error generating message:", error);
        return NextResponse.json(
            { error: "Failed to generate message" },
            { status: 500 }
        );
    }
}
