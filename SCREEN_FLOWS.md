# OpsDesk --- Screen Flows and Navigation

## Employee flow

``` mermaid
flowchart TD
    A[Login] --> B[Employee Home]
    B --> C[Create Ticket]
    B --> D[My Tickets]
    C --> E[Ticket Form]
    E --> F[Review and Submit]
    F --> G[Confirmation with Ticket ID]
    G --> H[Ticket Detail]
    D --> H
    H --> I[Add Comment / Attachment]
    H --> J[Track Status and Timeline]
    H --> K[Confirm Resolution / Reopen]
```

## Operations Manager flow

``` mermaid
flowchart TD
    A[Manager Login] --> B[Operations Dashboard]
    B --> C[New / Unassigned Queue]
    B --> D[At-risk / Overdue Queue]
    B --> E[Team Workload]
    C --> F[Ticket Detail]
    D --> F
    E --> G[Team Queue]
    F --> H[Confirm Category and Priority]
    H --> I[Assign Team and Agent]
    I --> J[Add Internal Note or Request Info]
    J --> K[Monitor Progress]
    K --> L[Review Resolution]
    L --> M[Close / Reopen / Escalate]
```

## Suggested navigation

### Employee

-   Home
-   Create Ticket
-   My Tickets
-   Notifications
-   Help / Knowledge Base (future)
-   Profile

### Agent / Team Lead

-   Team Queue
-   Assigned to Me
-   Waiting for Employee
-   SLA At Risk
-   Resolved
-   Reports (team lead)

### Operations Manager

-   Overview
-   All Tickets
-   Triage Queue
-   Escalations
-   Teams
-   Reports
-   Configuration (permission-limited)

## Ticket form UX

Keep the initial form approachable: - **Title:** What is the issue? -
**Description:** What happened, where, and what were you trying to do? -
**Category:** IT, Facilities, HR, Finance, Operations, Other. -
**Team:** Suggested from category; employee may select if policy
permits. - **Impact:** Just me / a few people / a whole team or business
process. - **Urgency:** Can it wait, or is work blocked? - **Location:**
Optional or required for location-based teams. - **Attachment:**
Screenshot or document; show file limits and privacy guidance.

System derives a suggested priority from impact and urgency. The
manager/triage owner can adjust it with a reason.

## Empty, error, and loading states

Design the following states as part of the product, not as
afterthoughts: - No tickets yet. - No search results. - Ticket submitted
successfully. - Upload in progress / upload failed. - Network or server
error with retry. - Permission denied. - Session expired. - SLA at
risk. - Ticket waiting for employee. - Resolved and awaiting
confirmation.
