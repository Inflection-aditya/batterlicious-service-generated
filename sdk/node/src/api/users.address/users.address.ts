
import { UsersAddressCreateModel, UsersAddressUpdateModel, UsersAddressSearchParams, ApiResponse } from './users.address.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class UsersAddress {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<UsersAddressCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, UsersAddressCreateModel);
        return this.apiClient.makeRequest<ApiResponse<UsersAddressCreateModel>>('POST', 'users_addresses', validatedData);
    }

    public async getById(users_addresses_Id: string): Promise<ApiResponse<UsersAddressCreateModel>> 
    {
        if (typeof users_addresses_Id !== 'string') {
            throw new TypeError(`Expected 'users_addresses_Id' to be a string, got ${typeof users_addresses_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<UsersAddressCreateModel>>('GET', `users_addresses/${ users_addresses_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<UsersAddressCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, UsersAddressSearchParams);
        return this.apiClient.makeRequest<ApiResponse<UsersAddressCreateModel[]>>('GET', `users_addresses/search`, validatedData);
    }

    public async update(users_addresses_Id: string, data: Record<string, any>): Promise<ApiResponse<UsersAddressCreateModel>> 
    {
        if (typeof users_addresses_Id !== 'string') {
            throw new TypeError(`Expected 'users_addresses_Id' to be a string, got ${typeof users_addresses_Id}.`);
        }
        const validatedData = this.validateDataclass(data, UsersAddressUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<UsersAddressCreateModel>>('PUT', `users_addresses/${ users_addresses_Id }`, validatedData);
    }

    public async delete(users_addresses_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof users_addresses_Id !== 'string') {
            throw new TypeError(`Expected 'users_addresses_Id' to be a string, got ${typeof users_addresses_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `users_addresses/${ users_addresses_Id }`);
    }

    public async usersAddressOperations(): Promise<void> 
    {
        try {
            const usersAddressCreateData = {
            "UserId": "{{USER_ID}}",
            "AddressType": "work",
            "AddressLine1": faker.location.streetAddress(),
            "City": faker.location.city(),
            "PostalCode": faker.lorem.sentence(3),
            "IsDefault": faker.datatype.boolean(),
            "AddressLine2": faker.location.streetAddress(),
            "State": faker.location.state(),

            };

            const usersAddressCreate = await this.create(usersAddressCreateData);
            console.log('Create:', JSON.stringify(usersAddressCreate.Data, null, 2));

            const users_addresses_Id = usersAddressCreate.Data?.id; 
            if (!users_addresses_Id) throw new Error('UsersAddress ID not returned.');

            const usersAddressGetById = await this.getById(users_addresses_Id);
            console.log('GetById:', JSON.stringify(usersAddressGetById.Data, null, 2));

            const usersAddressSearchData = {
            "UserId": "{{USER_ID}}",
            "AddressType": "work",
            "AddressLine1": faker.location.streetAddress(),
            "City": faker.location.city(),
            "PostalCode": faker.lorem.sentence(3),
            "IsDefault": faker.datatype.boolean(),
            "AddressLine2": faker.location.streetAddress(),
            "State": faker.location.state(),

            };
            console.log('Search Params:', usersAddressSearchData);

            const usersAddressSearch = await this.search(usersAddressSearchData);
            console.log('Search:', JSON.stringify(usersAddressSearch.Data, null, 2));

            const usersAddressUpdateData = {
            "UserId": "{{USER_ID}}",
            "AddressType": "work",
            "AddressLine1": faker.location.streetAddress(),
            "City": faker.location.city(),
            "PostalCode": faker.lorem.sentence(3),
            "IsDefault": faker.datatype.boolean(),
            "AddressLine2": faker.location.streetAddress(),
            "State": faker.location.state(),

            };

            const usersAddressUpdate = await this.update(users_addresses_Id, usersAddressUpdateData);
            console.log('Update:', JSON.stringify(usersAddressUpdate.Data, null, 2));

            const usersAddressDelete = await this.delete(users_addresses_Id);
            console.log('Delete:', JSON.stringify(usersAddressDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during users_addresses operations:', error);
        }
    }
}
