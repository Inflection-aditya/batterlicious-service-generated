
import { IsString, IsNumber, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class UserWalletsCreateModel {
    @IsOptional()
    @IsUUID()
    id?: string;  
    @IsString()
    UserId: string;
    @IsNumber()
    Balance: number;

}

export class UserWalletsUpdateModel {
    @IsOptional()
    @IsString()
    UserId?: string;
    @IsOptional()
    @IsNumber()
    Balance?: number;

}

export class UserWalletsSearchParams {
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
