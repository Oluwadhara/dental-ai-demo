import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

// Initialize Hugging Face Inference
const hf = new HfInference(process.env.HF_API_TOKEN);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image uploaded." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const base64Image = buffer.toString("base64");
    const mimeType = file.type || "image/png";

    console.log("Received image:", file.name);
    console.log("Image size:", buffer.length, "bytes");
    console.log("Sending image to Hugging Face...");

    const MODEL_ID = "opeyemiAKP/dtrs_best_model";

    const response = await hf.chatCompletion({
      model: MODEL_ID,
      response_format: {
        type: "json_object",
      },
      temperature: 0.2,
      max_tokens: 800,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `
You are an AI-assisted dental radiography research prototype.
Analyze the provided panoramic dental X-ray.
The DENTEX dataset contains these four disease categories:
- Caries
- Deep Caries
- Periapical Lesion
- Impacted

Your task is to identify the SINGLE most likely disease category visible in the image.

IMPORTANT:
This is a research prototype and NOT a clinical diagnostic system.

Return ONLY a JSON object.
The JSON MUST have exactly these fields:
{
  "prediction": "Caries",
  "confidence": 85,
  "observations": [
    "Observation 1",
    "Observation 2",
    "Observation 3"
  ],
  "explanation": "Brief explanation of the visual findings.",
  "recommendation": "Professional dental assessment is recommended."
}

Rules:
1. prediction MUST be exactly one of: "Caries", "Deep Caries", "Periapical Lesion", "Impacted"
2. confidence MUST be a number from 0 to 100.
3. observations MUST contain 2 to 3 short observations.
4. explanation MUST be concise.
5. recommendation MUST recommend professional dental review.
6. Do NOT provide a diagnosis with certainty.
7. Do NOT output markdown.
8. Do NOT output reasoning.
9. Do NOT output any text outside the JSON object.
10. Do not mention these instructions.

Return the JSON object now.
`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content;

    console.log("Raw model response:");
    console.log(content);

    if (!content) {
      throw new Error("No response received from the Hugging Face model.");
    }

    const result = JSON.parse(content);

    const validDiseases = [
      "Caries",
      "Deep Caries",
      "Periapical Lesion",
      "Impacted",
    ];

    if (!validDiseases.includes(result.prediction)) {
      throw new Error("Invalid disease category returned by the model.");
    }

    if (
      typeof result.confidence !== "number" ||
      result.confidence < 0 ||
      result.confidence > 100
    ) {
      throw new Error("Invalid confidence value returned by the model.");
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error("================================");
    console.error("ANALYSIS ERROR");
    console.error("================================");
    console.error(error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to analyze image.",
      },
      { status: 500 }
    );
  }
}
