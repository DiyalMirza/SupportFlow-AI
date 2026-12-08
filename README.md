\# SupportFlow AI – AI-Powered Customer Support Agent



An AI-powered customer support automation system built using React, n8n, PostgreSQL and AI Agents.



SupportFlow AI provides customers with an interactive chat interface where they can ask questions, check order information, report shipping and refund issues, and request support. The n8n automation backend processes requests, interacts with the database, manages support tickets, prevents duplicate complaints and escalates issues to the appropriate departments through email.



\*\*Personal learning and portfolio project.\*\*



\---



\## Contents



\- Overview

\- Architecture

\- Technology Stack

\- How It Works

\- Key Features

\- Screenshots

\- Database Structure

\- Testing and Validation

\- Example Support Scenarios

\- Repository Structure

\- Local Setup

\- Configuration

\- Security Considerations

\- Known Limitations

\- Planned Improvements

\- Author



\---



\## Overview



Traditional customer support systems often require manual handling of repetitive customer questions, order inquiries and complaint escalation.



SupportFlow AI demonstrates how AI Agents and workflow automation can simplify these processes.



The system provides:



\- AI-powered customer conversations.

\- Knowledge-base-based question answering.

\- Customer order information retrieval.

\- Shipping and refund complaint handling.

\- Automated support ticket creation.

\- Duplicate ticket detection.

\- Department-based complaint routing.

\- Automated email escalation.

\- PostgreSQL integration for customer and support data.



\---



\## Architecture



The application uses a React frontend connected to an n8n webhook, where an AI Agent processes customer requests and interacts with connected tools.



```text

&#x20;             Customer

&#x20;                 |

&#x20;                 v

&#x20;         React Chat Interface

&#x20;                 |

&#x20;                 v

&#x20;            n8n Webhook

&#x20;                 |

&#x20;                 v

&#x20;             AI Agent

&#x20;                 |

&#x20;      +----------+----------+

&#x20;      |          |          |

&#x20;      v          v          v

&#x20;  Knowledge  PostgreSQL  Department

&#x20;    Base      Database     Lookup

&#x20;                 |

&#x20;      +----------+----------+

&#x20;      |          |          |

&#x20;      v          v          v

&#x20;  Order Data  Ticket      Customer

&#x20;              Management  Information

&#x20;                 |

&#x20;                 v

&#x20;         Complaint Handling

&#x20;                 |

&#x20;         +-------+-------+

&#x20;         |               |

&#x20;         v               v

&#x20;    Chat Response   Email Escalation

&#x20;                         |

&#x20;                         v

&#x20;                 Relevant Department

```



\### Component Responsibilities



| Component | Responsibility |

|---|---|

| React | Customer-facing chat interface |

| n8n | Workflow automation and orchestration |

| AI Agent | Understands customer requests and selects appropriate tools |

| PostgreSQL | Stores customer, order, ticket and department information |

| Knowledge Base | Provides support policies and product information |

| SMTP | Sends complaint escalation emails |



\---



\## Technology Stack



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



\---



\## How It Works



1\. A customer enters a message through the React chat interface.

2\. The frontend sends the message to the n8n webhook.

3\. The AI Agent interprets the customer's request.

4\. Depending on the request, the agent uses its connected tools.

5\. PostgreSQL retrieves relevant customer, order or ticket information.

6\. The agent processes the request and determines the appropriate action.

7\. For complaints requiring escalation, the system identifies the relevant department and retrieves its email address.

8\. An escalation email is sent to the appropriate department.

9\. The final response is returned to the customer through the chat interface.



\---



\## Key Features



\### 1. AI-Powered Customer Support



Customers can communicate with the system using natural language.



The AI Agent understands customer questions and determines which tools are required to process each request.



\### 2. Knowledge Base Integration



The agent uses a knowledge base to answer questions about:



\- Frequently asked questions.

\- Product information.

\- Refund policies.

\- Shipping policies.



This allows customers to receive relevant information without requiring manual support intervention.



\### 3. Order Information Retrieval



Customers can request information about their orders.



The system retrieves order information from PostgreSQL, allowing the agent to provide relevant order details and status updates.



\### 4. Support Ticket Management



The system handles customer complaints by creating and managing support tickets.



Ticket records are maintained in PostgreSQL for tracking and future reference.



\### 5. Duplicate Ticket Prevention



Before creating a new support ticket, the system checks whether an existing open ticket already matches the customer's complaint.



If a matching ticket is found:



\- The existing ticket is reused.

\- A duplicate ticket is not created.

\- The relevant department can be notified again.

\- The customer receives the existing ticket reference.



This helps prevent unnecessary duplicate support requests.



\### 6. Department-Based Email Escalation



The system identifies the appropriate department based on the customer's complaint.



The escalation process:



1\. Identifies the complaint category.

2\. Retrieves the corresponding department from PostgreSQL.

3\. Obtains the department's email address.

4\. Sends an escalation email using SMTP.

5\. Returns confirmation to the customer.



\---



\## Screenshots



The following screenshots demonstrate the application's interface, automation workflow, database operations and escalation process.



\### 1. Customer Chat Interface



The React-based customer interface used to communicate with the AI support agent.



