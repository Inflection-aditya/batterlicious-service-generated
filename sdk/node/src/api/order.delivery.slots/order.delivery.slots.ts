
import { OrderDeliverySlotsCreateModel, OrderDeliverySlotsUpdateModel, OrderDeliverySlotsSearchParams, ApiResponse } from './order.delivery.slots.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class OrderDeliverySlots {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<OrderDeliverySlotsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, OrderDeliverySlotsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderDeliverySlotsCreateModel>>('POST', 'order_delivery_slots', validatedData);
    }

    public async getById(order_delivery_slots_Id: string): Promise<ApiResponse<OrderDeliverySlotsCreateModel>> 
    {
        if (typeof order_delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'order_delivery_slots_Id' to be a string, got ${typeof order_delivery_slots_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<OrderDeliverySlotsCreateModel>>('GET', `order_delivery_slots/${ order_delivery_slots_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<OrderDeliverySlotsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, OrderDeliverySlotsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<OrderDeliverySlotsCreateModel[]>>('GET', `order_delivery_slots/search`, validatedData);
    }

    public async update(order_delivery_slots_Id: string, data: Record<string, any>): Promise<ApiResponse<OrderDeliverySlotsCreateModel>> 
    {
        if (typeof order_delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'order_delivery_slots_Id' to be a string, got ${typeof order_delivery_slots_Id}.`);
        }
        const validatedData = this.validateDataclass(data, OrderDeliverySlotsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<OrderDeliverySlotsCreateModel>>('PUT', `order_delivery_slots/${ order_delivery_slots_Id }`, validatedData);
    }

    public async delete(order_delivery_slots_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof order_delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'order_delivery_slots_Id' to be a string, got ${typeof order_delivery_slots_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `order_delivery_slots/${ order_delivery_slots_Id }`);
    }

    public async orderDeliverySlotsOperations(): Promise<void> 
    {
        try {
            const orderDeliverySlotsCreateData = {
            "BookedAt": faker.date.recent().toISOString(),

            };

            const orderDeliverySlotsCreate = await this.create(orderDeliverySlotsCreateData);
            console.log('Create:', JSON.stringify(orderDeliverySlotsCreate.Data, null, 2));

            const order_delivery_slots_Id = orderDeliverySlotsCreate.Data?.id; 
            if (!order_delivery_slots_Id) throw new Error('OrderDeliverySlots ID not returned.');

            const orderDeliverySlotsGetById = await this.getById(order_delivery_slots_Id);
            console.log('GetById:', JSON.stringify(orderDeliverySlotsGetById.Data, null, 2));

            const orderDeliverySlotsSearchData = {
            "BookedAt": faker.date.recent().toISOString(),

            };
            console.log('Search Params:', orderDeliverySlotsSearchData);

            const orderDeliverySlotsSearch = await this.search(orderDeliverySlotsSearchData);
            console.log('Search:', JSON.stringify(orderDeliverySlotsSearch.Data, null, 2));

            const orderDeliverySlotsUpdateData = {
            "BookedAt": faker.date.recent().toISOString(),

            };

            const orderDeliverySlotsUpdate = await this.update(order_delivery_slots_Id, orderDeliverySlotsUpdateData);
            console.log('Update:', JSON.stringify(orderDeliverySlotsUpdate.Data, null, 2));

            const orderDeliverySlotsDelete = await this.delete(order_delivery_slots_Id);
            console.log('Delete:', JSON.stringify(orderDeliverySlotsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during order_delivery_slots operations:', error);
        }
    }
}
