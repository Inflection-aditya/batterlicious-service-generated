
export enum TicketStatus {
        Open = 'open',
    InProgress = 'inprogress',
    Resolved = 'resolved',
    Closed = 'closed',

}

export const TicketStatusList: TicketStatus[] = [
    TicketStatus.Open,
    TicketStatus.InProgress,
    TicketStatus.Resolved,
    TicketStatus.Closed,
];
