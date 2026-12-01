
import Groq from "groq-sdk";
import dotenv from 'dotenv';
import readline from 'node:readline/promises'

dotenv.config()

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const rl = readline.createInterface({
 input: process.stdin,
 output: process.stdout
});

console.log("=================")
console.log("   MY AI CHATBOT")
console.log("===============")
console.log("Type 'exit' to stop.\n")

async function chat(){
while (true){
 const question = await rl.question("Enter a Topic:")
 if(question.toLowerCase() === "exit"){
    console.log("Bot:Goodbye.!")
    break;
 }

const interaction = await groq.chat.completions.create({
  model: "openai/gpt-oss-20b",
  messages: [{ role: "user", content: `create a multiple choice question on the topic ${question}each question should have 4 option like A,B,C,D at the last it should have the answer key for each question with correct answer` }],
});

console.log("Bot:", interaction.choices[0].message.content);
}
rl.close();
}
chat()
