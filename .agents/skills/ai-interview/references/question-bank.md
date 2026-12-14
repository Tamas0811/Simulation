# Question bank

Questions at three levels for every concept in `Knowledge/`: **B** = basic, **I** = intermediate, **A** = advanced. Under each question, *Key points* lists what a good answer contains. Always check the answer against the source file as well; the key points are a guide, not the full truth.

You may rephrase questions or write new ones in the same style, as long as they are based on the source file.

---

## 00. Karpathy: Deep Dive into LLMs like ChatGPT
Source: `Knowledge/00-karpathy-deep-dive-into-llms.md` (search for the chapter named in brackets).

- **B:** What happens in the pretraining stage of an LLM? *[pretraining data (internet)]*
  - *Key points:* Download and heavily filter a huge amount of internet text (his example: about 44 TB, roughly 15 trillion tokens). Train a neural network to predict the next token. The result is a base model.
- **B:** What is a token, and why do models work with tokens instead of characters? *[tokenization]*
  - *Key points:* Text is converted into a sequence of symbols (chunks of characters) from a fixed vocabulary, e.g. about 100,000 tokens for GPT-4. Tokenization repeatedly merges frequent pairs of symbols into new symbols (byte-pair encoding). This shortens sequences, which are a precious resource. The model sees token IDs, not letters.
- **I:** What is the difference between a base model and an assistant model like ChatGPT? *[Llama 3.1 base model inference / pretraining to post-training]*
  - *Key points:* A base model is an "internet document simulator": it continues text like web pages. It is not an assistant and does not answer questions. Post-training on conversation datasets, written by human labelers following labeling instructions, turns it into an assistant. The assistant imitates those labelers.
- **I:** Why do LLMs hallucinate, and what can reduce it? *[hallucinations, tool use, knowledge/working memory]*
  - *Key points:* In its training conversations the assistant imitates confident answers, so it produces a confident-sounding answer even when it doesn't know. Fixes: train it to say "I don't know" on questions it can't answer (found by probing what it knows), and give it tools such as web search that put fresh information into the context window.
- **I:** Karpathy compares knowledge in the parameters with knowledge in the context window. What is the difference? *[hallucinations, tool use, knowledge/working memory]*
  - *Key points:* Knowledge in the parameters is a "vague recollection", like something read a month ago. Content in the context window is working memory: directly accessible, so the model is more reliable with it. Practical consequence: paste the document into the prompt rather than relying on the model's memory.
- **A:** Why are LLMs bad at counting letters or comparing numbers like 9.11 and 9.9, while they can solve hard problems? *[models need tokens to think / tokenization revisited / jagged intelligence]*
  - *Key points:* Each token gets only a limited amount of computation, so reasoning must be spread over many tokens ("models need tokens to think"). Models see tokens, not characters, which makes spelling and counting hard. The result is "jagged" or Swiss-cheese capability: brilliant in many areas, randomly failing in some. Use tools (code) for counting and arithmetic, and verify.
