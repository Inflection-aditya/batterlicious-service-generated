import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    UserReviewsCreateModel, 
    UserReviewsUpdateModel, 
    UserReviewsSearchFilters 
} from '../../domain.types/user.reviews.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class UserReviewsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<UserReviewsCreateModel> => {
        try {
            const user_reviews = joi.object({
                                UserId: joi.string().uuid().required(),
                ReviewType: joi.string().max(64).min(0).required(),
                OverallRating: joi.number().integer().required(),
                FoodQualityRating: joi.number().integer().required(),
                PackagingRating: joi.number().integer().required(),
                ValueRating: joi.number().integer().required(),
                ServiceRating: joi.number().integer().required(),
                ReviewTitle: joi.string().max(64).min(0).required(),
                ReviewText: joi.any().required(),
                VendorsId: joi.string().uuid().required(),
                DeliveryPartnerId: joi.string().uuid().required(),
                ProductsId: joi.string().uuid().required(),
                OrderId: joi.string().uuid().required()
            });
            await user_reviews.validateAsync(request.body);
            const model: UserReviewsCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            ReviewType: request.body.ReviewType ? request.body.ReviewType : null,
            OverallRating: request.body.OverallRating ? request.body.OverallRating : null,
            FoodQualityRating: request.body.FoodQualityRating ? request.body.FoodQualityRating : null,
            PackagingRating: request.body.PackagingRating ? request.body.PackagingRating : null,
            ValueRating: request.body.ValueRating ? request.body.ValueRating : null,
            ServiceRating: request.body.ServiceRating ? request.body.ServiceRating : null,
            ReviewTitle: request.body.ReviewTitle ? request.body.ReviewTitle : null,
            ReviewText: request.body.ReviewText ? request.body.ReviewText : null,
            VendorsId: request.body.VendorsId,
            DeliveryPartnerId: request.body.DeliveryPartnerId,
            ProductsId: request.body.ProductsId,
            OrderId: request.body.OrderId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<UserReviewsUpdateModel> => {
        try {
            const user_reviews = joi.object({
                                UserId: joi.string().uuid().optional(),
                ReviewType: joi.string().max(64).min(0).optional(),
                OverallRating: joi.number().integer().optional(),
                FoodQualityRating: joi.number().integer().optional(),
                PackagingRating: joi.number().integer().optional(),
                ValueRating: joi.number().integer().optional(),
                ServiceRating: joi.number().integer().optional(),
                ReviewTitle: joi.string().max(64).min(0).optional(),
                ReviewText: joi.any().optional(),
                VendorsId: joi.string().uuid().optional(),
                DeliveryPartnerId: joi.string().uuid().optional(),
                ProductsId: joi.string().uuid().optional(),
                OrderId: joi.string().uuid().optional()
            });
            await user_reviews.validateAsync(request.body);
            
            const model: UserReviewsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'ReviewType')) {
                model.ReviewType = request.body.ReviewType;
            }
            if (TypeUtils.hasProperty(request.body, 'OverallRating')) {
                model.OverallRating = request.body.OverallRating;
            }
            if (TypeUtils.hasProperty(request.body, 'FoodQualityRating')) {
                model.FoodQualityRating = request.body.FoodQualityRating;
            }
            if (TypeUtils.hasProperty(request.body, 'PackagingRating')) {
                model.PackagingRating = request.body.PackagingRating;
            }
            if (TypeUtils.hasProperty(request.body, 'ValueRating')) {
                model.ValueRating = request.body.ValueRating;
            }
            if (TypeUtils.hasProperty(request.body, 'ServiceRating')) {
                model.ServiceRating = request.body.ServiceRating;
            }
            if (TypeUtils.hasProperty(request.body, 'ReviewTitle')) {
                model.ReviewTitle = request.body.ReviewTitle;
            }
            if (TypeUtils.hasProperty(request.body, 'ReviewText')) {
                model.ReviewText = request.body.ReviewText;
            }
            if (TypeUtils.hasProperty(request.body, 'VendorsId')) {
                model.VendorsId = request.body.VendorsId;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliveryPartnerId')) {
                model.DeliveryPartnerId = request.body.DeliveryPartnerId;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
            }
            if (TypeUtils.hasProperty(request.body, 'OrderId')) {
                model.OrderId = request.body.OrderId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<UserReviewsSearchFilters> => {
        try {
            const user_reviews = joi.object({
                                userId: joi.string().uuid().optional(),
                reviewType: joi.string().max(64).min(0).optional(),
                overallRating: joi.number().integer().optional(),
                foodQualityRating: joi.number().integer().optional(),
                packagingRating: joi.number().integer().optional(),
                valueRating: joi.number().integer().optional(),
                serviceRating: joi.number().integer().optional(),
                reviewTitle: joi.string().max(64).min(0).optional(),
                reviewText: joi.any().optional(),
                vendorsId: joi.string().uuid().optional(),
                deliveryPartnerId: joi.string().uuid().optional(),
                productsId: joi.string().uuid().optional(),
                orderId: joi.string().uuid().optional()
            });
            await user_reviews.validateAsync(request.query);
            const filters = this.getSearchFilters(request.query);
            const baseFilters = await this.getBaseSearchFilters(request);
            return {
                ...baseFilters,
                ...filters
            };
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    private getSearchFilters = (query): UserReviewsSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var reviewType = query.reviewType ? query.reviewType : null;
        if (reviewType != null) {
             filters['ReviewType'] = reviewType;
        }
        var overallRating = query.overallRating ? query.overallRating : null;
        if (overallRating != null) {
             filters['OverallRating'] = overallRating;
        }
        var foodQualityRating = query.foodQualityRating ? query.foodQualityRating : null;
        if (foodQualityRating != null) {
             filters['FoodQualityRating'] = foodQualityRating;
        }
        var packagingRating = query.packagingRating ? query.packagingRating : null;
        if (packagingRating != null) {
             filters['PackagingRating'] = packagingRating;
        }
        var valueRating = query.valueRating ? query.valueRating : null;
        if (valueRating != null) {
             filters['ValueRating'] = valueRating;
        }
        var serviceRating = query.serviceRating ? query.serviceRating : null;
        if (serviceRating != null) {
             filters['ServiceRating'] = serviceRating;
        }
        var reviewTitle = query.reviewTitle ? query.reviewTitle : null;
        if (reviewTitle != null) {
             filters['ReviewTitle'] = reviewTitle;
        }
        var reviewText = query.reviewText ? query.reviewText : null;
        if (reviewText != null) {
             filters['ReviewText'] = reviewText;
        }
        var vendorsId = query.vendorsId ? query.vendorsId : null;
        if (vendorsId != null) {
             filters['VendorsId'] = vendorsId;
        }
        var deliveryPartnerId = query.deliveryPartnerId ? query.deliveryPartnerId : null;
        if (deliveryPartnerId != null) {
             filters['DeliveryPartnerId'] = deliveryPartnerId;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }
        var orderId = query.orderId ? query.orderId : null;
        if (orderId != null) {
             filters['OrderId'] = orderId;
        }

        return filters;
    };

}
