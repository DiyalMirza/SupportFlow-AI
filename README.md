# SupportFlow AI – AI-Powered Customer Support Agent

An AI-powered customer support automation system built using **React, n8n, PostgreSQL and AI Agents**.

SupportFlow AI provides customers with an interactive chat interface where they can ask questions, check order information, report shipping and refund issues, and request support.

The n8n automation backend processes customer requests, interacts with the database, manages support tickets, prevents duplicate complaints and escalates issues to the appropriate departments through automated email notifications.

**Personal learning and portfolio project.**

---

## Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [How It Works](#how-it-works)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [Database Structure](#database-structure)
- [Testing and Validation](#testing-and-validation)
- [Example Support Scenarios](#example-support-scenarios)
- [Repository Structure](#repository-structure)
- [Local Setup](#local-setup)
- [Configuration](#configuration)
- [Security Considerations](#security-considerations)
- [Known Limitations](#known-limitations)
- [Planned Improvements](#planned-improvements)
- [Author](#author)

---

## Overview

Traditional customer support systems often require manual handling of repetitive customer questions, order inquiries and complaint escalation.

SupportFlow AI demonstrates how AI Agents and workflow automation can simplify these processes.

### Core Capabilities

- AI-powered customer conversations.
- Knowledge-base-based question answering.
- Customer order information retrieval.
- Shipping and refund complaint handling.
- Automated support ticket creation.
- Duplicate ticket detection and prevention.
- Department-based complaint routing.
- Automated email escalation.
- PostgreSQL integration for customer and support data.

---

## Architecture

The application uses a React frontend connected to an n8n webhook. An AI Agent processes incoming customer requests and interacts with connected tools to retrieve information and perform support operations.

### Customer Support Workflow

```mermaid
flowchart TD
    A["Customer Message"] --> B["React Chat Interface"]
    B --> C["n8n Webhook"]
    C --> D["AI Agent"]

    D --> E{"Identify Request Type"}

    E -->|"General Question"| F["Knowledge Base Lookup"]
    E -->|"Order Inquiry"| G["PostgreSQL Order Lookup"]
    E -->|"Shipping / Refund Complaint"| H["Check Existing Support Ticket"]

    F --> I["Generate Support Response"]
    G --> I

    H --> J{"Existing Open Ticket?"}

    J -->|"Yes"| K["Reuse Existing Ticket"]
    J -->|"No"| L["Create New Support Ticket"]

    K --> M["Department Lookup"]
    L --> M

    M --> N["Retrieve Department Email"]
    N --> O["Send Escalation Email"]

    O --> P["Generate Customer Confirmation"]

    P --> Q["Return Response to Chat"]
    I --> Q

    Q --> R["Customer Receives Response"]

    classDef start fill:#1d4ed8,color:#ffffff,stroke:#60a5fa
    classDef process fill:#263445,color:#ffffff,stroke:#64748b
    classDef decision fill:#854d0e,color:#ffffff,stroke:#fbbf24
    classDef outcome fill:#166534,color:#ffffff,stroke:#4ade80

    class A,R start
    class B,C,D,F,G,H,I,K,L,M,N,O,P,Q process
    class E,J decision
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| React | Customer-facing chat interface |
| n8n | Workflow automation and orchestration |
| AI Agent | Understands customer requests and selects appropriate tools |
| Knowledge Base | Provides FAQs, product information and support policies |
| PostgreSQL | Stores customer, order, ticket and department information |
| SMTP | Sends complaint escalation emails |

---

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, JavaScript, CSS |
| Backend Automation | n8n |
| AI Integration | AI Agent and connected language model |
| Database | PostgreSQL |
| API Integration | n8n Webhooks |
| Email Notifications | SMTP |
| Version Control | Git |
| Repository Hosting | GitHub |
| Runtime | Node.js and npm |

---

## How It Works

The customer support process follows these steps:

1. **Customer Interaction:** A customer enters a message through the React chat interface.
2. **Webhook Integration:** The frontend sends the message to the n8n webhook.
3. **Request Understanding:** The AI Agent interprets the customer's request.
4. **Tool Selection:** The agent determines which connected tools are required.
5. **Data Retrieval:** PostgreSQL retrieves relevant customer, order or ticket information.
6. **Request Processing:** The agent processes the request and determines the appropriate action.
7. **Complaint Routing:** For complaints requiring escalation, the system identifies the relevant department and retrieves its email address.
8. **Email Notification:** An escalation email is sent to the appropriate department.
9. **Customer Response:** The final response is returned through the chat interface.

---

## Key Features

### 1. AI-Powered Customer Support

Customers can communicate with the system using natural language.

The AI Agent understands customer questions and determines which tools are required to process each request.

### 2. Knowledge Base Integration

The agent uses a knowledge base to answer questions about:

- Frequently asked questions.
- Product information.
- Refund policies.
- Shipping policies.

This allows customers to receive relevant information without requiring manual support intervention.

### 3. Order Information Retrieval

Customers can request information about their orders.

The system retrieves order information from PostgreSQL, allowing the agent to provide relevant order details and status updates.

### 4. Support Ticket Management

The system handles customer complaints by creating and managing support tickets.

Ticket records are maintained in PostgreSQL for tracking and future reference.

### 5. Duplicate Ticket Prevention

Before creating a new support ticket, the system checks whether an existing open ticket already matches the customer's complaint.

If a matching ticket is found:

- The existing ticket is reused.
- A duplicate ticket is not created.
- The relevant department can be notified again.
- The customer receives the existing ticket reference.

This helps prevent unnecessary duplicate support requests.

### 6. Department-Based Email Escalation

The system identifies the appropriate department based on the customer's complaint.

The escalation process:

1. Identifies the complaint category.
2. Retrieves the corresponding department from PostgreSQL.
3. Obtains the department's email address.
4. Sends an escalation email using SMTP.
5. Returns confirmation to the customer.

---

## Screenshots

The following screenshots demonstrate the application's interface, automation workflow, database operations and escalation process.

### 1. Customer Chat Interface

The React-based customer interface used by customers to communicate with the AI support agent.

<img src="docs/screenshots/UI%201.png" alt="SupportFlow AI customer chat interface – UI 1" width="800">

<img src="docs/screenshots/UI%202.png" alt="SupportFlow AI customer chat interface – UI 2" width="800">

<img src="docs/screenshots/UI%203.png" alt="SupportFlow AI customer chat interface – UI 3" width="800">

<img src="docs/screenshots/UI%204.png" alt="SupportFlow AI customer chat interface – UI 4" width="800">

### 2. n8n Automation Workflow

The n8n workflow showing the AI Agent and its connected automation tools.

<img src="docs/screenshots/n8n 2.png" alt="SupportFlow AI customer chat interface – n8n 2" width="800">

<img src="docs/screenshots/n8n 1.png" alt="SupportFlow AI customer chat interface – n8n 1" width="800">

<img src="docs/screenshots/n8n 3.png" alt="SupportFlow AI customer chat interface – n8n 3" width="800">

<img src="docs/screenshots/n8n 4.png" alt="SupportFlow AI customer chat interface – n8n 4" width="800">

### 3. AI Agent Execution

An example of the AI Agent processing a customer request and interacting with connected tools.

<img src="docs/screenshots/w1.png" alt="SupportFlow AI customer chat interface – w1 " width="800">

<img src="docs/screenshots/w2.png" alt="SupportFlow AI customer chat interface – w2" width="800">

### 4. PostgreSQL Database

Database records containing customer orders and support ticket information.

<img src="docs/screenshots/db1.png" alt="SupportFlow AI customer chat interface – db1" width="800">

<img src="docs/screenshots/db2.png" alt="SupportFlow AI customer chat interface – db2" width="800">

<img src="docs/screenshots/db3.png" alt="SupportFlow AI customer chat interface – db3" width="800">

<img src="docs/screenshots/db4.png" alt="SupportFlow AI customer chat interface – db4" width="800">

### 5. Email Escalation

An example of an automated complaint escalation email sent to the relevant department.

<img src="docs/screenshots/em1.png" alt="SupportFlow AI customer chat interface – em1" width="800">

<img src="docs/screenshots/em2.png" alt="SupportFlow AI customer chat interface – em2" width="800">

<img src="docs/screenshots/em3.png" alt="SupportFlow AI customer chat interface – em3" width="800">

---

## Database Structure

PostgreSQL is used to store and retrieve customer support information.

The database supports:

- Customer information.
- Customer orders.
- Support tickets.
- Department information.
- Complaint management.

Database initialization scripts:

```text
backend/
└── database/
    ├── schema.sql
    └── sample-data.sql
```

Execute `schema.sql` first, followed by `sample-data.sql`, when setting up the database.

---

## Testing and Validation

The following scenarios were tested during development.

| Test Scenario | Expected Result | Status |
|---|---|---|
| Customer chat interaction | AI generates a response | Passed |
| Knowledge-base questions | Relevant support information returned | Passed |
| Order information retrieval | Order details retrieved from PostgreSQL | Passed |
| Shipping complaint | Complaint processed | Passed |
| Refund complaint | Complaint processed | Passed |
| Support ticket creation | New ticket created | Passed |
| Duplicate ticket detection | Existing ticket reused | Passed |
| Department lookup | Correct department retrieved | Passed |
| Email escalation | Email sent to relevant department | Passed |

---

## Example Support Scenarios

### Scenario 1: Order Inquiry

**Customer Message**

```text
Can you check the status of my order 1?
```

**System Behaviour**

- Identifies the order inquiry.
- Retrieves order information from PostgreSQL.
- Returns the available order details.

### Scenario 2: Shipping Complaint

**Customer Message**

```text
My order 1 has not arrived.
My email is ali@gmail.com.
Please escalate this shipping complaint.
```

**System Behaviour**

- Identifies the shipping complaint.
- Checks for an existing support ticket.
- Reuses an existing ticket if a duplicate is detected.
- Retrieves the Shipping department's email address.
- Sends an escalation email.
- Returns the ticket reference to the customer.

### Scenario 3: Duplicate Complaint

When a customer submits an already registered complaint, the system identifies the existing open ticket instead of creating another one.

This behaviour was successfully tested using an existing ticket.

---

## Repository Structure

```text
SupportFlow-AI/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── database/
│   │   ├── schema.sql
│   │   └── sample-data.sql
│   │
│   ├── docs/
│   │   └── project-plan.md
│   │
│   ├── knowledge-base/
│   │   ├── faq.txt
│   │   ├── product-information.txt
│   │   ├── refund-policy.txt
│   │   └── shipping-policy.txt
│   │
│   ├── workflows/
│   │   └── README.md
│   │
│   └── README.md
│
├── docs/
│   └── screenshots/
│       ├── UI 1
│       ├── UI 2
│       ├── UI 3
│       ├── UI 4
│       ├── 02-n8n-workflow.png
│       ├── 03-ai-agent-execution.png
│       ├── 04-postgresql-tickets.png
│       └── 05-email-escalation.png
│
├── .gitignore
└── README.md
```

---

## Local Setup

### Prerequisites

Install the following tools:

- Node.js and npm
- PostgreSQL
- n8n
- Git

You will also need:

- An AI model credential supported by your n8n configuration.
- SMTP credentials for email escalation.

### 1. Clone the Repository

```bash
git clone https://github.com/DiyalMirza/SupportFlow-AI.git
cd SupportFlow-AI
```

### 2. Configure the React Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create your local `.env` file using `.env.example` as a reference.

Configure the required n8n webhook URL.

Start the development server:

```bash
npm run dev
```

### 3. Configure PostgreSQL

Create a PostgreSQL database.

Execute the SQL scripts in the following order:

1. `backend/database/schema.sql`
2. `backend/database/sample-data.sql`

Configure the PostgreSQL credentials in n8n.

### 4. Configure n8n

Start your n8n instance.

Configure the required credentials:

- AI model credentials.
- PostgreSQL credentials.
- SMTP credentials.

Configure the webhook and connect it to the React frontend.

**Note:** Exported n8n workflow JSON files should be added to `backend/workflows/` to make the automation directly importable by other developers.

---

## Configuration

The project requires external service configuration before it can run locally.

| Configuration | Purpose |
|---|---|
| n8n Webhook URL | Connects the React frontend to the automation workflow |
| AI Model Credentials | Enables AI Agent processing |
| PostgreSQL Credentials | Enables database operations |
| SMTP Credentials | Enables department email escalation |

Keep sensitive configuration values outside the Git repository.

---

## Security Considerations

- Never upload API keys or passwords to GitHub.
- Keep environment variables in local `.env` files.
- Do not commit SMTP credentials.
- Protect PostgreSQL database credentials.
- Avoid exposing private webhook URLs.
- Use `.env.example` to document required configuration without exposing secrets.

---

## Known Limitations

- The project is currently a development and portfolio implementation.
- The n8n instance and its credentials require separate configuration.
- Exported workflow JSON files are not currently included in the repository.
- SMTP and AI model credentials must be configured by the user.
- Authentication and role-based access control have not been implemented.
- Production deployment and monitoring are not yet configured.

---

## Planned Improvements

The following improvements are planned:

- Export and include n8n workflow JSON files.
- Deploy the React frontend and n8n backend.
- Implement customer authentication.
- Introduce role-based access control.
- Improve ticket tracking and customer conversation history.
- Add additional complaint categories.
- Improve error handling and workflow monitoring.
- Enhance the knowledge base and AI response quality.

---

## Author

**Diyal Behzad Mirza**

GitHub: [@DiyalMirza](https://github.com/DiyalMirza)

Project Repository: [SupportFlow AI](https://github.com/DiyalMirza/SupportFlow-AI)

---

*SupportFlow AI is a personal learning and portfolio project demonstrating AI-powered customer support automation through React, n8n, PostgreSQL and AI Agents.*</Writing