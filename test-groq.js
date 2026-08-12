const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function test() {
  console.log("Testing Groq...");
  console.log("Model: qwen/qwen3.6-27b");

  try {
    const response = await groq.chat.completions.create({
      model: "qwen/qwen3.6-27b",

      messages: [
        {
          role: "user",
          content: "Reply with exactly: GROQ LLAMA WORKS",
        },
      ],
    });

    console.log("\nSUCCESS:");
    console.log(response.choices[0].message.content);

  } catch (error) {
    console.error("\nERROR:");
    console.error(error);
  }
}

test();