import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    ProductVariantsCreateModel, 
    ProductVariantsUpdateModel, 
    ProductVariantsSearchFilters 
} from '../../domain.types/product.variants.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class ProductVariantsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<ProductVariantsCreateModel> => {
        try {
            const product_variants = joi.object({
                                VariantName: joi.string().max(64).min(0).required(),
                VariantType: joi.string().max(64).min(0).required(),
                PriceAdjustments: joi.string().max(64).min(0).required(),
                StockQuantity: joi.number().integer().required(),
                ProductsId: joi.string().uuid().required()
            });
            await product_variants.validateAsync(request.body);
            const model: ProductVariantsCreateModel = {
                            VariantName: request.body.VariantName ? request.body.VariantName : null,
            VariantType: request.body.VariantType ? request.body.VariantType : null,
            PriceAdjustments: request.body.PriceAdjustments ? request.body.PriceAdjustments : null,
            StockQuantity: request.body.StockQuantity ? request.body.StockQuantity : null,
            ProductsId: request.body.ProductsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<ProductVariantsUpdateModel> => {
        try {
            const product_variants = joi.object({
                                VariantName: joi.string().max(64).min(0).optional(),
                VariantType: joi.string().max(64).min(0).optional(),
                PriceAdjustments: joi.string().max(64).min(0).optional(),
                StockQuantity: joi.number().integer().optional(),
                ProductsId: joi.string().uuid().optional()
            });
            await product_variants.validateAsync(request.body);
            
            const model: ProductVariantsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'VariantName')) {
                model.VariantName = request.body.VariantName;
            }
            if (TypeUtils.hasProperty(request.body, 'VariantType')) {
                model.VariantType = request.body.VariantType;
            }
            if (TypeUtils.hasProperty(request.body, 'PriceAdjustments')) {
                model.PriceAdjustments = request.body.PriceAdjustments;
            }
            if (TypeUtils.hasProperty(request.body, 'StockQuantity')) {
                model.StockQuantity = request.body.StockQuantity;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<ProductVariantsSearchFilters> => {
        try {
            const product_variants = joi.object({
                                variantName: joi.string().max(64).min(0).optional(),
                variantType: joi.string().max(64).min(0).optional(),
                priceAdjustments: joi.string().max(64).min(0).optional(),
                stockQuantity: joi.number().integer().optional(),
                productsId: joi.string().uuid().optional()
            });
            await product_variants.validateAsync(request.query);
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

    private getSearchFilters = (query): ProductVariantsSearchFilters => {

        var filters = {};

        
        var variantName = query.variantName ? query.variantName : null;
        if (variantName != null) {
             filters['VariantName'] = variantName;
        }
        var variantType = query.variantType ? query.variantType : null;
        if (variantType != null) {
             filters['VariantType'] = variantType;
        }
        var priceAdjustments = query.priceAdjustments ? query.priceAdjustments : null;
        if (priceAdjustments != null) {
             filters['PriceAdjustments'] = priceAdjustments;
        }
        var stockQuantity = query.stockQuantity ? query.stockQuantity : null;
        if (stockQuantity != null) {
             filters['StockQuantity'] = stockQuantity;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }

        return filters;
    };

}
