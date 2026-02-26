
import { OrderHistoryCreateModel, OrderHistoryUpdateModel, OrderHistorySearchParams, ApiResponse } from './order.history.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class OrderHistory {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<OrderHistoryCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, OrderHistoryCreateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderHistoryCreateModel>>('POST', 'order_histories', validatedData);
    }

    public async getById(order_histories_Id: string): Promise<ApiResponse<OrderHistoryCreateModel>> 
    {
        if (typeof order_histories_Id !== 'string') {
            throw new TypeError(`Expected 'order_histories_Id' to be a string, got ${typeof order_histories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<OrderHistoryCreateModel>>('GET', `order_histories/${ order_histories_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<OrderHistoryCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, OrderHistorySearchParams);
        return this.apiClient.makeRequest<ApiResponse<OrderHistoryCreateModel[]>>('GET', `order_histories/search`, validatedData);
    }

    public async update(order_histories_Id: string, data: Record<string, any>): Promise<ApiResponse<OrderHistoryCreateModel>> 
    {
        if (typeof order_histories_Id !== 'string') {
            throw new TypeError(`Expected 'order_histories_Id' to be a string, got ${typeof order_histories_Id}.`);
        }
        const validatedData = this.validateDataclass(data, OrderHistoryUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderHistoryCreateModel>>('PUT', `order_histories/${ order_histories_Id }`, validatedData);
    }

    public async delete(order_histories_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof order_histories_Id !== 'string') {
            throw new TypeError(`Expected 'order_histories_Id' to be a string, got ${typeof order_histories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `order_histories/${ order_histories_Id }`);
    }

    public async orderHistoryOperations(): Promise<void> 
    {
        try {
            const orderHistoryCreateData = {
            "Status": faker.lorem.sentence(3),
            "PreviousStatus": faker.lorem.sentence(3),
            "StatusNote": faker.lorem.sentence(3),
            "UpdatedBy": faker.lorem.sentence(3),

            };

            const orderHistoryCreate = await this.create(orderHistoryCreateData);
            console.log('Create:', JSON.stringify(orderHistoryCreate.Data, null, 2));

            const order_histories_Id = orderHistoryCreate.Data?.id; 
            if (!order_histories_Id) throw new Error('OrderHistory ID not returned.');

            const orderHistoryGetById = await this.getById(order_histories_Id);
            console.log('GetById:', JSON.stringify(orderHistoryGetById.Data, null, 2));

            const orderHistorySearchData = {
            "Status": faker.lorem.sentence(3),
            "PreviousStatus": faker.lorem.sentence(3),
            "StatusNote": faker.lorem.sentence(3),
            "UpdatedBy": faker.lorem.sentence(3),

            };
            console.log('Search Params:', orderHistorySearchData);

            const orderHistorySearch = await this.search(orderHistorySearchData);
            console.log('Search:', JSON.stringify(orderHistorySearch.Data, null, 2));

            const orderHistoryUpdateData = {
            "Status": faker.lorem.sentence(3),
            "PreviousStatus": faker.lorem.sentence(3),
            "StatusNote": faker.lorem.sentence(3),
            "UpdatedBy": faker.lorem.sentence(3),

            };

            const orderHistoryUpdate = await this.update(order_histories_Id, orderHistoryUpdateData);
            console.log('Update:', JSON.stringify(orderHistoryUpdate.Data, null, 2));

            const orderHistoryDelete = await this.delete(order_histories_Id);
            console.log('Delete:', JSON.stringify(orderHistoryDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during order_histories operations:', error);
        }
    }
}
