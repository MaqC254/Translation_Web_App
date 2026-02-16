import { InferenceClient } from "@huggingface/inference";

export async function handler(event) {
  try {
    const { text, language } = JSON.parse(event.body);

    const client = new InferenceClient(process.env.HUGGINGFACE_API_KEY);

    const chatCompletion = await client.chatCompletion({
      model: "openai/gpt-oss-120b:groq",
      messages: [
        {
          role: "system",
          content: `
          You are a translation engine.
          Translate the user's text to ${language}.
          Output ONLY the translated sentence.
          Return plain text only.
          `
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        translation: chatCompletion.choices[0].message.content,
      }),
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}
