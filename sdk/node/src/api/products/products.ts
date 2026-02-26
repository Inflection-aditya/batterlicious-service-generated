
import { ProductsCreateModel, ProductsUpdateModel, ProductsSearchParams, ApiResponse } from './products.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class Products {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<ProductsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, ProductsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductsCreateModel>>('POST', 'products', validatedData);
    }

    public async getById(products_Id: string): Promise<ApiResponse<ProductsCreateModel>> 
    {
        if (typeof products_Id !== 'string') {
            throw new TypeError(`Expected 'products_Id' to be a string, got ${typeof products_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<ProductsCreateModel>>('GET', `products/${ products_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<ProductsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, ProductsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<ProductsCreateModel[]>>('GET', `products/search`, validatedData);
    }

    public async update(products_Id: string, data: Record<string, any>): Promise<ApiResponse<ProductsCreateModel>> 
    {
        if (typeof products_Id !== 'string') {
            throw new TypeError(`Expected 'products_Id' to be a string, got ${typeof products_Id}.`);
        }
        const validatedData = this.validateDataclass(data, ProductsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductsCreateModel>>('PUT', `products/${ products_Id }`, validatedData);
    }

    public async delete(products_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof products_Id !== 'string') {
            throw new TypeError(`Expected 'products_Id' to be a string, got ${typeof products_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `products/${ products_Id }`);
    }

    public async productsOperations(): Promise<void> 
    {
        try {
            const productsCreateData = {
            "ProductName": faker.person.fullName(),
            "ProductDescription": faker.lorem.words(3),
            "ProductImage": faker.lorem.paragraph(),
            "Price": faker.number.float({ min: 1, max: 100 }),
            "IsAvailable": faker.datatype.boolean(),
            "ProductType": faker.lorem.sentence(3),
            "Quantity": faker.number.int({ max: 9999 }),
            "Weight": faker.number.float({ min: 1, max: 100 }),
            "FinalPrice": faker.number.float({ min: 1, max: 100 }),

            };

            const productsCreate = await this.create(productsCreateData);
            console.log('Create:', JSON.stringify(productsCreate.Data, null, 2));

            const products_Id = productsCreate.Data?.id; 
            if (!products_Id) throw new Error('Products ID not returned.');

            const productsGetById = await this.getById(products_Id);
            console.log('GetById:', JSON.stringify(productsGetById.Data, null, 2));

            const productsSearchData = {
            "ProductName": faker.person.fullName(),
            "ProductDescription": faker.lorem.words(3),
            "ProductImage": faker.lorem.paragraph(),
            "Price": faker.number.float({ min: 1, max: 100 }),
            "IsAvailable": faker.datatype.boolean(),
            "ProductType": faker.lorem.sentence(3),
            "Quantity": faker.number.int({ max: 9999 }),
            "Weight": faker.number.float({ min: 1, max: 100 }),
            "FinalPrice": faker.number.float({ min: 1, max: 100 }),

            };
            console.log('Search Params:', productsSearchData);

            const productsSearch = await this.search(productsSearchData);
            console.log('Search:', JSON.stringify(productsSearch.Data, null, 2));

            const productsUpdateData = {
            "ProductName": faker.person.fullName(),
            "ProductDescription": faker.lorem.words(3),
            "ProductImage": faker.lorem.paragraph(),
            "Price": faker.number.float({ min: 1, max: 100 }),
            "IsAvailable": faker.datatype.boolean(),
            "ProductType": faker.lorem.sentence(3),
            "Quantity": faker.number.int({ max: 9999 }),
            "Weight": faker.number.float({ min: 1, max: 100 }),
            "FinalPrice": faker.number.float({ min: 1, max: 100 }),

            };

            const productsUpdate = await this.update(products_Id, productsUpdateData);
            console.log('Update:', JSON.stringify(productsUpdate.Data, null, 2));

            const productsDelete = await this.delete(products_Id);
            console.log('Delete:', JSON.stringify(productsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during products operations:', error);
        }
    }
}
