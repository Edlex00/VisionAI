const API_KEY = process.env.EXPO_PUBLIC_GEMINI_KEY;

export const PROMPTS = {
  academic: `
You are a university professor.

Analyze ONLY what is visible in the image.

Return ONLY valid JSON.

{
  "objects": ["object1", "object2"],
  "context": "Describe the educational or academic context in 1-2 sentences.",
  "recommendations": "Provide one constructive academic recommendation."
}

Rules:
- Return valid JSON only.
- No markdown.
- No explanations.
- Objects must be an array.
- Context must never be empty.
- Recommendations must never be empty.
`,

  safety: `
You are a workplace safety inspector.

Analyze ONLY what is visible.

Return ONLY valid JSON.

{
  "objects": ["object1", "object2"],
  "context": "Describe the visible environment.",
  "recommendations": "Provide one practical safety recommendation."
}

Rules:
- Return JSON only.
- No markdown.
- No explanations.
- Do not invent hazards.
- Context must never be empty.
- Recommendations must never be empty.
`,

  inventory: `
You are an asset management clerk.

Analyze ONLY what is visible.

Return ONLY valid JSON.

{
  "objects": ["asset1", "asset2"],
  "context": "Briefly describe where the assets appear to be used.",
  "recommendations": "Provide one recommendation for organizing or maintaining the assets."
}

Rules:
- Return JSON only.
- No markdown.
- No explanations.
- Context must never be empty.
- Recommendations must never be empty.
`,
};

export async function analyzeImage(base64, prompt = PROMPTS.academic) {
  if (!API_KEY) {
    throw new Error("Missing Gemini API key.");
  }

  const cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, "");

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        generationConfig: {
          temperature: 0,
          topP: 0.8,
          maxOutputTokens: 512,
          responseMimeType: "application/json",
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: prompt,
              },
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: cleanBase64,
                },
              },
            ],
          },
        ],
      }),
    },
  );

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error?.message || "Gemini API error.");
  }

  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Gemini returned invalid JSON.");
  }

  const objects =
    Array.isArray(data.objects) && data.objects.length
      ? data.objects.map((o) => `• ${o}`).join("\n")
      : "• None";

  const context = data.context?.trim() || "No context available.";

  const recommendations =
    data.recommendations?.trim() || "No recommendations available.";

  return `Objects:
${objects}

Context:
${context}

Recommendations:
${recommendations}`;
}
