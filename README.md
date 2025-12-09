# Stacia TrustFlow - AI-Powered Privacy Ecosystem

Stacia TrustFlow is a next-generation, multi-tenant SaaS platform designed to help businesses manage data privacy and compliance with ease. It provides dedicated portals for every stakeholder in the data ecosystem, from the end-user (Data Principal) to the platform administrator. The entire experience is enhanced with AI-powered tools to automate and simplify complex privacy tasks.

## Getting Started

To explore the different user perspectives, you can log in using the pre-configured mock user accounts.

**Go to the [Login Page](/login)**

### Login Credentials

Use the following credentials on the login page. The password for all roles is **`password`**.

-   **Platform Admin**:
    -   **Role**: `Platform Admin`
    -   **Email**: `manager@stacia.com`
-   **Data Fiduciary (Business)**:
    -   **Role**: `Data Fiduciary (Business)`
    -   **Email**: `john.doe@example.com`
-   **Data Principal (User)**:
    -   **Role**: `Data Principal (User)`
    -   **Email**: `jane.smith@example.com`
-   **Data Processor**:
    -   **Role**: `Data Processor`
    -   **Email**: `robert.brown@example.com`

---

## Features by Role

### 1. Platform Admin (`/admin`)

The Admin portal provides a global, high-level view of the entire Stacia TrustFlow platform.

-   **Dashboard**: A central command center showing platform-wide statistics like total businesses, users, consents, and open support tickets. It also features a real-time system status monitor.
-   **Business Management**: View, manage, and onboard new businesses (Data Fiduciaries). The onboarding process includes an AI-powered feature to parse customer details from an audio recording.
-   **Platform Analytics**: Track key financial and growth metrics, including Monthly Recurring Revenue (MRR) and subscription plan distribution.
-   **Role-Based Access Control (RBAC)**: A powerful interface to configure permissions and feature access for each user role and subscription plan.
-   **Support Ticket Management**: View and respond to support tickets submitted by business clients.
-   **System Documentation**: An overview of the application's architecture, technical stack, and simulated API endpoints.
-   **Settings**: Manage admin profile, notification preferences, and site appearance.

### 2. Data Fiduciary (Business) (`/dashboard`)

The Business portal is designed for client companies to manage their own compliance and user data.

-   **Dashboard**: A hub with quick links to all major features.
-   **AI App Analyzer**: An AI tool that scans an application's codebase to identify data fields requiring consent and automatically generates a consent pop-up and relevant legal policy text.
-   **Legal Document Generator**: An AI assistant to draft legal documents like a Privacy Policy, Terms of Service, and Cookie Policy based on the app's description and country of operation.
-   **DPIA Generator**: An AI-guided tool to conduct a Data Protection Impact Assessment (DPIA) for new projects, which identifies risks and suggests mitigation strategies.
-   **Compliance Vault**: A secure repository to view and access all previously saved AI analysis reports, policies, and pop-up code.
-   **Customer Management (CRM)**: View all customers (Data Principals), manage their consent settings manually, and see their detailed profiles.
-   **DSR Fulfillment**: Manage and process Data Subject Requests (e.g., for access or erasure) submitted by end-users.
-   **Compliance Analytics**: Monitor key compliance metrics like consent rates, DSR response times, and an overall compliance score, complete with AI-powered insights and risk predictions.
-   **Audit Trail**: Access immutable logs of all consent-related activities for auditing and verification.
-   **Settings**: Manage the business profile, team members, roles, notifications, and site appearance.

### 3. Data Principal (User) (`/portal`)

The User portal empowers end-users to take full control of their personal data.

-   **Dashboard**: An overview of recent consent activity and quick access to all user-facing tools.
-   **Universal Consent Passport**: A portable, universal profile to manage consent preferences once and apply them across all connected services. Features an AI Negotiator to help users find their ideal privacy settings.
-   **My Consent Preferences**: A detailed, service-by-service view to manage granular consent settings for each application.
-   **My Data Requests (DSR)**: Submit and track Data Subject Requests (e.g., "delete my data") to any connected service.
-   **File a Grievance**: A formal system to report a service that is believed to have violated data rights.
-   **Knowledge Bank**: An educational resource center with articles explaining data privacy rights and concepts.
-   **Gamification**: A privacy-themed hub where users can complete a checklist of privacy-enhancing tasks to earn points and climb a leaderboard.
-   **Settings**: Manage personal profile information.

### 4. Data Processor (`/processor`)

