# Silicon Ledger Assist

Silicon Ledger Assist is a prototype AI‑powered customer support chatbot for the fictional **Silicon Ledger Bank**.  The goal of the project is to demonstrate how large language models (LLMs) and semantic search can modernise digital banking support by answering common questions, guiding customers through self‑service flows and escalating complex issues to human representatives when appropriate.

## Project Structure

The repository is organised into three main areas:

| Directory          | Description                                                            |
|-------------------|------------------------------------------------------------------------|
| `frontend/`        | Angular 17 application containing the chat UI and workflow components. |
| `backend/`         | .NET 8 Web API providing REST endpoints for intent analysis, FAQ search and escalation. |
| `devops/`          | Azure DevOps pipeline and Infrastructure‑as‑Code placeholders.         |
| `docs/`            | Documentation, API spec, LLM prompts and an architecture diagram.      |

### Frontend

The Angular application features a simple chat interface (`ChatComponent`), a collapsible FAQ suggestion panel (`FaqPanelComponent`) and an escalation form (`EscalationFormComponent`).  Services in `frontend/src/app/services/` handle communication with the backend.  Models in `frontend/src/app/models/` define the shapes of API responses.

To build the frontend manually:

```bash
cd frontend
npm install
npm install -g @angular/cli # optional if you want to run ng commands
ng build --configuration production --output-path=dist
```

### Backend

The backend is a minimal ASP.NET Core Web API project targeting .NET 8.  It contains controllers for each endpoint (`FaqController`, `IntentController`, `EscalationController`) and service classes that encapsulate business logic.  Stub implementations are provided for OpenAI integration, cognitive search and ticket creation.  Replace these stubs with real Azure SDK calls when connecting to Azure resources.

To build the backend:

```bash
cd backend
dotnet restore
dotnet build -c Release
```

### DevOps

The `devops/azure-pipelines.yml` file defines a basic CI pipeline that restores and builds both the frontend and backend.  A placeholder deploy stage demonstrates where you would integrate deployment tasks.

### Documentation

* `docs/api-spec.md` contains detailed descriptions of the REST endpoints.
* `docs/llm-prompts/` holds the system prompts used to ground responses and summarise conversations.
* `docs/architecture-diagram.png` illustrates the high‑level architecture of the application, showing how the Angular frontend interacts with the .NET backend and external services such as Azure OpenAI, Azure Cognitive Search and Azure DevOps.

## How It Works

1. A user enters a free‑form question in the chat UI.  The message is sent to the `/api/intent/analyze` endpoint.
2. The `OpenAIService` class (currently stubbed) classifies the intent as informational, action oriented or requiring escalation, assigns a topic and returns a grounded reply.
3. If the request is informational or actionable, the UI may call `/api/faq/query` to fetch related help articles from Azure Cognitive Search.  These articles are displayed in the FAQ panel.
4. If an escalation is needed or the user chooses to speak to a representative, the escalation form is shown.  Submitting the form calls `/api/escalate`, which would create a ticket in Azure DevOps and notify a support team.

This prototype demonstrates the architectural pattern for integrating LLMs into customer support workflows.  By substituting the stubbed services with real Azure implementations you can quickly evolve it into a production‑ready solution.