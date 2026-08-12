async function test() {
  console.log("Testing OpenAI API...");

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: "Reply with exactly: API WORKS",
      }),
    });

    const data = await response.json();

    console.log("Status:", response.status);

    if (!response.ok) {
      console.log("API ERROR:");
      console.log(data);
      return;
    }

    console.log("\nSUCCESS:");
    console.log(data.output?.[0]?.content?.[0]?.text);
  } catch (error) {
    console.error("\nCONNECTION ERROR:");
    console.error(error);
  }
}

test();