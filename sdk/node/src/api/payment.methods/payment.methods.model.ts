
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class PaymentMethodsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    MethodType: string;
    @IsString()
    MethodName: string;
    @IsString()
    IsDefualt: boolean;
    @IsString()
    IsActive: boolean;

}

export class PaymentMethodsUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    MethodType?: string;
    @IsOptional()
    @IsString()
    MethodName?: string;
    @IsOptional()
    @IsString()
    IsDefualt?: boolean;
    @IsOptional()
    @IsString()
    IsActive?: boolean;

}

export class PaymentMethodsSearchParams {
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
