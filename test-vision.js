const fs = require("fs");
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// CHANGE THIS to one of your DENTEX images
const IMAGE_PATH =
  "C:\\Users\\oluwadara.olufemi\\Downloads\\training_data (1)\\training_data\\quadrant-enumeration-disease\\xrays\\train_673.png";

async function testVision() {
  console.log("Testing Groq Vision...");
  console.log("Model: qwen/qwen3.6-27b");
  console.log("Image:", IMAGE_PATH);

  if (!fs.existsSync(IMAGE_PATH)) {
    console.error("\nIMAGE NOT FOUND!");
    return;
  }

  const imageBuffer = fs.readFileSync(IMAGE_PATH);
  const base64Image = imageBuffer.toString("base64");

  console.log("Image loaded.");
  console.log("Sending to Groq...");

  try {
    const response = await groq.chat.completions.create({
      model: "qwen/qwen3.6-27b",

      messages: [
        {
          role: "user",

          content: [
            {
              type: "text",

              text: `
You are an AI-assisted dental radiography research prototype.

Analyze this panoramic dental X-ray.

The DENTEX dataset contains the following disease categories:

- Caries
- Deep Caries
- Periapical Lesion
- Impacted

Analyze the image and provide your best assessment.

IMPORTANT:
This is a research demonstration, not a clinical diagnosis.

Return your response in exactly this JSON structure:

{
  "prediction": "one of the four disease categories",
  "confidence": number between 0 and 100,
  "observations": [
    "observation 1",
    "observation 2",
    "observation 3"
  ],
  "explanation": "brief explanation of the visual features supporting the prediction",
  "recommendation": "brief recommendation for professional dental review"
}

Do not include markdown.
Do not include additional fields.
`,

            },

            {
              type: "image_url",

              image_url: {
                url: `data:image/png;base64,${base64Image}`,
              },

            },

          ],
        },
      ],

      temperature: 0.2,
    });

    const output = response.choices[0].message.content;

    console.log("\n==============================");
    console.log("MODEL RESPONSE");
    console.log("==============================\n");

    console.log(output);

  } catch (error) {
    console.error("\nVISION ERROR:");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error);
    }
  }
}

testVision();