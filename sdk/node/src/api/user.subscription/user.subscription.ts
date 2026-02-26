
import { UserSubscriptionCreateModel, UserSubscriptionUpdateModel, UserSubscriptionSearchParams, ApiResponse } from './user.subscription.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class UserSubscription {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<UserSubscriptionCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, UserSubscriptionCreateModel);
        return this.apiClient.makeRequest<ApiResponse<UserSubscriptionCreateModel>>('POST', 'user_subscriptions', validatedData);
    }

    public async getById(user_subscriptions_Id: string): Promise<ApiResponse<UserSubscriptionCreateModel>> 
    {
        if (typeof user_subscriptions_Id !== 'string') {
            throw new TypeError(`Expected 'user_subscriptions_Id' to be a string, got ${typeof user_subscriptions_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<UserSubscriptionCreateModel>>('GET', `user_subscriptions/${ user_subscriptions_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<UserSubscriptionCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, UserSubscriptionSearchParams);
        return this.apiClient.makeRequest<ApiResponse<UserSubscriptionCreateModel[]>>('GET', `user_subscriptions/search`, validatedData);
    }

    public async update(user_subscriptions_Id: string, data: Record<string, any>): Promise<ApiResponse<UserSubscriptionCreateModel>> 
    {
        if (typeof user_subscriptions_Id !== 'string') {
            throw new TypeError(`Expected 'user_subscriptions_Id' to be a string, got ${typeof user_subscriptions_Id}.`);
        }
        const validatedData = this.validateDataclass(data, UserSubscriptionUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<UserSubscriptionCreateModel>>('PUT', `user_subscriptions/${ user_subscriptions_Id }`, validatedData);
    }

    public async delete(user_subscriptions_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof user_subscriptions_Id !== 'string') {
            throw new TypeError(`Expected 'user_subscriptions_Id' to be a string, got ${typeof user_subscriptions_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `user_subscriptions/${ user_subscriptions_Id }`);
    }

    public async userSubscriptionOperations(): Promise<void> 
    {
        try {
            const userSubscriptionCreateData = {
            "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.date.recent().toISOString(),
            "Status": "cancelled",
            "StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
            "EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
            "SubscriptionName": faker.person.fullName(),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),

            };

            const userSubscriptionCreate = await this.create(userSubscriptionCreateData);
            console.log('Create:', JSON.stringify(userSubscriptionCreate.Data, null, 2));

            const user_subscriptions_Id = userSubscriptionCreate.Data?.id; 
            if (!user_subscriptions_Id) throw new Error('UserSubscription ID not returned.');

            const userSubscriptionGetById = await this.getById(user_subscriptions_Id);
            console.log('GetById:', JSON.stringify(userSubscriptionGetById.Data, null, 2));

            const userSubscriptionSearchData = {
            "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.date.recent().toISOString(),
            "Status": "cancelled",
            "StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
            "EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
            "SubscriptionName": faker.person.fullName(),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),

            };
            console.log('Search Params:', userSubscriptionSearchData);

            const userSubscriptionSearch = await this.search(userSubscriptionSearchData);
            console.log('Search:', JSON.stringify(userSubscriptionSearch.Data, null, 2));

            const userSubscriptionUpdateData = {
            "UserId": "{{USER_ID}}",
            "DeliveryTime": faker.date.recent().toISOString(),
            "Status": "cancelled",
            "StartDate": faker.date.soon({ days: 10 }).toISOString().split('T')[0],
            "EndDate": faker.date.soon({ days: 30 }).toISOString().split('T')[0],
            "SubscriptionName": faker.person.fullName(),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),

            };

            const userSubscriptionUpdate = await this.update(user_subscriptions_Id, userSubscriptionUpdateData);
            console.log('Update:', JSON.stringify(userSubscriptionUpdate.Data, null, 2));

            const userSubscriptionDelete = await this.delete(user_subscriptions_Id);
            console.log('Delete:', JSON.stringify(userSubscriptionDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during user_subscriptions operations:', error);
        }
    }
}
