
import { DeliveryChargesCreateModel, DeliveryChargesUpdateModel, DeliveryChargesSearchParams, ApiResponse } from './delivery.charges.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class DeliveryCharges {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<DeliveryChargesCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, DeliveryChargesCreateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliveryChargesCreateModel>>('POST', 'delivery_charges', validatedData);
    }

    public async getById(delivery_charges_Id: string): Promise<ApiResponse<DeliveryChargesCreateModel>> 
    {
        if (typeof delivery_charges_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_charges_Id' to be a string, got ${typeof delivery_charges_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<DeliveryChargesCreateModel>>('GET', `delivery_charges/${ delivery_charges_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<DeliveryChargesCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, DeliveryChargesSearchParams);
        return this.apiClient.makeRequest<ApiResponse<DeliveryChargesCreateModel[]>>('GET', `delivery_charges/search`, validatedData);
    }

    public async update(delivery_charges_Id: string, data: Record<string, any>): Promise<ApiResponse<DeliveryChargesCreateModel>> 
    {
        if (typeof delivery_charges_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_charges_Id' to be a string, got ${typeof delivery_charges_Id}.`);
        }
        const validatedData = this.validateDataclass(data, DeliveryChargesUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliveryChargesCreateModel>>('PUT', `delivery_charges/${ delivery_charges_Id }`, validatedData);
    }

    public async delete(delivery_charges_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof delivery_charges_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_charges_Id' to be a string, got ${typeof delivery_charges_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `delivery_charges/${ delivery_charges_Id }`);
    }

    public async deliveryChargesOperations(): Promise<void> 
    {
        try {
            const deliveryChargesCreateData = {
            "ServiceType": faker.lorem.sentence(3),
            "MinDistance": faker.number.int({ max: 9999 }),
            "MaxDistance": faker.number.int({ max: 9999 }),
            "BaseCharge": faker.number.float({ min: 1, max: 100 }),
            "PerKmCharge": faker.number.float({ min: 1, max: 100 }),

            };

            const deliveryChargesCreate = await this.create(deliveryChargesCreateData);
            console.log('Create:', JSON.stringify(deliveryChargesCreate.Data, null, 2));

            const delivery_charges_Id = deliveryChargesCreate.Data?.id; 
            if (!delivery_charges_Id) throw new Error('DeliveryCharges ID not returned.');

            const deliveryChargesGetById = await this.getById(delivery_charges_Id);
            console.log('GetById:', JSON.stringify(deliveryChargesGetById.Data, null, 2));

            const deliveryChargesSearchData = {
            "ServiceType": faker.lorem.sentence(3),
            "MinDistance": faker.number.int({ max: 9999 }),
            "MaxDistance": faker.number.int({ max: 9999 }),
            "BaseCharge": faker.number.float({ min: 1, max: 100 }),
            "PerKmCharge": faker.number.float({ min: 1, max: 100 }),

            };
            console.log('Search Params:', deliveryChargesSearchData);

            const deliveryChargesSearch = await this.search(deliveryChargesSearchData);
            console.log('Search:', JSON.stringify(deliveryChargesSearch.Data, null, 2));

            const deliveryChargesUpdateData = {
            "ServiceType": faker.lorem.sentence(3),
            "MinDistance": faker.number.int({ max: 9999 }),
            "MaxDistance": faker.number.int({ max: 9999 }),
            "BaseCharge": faker.number.float({ min: 1, max: 100 }),
            "PerKmCharge": faker.number.float({ min: 1, max: 100 }),

            };

            const deliveryChargesUpdate = await this.update(delivery_charges_Id, deliveryChargesUpdateData);
            console.log('Update:', JSON.stringify(deliveryChargesUpdate.Data, null, 2));

            const deliveryChargesDelete = await this.delete(delivery_charges_Id);
            console.log('Delete:', JSON.stringify(deliveryChargesDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during delivery_charges operations:', error);
        }
    }
}
