# AI Job Interview Simulator (project version)

A local mock-interview simulator for an entry-level business position involving AI. It runs inside an AI coding agent such as Claude Code or OpenAI Codex, using `AGENTS.md` and a `SKILL.md` file. Its knowledge base is the course material: Andrej Karpathy's *Deep Dive into LLMs like ChatGPT*, Anthropic Academy's *AI Capabilities and Limitations*, and 24 IBM Technology videos.

## How to use it

1. Open this folder in Claude Code, Codex, or another agent that reads `AGENTS.md` and agent skills.
2. In a new chat, type: **start an interview**
3. Answer the 6 questions one at a time. They go from basic to advanced and take about five minutes.
4. At the end you get feedback: strengths, knowledge gaps, incorrect answers with corrections, and what to review. The full interview is saved in `transcripts/`.

Say "skip" to pass on a question or "stop" to end early.

## How it works

| File | Role |
| --- | --- |
| `AGENTS.md` | Project instructions every agent reads first: what the project is, where the knowledge is, and that a request to start an interview launches the `ai-interview` skill. |
| `CLAUDE.md` | Imports `AGENTS.md` for Claude Code. |
| `.agents/skills/ai-interview/SKILL.md` | The interview procedure: question plan, one question at a time, no hints during the interview, grading against the sources, feedback format, saving the transcript. |
| `.agents/skills/ai-interview/references/question-bank.md` | Questions at three levels for each of the 26 sources, with the key points of a good answer. It is loaded only when the skill runs (progressive disclosure). |
| `.claude/skills/ai-interview/SKILL.md` | Identical copy of the skill in the folder Claude Code reads. |
| `Knowledge/` | Transcripts and course text. `Knowledge/INDEX.md` lists every source. |
| `transcripts/` | Saved interviews. |

Several course concepts appear in the design. The skill is procedural memory, loaded through progressive disclosure. The knowledge files are semantic memory and grounding, much like RAG. Saved transcripts act as episodic memory: each new interview re-tests a gap from earlier ones.

## Website version

The `website/` folder holds the simpler website version: the interviewer asks one question, waits for the answer, asks a second, harder question, waits again, and then gives feedback.

| File | Role |
| --- | --- |
| `website/index.html` | The page: shows the interview, keeps the questions and answers, and lets you download the transcript. |
| `website/api/interview.js` | Serverless function that calls the Gemini API (`gemini-3.8-flash`). The API key stays on the server. The code, not the model, decides the step (question 1, question 2, feedback), so the model can never ask extra questions or give feedback early. |

It is deployed on Vercel with **Root Directory** set to `website` and the environment variable `GEMINI_API_KEY`. `GEMINI_MODEL` is optional and overrides the default model.

## Sources

The video transcripts are automatic YouTube captions of the videos listed in `Knowledge/INDEX.md`: Andrej Karpathy's *Deep Dive into LLMs like ChatGPT* and 24 videos from IBM Technology. They are included only as the knowledge base for this non-commercial course project. All rights belong to their creators, and each file links to the original video. The Anthropic Academy course text is © 2026 Anthropic, licensed CC BY-NC-SA 4.0.
