
export enum NotificationType {
        OrderUpdate = 'order_update',
    Promotion = 'promotion',
    Subscription = 'subscription',
    General = 'general',

}

export const NotificationTypeList: NotificationType[] = [
    NotificationType.OrderUpdate,
    NotificationType.Promotion,
    NotificationType.Subscription,
    NotificationType.General,
];
