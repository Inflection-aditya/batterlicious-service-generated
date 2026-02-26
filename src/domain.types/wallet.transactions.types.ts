import { BaseSearchFilters, BaseSearchResults } from "./miscellaneous/base.search.types";
import { uuid } from "./miscellaneous/system.types";
import { TransactionType } from './enums/transaction.type.enum';
import { PaymentMethod } from './enums/payment.method.enum';
import { PaymentStatus } from './enums/payment.status.enum';


export interface WalletTransactionsCreateModel {
    TransactionType: TransactionType;
    Amount: number;
    Description: string;
    ReferenceOrderId: string;
    PaymentMethod: PaymentMethod;
    TransactionStatus: PaymentStatus;
UserWalletsId: uuid;
OrderId: uuid;
}

export interface WalletTransactionsUpdateModel {
    TransactionType?: TransactionType;
    Amount?: number;
    Description?: string;
    ReferenceOrderId?: string;
    PaymentMethod?: PaymentMethod;
    TransactionStatus?: PaymentStatus;
UserWalletsId?: uuid;
OrderId?: uuid;
}

export interface WalletTransactionsResponseDto {
    id: uuid;
    TransactionType: TransactionType;
    Amount: number;
    Description: string;
    ReferenceOrderId: string;
    PaymentMethod: PaymentMethod;
    TransactionStatus: PaymentStatus;
UserWalletsId: uuid;
OrderId: uuid;
}

export interface WalletTransactionsSearchFilters extends BaseSearchFilters {
    TransactionType?: TransactionType;
    Amount?: number;
    Description?: string;
    ReferenceOrderId?: string;
    PaymentMethod?: PaymentMethod;
    TransactionStatus?: PaymentStatus;
userWalletsId?: uuid;
orderId?: uuid;
}

export interface WalletTransactionsSearchResults extends BaseSearchResults {
        Items: WalletTransactionsResponseDto[];

}
