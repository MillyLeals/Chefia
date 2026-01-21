const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

const fallbackDictionary = {
  frango: "chicken",
  carne: "beef",
  bolo: "cake",
  peixe: "fish",
  arroz: "rice",
  massa: "pasta",
  macarrão: "pasta",
  porco: "pork",
  salada: "salad",
  ovo: "egg",
  sobremesa: "dessert",
}

export async function translateToEnglish(text) {
  const cleanText = text.toLowerCase().trim()

  if (!API_KEY) {
    console.warn("API KEY não encontrada, usando fallback")
    return fallbackDictionary[cleanText] || cleanText
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Translate the following food or ingredient to English.
Return ONLY the translated word, lowercase, without punctuation:

${cleanText}`,
                },
              ],
            },
          ],
        }),
      }
    )

    if (!response.ok) throw new Error("Falha na IA")

    const data = await response.json()

    const translated =
      data?.candidates?.[0]?.content?.parts?.[0]?.text
        ?.toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .trim()

    if (translated) {
      return translated
    }

    throw new Error("Resposta vazia da IA")
  } catch (error) {
    console.warn("IA falhou, usando fallback:", error.message)
    return fallbackDictionary[cleanText] || cleanText
  }
}
