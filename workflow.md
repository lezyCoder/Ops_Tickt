OpsDesk --- Workflow and State Rules
Ticket lifecycle state diagram
stateDiagram-v2
    [*] --> New: Employee submits
    New --> Triaged: Triage reviews
    Triaged --> Assigned: Team / agent assigned
    Assigned --> InProgress: Work starts
    InProgress --> WaitingForEmployee: More details required
    WaitingForEmployee --> InProgress: Employee responds
    InProgress --> WaitingForThirdParty: External dependency
    WaitingForThirdParty --> InProgress: Dependency cleared
    InProgress --> Resolved: Fix / workaround documented
    Resolved --> Closed: Employee confirms or auto-close policy
    Resolved --> Reopened: Issue persists
    Closed --> Reopened: Authorized reopen within policy
    New --> Cancelled: Duplicate / withdrawn / invalid
    Triaged --> Cancelled: Duplicate / withdrawn / invalid
    Assigned --> Cancelled: Duplicate / withdrawn / invalid
    Reopened --> InProgress: Work resumes
Permission matrix
Action                            Employee       Agent   Team Lead   Ops Manager          Admin
Create ticket                          Yes         Yes         Yes           Yes            Yes View own ticket                        Yes         Yes         Yes           Yes            Yes View team queue                       No*         Yes         Yes           Yes   Configurable Assign ticket                           No   Limited*         Yes           Yes            Yes Change priority               Request only   Limited*         Yes           Yes            Yes Resolve ticket                          No         Yes         Yes           Yes            Yes Close own resolved ticket              Yes         Yes         Yes           Yes            Yes Reopen                        Own ticket*         Yes         Yes           Yes            Yes Manage teams/categories                 No          No          No       Limited            Yes Manage roles                            No          No          No            No            Yes
* Configure these permissions according to company policy and least-privilege principles.
Assignment rules
A ticket is created with a requested team/category.
Routing rules may recommend the destination team.
The triage owner confirms category, priority, and team.
A team lead or authorized manager assigns an agent.
The assigned agent becomes accountable for the next update.
Reassignment requires a reason and is recorded in the activity log.
If no team is selected or routing is uncertain, send it to Operations Triage.
Escalation flow
flowchart TD
    A[Ticket active] --> B{SLA status}
    B -->|Within target| C[Continue normal work]
    B -->|At risk| D[Notify assignee and team lead]
    D --> E{Progress before deadline?}
    E -->|Yes| C
    E -->|No| F[Mark SLA breached]
    F --> G[Notify Operations Manager]
    G --> H[Manager reviews blocker and ownership]
    H --> I[Reassign / increase priority / escalate]
    I --> J[Continue work and record action]
Activity timeline events
Record at least: - Ticket created. - Category/team changed. - Priority changed. - Assignee added or changed. - Status changed. - Comment added. - Attachment uploaded or removed. - SLA warning/breach. - Escalation. - Resolution entered. - Ticket closed, cancelled, or reopened.
Each event should include actor, timestamp, event type, and relevant before/after values. Never allow ordinary users to edit or delete audit events.