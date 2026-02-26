
import { DeliverySlotsCreateModel, DeliverySlotsUpdateModel, DeliverySlotsSearchParams, ApiResponse } from './delivery.slots.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class DeliverySlots {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<DeliverySlotsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, DeliverySlotsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliverySlotsCreateModel>>('POST', 'delivery_slots', validatedData);
    }

    public async getById(delivery_slots_Id: string): Promise<ApiResponse<DeliverySlotsCreateModel>> 
    {
        if (typeof delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_slots_Id' to be a string, got ${typeof delivery_slots_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<DeliverySlotsCreateModel>>('GET', `delivery_slots/${ delivery_slots_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<DeliverySlotsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, DeliverySlotsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<DeliverySlotsCreateModel[]>>('GET', `delivery_slots/search`, validatedData);
    }

    public async update(delivery_slots_Id: string, data: Record<string, any>): Promise<ApiResponse<DeliverySlotsCreateModel>> 
    {
        if (typeof delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_slots_Id' to be a string, got ${typeof delivery_slots_Id}.`);
        }
        const validatedData = this.validateDataclass(data, DeliverySlotsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliverySlotsCreateModel>>('PUT', `delivery_slots/${ delivery_slots_Id }`, validatedData);
    }

    public async delete(delivery_slots_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof delivery_slots_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_slots_Id' to be a string, got ${typeof delivery_slots_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `delivery_slots/${ delivery_slots_Id }`);
    }

    public async deliverySlotsOperations(): Promise<void> 
    {
        try {
            const deliverySlotsCreateData = {
            "SlotDate": faker.date.recent().toISOString(),
            "StartTime": faker.date.recent().toISOString(),
            "EndTime": faker.date.recent().toISOString(),
            "MaxOrders": faker.number.int({ max: 9999 }),
            "CurrentOrders": faker.number.int({ max: 9999 }),
            "IsAvailable": faker.datatype.boolean(),
            "SlotName": faker.person.fullName(),

            };

            const deliverySlotsCreate = await this.create(deliverySlotsCreateData);
            console.log('Create:', JSON.stringify(deliverySlotsCreate.Data, null, 2));

            const delivery_slots_Id = deliverySlotsCreate.Data?.id; 
            if (!delivery_slots_Id) throw new Error('DeliverySlots ID not returned.');

            const deliverySlotsGetById = await this.getById(delivery_slots_Id);
            console.log('GetById:', JSON.stringify(deliverySlotsGetById.Data, null, 2));

            const deliverySlotsSearchData = {
            "SlotDate": faker.date.recent().toISOString(),
            "StartTime": faker.date.recent().toISOString(),
            "EndTime": faker.date.recent().toISOString(),
            "MaxOrders": faker.number.int({ max: 9999 }),
            "CurrentOrders": faker.number.int({ max: 9999 }),
            "IsAvailable": faker.datatype.boolean(),
            "SlotName": faker.person.fullName(),

            };
            console.log('Search Params:', deliverySlotsSearchData);

            const deliverySlotsSearch = await this.search(deliverySlotsSearchData);
            console.log('Search:', JSON.stringify(deliverySlotsSearch.Data, null, 2));

            const deliverySlotsUpdateData = {
            "SlotDate": faker.date.recent().toISOString(),
            "StartTime": faker.date.recent().toISOString(),
            "EndTime": faker.date.recent().toISOString(),
            "MaxOrders": faker.number.int({ max: 9999 }),
            "CurrentOrders": faker.number.int({ max: 9999 }),
            "IsAvailable": faker.datatype.boolean(),
            "SlotName": faker.person.fullName(),

            };

            const deliverySlotsUpdate = await this.update(delivery_slots_Id, deliverySlotsUpdateData);
            console.log('Update:', JSON.stringify(deliverySlotsUpdate.Data, null, 2));

            const deliverySlotsDelete = await this.delete(delivery_slots_Id);
            console.log('Delete:', JSON.stringify(deliverySlotsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during delivery_slots operations:', error);
        }
    }
}
