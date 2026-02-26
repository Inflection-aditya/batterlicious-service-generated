
import { InventoryCreateModel, InventoryUpdateModel, InventorySearchParams, ApiResponse } from './inventory.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Inventory {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<InventoryCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, InventoryCreateModel);
        return this.apiClient.makeRequest<ApiResponse<InventoryCreateModel>>('POST', 'inventories', validatedData);
    }

    public async getById(inventories_Id: string): Promise<ApiResponse<InventoryCreateModel>> 
    {
        if (typeof inventories_Id !== 'string') {
            throw new TypeError(`Expected 'inventories_Id' to be a string, got ${typeof inventories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<InventoryCreateModel>>('GET', `inventories/${ inventories_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<InventoryCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, InventorySearchParams);
        return this.apiClient.makeRequest<ApiResponse<InventoryCreateModel[]>>('GET', `inventories/search`, validatedData);
    }

    public async update(inventories_Id: string, data: Record<string, any>): Promise<ApiResponse<InventoryCreateModel>> 
    {
        if (typeof inventories_Id !== 'string') {
            throw new TypeError(`Expected 'inventories_Id' to be a string, got ${typeof inventories_Id}.`);
        }
        const validatedData = this.validateDataclass(data, InventoryUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<InventoryCreateModel>>('PUT', `inventories/${ inventories_Id }`, validatedData);
    }

    public async delete(inventories_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof inventories_Id !== 'string') {
            throw new TypeError(`Expected 'inventories_Id' to be a string, got ${typeof inventories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `inventories/${ inventories_Id }`);
    }

    public async inventoryOperations(): Promise<void> 
    {
        try {
            const inventoryCreateData = {
            "ChangeType": "Adjustment",
            "QuantityChange": faker.number.int({ max: 9999 }),
            "QuantityBefore": faker.number.int({ max: 9999 }),
            "QuantityAfter": faker.number.int({ max: 9999 }),
            "ReferenceType": "Return",
            "Notes": faker.lorem.sentence(3),

            };

            const inventoryCreate = await this.create(inventoryCreateData);
            console.log('Create:', JSON.stringify(inventoryCreate.Data, null, 2));

            const inventories_Id = inventoryCreate.Data?.id; 
            if (!inventories_Id) throw new Error('Inventory ID not returned.');

            const inventoryGetById = await this.getById(inventories_Id);
            console.log('GetById:', JSON.stringify(inventoryGetById.Data, null, 2));

            const inventorySearchData = {
            "ChangeType": "Adjustment",
            "QuantityChange": faker.number.int({ max: 9999 }),
            "QuantityBefore": faker.number.int({ max: 9999 }),
            "QuantityAfter": faker.number.int({ max: 9999 }),
            "ReferenceType": "Return",
            "Notes": faker.lorem.sentence(3),

            };
            console.log('Search Params:', inventorySearchData);

            const inventorySearch = await this.search(inventorySearchData);
            console.log('Search:', JSON.stringify(inventorySearch.Data, null, 2));

            const inventoryUpdateData = {
            "ChangeType": "Adjustment",
            "QuantityChange": faker.number.int({ max: 9999 }),
            "QuantityBefore": faker.number.int({ max: 9999 }),
            "QuantityAfter": faker.number.int({ max: 9999 }),
            "ReferenceType": "Return",
            "Notes": faker.lorem.sentence(3),

            };

            const inventoryUpdate = await this.update(inventories_Id, inventoryUpdateData);
            console.log('Update:', JSON.stringify(inventoryUpdate.Data, null, 2));

            const inventoryDelete = await this.delete(inventories_Id);
            console.log('Delete:', JSON.stringify(inventoryDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during inventories operations:', error);
        }
    }
}
