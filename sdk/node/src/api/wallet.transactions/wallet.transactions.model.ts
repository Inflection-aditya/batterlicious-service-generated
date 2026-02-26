
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class WalletTransactionsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    TransactionType: string;
    @IsNumber()
    Amount: number;
    @IsString()
    Description: string;
    @IsString()
    ReferenceOrderId: string;
    @IsString()
    PaymentMethod: string;
    @IsString()
    TransactionStatus: string;

}

export class WalletTransactionsUpdateModel {
    @IsOptional()
    @IsString()
    TransactionType?: string;
    @IsOptional()
    @IsNumber()
    Amount?: number;
    @IsOptional()
    @IsString()
    Description?: string;
    @IsOptional()
    @IsString()
    ReferenceOrderId?: string;
    @IsOptional()
    @IsString()
    PaymentMethod?: string;
    @IsOptional()
    @IsString()
    TransactionStatus?: string;

}

export class WalletTransactionsSearchParams {
    @IsString()
    name: string;
}

export class ApiResponse<T> {
    Data: T;

    @IsOptional()
    @IsString()
    Message?: string;

    @IsOptional()
    @IsBoolean()
    Success?: boolean;
}
