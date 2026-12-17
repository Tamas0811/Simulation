# AI Job Interview Simulator — website version

Date: 2026-12-14 14:40

## Questions and answers

**Interviewer:** Welcome to your practice interview, and let's get started.

**Question 1 of 2:** Could you explain what Retrieval-Augmented Generation (RAG) is and what key limitations of large language models it is designed to address?

**Answer:** RAG means the model retrieves relevant information from a content store, for example the company's own documents, and adds it to the prompt before it generates an answer. A business would use it for two reasons. First, an LLM's knowledge is frozen at its training cutoff, but with RAG you just update the documents, with no retraining, which matters for things like policies that change. Second, the answer is based on real documents, so it can cite its sources, it hallucinates less, and it can say 'I don't know' if the information isn't there. It also lets the AI use private company data it was never trained on. The catch is that the answer is only as good as what the retriever finds.

**Interviewer:** Thanks.

**Question 2 of 2:** Suppose a financial services firm is deciding between using an autonomous AI agent versus traditional deterministic business rules to automate their invoice approval and payment workflow. What are the key trade-offs between deterministic business rules and probabilistic AI agents in this scenario, and how could the business design a hybrid system to handle exceptions safely?

**Answer:** Leadership should use deterministic business rules wherever the decision is well defined and the data is structured, like the three-way match, amount limits and approval thresholds. Rules always give the same result, they're auditable because the rule is the explanation, and they're cheap. The AI agent fits the messy parts: reading invoices in different formats, investigating why something doesn't match, or handling supplier emails. So I'd design it in layers. Rules handle the clear cases automatically. Unclear cases go to the agent, which investigates and recommends. Its recommendation still has to pass the rules. And anything high-risk, like large payments, new suppliers or changed bank details, goes to a human for approval. The agent never releases money on its own, and everything is logged. That way you get automation for routine invoices and human judgement where it matters.

## Interview feedback
**Result:** 2 of 2 correct. You demonstrate strong readiness for the oral exam with an excellent grasp of both technical concepts and practical business implementation.

**Question 1 – Retrieval-Augmented Generation (RAG):** Correct
**Question 2 – AI Agents vs. Business Rules:** Correct

### Strengths
- Clearly defined RAG's operational mechanism (retrieving relevant context into the prompt) and pinpointed key LLM limitations it resolves: out-of-date knowledge without retraining, citations/grounding, and hallucination reduction.
- Effectively contrasted deterministic rules (auditable, consistent, rule-based) with probabilistic agents (handling unstructured data and investigating discrepancies).
- Proposed a realistic hybrid architecture featuring clear exception handling, rule constraints, and a human-in-the-loop boundary for high-risk actions like fund disbursement.

### Knowledge gaps
- None. Your answers covered all essential points from the materials.

### Incorrect answers
- None.

### What to review
- "What is Retrieval-Augmented Generation (RAG)?" – out-of-date knowledge, sources
- "AI Agents vs Business Rules" – deterministic vs probabilistic decisions, hybrid with human in the loop

### Tip for the oral exam
Maintain this two-part answering pattern: state the theoretical concept clearly first, then immediately tie it to governance, auditability, and business risk controls.
