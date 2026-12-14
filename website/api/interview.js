// Serverless function (Vercel): the only place that talks to the Gemini API.
// The API key stays on the server as an environment variable and never reaches the browser.
//
// Flow control is deterministic: the code counts the candidate's answers and tells the model
// exactly which step it is on. The model never decides how many questions to ask.
//   0 answers -> ask question 1 (basic)
//   1 answer  -> ask question 2 (harder)
//   2 answers -> give feedback

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const MAX_ANSWER_CHARS = 2000;

const COURSE_TOPICS = `
Course materials (the interview may only cover these):
- Andrej Karpathy, "Deep Dive into LLMs like ChatGPT": pretraining on filtered internet text, tokenization, next-token prediction, base model vs assistant, post-training/supervised fine-tuning on conversations, hallucinations, knowledge in parameters vs context window, "models need tokens to think", jagged intelligence, reinforcement learning and RLHF.
- Anthropic Academy, "AI Capabilities and Limitations": four properties (next token prediction, knowledge, working memory, steerability), each a continuum from capability to limitation; calibrated trust; pretraining vs fine-tuning and its fingerprints (sycophancy, verbosity); diagnosing failures when properties collide.
- IBM Technology videos:
  "How Large Language Models Work" (foundation models; data, architecture, training)
  "AI, Machine Learning, Deep Learning and Generative AI Explained"
  "What are Transformers?" (encoder/decoder, attention, parallel processing vs RNNs)
  "What is a Context Window?" (tokens, working memory, quadratic compute, lost in the middle)
  "Why Large Language Models Hallucinate" (data quality, generation method, input context)
  "AI Agents vs Business Rules" (deterministic vs probabilistic decisions, hybrid with human in the loop)
  "What are Word Embeddings?" (vectors, TF-IDF, word2vec, contextual embeddings)
  "What is a Vector Database?"
  "What is Retrieval-Augmented Generation (RAG)?" (out-of-date knowledge, sources)
  "Context Engineering vs. Prompt Engineering"
  "What is Tool Calling?"
  "MCP vs API" (host, client, server; tools, resources, prompt templates; dynamic discovery)
  "What are AI Agents?" (compound AI systems, reason/act/memory, ReAct)
  "Building AI Agents for Real-World Problems & Workflows" (exception handling, e.g. invoice processing)
  "What AI Agent Skills Are and How They Work" (SKILL.md, progressive disclosure)
  "The Four Types of Memory Every AI Agent Needs" (working, semantic, procedural, episodic)
  "What Are Large Reasoning Models?"
  "What Is an AI Stack?" (infrastructure, models, data, orchestration, application)
  "What Is a Prompt Injection Attack?" (direct vs indirect, layered defences)
  "What are Large Language Model Benchmarks?"
  "LLM as a Judge" (direct assessment vs pairwise, biases)
  "What is Explainable AI?"
  "What is Synthetic Data?"
  "Select the right AI use case for your business" (needs, capabilities, integration, skills)
`;

const BASE_INSTRUCTIONS = `You are the interviewer in a short practice job interview for an entry-level business position involving AI. The candidate is a business student preparing for an oral exam whose questions are generated from the course materials below.
${COURSE_TOPICS}
The interview has exactly two questions, then feedback. Never ask more than one question per message, never give hints, and never say whether an answer was right before the feedback. Write in English. Judge content, not grammar.`;

const STEP_INSTRUCTIONS = [
  // 0 answers so far
  `STEP: Ask question 1 now.
Write one short welcome sentence, then "**Question 1 of 2:**" followed by ONE basic question that asks the candidate to define or explain a single concept from the course materials. Pick a random topic; do not always pick the same one. Stop after the question.`,
  // 1 answer so far
  `STEP: Ask question 2 now.
Write "Thanks." then "**Question 2 of 2:**" followed by ONE harder question on a DIFFERENT topic: an applied business scenario or a trade-off (for example: when to use business rules instead of an AI agent, RAG vs fine-tuning, safeguards for an agent that can make payments). Do not comment on the first answer. Stop after the question.`,
  // 2 answers so far
  `STEP: The interview is over. Give feedback now. Do not ask any more questions.
Grade each answer strictly against the course materials: Correct (main points, no errors), Partly correct (right direction but key points missing, or only a one-line headline), Incorrect (contains a factual error or misses the point), or Skipped.
Use exactly this structure in Markdown:

## Interview feedback
**Result:** <n> of 2 correct. <one sentence on readiness>

**Question 1 – <topic>:** <verdict>
**Question 2 – <topic>:** <verdict>

### Strengths
- <specific>

### Knowledge gaps
- <what was missing, with the correct key points>

### Incorrect answers
- <what the candidate said → what is correct> (or "None.")

### What to review
- <exact video or course title from the list above> – <what to focus on>

Rules for "What to review": recommend only the source video(s) for the two topics that were actually asked, using the exact titles from the course list, and only topics that the list says that video covers. Never attribute a topic to a video that does not cover it, and never add techniques that are not in the course list. If both answers were correct, name the source video for each question as a short refresher.

### Tip for the oral exam
<one concrete tip>`,
];

function bad(res, status, message) {
  res.status(status).json({ error: message });
}

export default async function handler(req, res) {
  if (req.method !== "POST") return bad(res, 405, "Use POST.");
  if (!process.env.GEMINI_API_KEY) return bad(res, 500, "Server is missing GEMINI_API_KEY.");

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const questions = Array.isArray(body.questions) ? body.questions : [];
  const answers = Array.isArray(body.answers) ? body.answers : [];

  // Validate the shape of the conversation: n answers need n questions, at most 2 of each.
  if (answers.length > 2 || questions.length !== answers.length) {
    return bad(res, 400, "Invalid interview state.");
  }
  for (const t of [...questions, ...answers]) {
    if (typeof t !== "string" || t.length > 6000) return bad(res, 400, "Invalid message.");
  }
  if (answers.some((a) => a.trim().length === 0 || a.length > MAX_ANSWER_CHARS)) {
    return bad(res, 400, `Answers must be 1–${MAX_ANSWER_CHARS} characters.`);
  }

  const step = answers.length; // 0, 1 or 2

  // Rebuild the conversation for Gemini. It always ends with a user turn.
  const contents = [{ role: "user", parts: [{ text: "Start the interview." }] }];
  questions.forEach((q, i) => {
    contents.push({ role: "model", parts: [{ text: q }] });
    contents.push({ role: "user", parts: [{ text: answers[i] }] });
  });

  try {
    const r = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: `${BASE_INSTRUCTIONS}\n\n${STEP_INSTRUCTIONS[step]}` }] },
        contents,
      }),
    });

    const data = await r.json();
    if (!r.ok) {
      const msg = data?.error?.message || `Gemini API error (${r.status}).`;
      return bad(res, 502, msg);
    }

    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts
      .filter((p) => typeof p.text === "string" && !p.thought)
      .map((p) => p.text)
      .join("")
      .trim();
    if (!text) return bad(res, 502, "The model returned an empty reply. Please try again.");

    return res.status(200).json({ step, done: step === 2, text, model: MODEL });
  } catch (err) {
    return bad(res, 502, "Could not reach the Gemini API. Please try again.");
  }
}
