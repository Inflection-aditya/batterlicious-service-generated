
import { ShoppingcartCreateModel, ShoppingcartUpdateModel, ShoppingcartSearchParams, ApiResponse } from './shoppingcart.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Shoppingcart {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<ShoppingcartCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, ShoppingcartCreateModel);
        return this.apiClient.makeRequest<ApiResponse<ShoppingcartCreateModel>>('POST', 'shoppingcarts', validatedData);
    }

    public async getById(shoppingcarts_Id: string): Promise<ApiResponse<ShoppingcartCreateModel>> 
    {
        if (typeof shoppingcarts_Id !== 'string') {
            throw new TypeError(`Expected 'shoppingcarts_Id' to be a string, got ${typeof shoppingcarts_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<ShoppingcartCreateModel>>('GET', `shoppingcarts/${ shoppingcarts_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<ShoppingcartCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, ShoppingcartSearchParams);
        return this.apiClient.makeRequest<ApiResponse<ShoppingcartCreateModel[]>>('GET', `shoppingcarts/search`, validatedData);
    }

    public async update(shoppingcarts_Id: string, data: Record<string, any>): Promise<ApiResponse<ShoppingcartCreateModel>> 
    {
        if (typeof shoppingcarts_Id !== 'string') {
            throw new TypeError(`Expected 'shoppingcarts_Id' to be a string, got ${typeof shoppingcarts_Id}.`);
        }
        const validatedData = this.validateDataclass(data, ShoppingcartUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<ShoppingcartCreateModel>>('PUT', `shoppingcarts/${ shoppingcarts_Id }`, validatedData);
    }

    public async delete(shoppingcarts_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof shoppingcarts_Id !== 'string') {
            throw new TypeError(`Expected 'shoppingcarts_Id' to be a string, got ${typeof shoppingcarts_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `shoppingcarts/${ shoppingcarts_Id }`);
    }

    public async shoppingcartOperations(): Promise<void> 
    {
        try {
            const shoppingcartCreateData = {
            "UserId": "{{USER_ID}}",
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "SpecialInstructions": faker.lorem.sentence(3),
            "AddedAt": faker.date.recent().toISOString(),

            };

            const shoppingcartCreate = await this.create(shoppingcartCreateData);
            console.log('Create:', JSON.stringify(shoppingcartCreate.Data, null, 2));

            const shoppingcarts_Id = shoppingcartCreate.Data?.id; 
            if (!shoppingcarts_Id) throw new Error('Shoppingcart ID not returned.');

            const shoppingcartGetById = await this.getById(shoppingcarts_Id);
            console.log('GetById:', JSON.stringify(shoppingcartGetById.Data, null, 2));

            const shoppingcartSearchData = {
            "UserId": "{{USER_ID}}",
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "SpecialInstructions": faker.lorem.sentence(3),
            "AddedAt": faker.date.recent().toISOString(),

            };
            console.log('Search Params:', shoppingcartSearchData);

            const shoppingcartSearch = await this.search(shoppingcartSearchData);
            console.log('Search:', JSON.stringify(shoppingcartSearch.Data, null, 2));

            const shoppingcartUpdateData = {
            "UserId": "{{USER_ID}}",
            "Quantity": faker.number.int({ max: 9999 }),
            "UnitPrice": faker.number.float({ min: 1, max: 100 }),
            "SpecialInstructions": faker.lorem.sentence(3),
            "AddedAt": faker.date.recent().toISOString(),

            };

            const shoppingcartUpdate = await this.update(shoppingcarts_Id, shoppingcartUpdateData);
            console.log('Update:', JSON.stringify(shoppingcartUpdate.Data, null, 2));

            const shoppingcartDelete = await this.delete(shoppingcarts_Id);
            console.log('Delete:', JSON.stringify(shoppingcartDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during shoppingcarts operations:', error);
        }
    }
}
