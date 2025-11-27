import express from "express";
import { Thread } from "./models/Thread.js";
import cors from "cors";
import "dotenv/config";
import OpenAI from "openai";
import mongoose from "mongoose";
import getOpenAIResponse from "./utils/openai.js";
import chatRoutes from "./routes/chart.js";

const app = express();
let port = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const response = await client.responses.create({
//   model: "gpt-4o-mini",
//   input: "joke related to computer Science",
// });

// console.log(response.output_text);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected with database!");
  } catch (e) {
    console.log("Failed to connect with Database", e);
  }
};

app.listen(port, (req, res) => {
  console.log(`port is running on ${port}`);
  connectDB();
});

// app.post("/test", async (req, res) => {
//   const options = {
//     method: "post",
//     headers: {
//       "content-type": "application/json",
//       authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
//     },
//     body: JSON.stringify({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: req.body.message,
//         },
//       ],
//     }),
//   };

//   try {
//     const response = await fetch(
//       "https://api.openai.com/v1/chat/completions",
//       options
//     );
//     const data = await response.json();
//     // console.log(data.choices[0].message.content);
//     res.send(data.choices[0].message.content);
//   } catch (e) {
//     console.log(e);
//   }
// });
