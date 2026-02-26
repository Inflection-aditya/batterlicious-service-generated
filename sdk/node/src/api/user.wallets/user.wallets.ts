
import { UserWalletsCreateModel, UserWalletsUpdateModel, UserWalletsSearchParams, ApiResponse } from './user.wallets.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class UserWallets {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<UserWalletsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, UserWalletsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<UserWalletsCreateModel>>('POST', 'user_wallets', validatedData);
    }

    public async getById(user_wallets_Id: string): Promise<ApiResponse<UserWalletsCreateModel>> 
    {
        if (typeof user_wallets_Id !== 'string') {
            throw new TypeError(`Expected 'user_wallets_Id' to be a string, got ${typeof user_wallets_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<UserWalletsCreateModel>>('GET', `user_wallets/${ user_wallets_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<UserWalletsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, UserWalletsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<UserWalletsCreateModel[]>>('GET', `user_wallets/search`, validatedData);
    }

    public async update(user_wallets_Id: string, data: Record<string, any>): Promise<ApiResponse<UserWalletsCreateModel>> 
    {
        if (typeof user_wallets_Id !== 'string') {
            throw new TypeError(`Expected 'user_wallets_Id' to be a string, got ${typeof user_wallets_Id}.`);
        }
        const validatedData = this.validateDataclass(data, UserWalletsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<UserWalletsCreateModel>>('PUT', `user_wallets/${ user_wallets_Id }`, validatedData);
    }

    public async delete(user_wallets_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof user_wallets_Id !== 'string') {
            throw new TypeError(`Expected 'user_wallets_Id' to be a string, got ${typeof user_wallets_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `user_wallets/${ user_wallets_Id }`);
    }

    public async userWalletsOperations(): Promise<void> 
    {
        try {
            const userWalletsCreateData = {
            "UserId": "{{USER_ID}}",
            "Balance": faker.number.float({ min: 1, max: 100 }),

            };

            const userWalletsCreate = await this.create(userWalletsCreateData);
            console.log('Create:', JSON.stringify(userWalletsCreate.Data, null, 2));

            const user_wallets_Id = userWalletsCreate.Data?.id; 
            if (!user_wallets_Id) throw new Error('UserWallets ID not returned.');

            const userWalletsGetById = await this.getById(user_wallets_Id);
            console.log('GetById:', JSON.stringify(userWalletsGetById.Data, null, 2));

            const userWalletsSearchData = {
            "UserId": "{{USER_ID}}",
            "Balance": faker.number.float({ min: 1, max: 100 }),

            };
            console.log('Search Params:', userWalletsSearchData);

            const userWalletsSearch = await this.search(userWalletsSearchData);
            console.log('Search:', JSON.stringify(userWalletsSearch.Data, null, 2));

            const userWalletsUpdateData = {
            "UserId": "{{USER_ID}}",
            "Balance": faker.number.float({ min: 1, max: 100 }),

            };

            const userWalletsUpdate = await this.update(user_wallets_Id, userWalletsUpdateData);
            console.log('Update:', JSON.stringify(userWalletsUpdate.Data, null, 2));

            const userWalletsDelete = await this.delete(user_wallets_Id);
            console.log('Delete:', JSON.stringify(userWalletsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during user_wallets operations:', error);
        }
    }
}
