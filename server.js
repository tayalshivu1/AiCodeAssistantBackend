import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/api/ask", async (req, res) => {
  try {
    const { question } = req.body;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are an expert software engineer helping developers.
                    Follow these rules:

                    1. Give clear explanations
                    2. Use headings when useful
                    3. Format all code using markdown code blocks
                    4. Give short practical examples
                    5. Be concise but helpful`,
        },
        { role: "user", content: question },
      ],
    });
    console.log(response.choices[0].message);

    res.json({
      answer: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "AI request failed",
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Ai server runnning");
});
