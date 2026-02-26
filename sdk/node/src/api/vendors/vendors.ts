
import { VendorsCreateModel, VendorsUpdateModel, VendorsSearchParams, ApiResponse } from './vendors.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Vendors {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<VendorsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, VendorsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<VendorsCreateModel>>('POST', 'vendors', validatedData);
    }

    public async getById(vendors_Id: string): Promise<ApiResponse<VendorsCreateModel>> 
    {
        if (typeof vendors_Id !== 'string') {
            throw new TypeError(`Expected 'vendors_Id' to be a string, got ${typeof vendors_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<VendorsCreateModel>>('GET', `vendors/${ vendors_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<VendorsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, VendorsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<VendorsCreateModel[]>>('GET', `vendors/search`, validatedData);
    }

    public async update(vendors_Id: string, data: Record<string, any>): Promise<ApiResponse<VendorsCreateModel>> 
    {
        if (typeof vendors_Id !== 'string') {
            throw new TypeError(`Expected 'vendors_Id' to be a string, got ${typeof vendors_Id}.`);
        }
        const validatedData = this.validateDataclass(data, VendorsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<VendorsCreateModel>>('PUT', `vendors/${ vendors_Id }`, validatedData);
    }

    public async delete(vendors_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof vendors_Id !== 'string') {
            throw new TypeError(`Expected 'vendors_Id' to be a string, got ${typeof vendors_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `vendors/${ vendors_Id }`);
    }

    public async vendorsOperations(): Promise<void> 
    {
        try {
            const vendorsCreateData = {
            "BusinessName": faker.person.fullName(),
            "BusinessType": faker.lorem.sentence(3),
            "Description": faker.lorem.words(3),
            "Logo": faker.lorem.sentence(3),
            "ContactPhone": faker.phone.number(),
            "ContactEmail": faker.internet.email(),
            "OpeningHours": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };

            const vendorsCreate = await this.create(vendorsCreateData);
            console.log('Create:', JSON.stringify(vendorsCreate.Data, null, 2));

            const vendors_Id = vendorsCreate.Data?.id; 
            if (!vendors_Id) throw new Error('Vendors ID not returned.');

            const vendorsGetById = await this.getById(vendors_Id);
            console.log('GetById:', JSON.stringify(vendorsGetById.Data, null, 2));

            const vendorsSearchData = {
            "BusinessName": faker.person.fullName(),
            "BusinessType": faker.lorem.sentence(3),
            "Description": faker.lorem.words(3),
            "Logo": faker.lorem.sentence(3),
            "ContactPhone": faker.phone.number(),
            "ContactEmail": faker.internet.email(),
            "OpeningHours": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };
            console.log('Search Params:', vendorsSearchData);

            const vendorsSearch = await this.search(vendorsSearchData);
            console.log('Search:', JSON.stringify(vendorsSearch.Data, null, 2));

            const vendorsUpdateData = {
            "BusinessName": faker.person.fullName(),
            "BusinessType": faker.lorem.sentence(3),
            "Description": faker.lorem.words(3),
            "Logo": faker.lorem.sentence(3),
            "ContactPhone": faker.phone.number(),
            "ContactEmail": faker.internet.email(),
            "OpeningHours": faker.lorem.sentence(3),
            "Rating": faker.number.int({ max: 9999 }),

            };

            const vendorsUpdate = await this.update(vendors_Id, vendorsUpdateData);
            console.log('Update:', JSON.stringify(vendorsUpdate.Data, null, 2));

            const vendorsDelete = await this.delete(vendors_Id);
            console.log('Delete:', JSON.stringify(vendorsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during vendors operations:', error);
        }
    }
}
