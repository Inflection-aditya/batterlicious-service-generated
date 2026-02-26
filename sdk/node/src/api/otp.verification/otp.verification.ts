
import { OtpVerificationCreateModel, OtpVerificationUpdateModel, OtpVerificationSearchParams, ApiResponse } from './otp.verification.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class OtpVerification {
    constructor(private apiClient: APIClient) {}

    private validateDataclass<T extends object>(data: Record<string, any>, DataClass: new () => T): T 
    {
        const instance = plainToInstance(DataClass, data as Partial<T>); 
        const errors = validateSync(instance);
        if (errors.length > 0) {
            throw new Error(`Validation failed: ${JSON.stringify(errors)}`);
        }
        return instance;
    }

    public async create(data: Record<string, any>): Promise<ApiResponse<OtpVerificationCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, OtpVerificationCreateModel);
        return this.apiClient.makeRequest<ApiResponse<OtpVerificationCreateModel>>('POST', 'otp_verifications', validatedData);
    }

    public async getById(otp_verifications_Id: string): Promise<ApiResponse<OtpVerificationCreateModel>> 
    {
        if (typeof otp_verifications_Id !== 'string') {
            throw new TypeError(`Expected 'otp_verifications_Id' to be a string, got ${typeof otp_verifications_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<OtpVerificationCreateModel>>('GET', `otp_verifications/${ otp_verifications_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<OtpVerificationCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, OtpVerificationSearchParams);
        return this.apiClient.makeRequest<ApiResponse<OtpVerificationCreateModel[]>>('GET', `otp_verifications/search`, validatedData);
    }

    public async update(otp_verifications_Id: string, data: Record<string, any>): Promise<ApiResponse<OtpVerificationCreateModel>> 
    {
        if (typeof otp_verifications_Id !== 'string') {
            throw new TypeError(`Expected 'otp_verifications_Id' to be a string, got ${typeof otp_verifications_Id}.`);
        }
        const validatedData = this.validateDataclass(data, OtpVerificationUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<OtpVerificationCreateModel>>('PUT', `otp_verifications/${ otp_verifications_Id }`, validatedData);
    }

    public async delete(otp_verifications_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof otp_verifications_Id !== 'string') {
            throw new TypeError(`Expected 'otp_verifications_Id' to be a string, got ${typeof otp_verifications_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `otp_verifications/${ otp_verifications_Id }`);
    }

    public async otpVerificationOperations(): Promise<void> 
    {
        try {
            const otpVerificationCreateData = {
            "Phone": faker.phone.number(),
            "Otp": faker.string.alphanumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.datatype.boolean(),
            "Attempts": faker.number.int({ max: 9999 }),
            "ExpiresAt": faker.date.recent().toISOString(),
            "VerifiedAt": faker.date.recent().toISOString(),

            };

            const otpVerificationCreate = await this.create(otpVerificationCreateData);
            console.log('Create:', JSON.stringify(otpVerificationCreate.Data, null, 2));

            const otp_verifications_Id = otpVerificationCreate.Data?.id; 
            if (!otp_verifications_Id) throw new Error('OtpVerification ID not returned.');

            const otpVerificationGetById = await this.getById(otp_verifications_Id);
            console.log('GetById:', JSON.stringify(otpVerificationGetById.Data, null, 2));

            const otpVerificationSearchData = {
            "Phone": faker.phone.number(),
            "Otp": faker.string.alphanumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.datatype.boolean(),
            "Attempts": faker.number.int({ max: 9999 }),
            "ExpiresAt": faker.date.recent().toISOString(),
            "VerifiedAt": faker.date.recent().toISOString(),

            };
            console.log('Search Params:', otpVerificationSearchData);

            const otpVerificationSearch = await this.search(otpVerificationSearchData);
            console.log('Search:', JSON.stringify(otpVerificationSearch.Data, null, 2));

            const otpVerificationUpdateData = {
            "Phone": faker.phone.number(),
            "Otp": faker.string.alphanumeric(6),
            "Purpose": "Registration",
            "IsVerified": faker.datatype.boolean(),
            "Attempts": faker.number.int({ max: 9999 }),
            "ExpiresAt": faker.date.recent().toISOString(),
            "VerifiedAt": faker.date.recent().toISOString(),

            };

            const otpVerificationUpdate = await this.update(otp_verifications_Id, otpVerificationUpdateData);
            console.log('Update:', JSON.stringify(otpVerificationUpdate.Data, null, 2));

            const otpVerificationDelete = await this.delete(otp_verifications_Id);
            console.log('Delete:', JSON.stringify(otpVerificationDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during otp_verifications operations:', error);
        }
    }
}
