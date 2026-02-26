
import { OrderCreateModel, OrderUpdateModel, OrderSearchParams, ApiResponse } from './order.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Order {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<OrderCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, OrderCreateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderCreateModel>>('POST', 'orders', validatedData);
    }

    public async getById(orders_Id: string): Promise<ApiResponse<OrderCreateModel>> 
    {
        if (typeof orders_Id !== 'string') {
            throw new TypeError(`Expected 'orders_Id' to be a string, got ${typeof orders_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<OrderCreateModel>>('GET', `orders/${ orders_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<OrderCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, OrderSearchParams);
        return this.apiClient.makeRequest<ApiResponse<OrderCreateModel[]>>('GET', `orders/search`, validatedData);
    }

    public async update(orders_Id: string, data: Record<string, any>): Promise<ApiResponse<OrderCreateModel>> 
    {
        if (typeof orders_Id !== 'string') {
            throw new TypeError(`Expected 'orders_Id' to be a string, got ${typeof orders_Id}.`);
        }
        const validatedData = this.validateDataclass(data, OrderUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderCreateModel>>('PUT', `orders/${ orders_Id }`, validatedData);
    }

    public async delete(orders_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof orders_Id !== 'string') {
            throw new TypeError(`Expected 'orders_Id' to be a string, got ${typeof orders_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `orders/${ orders_Id }`);
    }

    public async orderOperations(): Promise<void> 
    {
        try {
            const orderCreateData = {
            "UserId": "{{USER_ID}}",
            "OrderNumber": faker.lorem.sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Cancelled",
            "PaymentMethod": "card",
            "DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),
            "PaymentStatus": "failed",
            "TaxAmount": faker.number.float({ min: 1, max: 100 }),
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "SubTotal": faker.number.float({ min: 1, max: 100 }),
            "EstimateddeliveryTime": faker.date.recent().toISOString(),
            "ActualDeliveryTime": faker.date.recent().toISOString(),
            "CancellationReason": faker.lorem.sentence(3),

            };

            const orderCreate = await this.create(orderCreateData);
            console.log('Create:', JSON.stringify(orderCreate.Data, null, 2));

            const orders_Id = orderCreate.Data?.id; 
            if (!orders_Id) throw new Error('Order ID not returned.');

            const orderGetById = await this.getById(orders_Id);
            console.log('GetById:', JSON.stringify(orderGetById.Data, null, 2));

            const orderSearchData = {
            "UserId": "{{USER_ID}}",
            "OrderNumber": faker.lorem.sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Cancelled",
            "PaymentMethod": "card",
            "DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),
            "PaymentStatus": "failed",
            "TaxAmount": faker.number.float({ min: 1, max: 100 }),
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "SubTotal": faker.number.float({ min: 1, max: 100 }),
            "EstimateddeliveryTime": faker.date.recent().toISOString(),
            "ActualDeliveryTime": faker.date.recent().toISOString(),
            "CancellationReason": faker.lorem.sentence(3),

            };
            console.log('Search Params:', orderSearchData);

            const orderSearch = await this.search(orderSearchData);
            console.log('Search:', JSON.stringify(orderSearch.Data, null, 2));

            const orderUpdateData = {
            "UserId": "{{USER_ID}}",
            "OrderNumber": faker.lorem.sentence(3),
            "DeliveryAddressId": "{{DELIVERY_ADDRESS_ID}}",
            "OrderStatus": "Cancelled",
            "PaymentMethod": "card",
            "DeliveryCharges": faker.number.float({ min: 1, max: 100 }),
            "TotalAmount": faker.number.float({ min: 1, max: 100 }),
            "PaymentStatus": "failed",
            "TaxAmount": faker.number.float({ min: 1, max: 100 }),
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "SubTotal": faker.number.float({ min: 1, max: 100 }),
            "EstimateddeliveryTime": faker.date.recent().toISOString(),
            "ActualDeliveryTime": faker.date.recent().toISOString(),
            "CancellationReason": faker.lorem.sentence(3),

            };

            const orderUpdate = await this.update(orders_Id, orderUpdateData);
            console.log('Update:', JSON.stringify(orderUpdate.Data, null, 2));

            const orderDelete = await this.delete(orders_Id);
            console.log('Delete:', JSON.stringify(orderDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during orders operations:', error);
        }
    }
}
