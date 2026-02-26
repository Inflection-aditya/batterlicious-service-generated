
export enum OrderStatus {
        Pending = 'Pending',
    Confirmed = 'Confirmed',
    Preparing = 'Preparing',
    Delivered = 'Delivered',
    Cancelled = 'Cancelled',
    Packed = 'Packed',
    Shipped = 'Shipped',
    OutForDelivery = 'Outfordelivery',
    Returned = 'Returned',

}

export const OrderStatusList: OrderStatus[] = [
    OrderStatus.Pending,
    OrderStatus.Confirmed,
    OrderStatus.Preparing,
    OrderStatus.Delivered,
    OrderStatus.Cancelled,
    OrderStatus.Packed,
    OrderStatus.Shipped,
    OrderStatus.OutForDelivery,
    OrderStatus.Returned,
];
