import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    ProductCategoriesCreateModel, 
    ProductCategoriesUpdateModel, 
    ProductCategoriesSearchFilters 
} from '../../domain.types/product.categories.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class ProductCategoriesValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<ProductCategoriesCreateModel> => {
        try {
            const product_categories = joi.object({
                                CategoryName: joi.any().required(),
                CategoryImage: joi.any().required(),
                IsActive: joi.boolean().required()
            });
            await product_categories.validateAsync(request.body);
            const model: ProductCategoriesCreateModel = {
                            CategoryName: request.body.CategoryName ? request.body.CategoryName : null,
            CategoryImage: request.body.CategoryImage ? request.body.CategoryImage : null,
            IsActive: request.body.IsActive ? request.body.IsActive : true,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<ProductCategoriesUpdateModel> => {
        try {
            const product_categories = joi.object({
                                CategoryName: joi.any().optional(),
                CategoryImage: joi.any().optional(),
                IsActive: joi.boolean().optional()
            });
            await product_categories.validateAsync(request.body);
            
            const model: ProductCategoriesUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'CategoryName')) {
                model.CategoryName = request.body.CategoryName;
            }
            if (TypeUtils.hasProperty(request.body, 'CategoryImage')) {
                model.CategoryImage = request.body.CategoryImage;
            }
            if (TypeUtils.hasProperty(request.body, 'IsActive')) {
                model.IsActive = request.body.IsActive;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<ProductCategoriesSearchFilters> => {
        try {
            const product_categories = joi.object({
                                categoryName: joi.any().optional(),
                categoryImage: joi.any().optional(),
                isActive: joi.boolean().optional()
            });
            await product_categories.validateAsync(request.query);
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

    private getSearchFilters = (query): ProductCategoriesSearchFilters => {

        var filters = {};

        
        var categoryName = query.categoryName ? query.categoryName : null;
        if (categoryName != null) {
             filters['CategoryName'] = categoryName;
        }
        var categoryImage = query.categoryImage ? query.categoryImage : null;
        if (categoryImage != null) {
             filters['CategoryImage'] = categoryImage;
        }
        var isActive = query.isActive ? query.isActive : null;
        if (isActive != null) {
             filters['IsActive'] = isActive;
        }

        return filters;
    };

}
