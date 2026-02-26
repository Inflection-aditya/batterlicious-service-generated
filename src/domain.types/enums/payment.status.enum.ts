
export enum PaymentStatus {
        Pending = 'pending',
    Paid = 'paid',
    Failed = 'failed',
    Refunded = 'refunded',

}

export const PaymentStatusList: PaymentStatus[] = [
    PaymentStatus.Pending,
    PaymentStatus.Paid,
    PaymentStatus.Failed,
    PaymentStatus.Refunded,
];