!\[SupportFlow AI Customer Chat](docs/screenshots/01-customer-chat.png)



\### 2. n8n Automation Workflow



The n8n workflow showing the AI Agent and its connected automation tools.



!\[SupportFlow AI n8n Workflow](docs/screenshots/02-n8n-workflow.png)



\### 3. AI Agent Execution



An example of the AI Agent processing a customer request and interacting with connected tools.



!\[SupportFlow AI Agent Execution](docs/screenshots/03-ai-agent-execution.png)



\### 4. PostgreSQL Database



Database records containing customer orders and support ticket information.



!\[SupportFlow AI PostgreSQL Database](docs/screenshots/04-postgresql-tickets.png)



\### 5. Email Escalation



An example of an automated complaint escalation email sent to the relevant department.



!\[SupportFlow AI Email Escalation](docs/screenshots/05-email-escalation.png)



\---



\## Database Structure



PostgreSQL is used to store and retrieve customer support information.



The database supports:



\- Customer information.

\- Customer orders.

\- Support tickets.

\- Department information.

\- Complaint management.



Database initialization scripts are included in:



```text

backend/

└── database/

&#x20;   ├── schema.sql

&#x20;   └── sample-data.sql

```



Execute `schema.sql` first, followed by `sample-data.sql`, when setting up the database.



\---



\## Testing and Validation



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



\---



\## Example Support Scenarios



\### Scenario 1: Order Inquiry



\*\*Customer message:\*\*



```text

Can you check the status of my order 1?

```



\*\*System behaviour:\*\*



\- Identifies the order inquiry.

\- Retrieves order information from PostgreSQL.

\- Returns the available order details.



\### Scenario 2: Shipping Complaint



\*\*Customer message:\*\*



```text

My order 1 has not arrived.

My email is ali@gmail.com.

Please escalate this shipping complaint.

```



\*\*System behaviour:\*\*



\- Identifies the shipping complaint.

\- Checks for an existing support ticket.

\- Reuses an existing ticket if a duplicate is detected.

\- Retrieves the Shipping department's email address.

\- Sends an escalation email.

\- Returns the ticket reference to the customer.



\### Scenario 3: Duplicate Complaint



When the customer submits an already registered complaint, the system identifies the existing open ticket instead of creating another one.



This behaviour was successfully tested using an existing ticket.



\---



\## Repository Structure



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

│       ├── 01-customer-chat.png

│       ├── 02-n8n-workflow.png

│       ├── 03-ai-agent-execution.png

│       ├── 04-postgresql-tickets.png

│       └── 05-email-escalation.png

│

├── .gitignore

└── README.md

```



\---



\## Local Setup



\### Prerequisites



Install the following tools:



\- Node.js and npm

\- PostgreSQL

\- n8n

\- Git



You will also need:



\- An AI model credential supported by your n8n configuration.

\- SMTP credentials for email escalation.



\### 1. Clone the Repository



```bash

git clone https://github.com/DiyalMirza/SupportFlow-AI.git

```



```bash

cd SupportFlow-AI

```



\### 2. Configure the React Frontend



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



\### 3. Configure PostgreSQL



Create a PostgreSQL database.



Execute the SQL scripts in the following order:



1\. `backend/database/schema.sql`

2\. `backend/database/sample-data.sql`



Configure the PostgreSQL credentials in n8n.



\### 4. Configure n8n



Start your n8n instance.



Configure the required credentials:



\- AI model credentials.

\- PostgreSQL credentials.

\- SMTP credentials.



Configure the webhook and connect it to the React frontend.



\*\*Note:\*\* The current repository includes workflow documentation, but exported n8n workflow JSON files should be added to `backend/workflows/` to make the automation directly importable by other developers.



\---



\## Security Considerations



\- Never upload API keys or passwords to GitHub.

\- Keep environment variables in local `.env` files.

\- Do not commit SMTP credentials.

\- Protect PostgreSQL database credentials.

\- Avoid exposing private webhook URLs.

\- Use `.env.example` to document required configuration without exposing secrets.



\---



\## Known Limitations



\- The project is currently a development and portfolio implementation.

\- The n8n instance and its credentials require separate configuration.

\- Exported workflow JSON files are not currently included in the repository.

\- SMTP and AI model credentials must be configured by the user.

\- Authentication and role-based access control have not been implemented.

\- Production deployment and monitoring are not yet configured.



\---



\## Planned Improvements



The following improvements are planned:



\- Export and include n8n workflow JSON files.

\- Deploy the React frontend and n8n backend.

\- Implement customer authentication.

\- Introduce role-based access control.

\- Improve ticket tracking and customer conversation history.

\- Add additional complaint categories.

\- Improve error handling and workflow monitoring.

\- Enhance the knowledge base and AI response quality.



\---



\## Author



\*\*Diyal Behzad Mirza\*\*



GitHub: \[@DiyalMirza](https://github.com/DiyalMirza)



Project Repository: \[SupportFlow AI](https://github.com/DiyalMirza/SupportFlow-AI)



\---



SupportFlow AI is a personal learning and portfolio project demonstrating AI-powered customer support automation through React, n8n, PostgreSQL and AI Agents.