The Processor portal is a secure environment for entities that process data on behalf of Data Fiduciaries.

-   **Dashboard**: An overview of processing activities, active agreements, and security status.
-   **Data Processing Agreements (DPAs)**: View and manage all legal DPAs with Data Fiduciaries.
-   **Processing Audit Logs**: Access immutable, time-stamped logs of all data processing activities for security and compliance audits.
-   **Security & Compliance**: An overview of the processor's security posture, including encryption standards, access control policies, and compliance certifications.
-   **Settings**: Manage the processor's organizational profile and notification preferences.

---

## Technical Stack

-   **Framework**: Next.js with React (App Router)
-   **Styling**: Tailwind CSS with shadcn/ui components
-   **AI Integration**: Google's Genkit for orchestrating AI flows
-   **Authentication**: Simulated client-side authentication context
-   **Data**: Simulated data services to mimic a backend database

## Prompt to Recreate This App

```text
Create a comprehensive, multi-tenant Next.js application called "Stacia TrustFlow" that serves as an AI-powered data privacy and consent management platform.

The application must have four distinct user roles, each with its own dedicated portal:
1.  **Platform Admin (`/admin`)**: A global dashboard to manage the entire platform.
2.  **Data Fiduciary (`/dashboard`)**: A business-facing portal for companies to manage their compliance.
3.  **Data Principal (`/portal`)**: An end-user portal for individuals to manage their own data.
4.  **Data Processor (`/processor`)**: A portal for entities that process data on behalf of others.

**Core Requirements:**
- **Authentication**: Implement a client-side authentication system to simulate login/signup and manage user state (name, email, role, avatar). Create a login page that redirects to the correct portal based on the selected role.
- **Layout**: Create a single, unified `DashboardLayout` component that adapts its navigation links based on the logged-in user's role. Use a modern, auto-hiding navigation dock at the bottom of the screen.
- **Styling**: Use Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui components. Create a professional, clean, and responsive user interface.

**Detailed Feature Implementation for Each Role:**

**1. Admin Portal (`/admin`):**
   - **Dashboard**: High-level stats (total businesses, users, etc.) and a system status component.
   - **Business Management**: A page to list all businesses. Include a sub-page to view business details and a functional "Onboard New Business" form that uses an AI flow (`transcribeAndParseOnboarding`) to parse details from an uploaded audio file.
   - **Analytics**: A page with charts for MRR and plan distribution.
   - **RBAC**: A page to manage role-based permissions with checkboxes.
   - **Support**: A page to list and manage support tickets in a dialog.

**2. Business (Fiduciary) Portal (`/dashboard`):**
   - **AI Tools**:
     - `AI App Analyzer`: A page that takes codebase text, uses an AI flow (`analyzeAppCode`) to find data fields needing consent, and generates pop-up code and legal policies.
     - `Legal Document Generator`: A page that uses an AI flow (`generateLegalDocuments`) to create legal docs.
     - `DPIA Generator`: A page that uses an AI flow (`conductDpia`) to generate a Data Protection Impact Assessment report.
   - **Compliance Vault**: A new page at `/dashboard/vault` to display a history of saved AI analyses. Saved analyses should be viewable in a dialog.
   - **Customer Management**: A page to list customers, with functioning dialogs for viewing a customer's profile, editing their consents, and confirming their deletion.
   - **DSR Fulfillment & Audit Logs**: Pages to list and manage data subject requests and view audit logs.

**3. Principal (User) Portal (`/portal`):**
   - **Dashboard**: Quick-action cards linking to all features.
   - **Universal Consent Passport**: A page for managing global consent settings. Include an AI negotiator feature (`negotiateConsent` flow) that suggests optimal settings based on a user's goal (e.g., "maximize privacy").
   - **Preferences & Requests**: Pages for managing service-specific consents and submitting/viewing data subject requests.
   - **Grievance, Gamification, Knowledge Bank**: Create pages for filing grievances, a gamified privacy checklist/leaderboard, and a resource center with articles.

**4. Processor Portal (`/processor`):**
   - **Dashboard, Agreements, Logs, Security**: Create pages to show an overview, a list of Data Processing Agreements (DPAs), audit logs, and security posture details.

**Backend Simulation:**
- All data should be served from mock data files (e.g., `src/services/data.ts`). Do not use a real database.
- Implement all necessary Genkit AI flows (e.g., for DPIA, app analysis, onboarding) in the `/src/ai/flows/` directory. Ensure they accept the correct inputs and produce structured Zod schema outputs.
```