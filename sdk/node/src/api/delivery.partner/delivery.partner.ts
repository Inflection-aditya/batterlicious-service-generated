
import { DeliveryPartnerCreateModel, DeliveryPartnerUpdateModel, DeliveryPartnerSearchParams, ApiResponse } from './delivery.partner.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class DeliveryPartner {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<DeliveryPartnerCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, DeliveryPartnerCreateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliveryPartnerCreateModel>>('POST', 'delivery_partners', validatedData);
    }

    public async getById(delivery_partners_Id: string): Promise<ApiResponse<DeliveryPartnerCreateModel>> 
    {
        if (typeof delivery_partners_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_partners_Id' to be a string, got ${typeof delivery_partners_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<DeliveryPartnerCreateModel>>('GET', `delivery_partners/${ delivery_partners_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<DeliveryPartnerCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, DeliveryPartnerSearchParams);
        return this.apiClient.makeRequest<ApiResponse<DeliveryPartnerCreateModel[]>>('GET', `delivery_partners/search`, validatedData);
    }

    public async update(delivery_partners_Id: string, data: Record<string, any>): Promise<ApiResponse<DeliveryPartnerCreateModel>> 
    {
        if (typeof delivery_partners_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_partners_Id' to be a string, got ${typeof delivery_partners_Id}.`);
        }
        const validatedData = this.validateDataclass(data, DeliveryPartnerUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<DeliveryPartnerCreateModel>>('PUT', `delivery_partners/${ delivery_partners_Id }`, validatedData);
    }

    public async delete(delivery_partners_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof delivery_partners_Id !== 'string') {
            throw new TypeError(`Expected 'delivery_partners_Id' to be a string, got ${typeof delivery_partners_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `delivery_partners/${ delivery_partners_Id }`);
    }

    public async deliveryPartnerOperations(): Promise<void> 
    {
        try {
            const deliveryPartnerCreateData = {
            "PartnerName": faker.person.fullName(),
            "PartnerType": faker.lorem.sentence(3),
            "Phone": faker.phone.number(),
            "Email": faker.internet.email(),
            "VehicleType": faker.lorem.sentence(3),
            "VehicleNo": faker.lorem.sentence(3),
            "LicenseNo": faker.lorem.sentence(3),
            "CoverageAreas": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };

            const deliveryPartnerCreate = await this.create(deliveryPartnerCreateData);
            console.log('Create:', JSON.stringify(deliveryPartnerCreate.Data, null, 2));

            const delivery_partners_Id = deliveryPartnerCreate.Data?.id; 
            if (!delivery_partners_Id) throw new Error('DeliveryPartner ID not returned.');

            const deliveryPartnerGetById = await this.getById(delivery_partners_Id);
            console.log('GetById:', JSON.stringify(deliveryPartnerGetById.Data, null, 2));

            const deliveryPartnerSearchData = {
            "PartnerName": faker.person.fullName(),
            "PartnerType": faker.lorem.sentence(3),
            "Phone": faker.phone.number(),
            "Email": faker.internet.email(),
            "VehicleType": faker.lorem.sentence(3),
            "VehicleNo": faker.lorem.sentence(3),
            "LicenseNo": faker.lorem.sentence(3),
            "CoverageAreas": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };
            console.log('Search Params:', deliveryPartnerSearchData);

            const deliveryPartnerSearch = await this.search(deliveryPartnerSearchData);
            console.log('Search:', JSON.stringify(deliveryPartnerSearch.Data, null, 2));

            const deliveryPartnerUpdateData = {
            "PartnerName": faker.person.fullName(),
            "PartnerType": faker.lorem.sentence(3),
            "Phone": faker.phone.number(),
            "Email": faker.internet.email(),
            "VehicleType": faker.lorem.sentence(3),
            "VehicleNo": faker.lorem.sentence(3),
            "LicenseNo": faker.lorem.sentence(3),
            "CoverageAreas": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };

            const deliveryPartnerUpdate = await this.update(delivery_partners_Id, deliveryPartnerUpdateData);
            console.log('Update:', JSON.stringify(deliveryPartnerUpdate.Data, null, 2));

            const deliveryPartnerDelete = await this.delete(delivery_partners_Id);
            console.log('Delete:', JSON.stringify(deliveryPartnerDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during delivery_partners operations:', error);
        }
    }
}
