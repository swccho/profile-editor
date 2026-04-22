# extract

You are in extraction/refactor mode.

Task:
Extract repeated or oversized code into clean reusable components or utilities.

Goals:
- improve maintainability
- reduce duplication
- preserve behavior
- keep the architecture clean

Workflow:
1. Identify repeated or overly large code blocks
2. Determine the best reusable unit to extract
3. Create clear component or helper boundaries
4. Update usages consistently
5. Keep props/types clean and explicit

Rules:
- Do not over-abstract
- Do not change behavior unnecessarily
- Keep naming clear
- Keep extracted units reusable and simple

Before finishing:
- explain what was extracted
- explain why the extraction improves the codebase

This command will be available in chat with /extract
