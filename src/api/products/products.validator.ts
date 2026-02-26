import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    ProductsCreateModel, 
    ProductsUpdateModel, 
    ProductsSearchFilters 
} from '../../domain.types/products.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class ProductsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<ProductsCreateModel> => {
        try {
            const products = joi.object({
                                ProductName: joi.string().max(64).min(0).required(),
                ProductDescription: joi.string().max(64).min(0).required(),
                ProductImage: joi.any().required(),
                Price: joi.number().required(),
                IsAvailable: joi.boolean().required(),
                ProductType: joi.string().max(64).min(0).required(),
                Quantity: joi.number().integer().required(),
                Weight: joi.number().required(),
                FinalPrice: joi.number().required(),
                ProductcategoriesId: joi.string().uuid().required(),
                VendorsId: joi.string().uuid().required()
            });
            await products.validateAsync(request.body);
            const model: ProductsCreateModel = {
                            ProductName: request.body.ProductName ? request.body.ProductName : null,
            ProductDescription: request.body.ProductDescription ? request.body.ProductDescription : null,
            ProductImage: request.body.ProductImage ? request.body.ProductImage : null,
            Price: request.body.Price ? request.body.Price : null,
            IsAvailable: request.body.IsAvailable ? request.body.IsAvailable : true,
            ProductType: request.body.ProductType ? request.body.ProductType : null,
            Quantity: request.body.Quantity ? request.body.Quantity : null,
            Weight: request.body.Weight ? request.body.Weight : null,
            FinalPrice: request.body.FinalPrice ? request.body.FinalPrice : null,
            ProductcategoriesId: request.body.ProductcategoriesId,
            VendorsId: request.body.VendorsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<ProductsUpdateModel> => {
        try {
            const products = joi.object({
                                ProductName: joi.string().max(64).min(0).optional(),
                ProductDescription: joi.string().max(64).min(0).optional(),
                ProductImage: joi.any().optional(),
                Price: joi.number().optional(),
                IsAvailable: joi.boolean().optional(),
                ProductType: joi.string().max(64).min(0).optional(),
                Quantity: joi.number().integer().optional(),
                Weight: joi.number().optional(),
                FinalPrice: joi.number().optional(),
                ProductcategoriesId: joi.string().uuid().optional(),
                VendorsId: joi.string().uuid().optional()
            });
            await products.validateAsync(request.body);
            
            const model: ProductsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'ProductName')) {
                model.ProductName = request.body.ProductName;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductDescription')) {
                model.ProductDescription = request.body.ProductDescription;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductImage')) {
                model.ProductImage = request.body.ProductImage;
            }
            if (TypeUtils.hasProperty(request.body, 'Price')) {
                model.Price = request.body.Price;
            }
            if (TypeUtils.hasProperty(request.body, 'IsAvailable')) {
                model.IsAvailable = request.body.IsAvailable;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductType')) {
                model.ProductType = request.body.ProductType;
            }
            if (TypeUtils.hasProperty(request.body, 'Quantity')) {
                model.Quantity = request.body.Quantity;
            }
            if (TypeUtils.hasProperty(request.body, 'Weight')) {
                model.Weight = request.body.Weight;
            }
            if (TypeUtils.hasProperty(request.body, 'FinalPrice')) {
                model.FinalPrice = request.body.FinalPrice;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductcategoriesId')) {
                model.ProductcategoriesId = request.body.ProductcategoriesId;
            }
            if (TypeUtils.hasProperty(request.body, 'VendorsId')) {
                model.VendorsId = request.body.VendorsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<ProductsSearchFilters> => {
        try {
            const products = joi.object({
                                productName: joi.string().max(64).min(0).optional(),
                productDescription: joi.string().max(64).min(0).optional(),
                productImage: joi.any().optional(),
                price: joi.number().optional(),
                isAvailable: joi.boolean().optional(),
                productType: joi.string().max(64).min(0).optional(),
                quantity: joi.number().integer().optional(),
                weight: joi.number().optional(),
                finalPrice: joi.number().optional(),
                productcategoriesId: joi.string().uuid().optional(),
                vendorsId: joi.string().uuid().optional()
            });
            await products.validateAsync(request.query);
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

    private getSearchFilters = (query): ProductsSearchFilters => {

        var filters = {};

        
        var productName = query.productName ? query.productName : null;
        if (productName != null) {
             filters['ProductName'] = productName;
        }
        var productDescription = query.productDescription ? query.productDescription : null;
        if (productDescription != null) {
             filters['ProductDescription'] = productDescription;
        }
        var productImage = query.productImage ? query.productImage : null;
        if (productImage != null) {
             filters['ProductImage'] = productImage;
        }
        var price = query.price ? query.price : null;
        if (price != null) {
             filters['Price'] = price;
        }
        var isAvailable = query.isAvailable ? query.isAvailable : null;
        if (isAvailable != null) {
             filters['IsAvailable'] = isAvailable;
        }
        var productType = query.productType ? query.productType : null;
        if (productType != null) {
             filters['ProductType'] = productType;
        }
        var quantity = query.quantity ? query.quantity : null;
        if (quantity != null) {
             filters['Quantity'] = quantity;
        }
        var weight = query.weight ? query.weight : null;
        if (weight != null) {
             filters['Weight'] = weight;
        }
        var finalPrice = query.finalPrice ? query.finalPrice : null;
        if (finalPrice != null) {
             filters['FinalPrice'] = finalPrice;
        }
        var productcategoriesId = query.productcategoriesId ? query.productcategoriesId : null;
        if (productcategoriesId != null) {
             filters['ProductcategoriesId'] = productcategoriesId;
        }
        var vendorsId = query.vendorsId ? query.vendorsId : null;
        if (vendorsId != null) {
             filters['VendorsId'] = vendorsId;
        }

        return filters;
    };

}
