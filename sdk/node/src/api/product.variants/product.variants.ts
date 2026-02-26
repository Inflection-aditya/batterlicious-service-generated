
import { ProductVariantsCreateModel, ProductVariantsUpdateModel, ProductVariantsSearchParams, ApiResponse } from './product.variants.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class ProductVariants {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<ProductVariantsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, ProductVariantsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductVariantsCreateModel>>('POST', 'product_variants', validatedData);
    }

    public async getById(product_variants_Id: string): Promise<ApiResponse<ProductVariantsCreateModel>> 
    {
        if (typeof product_variants_Id !== 'string') {
            throw new TypeError(`Expected 'product_variants_Id' to be a string, got ${typeof product_variants_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<ProductVariantsCreateModel>>('GET', `product_variants/${ product_variants_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<ProductVariantsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, ProductVariantsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<ProductVariantsCreateModel[]>>('GET', `product_variants/search`, validatedData);
    }

    public async update(product_variants_Id: string, data: Record<string, any>): Promise<ApiResponse<ProductVariantsCreateModel>> 
    {
        if (typeof product_variants_Id !== 'string') {
            throw new TypeError(`Expected 'product_variants_Id' to be a string, got ${typeof product_variants_Id}.`);
        }
        const validatedData = this.validateDataclass(data, ProductVariantsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<ProductVariantsCreateModel>>('PUT', `product_variants/${ product_variants_Id }`, validatedData);
    }

    public async delete(product_variants_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof product_variants_Id !== 'string') {
            throw new TypeError(`Expected 'product_variants_Id' to be a string, got ${typeof product_variants_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `product_variants/${ product_variants_Id }`);
    }

    public async productVariantsOperations(): Promise<void> 
    {
        try {
            const productVariantsCreateData = {
            "VariantName": faker.person.fullName(),
            "VariantType": faker.lorem.sentence(3),
            "PriceAdjustments": faker.lorem.sentence(3),
            "StockQuantity": faker.number.int({ max: 9999 }),

            };

            const productVariantsCreate = await this.create(productVariantsCreateData);
            console.log('Create:', JSON.stringify(productVariantsCreate.Data, null, 2));

            const product_variants_Id = productVariantsCreate.Data?.id; 
            if (!product_variants_Id) throw new Error('ProductVariants ID not returned.');

            const productVariantsGetById = await this.getById(product_variants_Id);
            console.log('GetById:', JSON.stringify(productVariantsGetById.Data, null, 2));

            const productVariantsSearchData = {
            "VariantName": faker.person.fullName(),
            "VariantType": faker.lorem.sentence(3),
            "PriceAdjustments": faker.lorem.sentence(3),
            "StockQuantity": faker.number.int({ max: 9999 }),

            };
            console.log('Search Params:', productVariantsSearchData);

            const productVariantsSearch = await this.search(productVariantsSearchData);
            console.log('Search:', JSON.stringify(productVariantsSearch.Data, null, 2));

            const productVariantsUpdateData = {
            "VariantName": faker.person.fullName(),
            "VariantType": faker.lorem.sentence(3),
            "PriceAdjustments": faker.lorem.sentence(3),
            "StockQuantity": faker.number.int({ max: 9999 }),

            };

            const productVariantsUpdate = await this.update(product_variants_Id, productVariantsUpdateData);
            console.log('Update:', JSON.stringify(productVariantsUpdate.Data, null, 2));

            const productVariantsDelete = await this.delete(product_variants_Id);
            console.log('Delete:', JSON.stringify(productVariantsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during product_variants operations:', error);
        }
    }
}
