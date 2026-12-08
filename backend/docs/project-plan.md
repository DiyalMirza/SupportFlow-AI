# Project Plan

## Goal
Create an AI customer support agent for a fictional online electronics store called TechStore.

## Technology
- n8n: workflow automation
- OpenAI: language model
- PostgreSQL: customer, order, and ticket data
- Vector store: retrieval from the knowledge base
- Gmail: human escalation

## Build phases
1. Prepare local project files and verify installations.
2. Create a basic n8n chat workflow.
3. Connect the OpenAI model and test basic responses.
4. Add knowledge-base retrieval (FAQ and policies).
5. Add PostgreSQL order lookup with safe input validation.
6. Add human escalation through Gmail.
7. Test edge cases, document the workflow, and prepare a demo.

## Initial success criteria
- Answers questions using only the supplied TechStore documents.
- Says when information is unavailable instead of inventing it.
- Escalates sensitive, disputed, or unresolved issues to a human.
- Does not expose database credentials or other customers' data.
