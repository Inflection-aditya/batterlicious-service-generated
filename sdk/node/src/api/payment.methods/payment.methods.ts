
import { PaymentMethodsCreateModel, PaymentMethodsUpdateModel, PaymentMethodsSearchParams, ApiResponse } from './payment.methods.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class PaymentMethods {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<PaymentMethodsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, PaymentMethodsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<PaymentMethodsCreateModel>>('POST', 'payment_methods', validatedData);
    }

    public async getById(payment_methods_Id: string): Promise<ApiResponse<PaymentMethodsCreateModel>> 
    {
        if (typeof payment_methods_Id !== 'string') {
            throw new TypeError(`Expected 'payment_methods_Id' to be a string, got ${typeof payment_methods_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<PaymentMethodsCreateModel>>('GET', `payment_methods/${ payment_methods_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<PaymentMethodsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, PaymentMethodsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<PaymentMethodsCreateModel[]>>('GET', `payment_methods/search`, validatedData);
    }

    public async update(payment_methods_Id: string, data: Record<string, any>): Promise<ApiResponse<PaymentMethodsCreateModel>> 
    {
        if (typeof payment_methods_Id !== 'string') {
            throw new TypeError(`Expected 'payment_methods_Id' to be a string, got ${typeof payment_methods_Id}.`);
        }
        const validatedData = this.validateDataclass(data, PaymentMethodsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<PaymentMethodsCreateModel>>('PUT', `payment_methods/${ payment_methods_Id }`, validatedData);
    }

    public async delete(payment_methods_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof payment_methods_Id !== 'string') {
            throw new TypeError(`Expected 'payment_methods_Id' to be a string, got ${typeof payment_methods_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `payment_methods/${ payment_methods_Id }`);
    }

    public async paymentMethodsOperations(): Promise<void> 
    {
        try {
            const paymentMethodsCreateData = {
            "UserId": "{{USER_ID}}",
            "MethodType": "wallet",
            "MethodName": faker.person.fullName(),
            "IsDefualt": faker.datatype.boolean(),
            "IsActive": faker.datatype.boolean(),

            };

            const paymentMethodsCreate = await this.create(paymentMethodsCreateData);
            console.log('Create:', JSON.stringify(paymentMethodsCreate.Data, null, 2));

            const payment_methods_Id = paymentMethodsCreate.Data?.id; 
            if (!payment_methods_Id) throw new Error('PaymentMethods ID not returned.');

            const paymentMethodsGetById = await this.getById(payment_methods_Id);
            console.log('GetById:', JSON.stringify(paymentMethodsGetById.Data, null, 2));

            const paymentMethodsSearchData = {
            "UserId": "{{USER_ID}}",
            "MethodType": "wallet",
            "MethodName": faker.person.fullName(),
            "IsDefualt": faker.datatype.boolean(),
            "IsActive": faker.datatype.boolean(),

            };
            console.log('Search Params:', paymentMethodsSearchData);

            const paymentMethodsSearch = await this.search(paymentMethodsSearchData);
            console.log('Search:', JSON.stringify(paymentMethodsSearch.Data, null, 2));

            const paymentMethodsUpdateData = {
            "UserId": "{{USER_ID}}",
            "MethodType": "wallet",
            "MethodName": faker.person.fullName(),
            "IsDefualt": faker.datatype.boolean(),
            "IsActive": faker.datatype.boolean(),

            };

            const paymentMethodsUpdate = await this.update(payment_methods_Id, paymentMethodsUpdateData);
            console.log('Update:', JSON.stringify(paymentMethodsUpdate.Data, null, 2));

            const paymentMethodsDelete = await this.delete(payment_methods_Id);
            console.log('Delete:', JSON.stringify(paymentMethodsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during payment_methods operations:', error);
        }
    }
}
