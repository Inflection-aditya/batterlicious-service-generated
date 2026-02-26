
import { OrderItemsCreateModel, OrderItemsUpdateModel, OrderItemsSearchParams, ApiResponse } from './order.items.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class OrderItems {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<OrderItemsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, OrderItemsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderItemsCreateModel>>('POST', 'order_items', validatedData);
    }

    public async getById(order_items_Id: string): Promise<ApiResponse<OrderItemsCreateModel>> 
    {
        if (typeof order_items_Id !== 'string') {
            throw new TypeError(`Expected 'order_items_Id' to be a string, got ${typeof order_items_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<OrderItemsCreateModel>>('GET', `order_items/${ order_items_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<OrderItemsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, OrderItemsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<OrderItemsCreateModel[]>>('GET', `order_items/search`, validatedData);
    }

    public async update(order_items_Id: string, data: Record<string, any>): Promise<ApiResponse<OrderItemsCreateModel>> 
    {
        if (typeof order_items_Id !== 'string') {
            throw new TypeError(`Expected 'order_items_Id' to be a string, got ${typeof order_items_Id}.`);
        }
        const validatedData = this.validateDataclass(data, OrderItemsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderItemsCreateModel>>('PUT', `order_items/${ order_items_Id }`, validatedData);
    }

    public async delete(order_items_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof order_items_Id !== 'string') {
            throw new TypeError(`Expected 'order_items_Id' to be a string, got ${typeof order_items_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `order_items/${ order_items_Id }`);
    }

    public async orderItemsOperations(): Promise<void> 
    {
        try {
            const orderItemsCreateData = {
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),
            "ItemName": faker.person.fullName(),

            };

            const orderItemsCreate = await this.create(orderItemsCreateData);
            console.log('Create:', JSON.stringify(orderItemsCreate.Data, null, 2));

            const order_items_Id = orderItemsCreate.Data?.id; 
            if (!order_items_Id) throw new Error('OrderItems ID not returned.');

            const orderItemsGetById = await this.getById(order_items_Id);
            console.log('GetById:', JSON.stringify(orderItemsGetById.Data, null, 2));

            const orderItemsSearchData = {
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),
            "ItemName": faker.person.fullName(),

            };
            console.log('Search Params:', orderItemsSearchData);

            const orderItemsSearch = await this.search(orderItemsSearchData);
            console.log('Search:', JSON.stringify(orderItemsSearch.Data, null, 2));

            const orderItemsUpdateData = {
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "TotalPrice": faker.number.float({ min: 1, max: 100 }),
            "ItemName": faker.person.fullName(),

            };

            const orderItemsUpdate = await this.update(order_items_Id, orderItemsUpdateData);
            console.log('Update:', JSON.stringify(orderItemsUpdate.Data, null, 2));

            const orderItemsDelete = await this.delete(order_items_Id);
            console.log('Delete:', JSON.stringify(orderItemsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during order_items operations:', error);
        }
    }
}
