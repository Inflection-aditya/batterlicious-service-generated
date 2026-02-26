import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { OrderStatus } from './enums/order.status.enum';
import { PaymentMethod } from './enums/payment.method.enum';
import { PaymentStatus } from './enums/payment.status.enum';


export interface OrderCreateModel {
    UserId: uuid;
    OrderNumber: string;
    DeliveryAddressId: uuid;
    OrderStatus?: OrderStatus;
    PaymentMethod: PaymentMethod;
    DeliveryCharges: number;
    TotalAmount: number;
    PaymentStatus: PaymentStatus;
    TaxAmount: number;
    DiscountAmount: number;
    SubTotal: number;
    EstimateddeliveryTime: Date;
    ActualDeliveryTime: Date;
    CancellationReason: string;
VendorsId: uuid;
DeliveryPartnerId: uuid;
DiscountsId: uuid;
}

export interface OrderUpdateModel {
    UserId?: uuid;
    OrderNumber?: string;
    DeliveryAddressId?: uuid;
    OrderStatus?: OrderStatus;
    PaymentMethod?: PaymentMethod;
    DeliveryCharges?: number;
    TotalAmount?: number;
    PaymentStatus?: PaymentStatus;
    TaxAmount?: number;
    DiscountAmount?: number;
    SubTotal?: number;
    EstimateddeliveryTime?: Date;
    ActualDeliveryTime?: Date;
    CancellationReason?: string;
VendorsId?: uuid;
DeliveryPartnerId?: uuid;
DiscountsId?: uuid;
}

export interface OrderResponseDto {
    id: uuid;
    UserId: uuid;
    OrderNumber: string;
    DeliveryAddressId: uuid;
    OrderStatus?: OrderStatus;
    PaymentMethod: PaymentMethod;
    DeliveryCharges: number;
    TotalAmount: number;
    PaymentStatus: PaymentStatus;
    TaxAmount: number;
    DiscountAmount: number;
    SubTotal: number;
    EstimateddeliveryTime: Date;
    ActualDeliveryTime: Date;
    CancellationReason: string;
VendorsId: uuid;
DeliveryPartnerId: uuid;
DiscountsId: uuid;
}

export interface OrderSearchFilters extends BaseSearchFilters {
    UserId?: uuid;
    OrderNumber?: string;
    DeliveryAddressId?: uuid;
    OrderStatus?: OrderStatus;
    PaymentMethod?: PaymentMethod;
    DeliveryCharges?: number;
    TotalAmount?: number;
    PaymentStatus?: PaymentStatus;
    TaxAmount?: number;
    DiscountAmount?: number;
    SubTotal?: number;
    EstimateddeliveryTime?: Date;
    ActualDeliveryTime?: Date;
    CancellationReason?: string;
vendorsId?: uuid;
deliveryPartnerId?: uuid;
discountsId?: uuid;
}

export interface OrderSearchResults extends BaseSearchResults {
        Items: OrderResponseDto[];

}
