
import { UserReviewsCreateModel, UserReviewsUpdateModel, UserReviewsSearchParams, ApiResponse } from './user.reviews.model';
import { APIClient } from '../client';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { faker } from '@faker-js/faker';

export class UserReviews {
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

    public async create(data: Record<string, any>): Promise<ApiResponse<UserReviewsCreateModel>> 
    {
        const validatedData = this.validateDataclass(data, UserReviewsCreateModel);
        return this.apiClient.makeRequest<ApiResponse<UserReviewsCreateModel>>('POST', 'user_reviews', validatedData);
    }

    public async getById(user_reviews_Id: string): Promise<ApiResponse<UserReviewsCreateModel>> 
    {
        if (typeof user_reviews_Id !== 'string') {
            throw new TypeError(`Expected 'user_reviews_Id' to be a string, got ${typeof user_reviews_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<UserReviewsCreateModel>>('GET', `user_reviews/${ user_reviews_Id }`);
    }

    public async search(queryParams: Record<string, any>): Promise<ApiResponse<UserReviewsCreateModel[]>> 
    {
        const validatedData = this.validateDataclass(queryParams, UserReviewsSearchParams);
        return this.apiClient.makeRequest<ApiResponse<UserReviewsCreateModel[]>>('GET', `user_reviews/search`, validatedData);
    }

    public async update(user_reviews_Id: string, data: Record<string, any>): Promise<ApiResponse<UserReviewsCreateModel>> 
    {
        if (typeof user_reviews_Id !== 'string') {
            throw new TypeError(`Expected 'user_reviews_Id' to be a string, got ${typeof user_reviews_Id}.`);
        }
        const validatedData = this.validateDataclass(data, UserReviewsUpdateModel);
        return this.apiClient.makeRequest<ApiResponse<UserReviewsCreateModel>>('PUT', `user_reviews/${ user_reviews_Id }`, validatedData);
    }

    public async delete(user_reviews_Id: string): Promise<ApiResponse<void>> 
    {
        if (typeof user_reviews_Id !== 'string') {
            throw new TypeError(`Expected 'user_reviews_Id' to be a string, got ${typeof user_reviews_Id}.`);
        }
        return this.apiClient.makeRequest<ApiResponse<void>>('DELETE', `user_reviews/${ user_reviews_Id }`);
    }

    public async userReviewsOperations(): Promise<void> 
    {
        try {
            const userReviewsCreateData = {
            "UserId": "{{USER_ID}}",
            "ReviewType": faker.lorem.sentence(3),
            "OverallRating": faker.number.int({ max: 9999 }),
            "FoodQualityRating": faker.number.int({ max: 9999 }),
            "PackagingRating": faker.number.int({ max: 9999 }),
            "ValueRating": faker.number.int({ max: 9999 }),
            "ServiceRating": faker.number.int({ max: 9999 }),
            "ReviewTitle": faker.lorem.sentence(3),
            "ReviewText": faker.lorem.paragraph(),

            };

            const userReviewsCreate = await this.create(userReviewsCreateData);
            console.log('Create:', JSON.stringify(userReviewsCreate.Data, null, 2));

            const user_reviews_Id = userReviewsCreate.Data?.id; 
            if (!user_reviews_Id) throw new Error('UserReviews ID not returned.');

            const userReviewsGetById = await this.getById(user_reviews_Id);
            console.log('GetById:', JSON.stringify(userReviewsGetById.Data, null, 2));

            const userReviewsSearchData = {
            "UserId": "{{USER_ID}}",
            "ReviewType": faker.lorem.sentence(3),
            "OverallRating": faker.number.int({ max: 9999 }),
            "FoodQualityRating": faker.number.int({ max: 9999 }),
            "PackagingRating": faker.number.int({ max: 9999 }),
            "ValueRating": faker.number.int({ max: 9999 }),
            "ServiceRating": faker.number.int({ max: 9999 }),
            "ReviewTitle": faker.lorem.sentence(3),
            "ReviewText": faker.lorem.paragraph(),

            };
            console.log('Search Params:', userReviewsSearchData);

            const userReviewsSearch = await this.search(userReviewsSearchData);
            console.log('Search:', JSON.stringify(userReviewsSearch.Data, null, 2));

            const userReviewsUpdateData = {
            "UserId": "{{USER_ID}}",
            "ReviewType": faker.lorem.sentence(3),
            "OverallRating": faker.number.int({ max: 9999 }),
            "FoodQualityRating": faker.number.int({ max: 9999 }),
            "PackagingRating": faker.number.int({ max: 9999 }),
            "ValueRating": faker.number.int({ max: 9999 }),
            "ServiceRating": faker.number.int({ max: 9999 }),
            "ReviewTitle": faker.lorem.sentence(3),
            "ReviewText": faker.lorem.paragraph(),

            };

            const userReviewsUpdate = await this.update(user_reviews_Id, userReviewsUpdateData);
            console.log('Update:', JSON.stringify(userReviewsUpdate.Data, null, 2));

            const userReviewsDelete = await this.delete(user_reviews_Id);
            console.log('Delete:', JSON.stringify(userReviewsDelete.Data, null, 2));

        } catch (error) {
            console.error('Error during user_reviews operations:', error);
        }
    }
}
