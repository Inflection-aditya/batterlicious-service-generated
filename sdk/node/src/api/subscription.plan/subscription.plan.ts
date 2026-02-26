
import { SubscriptionPlanCreateModel, SubscriptionPlanUpdateModel, SubscriptionPlanSearchParams, ApiResponse } from './subscription.plan.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class SubscriptionPlan {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<SubscriptionPlanCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, SubscriptionPlanCreateModel);
        return this.apiClient.makeRequest<ApiResponse<SubscriptionPlanCreateModel>>('POST', 'subscription_plans', validatedData);
    }

    public async getById(subscription_plans_Id: string): Promise<ApiResponse<SubscriptionPlanCreateModel>> 
    {
        if (typeof subscription_plans_Id !== 'string') {
            throw new TypeError(`Expected 'subscription_plans_Id' to be a string, got ${typeof subscription_plans_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<SubscriptionPlanCreateModel>>('GET', `subscription_plans/${ subscription_plans_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<SubscriptionPlanCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, SubscriptionPlanSearchParams);
        return this.apiClient.makeRequest<ApiResponse<SubscriptionPlanCreateModel[]>>('GET', `subscription_plans/search`, validatedData);
    }

    public async update(subscription_plans_Id: string, data: Record<string, any>): Promise<ApiResponse<SubscriptionPlanCreateModel>> 
    {
        if (typeof subscription_plans_Id !== 'string') {
            throw new TypeError(`Expected 'subscription_plans_Id' to be a string, got ${typeof subscription_plans_Id}.`);
        }
        const validatedData = this.validateDataclass(data, SubscriptionPlanUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<SubscriptionPlanCreateModel>>('PUT', `subscription_plans/${ subscription_plans_Id }`, validatedData);
    }

    public async delete(subscription_plans_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof subscription_plans_Id !== 'string') {
            throw new TypeError(`Expected 'subscription_plans_Id' to be a string, got ${typeof subscription_plans_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `subscription_plans/${ subscription_plans_Id }`);
    }

    public async subscriptionPlanOperations(): Promise<void> 
    {
        try {
            const subscriptionPlanCreateData = {
            "PlanName": faker.person.fullName(),
            "Description": faker.lorem.words(3),
            "Duration": faker.number.int({ max: 9999 }),
            "PricePerDay": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),

            };

            const subscriptionPlanCreate = await this.create(subscriptionPlanCreateData);
            console.log('Create:', JSON.stringify(subscriptionPlanCreate.Data, null, 2));

            const subscription_plans_Id = subscriptionPlanCreate.Data?.id; 
            if (!subscription_plans_Id) throw new Error('SubscriptionPlan ID not returned.');

            const subscriptionPlanGetById = await this.getById(subscription_plans_Id);
            console.log('GetById:', JSON.stringify(subscriptionPlanGetById.Data, null, 2));

            const subscriptionPlanSearchData = {
            "PlanName": faker.person.fullName(),
            "Description": faker.lorem.words(3),
            "Duration": faker.number.int({ max: 9999 }),
            "PricePerDay": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),

            };
            console.log('Search Params:', subscriptionPlanSearchData);

            const subscriptionPlanSearch = await this.search(subscriptionPlanSearchData);
            console.log('Search:', JSON.stringify(subscriptionPlanSearch.Data, null, 2));

            const subscriptionPlanUpdateData = {
            "PlanName": faker.person.fullName(),
            "Description": faker.lorem.words(3),
            "Duration": faker.number.int({ max: 9999 }),
            "PricePerDay": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),

            };

            const subscriptionPlanUpdate = await this.update(subscription_plans_Id, subscriptionPlanUpdateData);
            console.log('Update:', JSON.stringify(subscriptionPlanUpdate.Data, null, 2));

            const subscriptionPlanDelete = await this.delete(subscription_plans_Id);
            console.log('Delete:', JSON.stringify(subscriptionPlanDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during subscription_plans operations:', error);
        }
    }
}
