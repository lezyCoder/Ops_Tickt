# OpsDesk --- Astryx and Frontend Build Plan

## Purpose

Use Astryx to accelerate consistent UI construction and component
discovery. Treat it as a design-system/tooling aid, not as a substitute
for product decisions, backend validation, security, or testing.

## Suggested frontend stack

-   React + TypeScript
-   Existing project conventions and routing
-   Tailwind CSS
-   Astryx components where compatible with the project
-   React Hook Form + schema validation (if already approved in the
    project)
-   A chart library approved by the team
-   Framer Motion for restrained interaction polish

Do not introduce several overlapping UI libraries without a reason.
First check Astryx's current compatibility, component APIs,
accessibility behavior, and beta limitations.

## Build order

1.  Define color, typography, spacing, radius, and elevation tokens.
2.  Build app shell: sidebar, top bar, responsive navigation.
3.  Build reusable primitives: button, input, select, badge, dialog,
    table, tabs, tooltip.
4.  Build ticket components: priority badge, status badge, ticket row,
    activity item, assignee avatar.
5.  Build Employee Home and Create Ticket.
6.  Build Ticket Detail and comment timeline.
7.  Build Team Queue with filters and assignment controls.
8.  Build Operations Manager dashboard.
9.  Add loading, empty, error, success, and permission states.
10. Connect to API only after UI contracts and data shapes are agreed.

## Demo data

Use fictional records, e.g.: - OPS-1042 --- Meeting room display not
working --- Facilities --- High - OPS-1043 --- VPN access request --- IT
Support --- Normal - OPS-1044 --- Reimbursement status query --- Finance
--- Low

Clearly mark the demo as sample data. Do not include real employee
details or company incidents in a public portfolio.

## Manager demo checklist

-   [ ] Employee can create a ticket.
-   [ ] Ticket ID appears after submission.
-   [ ] Employee can view ticket status and history.
-   [ ] Manager sees new ticket in triage.
-   [ ] Manager can assign team and agent.
-   [ ] Agent can add an update and resolve.
-   [ ] Employee can confirm or reopen.
-   [ ] Priority and SLA indicators are understandable.
-   [ ] Responsive layout works on mobile and desktop.
-   [ ] Access controls are demonstrated or documented honestly.
-   [ ] Explain what is mocked and what is connected to a real backend.

## Important engineering distinction

A polished frontend prototype may use mock data, but do not claim that
it is production-ready unless authentication, server-side authorization,
persistence, file security, notifications, audit history, and
operational monitoring are implemented and tested.
