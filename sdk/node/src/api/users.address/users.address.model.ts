
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class UsersAddressCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsString()
    AddressType: string;
    @IsString()
    AddressLine1: string;
    @IsString()
    City: string;
    @IsString()
    PostalCode: string;
    @IsString()
    IsDefault: boolean;
    @IsString()
    AddressLine2: string;
    @IsString()
    State: string;

}

export class UsersAddressUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsString()
    AddressType?: string;
    @IsOptional()
    @IsString()
    AddressLine1?: string;
    @IsOptional()
    @IsString()
    City?: string;
    @IsOptional()
    @IsString()
    PostalCode?: string;
    @IsOptional()
    @IsString()
    IsDefault?: boolean;
    @IsOptional()
    @IsString()
    AddressLine2?: string;
    @IsOptional()
    @IsString()
    State?: string;

}

export class UsersAddressSearchParams {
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
