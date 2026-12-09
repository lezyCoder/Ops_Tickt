export type EmployeeComment = { author: string; body: string; createdAt: string };

export type EmployeeTicket = {
  id: string;
  title: string;
  description: string;
  category: string;
  impact: string;
  urgency: string;
  location: string;
  status: 'Submitted' | 'In progress' | 'Waiting for you' | 'Resolved';
  createdAt: string;
  comments: EmployeeComment[];
};

const storageKey = 'opsdesk-employee-tickets';
let cachedRaw: string | null = null;
let cachedTickets: EmployeeTicket[] | null = null;

export const starterTickets: EmployeeTicket[] = [
  {
    id: 'OPS-1042', title: 'Meeting room display not working', description: 'The display in Cedar 2 does not show the laptop input. I have a customer presentation this afternoon.', category: 'IT Support', impact: 'A few people', urgency: 'Work is blocked', location: 'Cedar 2 · Floor 4', status: 'In progress', createdAt: 'Today, 9:18 AM',
    comments: [{ author: 'IT Support', body: 'We are checking the room connection and will update you shortly.', createdAt: 'Today, 9:42 AM' }],
  },
  {
    id: 'OPS-1038', title: 'Request access to design workspace', description: 'Please add me to the product design workspace for the Q4 project.', category: 'IT Support', impact: 'Just me', urgency: 'Can wait', location: '', status: 'Waiting for you', createdAt: 'Yesterday, 2:36 PM',
    comments: [{ author: 'IT Support', body: 'Please share your manager’s approval so we can complete the access request.', createdAt: 'Today, 8:10 AM' }],
  },
  {
    id: 'OPS-1021', title: 'Desk chair needs repair', description: 'The height adjustment on my chair is not holding.', category: 'Facilities', impact: 'Just me', urgency: 'Can wait', location: 'West wing · Desk 4B', status: 'Resolved', createdAt: 'Monday, 11:05 AM',
    comments: [{ author: 'Facilities', body: 'The chair has been repaired. Please confirm it is working for you.', createdAt: 'Tuesday, 3:25 PM' }],
  },
];

export function readTickets(): EmployeeTicket[] {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === cachedRaw && cachedTickets) return cachedTickets;
    cachedRaw = saved;
    cachedTickets = saved ? JSON.parse(saved) as EmployeeTicket[] : starterTickets;
    return cachedTickets;
  } catch {
    return starterTickets;
  }
}

export function writeTickets(tickets: EmployeeTicket[]) {
  const serialized = JSON.stringify(tickets);
  localStorage.setItem(storageKey, serialized);
  cachedRaw = serialized;
  cachedTickets = tickets;
  window.dispatchEvent(new Event('opsdesk-tickets-changed'));
}

export function subscribeToTickets(onChange: () => void) {
  window.addEventListener('opsdesk-tickets-changed', onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener('opsdesk-tickets-changed', onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function saveTicket(ticket: EmployeeTicket) {
  const tickets = readTickets();
  writeTickets([ticket, ...tickets.filter((item) => item.id !== ticket.id)]);
}

export function formatTicketDate(date: Date) {
  return `Today, ${date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
}
