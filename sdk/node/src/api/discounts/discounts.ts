
import { DiscountsCreateModel, DiscountsUpdateModel, DiscountsSearchParams, ApiResponse } from './discounts.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Discounts {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<DiscountsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, DiscountsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<DiscountsCreateModel>>('POST', 'discounts', validatedData);
    }

    public async getById(discounts_Id: string): Promise<ApiResponse<DiscountsCreateModel>> 
    {
        if (typeof discounts_Id !== 'string') {
            throw new TypeError(`Expected 'discounts_Id' to be a string, got ${typeof discounts_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<DiscountsCreateModel>>('GET', `discounts/${ discounts_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<DiscountsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, DiscountsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<DiscountsCreateModel[]>>('GET', `discounts/search`, validatedData);
    }

    public async update(discounts_Id: string, data: Record<string, any>): Promise<ApiResponse<DiscountsCreateModel>> 
    {
        if (typeof discounts_Id !== 'string') {
            throw new TypeError(`Expected 'discounts_Id' to be a string, got ${typeof discounts_Id}.`);
        }
        const validatedData = this.validateDataclass(data, DiscountsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<DiscountsCreateModel>>('PUT', `discounts/${ discounts_Id }`, validatedData);
    }

    public async delete(discounts_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof discounts_Id !== 'string') {
            throw new TypeError(`Expected 'discounts_Id' to be a string, got ${typeof discounts_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `discounts/${ discounts_Id }`);
    }

    public async discountsOperations(): Promise<void> 
    {
        try {
            const discountsCreateData = {
            "DiscountName": faker.person.fullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.number.int({ max: 9999 }),
            "MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
            "ApplicableTo": faker.lorem.sentence(3),
            "CounponCode": faker.lorem.sentence(3),
            "UsageLimit": faker.number.int({ max: 9999 }),
            "ValidFrom": faker.date.recent().toISOString(),
            "ValidTo": faker.lorem.sentence(3),

            };

            const discountsCreate = await this.create(discountsCreateData);
            console.log('Create:', JSON.stringify(discountsCreate.Data, null, 2));

            const discounts_Id = discountsCreate.Data?.id; 
            if (!discounts_Id) throw new Error('Discounts ID not returned.');

            const discountsGetById = await this.getById(discounts_Id);
            console.log('GetById:', JSON.stringify(discountsGetById.Data, null, 2));

            const discountsSearchData = {
            "DiscountName": faker.person.fullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.number.int({ max: 9999 }),
            "MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
            "ApplicableTo": faker.lorem.sentence(3),
            "CounponCode": faker.lorem.sentence(3),
            "UsageLimit": faker.number.int({ max: 9999 }),
            "ValidFrom": faker.date.recent().toISOString(),
            "ValidTo": faker.lorem.sentence(3),

            };
            console.log('Search Params:', discountsSearchData);

            const discountsSearch = await this.search(discountsSearchData);
            console.log('Search:', JSON.stringify(discountsSearch.Data, null, 2));

            const discountsUpdateData = {
            "DiscountName": faker.person.fullName(),
            "DiscountType": "FlatAmount",
            "DiscountValue": faker.number.int({ max: 9999 }),
            "MaxDiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "MinPurchaseAmount": faker.number.float({ min: 1, max: 100 }),
            "ApplicableTo": faker.lorem.sentence(3),
            "CounponCode": faker.lorem.sentence(3),
            "UsageLimit": faker.number.int({ max: 9999 }),
            "ValidFrom": faker.date.recent().toISOString(),
            "ValidTo": faker.lorem.sentence(3),

            };

            const discountsUpdate = await this.update(discounts_Id, discountsUpdateData);
            console.log('Update:', JSON.stringify(discountsUpdate.Data, null, 2));

            const discountsDelete = await this.delete(discounts_Id);
            console.log('Delete:', JSON.stringify(discountsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during discounts operations:', error);
        }
    }
}
