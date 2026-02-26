
import { ProductCategoriesCreateModel, ProductCategoriesUpdateModel, ProductCategoriesSearchParams, ApiResponse } from './product.categories.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class ProductCategories {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<ProductCategoriesCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, ProductCategoriesCreateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductCategoriesCreateModel>>('POST', 'product_categories', validatedData);
    }

    public async getById(product_categories_Id: string): Promise<ApiResponse<ProductCategoriesCreateModel>> 
    {
        if (typeof product_categories_Id !== 'string') {
            throw new TypeError(`Expected 'product_categories_Id' to be a string, got ${typeof product_categories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<ProductCategoriesCreateModel>>('GET', `product_categories/${ product_categories_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<ProductCategoriesCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, ProductCategoriesSearchParams);
        return this.apiClient.makeRequest<ApiResponse<ProductCategoriesCreateModel[]>>('GET', `product_categories/search`, validatedData);
    }

    public async update(product_categories_Id: string, data: Record<string, any>): Promise<ApiResponse<ProductCategoriesCreateModel>> 
    {
        if (typeof product_categories_Id !== 'string') {
            throw new TypeError(`Expected 'product_categories_Id' to be a string, got ${typeof product_categories_Id}.`);
        }
        const validatedData = this.validateDataclass(data, ProductCategoriesUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductCategoriesCreateModel>>('PUT', `product_categories/${ product_categories_Id }`, validatedData);
    }

    public async delete(product_categories_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof product_categories_Id !== 'string') {
            throw new TypeError(`Expected 'product_categories_Id' to be a string, got ${typeof product_categories_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `product_categories/${ product_categories_Id }`);
    }

    public async productCategoriesOperations(): Promise<void> 
    {
        try {
            const productCategoriesCreateData = {
            "CategoryName": faker.person.fullName(),
            "CategoryImage": faker.lorem.paragraph(),
            "IsActive": faker.datatype.boolean(),

            };

            const productCategoriesCreate = await this.create(productCategoriesCreateData);
            console.log('Create:', JSON.stringify(productCategoriesCreate.Data, null, 2));

            const product_categories_Id = productCategoriesCreate.Data?.id; 
            if (!product_categories_Id) throw new Error('ProductCategories ID not returned.');

            const productCategoriesGetById = await this.getById(product_categories_Id);
            console.log('GetById:', JSON.stringify(productCategoriesGetById.Data, null, 2));

            const productCategoriesSearchData = {
            "CategoryName": faker.person.fullName(),
            "CategoryImage": faker.lorem.paragraph(),
            "IsActive": faker.datatype.boolean(),

            };
            console.log('Search Params:', productCategoriesSearchData);

            const productCategoriesSearch = await this.search(productCategoriesSearchData);
            console.log('Search:', JSON.stringify(productCategoriesSearch.Data, null, 2));

            const productCategoriesUpdateData = {
            "CategoryName": faker.person.fullName(),
            "CategoryImage": faker.lorem.paragraph(),
            "IsActive": faker.datatype.boolean(),

            };

            const productCategoriesUpdate = await this.update(product_categories_Id, productCategoriesUpdateData);
            console.log('Update:', JSON.stringify(productCategoriesUpdate.Data, null, 2));

            const productCategoriesDelete = await this.delete(product_categories_Id);
            console.log('Delete:', JSON.stringify(productCategoriesDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during product_categories operations:', error);
        }
    }
}
