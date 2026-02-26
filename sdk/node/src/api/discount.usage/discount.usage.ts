
import { DiscountUsageCreateModel, DiscountUsageUpdateModel, DiscountUsageSearchParams, ApiResponse } from './discount.usage.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class DiscountUsage {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<DiscountUsageCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, DiscountUsageCreateModel);
        return this.apiClient.makeRequest<ApiResponse<DiscountUsageCreateModel>>('POST', 'discount_usages', validatedData);
    }

    public async getById(discount_usages_Id: string): Promise<ApiResponse<DiscountUsageCreateModel>> 
    {
        if (typeof discount_usages_Id !== 'string') {
            throw new TypeError(`Expected 'discount_usages_Id' to be a string, got ${typeof discount_usages_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<DiscountUsageCreateModel>>('GET', `discount_usages/${ discount_usages_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<DiscountUsageCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, DiscountUsageSearchParams);
        return this.apiClient.makeRequest<ApiResponse<DiscountUsageCreateModel[]>>('GET', `discount_usages/search`, validatedData);
    }

    public async update(discount_usages_Id: string, data: Record<string, any>): Promise<ApiResponse<DiscountUsageCreateModel>> 
    {
        if (typeof discount_usages_Id !== 'string') {
            throw new TypeError(`Expected 'discount_usages_Id' to be a string, got ${typeof discount_usages_Id}.`);
        }
        const validatedData = this.validateDataclass(data, DiscountUsageUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<DiscountUsageCreateModel>>('PUT', `discount_usages/${ discount_usages_Id }`, validatedData);
    }

    public async delete(discount_usages_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof discount_usages_Id !== 'string') {
            throw new TypeError(`Expected 'discount_usages_Id' to be a string, got ${typeof discount_usages_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `discount_usages/${ discount_usages_Id }`);
    }

    public async discountUsageOperations(): Promise<void> 
    {
        try {
            const discountUsageCreateData = {
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "UsedAt": faker.date.recent().toISOString(),

            };

            const discountUsageCreate = await this.create(discountUsageCreateData);
            console.log('Create:', JSON.stringify(discountUsageCreate.Data, null, 2));

            const discount_usages_Id = discountUsageCreate.Data?.id; 
            if (!discount_usages_Id) throw new Error('DiscountUsage ID not returned.');

            const discountUsageGetById = await this.getById(discount_usages_Id);
            console.log('GetById:', JSON.stringify(discountUsageGetById.Data, null, 2));

            const discountUsageSearchData = {
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "UsedAt": faker.date.recent().toISOString(),

            };
            console.log('Search Params:', discountUsageSearchData);

            const discountUsageSearch = await this.search(discountUsageSearchData);
            console.log('Search:', JSON.stringify(discountUsageSearch.Data, null, 2));

            const discountUsageUpdateData = {
            "DiscountAmount": faker.number.float({ min: 1, max: 100 }),
            "UsedAt": faker.date.recent().toISOString(),

            };

            const discountUsageUpdate = await this.update(discount_usages_Id, discountUsageUpdateData);
            console.log('Update:', JSON.stringify(discountUsageUpdate.Data, null, 2));

            const discountUsageDelete = await this.delete(discount_usages_Id);
            console.log('Delete:', JSON.stringify(discountUsageDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during discount_usages operations:', error);
        }
    }
}