- **A:** What does reinforcement learning add after supervised fine-tuning, and why is RLHF different from "real" RL? *[supervised finetuning to reinforcement learning / reinforcement learning / RLHF]*
  - *Key points:* Textbook analogy: pretraining is the exposition, SFT the worked examples, RL the practice problems. In RL the model tries many solutions and reinforces those that reach the right answer, so it discovers its own reasoning ("thinking" models, DeepSeek-R1; AlphaGo's move 37). RLHF uses a reward model that simulates human preferences, for tasks without a verifiable answer. It can be gamed (adversarial outputs), so it can only run for a limited time and is more like fine-tuning than true RL.

## 01. How LLMs work
Source: `Knowledge/01-how-llms-work.md`

- **B:** What is a large language model?
  - *Key points:* An instance of a foundation model: pretrained on large amounts of unlabeled, self-supervised data and applied to text and text-like things such as code. Large in data (up to petabytes) and parameters (GPT-3 has 175 billion).
- **I:** The video says LLM = data + architecture + training. Explain each part.
  - *Key points:* Data: huge text datasets. Architecture: a neural network, a transformer for GPT, which considers each word in relation to every other word. Training: predict the next word and adjust parameters to reduce errors ("the sky is bug" → "blue"). Optionally, fine-tuning on a smaller dataset for a specific task.
- **A:** Name two business applications of LLMs and one limitation a business should plan for.
  - *Key points:* Applications: customer-service chatbots that free agents for complex issues, content creation, help with writing and reviewing code. A limitation, from related material: hallucination or a knowledge cutoff, which calls for verification and grounding.

## 02. AI, machine learning, deep learning and generative AI
Source: `Knowledge/02-ai-ml-dl-generative-ai.md`

- **B:** How do AI, machine learning, deep learning and generative AI relate to each other?
  - *Key points:* Nested circles. AI simulates human intelligence (learning, inferring, reasoning). ML learns patterns from data without explicit programming. DL uses multi-layer neural networks. Generative AI builds on foundation models to create new content.
- **I:** What is machine learning particularly good at? Give a business example.
  - *Key points:* Discovering patterns to make predictions, where more data gives more confidence, and spotting outliers. Example: cybersecurity, or fraud detection, flagging unusual behaviour.
- **A:** Critics say generative AI only "regurgitates" existing data. How does the video respond, and what risk of generative AI does it mention?
  - *Key points:* Music analogy: every note already exists, yet new songs are created, so new content can come from recombination. Risk: deepfakes, which have legitimate uses but can be abused.

## 03. Transformers
Source: `Knowledge/03-transformers.md`

- **B:** What does a transformer do, and what are its two main parts?
  - *Key points:* It transforms one sequence into another, for example in translation. It has an encoder, which works on the input sequence, and a decoder, which generates the output sequence.
- **I:** What is the attention mechanism, and why does it give transformers an advantage over RNNs?
  - *Key points:* Attention identifies the context that gives each word its meaning, so the input need not be processed strictly in order. Sequences can be processed in parallel, which speeds up training dramatically. RNNs must run sequentially.
- **A:** Why are transformers described as "semi-supervised"?
  - *Key points:* Pretrained without supervision on large unlabeled data, then fine-tuned with supervised training to perform better.

## 04. Context windows
Source: `Knowledge/04-context-windows.md`

- **B:** What is a context window?
  - *Key points:* The model's working memory, measured in tokens: everything it can attend to at once. It determines how long a conversation can go before earlier parts are forgotten.
- **I:** Besides the user's messages, what else takes up space in a context window?
  - *Key points:* The model's responses, the system prompt (often hidden), attached documents and source code, and RAG-retrieved content. About 1.5 tokens per English word is a rule of thumb.
- **A:** If bigger is better, why not always use the largest context window? Give three problems.
  - *Key points:* Compute scales quadratically (double the tokens, roughly four times the compute). Performance degrades, as models are best with information at the beginning or end and worse in the middle ("lost in the middle"). Safety: a larger attack surface for jailbreaks hidden deep in the input.

## 05. Hallucinations
Source: `Knowledge/05-hallucinations.md`

- **B:** What is an LLM hallucination? Give an example.
  - *Key points:* Output that deviates from facts or contextual logic, from minor inconsistencies to fabricated statements; plausible-sounding nonsense. Example: the Earth–Moon distance given as 54 million km, or Bard's James Webb telescope claim.
- **I:** Name and explain three causes of hallucinations.
  - *Key points:* Data quality: noise, errors, bias, gaps in training data. Generation method: beam search, sampling and similar trade off fluency against accuracy. Input context: unclear, inconsistent or missing context (the Garfield "can cats speak English?" example).
- **A:** You are deploying an LLM to draft client reports. What three measures from the video reduce hallucinations, and what is the trade-off with temperature?
  - *Key points:* Clear, specific prompts; active mitigation through settings such as lower temperature; multi-shot prompting with examples of the desired output. Lower temperature gives focused, conservative output, higher gives creative output with more risk of hallucination.

## 06. Probabilistic versus deterministic outcomes
Source: `Knowledge/06-probabilistic-vs-deterministic.md`

- **B:** What is the difference between a deterministic and a probabilistic system?
  - *Key points:* Deterministic: output is a fixed function of the input, as with business rules and boolean logic. Probabilistic: the model picks from a probability distribution over responses, so the same request can give different answers, as with LLM agents.
- **I:** When should a company use business rules instead of an AI agent?
  - *Key points:* When the decision is well defined and inputs are structured (refund policy, loan eligibility, insurance tier). Rules give an explanation for audits (the rule is the explanation), are unit-testable, behave the same in production and have no inference cost.
- **A:** Design a refund-approval process that combines rules and an AI agent. Where does the human come in?
  - *Key points:* Rules first, because they are cheap and fast: auto-approve or decline clear cases. Escalate unclear cases to the agent: messy or unstructured data such as free text or photos, using tools such as a vision model or order history. The agent's recommendation passes deterministic guardrails; above a threshold it goes to a human in the loop before the final decision. Hybrid, not replacement.

## 07. Embeddings
Source: `Knowledge/07-embeddings.md`

- **B:** What is a word embedding, and why do we need it?
  - *Key points:* A representation of words as numeric vectors in which similar meanings are close together and direction or distance encode relationships. Needed because ML algorithms require numbers, not raw text.
- **I:** Compare frequency-based and prediction-based embeddings.
  - *Key points:* Frequency-based, e.g. TF-IDF: importance from frequency; highlights words frequent in one document but rare overall. Prediction-based, e.g. word2vec (CBOW and skip-gram) or GloVe: learn semantic relationships from context.
- **A:** What are contextual embeddings in transformers, and why are they better than word2vec for a word like "bank"?
  - *Key points:* The representation changes with surrounding context, so "bank" (money) and "bank" (river) get different vectors. Traditional embeddings give one fixed vector per word and cannot separate the two senses.

## 08. Vector databases
Source: `Knowledge/08-vector-databases.md`

- **B:** What is a vector database?
  - *Key points:* A database that stores data (text, images, audio) as vectors, i.e. numerical arrays or embeddings, so items can be compared by similarity. The next step after SQL, NoSQL and graph databases.
- **I:** Give two use cases and two benefits of vector databases.
  - *Key points:* Use cases: chatbots and NLP (semantic relationships), image, video and voice recognition, similarity search and recommendation engines. Benefits: flexibility (any unstructured data), scalability (millions to billions of vectors), speed (low-latency indexed queries).
- **A:** How do a vector database, embeddings and RAG work together in an AI system?
  - *Key points:* Documents are embedded into vectors and stored in the vector database. A query is embedded too, and the most similar chunks are retrieved and added to the prompt (see `09-rag` and `18-ai-stack`). This lets the model use knowledge it was not trained on.

## 09. Retrieval-augmented generation (RAG)
Source: `Knowledge/09-rag.md`

- **B:** What is RAG?
  - *Key points:* Before generating, the LLM retrieves relevant information from a content store (open, like the internet, or closed, like company documents). The prompt then combines instruction, retrieved content and user question.
- **I:** Which two LLM problems does RAG address, and how?
  - *Key points:* Out-of-date knowledge: update the data store instead of retraining. No source: the answer is grounded in primary data and can cite evidence. This makes hallucination and data leakage less likely, and the model can say "I don't know".
- **A:** Your finance department wants a chatbot for the company expense policy, which changes every quarter. RAG or fine-tuning? What can still go wrong?
  - *Key points:* RAG: update the documents each quarter with no retraining, and answers can cite policy sections (fine-tuning is expensive and must be redone). Risks: a weak retriever returns poor context, so answerable questions go unanswered; poisoned documents enable indirect prompt injection (see `19`).

## 10. Prompt versus context engineering
Source: `Knowledge/10-prompt-vs-context-engineering.md`

- **B:** What is the difference between prompt engineering and context engineering?
  - *Key points:* Prompt engineering crafts the input text: instructions, examples, formatting. Context engineering programmatically assembles everything the LLM sees: prompts plus retrieved documents, memory, tools and state. Prompt engineering gives better questions, context engineering gives better systems.
- **I:** Name three prompt-engineering techniques from the video.
  - *Key points:* Role assignment ("you are a senior Python developer…"), few-shot examples (show, don't tell), chain-of-thought ("think step by step", less needed with reasoning models), constraint setting ("limit to 100 words", "only use the provided context").
- **A:** The travel agent "Graeme" booked a hotel in Paris, Kentucky, then a €900 Ritz. Which context-engineering components would have prevented this?
  - *Key points:* Tools to check the calendar or look up the conference location. RAG to retrieve the relevant part of the company travel policy (maximum hotel rates). Memory, both short-term summaries and long-term preferences. State management across multi-step bookings. Dynamic prompts filled from state, memory and retrieval.

## 11. Tool calling
Source: `Knowledge/11-tool-calling.md`

- **B:** What is tool calling?
  - *Key points:* A technique that lets an LLM use real-time data or actions (APIs, databases, code). The application sends the messages plus tool definitions; the LLM recommends which tool to call with which inputs; the application executes it and returns the result; the LLM gives the final answer.
- **I:** What does a tool definition contain, and why does the description matter?
  - *Key points:* Name, description (what it does, when to use it) and input parameters. The LLM decides from the definition whether and how to call the tool.
- **A:** What is the difference between traditional and embedded tool calling?
  - *Key points:* Traditional: the client app executes tool calls the LLM proposes, and the LLM may hallucinate or make incorrect calls. Embedded: a library or framework between app and LLM holds the definitions, executes the calls and retries when needed, which reduces errors.

## 12. MCP and APIs
Source: `Knowledge/12-mcp-vs-api.md`

- **B:** What is MCP, and what analogy is used for it?
  - *Key points:* Model Context Protocol, an open standard introduced by Anthropic in late 2024 that standardizes how applications give LLMs context and tools. It is "like a USB-C port for AI applications": one standard connector for many services.
- **I:** Explain MCP's architecture and its three primitives.
  - *Key points:* An MCP host runs MCP clients, which connect (JSON-RPC) to MCP servers that expose capabilities. Primitives: tools (actions or functions), resources (read-only data) and prompt templates.
- **A:** How do MCP and REST APIs differ, and why is it wrong to see them as competitors?
  - *Key points:* Both are client–server abstractions. MCP is purpose-built for LLMs, offers dynamic discovery (tools/list at runtime) and a standard interface for all servers. Each API is unique, so five APIs need five adapters. Many MCP servers wrap existing APIs, so they are layers in the AI stack, not adversaries.

## 13. AI agents
Source: `Knowledge/13-ai-agents.md`

- **B:** What is a compound AI system, and why is it more useful than a model alone?
  - *Key points:* A system that combines a model with other components (databases, tools, verifiers). Models alone are limited by their training data and hard to adapt. Example: answering "how many vacation days do I have?" by querying the HR database.
- **I:** What are the three capabilities of an LLM agent, and how does ReAct work?
  - *Key points:* Reason (plan), act (tools), memory (inner logs, conversation history). ReAct: reason, act, observe the result, and iterate until a final answer.
- **A:** When should a company choose a fixed programmatic workflow, and when an agentic approach?
  - *Key points:* Narrow, well-defined problems: a programmatic control path is more efficient and gives every query the same handling. Complex, varied tasks (e.g. solving GitHub issues): an agent, since configuring every path is too much effort. It is a sliding scale of autonomy, usually with a human in the loop.

## 14. Business workflows
Source: `Knowledge/14-business-workflows.md`

- **B:** Why do many AI agents fail when moving from demo to production?
  - *Key points:* Real-world problems are complex, constrained and interconnected. They span many systems, involve policies, approvals and rules, must fit existing workflows and need humans in the loop.
- **I:** Name two of the recurring agent patterns from the video, with an example of each.
  - *Key points:* Multi-system orchestration (employee onboarding). Policy-governed execution (IT support: auto-run low-risk actions, escalate high-risk). Exception handling (invoice processing: the happy path is easy, the value is in surfacing mismatches). Triage and routing at scale (customer service).
- **A:** You are asked to deploy an agent for invoice processing. Describe its job and where its real value lies.
  - *Key points:* Extract structured data, match it against existing records, validate against rules, route approvals, update downstream systems. The happy path is straightforward. The value lies in consistently handling predictable flows and surfacing only exceptions (missing or mismatched data) for human review. Narrowly scoped, integrated, human in the loop.

## 15. Agent skills
Source: `Knowledge/15-agent-skills.md`

- **B:** What is an agent skill, and what does a SKILL.md file contain?
  - *Key points:* A folder with a SKILL.md file that gives an agent procedural knowledge (how to do a task). YAML front matter with the mandatory `name` and `description` (the trigger condition), then Markdown instructions. Optional folders: scripts, references, assets.
- **I:** What is progressive disclosure, and why is it needed?
  - *Key points:* Three tiers: (1) only name and description are loaded at startup; (2) the full SKILL.md body is loaded when a request matches; (3) scripts, references and assets are loaded only when needed. Loading hundreds of skills fully would exhaust the context window.
- **A:** Compare skills with MCP, RAG and fine-tuning. What kind of knowledge does each give an agent, and what is the security risk of skills?
  - *Key points:* MCP gives tool access (what the agent can reach). RAG gives factual reference knowledge. Fine-tuning bakes knowledge into the weights, which is permanent but expensive. Skills give procedural knowledge (how and when), are version-controllable and portable (open standard). Risk: scripts run locally, and public skills have contained prompt injection, tool poisoning or malware, so review them like any dependency.

## 16. Agent memory
Source: `Knowledge/16-agent-memory.md`

- **B:** Name the four types of agent memory in the CoALA framework.
  - *Key points:* Working memory (context window), semantic memory (facts and knowledge), procedural memory (skills) and episodic memory (past experiences).
- **I:** Explain semantic and episodic memory with an example of how each is implemented.
  - *Key points:* Semantic: facts, rules and conventions, often just Markdown files such as CLAUDE.md loaded at session start, or vector databases and knowledge graphs. Episodic: a record of past interactions, best stored as distilled notes ("last time the bug was in the middleware") rather than full transcripts. Hardest part: deciding what to forget.
- **A:** Which memory types would a password-reset bot need, and which a coding agent? Why?
  - *Key points:* A password-reset bot needs working memory plus procedural memory (the reset skill). A coding agent needs all four: context, project knowledge, skills, and learning across sessions. Not every agent needs all four; memory separates a chatbot from an agent.

## 17. Reasoning models
Source: `Knowledge/17-reasoning-models.md`

- **B:** What is a large reasoning model (LRM), and how does it differ from a regular LLM?
  - *Key points:* It "thinks before it talks": it plans, weighs options and checks before giving an answer, using an internal chain of thought. A plain LLM produces tokens reflexively.
- **I:** How are reasoning models trained?
  - *Key points:* Start from a pretrained LLM. Reasoning-focused fine-tuning on curated problems with full chain-of-thought answers. Reinforcement learning with rewards from humans (RLHF) or process reward models that judge each step. Distillation from a larger teacher model's reasoning traces.
- **A:** When is a reasoning model worth the cost for a business task, and when is it not?
  - *Key points:* Worth it for multi-step logic, planning and debugging (e.g. tracing cash flow through shell companies). It gives better decisions and needs less prompt engineering. Not worth it for simple tasks (a social media caption): higher compute, VRAM and energy cost, and higher latency. Inference-time compute can be scaled per question.

## 18. Complete AI systems (AI stack)
Source: `Knowledge/18-ai-stack.md`

- **B:** Name the five layers of the AI stack.
  - *Key points:* Infrastructure, models, data, orchestration, application.
- **I:** What decisions are made at the infrastructure and model layers?
  - *Key points:* Infrastructure: GPUs deployed on-premise, in the cloud or locally (laptop). Models: open or proprietary, large or small, specialization (reasoning, tool calling, code). Hugging Face lists over 2 million models.
- **A:** For a tool that helps researchers analyse papers from the last three months, explain why the model alone is not enough. What do the data and orchestration layers add?
  - *Key points:* Models have a knowledge cutoff. The data layer adds sources, pipelines, vector databases and RAG with recent papers. The orchestration layer breaks the task into planning, execution (tool calling) and review (self-critique, feedback loops), with protocols such as MCP. Choices across the stack affect quality, speed, cost and safety.

## 19. Prompt injection
Source: `Knowledge/19-prompt-injection.md`

- **B:** What is a prompt injection? Give an example.
  - *Key points:* Manipulating an LLM through its prompt so that it ignores its intended instructions, a kind of "social engineering" of the AI. Example: the car-dealership chatbot that agreed to sell an SUV for $1. Number one on OWASP's list of LLM vulnerabilities.
- **I:** What is the difference between direct and indirect prompt injection? And why are LLMs vulnerable?
  - *Key points:* Direct: the attacker types the malicious prompt, e.g. jailbreaks such as DAN role-play. Indirect: malicious instructions are hidden in data the system reads (web pages, PDFs, RAG sources). Vulnerable because instructions and input are not clearly separated in LLMs, unlike traditional programs.
- **A:** You run an AI assistant that reads supplier emails and can create payments. Which defences would you put in place?
  - *Key points:* There is no single fix; it is an arms race. Principle of least privilege: give only the capabilities needed. Human in the loop to approve important actions such as payments. Input filters to block malicious prompts. Curate training and RAG data. RLHF. Scan models for malware and backdoors. Vet API calls. Emails are an indirect-injection channel.

## 20. Benchmarks
Source: `Knowledge/20-benchmarks.md`

- **B:** What is an LLM benchmark?
  - *Key points:* A standardized framework for assessing LLM performance: a task, a metric and a score (0–100). Used to compare models for a task and to guide fine-tuning.
- **I:** Describe the three steps of running a benchmark and name two metrics.
  - *Key points:* (1) Prepare sample data. (2) Test the model zero-shot, few-shot or fine-tuned. (3) Score with metrics: accuracy (correct predictions), recall (true positives), perplexity (how well it predicts).
- **A:** A vendor says its model has the top benchmark score. Why should a business still be careful?
  - *Key points:* Benchmarks may miss edge cases or your specific scenario. They can be too specific and lead to overfitting that does not reflect performance on new data. They have finite lifespans (saturation). Test on your own task.

## 21. Evaluating AI outputs (LLM as a judge)
Source: `Knowledge/21-llm-as-a-judge.md`

- **B:** What is "LLM as a judge"?
  - *Key points:* Using an LLM to evaluate other LLM outputs instead of manual labeling or traditional metrics.
- **I:** Explain direct assessment and pairwise comparison. Which do users prefer?
  - *Key points:* Direct assessment: score each output against a rubric. Pairwise: ask which of A or B is better and rank with an algorithm. In IBM's EvalAssist research, about half preferred direct assessment (clarity, control over the rubric), about a quarter pairwise (subjective tasks), and the rest a combination. The choice depends on task and user.
- **A:** What are the benefits and the biases of LLM-as-a-judge, and how can you detect positional bias?
  - *Key points:* Benefits: it scales, it is flexible (refine criteria), and it handles nuance without a reference (unlike BLEU or ROUGE). Biases: positional (favours a position), verbosity (favours longer), self-enhancement (favours its own outputs). Detect positional bias by swapping A and B and checking whether the judgement changes.

## 22. Explainability
Source: `Knowledge/22-explainable-ai.md`

- **B:** What is explainable AI (XAI), and why is it needed?
  - *Key points:* Methods that let humans understand how an AI model reached a result. Needed because many models are black boxes, even to their creators, and people need to trust or challenge decisions (e.g. a flagged $100 coffee transaction).
- **I:** What are the three main methods of XAI?
  - *Key points:* Prediction accuracy (e.g. LIME). Traceability (e.g. DeepLIFT). Decision understanding, the human factor: educating teams, e.g. with dashboards that show the main factors and the minimum change needed for a different outcome.
- **A:** Besides trust, why would a bank's risk team want explainability for a fraud model?
  - *Key points:* Troubleshooting and monitoring: track fairness, quality and drift (performance degrades as production data differs from training data), with alerts on deviations such as many false positives. Meeting regulatory standards. Letting affected people challenge decisions.

## 23. Synthetic data
Source: `Knowledge/23-synthetic-data.md`

- **B:** What is synthetic data?
  - *Key points:* Artificially generated data, derived from existing datasets or from models and algorithms, that replicates the properties of real-world data.
- **I:** Why would a company use synthetic data? Give two benefits.
  - *Key points:* Real data is scarce or sensitive (financial records, medical histories). Synthetic data is cheap, easy to produce and perfectly labeled. It provides high-volume training data, can test scenarios that don't exist (autonomous vehicles, fraud detection) and can reduce bias.
- **A:** What is the main limitation of synthetic data, and how is it generated?
  - *Key points:* It cannot capture all real-world variety or unanticipated events (Leicester City winning the Premier League at 5000-to-1). Generation: define the data, identify sources, generate. Methods: manipulate existing data (noise, transformations), GANs, statistical generators.

## 24. Selecting business applications
Source: `Knowledge/24-selecting-ai-use-cases.md`

- **B:** Should every business AI use case use generative AI? Why or why not?
  - *Key points:* No. Match the problem to the right tool. Financial forecasting or optimization are often better done with existing ML or established methods at a fraction of the cost. Avoid GenAI where existing tools already work.
- **I:** What does "tech to problem and problem to tech" mean?
  - *Key points:* Problem to tech: start from the business problem and find the right technology. Tech to problem: if you have already invested in AI technology, look for use cases it can address. Both optimize total cost of ownership and ROI.
- **A:** Name the four considerations for choosing an AI use case and apply them to a GenAI invoice-coding project.
  - *Key points:* Needs (is GenAI necessary, or is existing ML cheaper?), capabilities (are the right capabilities in place?), integration (does it fit the existing IT stack?), skills (does the team have the skills?). Also look for repeatable patterns and the existing data architecture.

## 25. Anthropic Academy: AI Capabilities and Limitations
Source: `Knowledge/25-anthropic-ai-capabilities-and-limitations.md`

- **B:** What are the four properties of generative AI in the Anthropic Academy framework?
  - *Key points:* Next token prediction, knowledge, working memory, steerability. Each is a continuum from capability to limitation, and the same mechanism produces both.
- **B:** What is "calibrated trust"?
  - *Key points:* Neither trusting AI wholesale nor rejecting it. Locate your task on each property's continuum and match your verification and context habits to where it sits.
- **I:** What do pretraining and fine-tuning each give a model, and what "fingerprints" does fine-tuning leave?
  - *Key points:* Pretraining produces a document completer with no concept of helping. Fine-tuning, based on human judgements, adds assistant behaviour: treat input as a request, answer, decline harmful asks. Fingerprints: sycophancy, verbosity, occasional over-caution, loose calibration between stated confidence and actual reliability.
- **I:** Where does fabrication concentrate in next-token prediction, and which product features push this limitation out?
  - *Key points:* In specificity: names, dates, statistics, citations, URLs, quotes. Features: citations and source grounding, uncertainty signalling, constrained generation and skills, generator–verifier loops.
- **I:** Why does working memory have a "cliff" rather than a gradient, and does the model learn from your corrections?
  - *Key points:* The context window is fixed. When it is exceeded, content is silently truncated without warning. The model does not learn from corrections; it responds only to what is currently in context. Fixes: memory features, compaction, projects, larger windows, starting fresh, front-loading key information.
- **A:** An AI followed your instruction literally but the result was useless ("letter over spirit"). Which property is this, and what should you do?
  - *Key points:* Steerability. The model follows instructions via next-token prediction and works well for short, concrete, verifiable instructions, worse for long or abstract ones (reasoning drift). Restate the goal rather than repeating the instruction more forcefully.
- **A:** Real-world failures usually involve two properties at once. Give one of the course's "diagnostic pairs" and the fix it points to.
  - *Key points:* Next token prediction + knowledge produces hallucinated specifics: verify the specifics, ground with search or RAG. Working memory + steerability produces drift in long conversations: re-supply context or start fresh. Naming the properties points to the fix (verify, re-supply context, offload to code execution, invite pushback).
