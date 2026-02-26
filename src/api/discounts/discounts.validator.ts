import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    DiscountsCreateModel, 
    DiscountsUpdateModel, 
    DiscountsSearchFilters 
} from '../../domain.types/discounts.types';
import { DiscountType } from '../../domain.types/enums/discount.type.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class DiscountsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<DiscountsCreateModel> => {
        try {
            const discounts = joi.object({
                                DiscountName: joi.string().max(64).min(0).required(),
                DiscountType: joi.string().valid(...Object.values(DiscountType)).required(),
                DiscountValue: joi.number().integer().required(),
                MaxDiscountAmount: joi.number().required(),
                MinPurchaseAmount: joi.number().required(),
                ApplicableTo: joi.string().max(64).min(0).required(),
                CounponCode: joi.string().max(64).min(0).required(),
                UsageLimit: joi.number().integer().required(),
                ValidFrom: joi.date().iso().required(),
                ValidTo: joi.string().max(64).min(0).required(),
                ProductCategoriesId: joi.string().uuid().required(),
                ProductsId: joi.string().uuid().required(),
                VendorsId: joi.string().uuid().required()
            });
            await discounts.validateAsync(request.body);
            const model: DiscountsCreateModel = {
                            DiscountName: request.body.DiscountName ? request.body.DiscountName : null,
            DiscountType: request.body.DiscountType ? request.body.DiscountType : null,
            DiscountValue: request.body.DiscountValue ? request.body.DiscountValue : null,
            MaxDiscountAmount: request.body.MaxDiscountAmount ? request.body.MaxDiscountAmount : null,
            MinPurchaseAmount: request.body.MinPurchaseAmount ? request.body.MinPurchaseAmount : null,
            ApplicableTo: request.body.ApplicableTo ? request.body.ApplicableTo : null,
            CounponCode: request.body.CounponCode ? request.body.CounponCode : null,
            UsageLimit: request.body.UsageLimit ? request.body.UsageLimit : null,
            ValidFrom: request.body.ValidFrom ? request.body.ValidFrom : null,
            ValidTo: request.body.ValidTo ? request.body.ValidTo : null,
            ProductCategoriesId: request.body.ProductCategoriesId,
            ProductsId: request.body.ProductsId,
            VendorsId: request.body.VendorsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<DiscountsUpdateModel> => {
        try {
            const discounts = joi.object({
                                DiscountName: joi.string().max(64).min(0).optional(),
                DiscountType: joi.string().valid(...Object.values(DiscountType)).optional(),
                DiscountValue: joi.number().integer().optional(),
                MaxDiscountAmount: joi.number().optional(),
                MinPurchaseAmount: joi.number().optional(),
                ApplicableTo: joi.string().max(64).min(0).optional(),
                CounponCode: joi.string().max(64).min(0).optional(),
                UsageLimit: joi.number().integer().optional(),
                ValidFrom: joi.date().iso().optional(),
                ValidTo: joi.string().max(64).min(0).optional(),
                ProductCategoriesId: joi.string().uuid().optional(),
                ProductsId: joi.string().uuid().optional(),
                VendorsId: joi.string().uuid().optional()
            });
            await discounts.validateAsync(request.body);
            
            const model: DiscountsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'DiscountName')) {
                model.DiscountName = request.body.DiscountName;
            }
            if (TypeUtils.hasProperty(request.body, 'DiscountType')) {
                model.DiscountType = request.body.DiscountType;
            }
            if (TypeUtils.hasProperty(request.body, 'DiscountValue')) {
                model.DiscountValue = request.body.DiscountValue;
            }
            if (TypeUtils.hasProperty(request.body, 'MaxDiscountAmount')) {
                model.MaxDiscountAmount = request.body.MaxDiscountAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'MinPurchaseAmount')) {
                model.MinPurchaseAmount = request.body.MinPurchaseAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'ApplicableTo')) {
                model.ApplicableTo = request.body.ApplicableTo;
            }
            if (TypeUtils.hasProperty(request.body, 'CounponCode')) {
                model.CounponCode = request.body.CounponCode;
            }
            if (TypeUtils.hasProperty(request.body, 'UsageLimit')) {
                model.UsageLimit = request.body.UsageLimit;
            }
            if (TypeUtils.hasProperty(request.body, 'ValidFrom')) {
                model.ValidFrom = request.body.ValidFrom;
            }
            if (TypeUtils.hasProperty(request.body, 'ValidTo')) {
                model.ValidTo = request.body.ValidTo;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductCategoriesId')) {
                model.ProductCategoriesId = request.body.ProductCategoriesId;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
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
        : Promise<DiscountsSearchFilters> => {
        try {
            const discounts = joi.object({
                                discountName: joi.string().max(64).min(0).optional(),
                discountType: joi.string().valid(...Object.values(DiscountType)).optional(),
                discountValue: joi.number().integer().optional(),
                maxDiscountAmount: joi.number().optional(),
                minPurchaseAmount: joi.number().optional(),
                applicableTo: joi.string().max(64).min(0).optional(),
                counponCode: joi.string().max(64).min(0).optional(),
                usageLimit: joi.number().integer().optional(),
                validFrom: joi.date().iso().optional(),
                validTo: joi.string().max(64).min(0).optional(),
                productCategoriesId: joi.string().uuid().optional(),
                productsId: joi.string().uuid().optional(),
                vendorsId: joi.string().uuid().optional()
            });
            await discounts.validateAsync(request.query);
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

    private getSearchFilters = (query): DiscountsSearchFilters => {

        var filters = {};

        
        var discountName = query.discountName ? query.discountName : null;
        if (discountName != null) {
             filters['DiscountName'] = discountName;
        }
        var discountType = query.discountType ? query.discountType : null;
        if (discountType != null) {
             filters['DiscountType'] = discountType;
        }
        var discountValue = query.discountValue ? query.discountValue : null;
        if (discountValue != null) {
             filters['DiscountValue'] = discountValue;
        }
        var maxDiscountAmount = query.maxDiscountAmount ? query.maxDiscountAmount : null;
        if (maxDiscountAmount != null) {
             filters['MaxDiscountAmount'] = maxDiscountAmount;
        }
        var minPurchaseAmount = query.minPurchaseAmount ? query.minPurchaseAmount : null;
        if (minPurchaseAmount != null) {
             filters['MinPurchaseAmount'] = minPurchaseAmount;
        }
        var applicableTo = query.applicableTo ? query.applicableTo : null;
        if (applicableTo != null) {
             filters['ApplicableTo'] = applicableTo;
        }
        var counponCode = query.counponCode ? query.counponCode : null;
        if (counponCode != null) {
             filters['CounponCode'] = counponCode;
        }
        var usageLimit = query.usageLimit ? query.usageLimit : null;
        if (usageLimit != null) {
             filters['UsageLimit'] = usageLimit;
        }
        var validFrom = query.validFrom ? query.validFrom : null;
        if (validFrom != null) {
             filters['ValidFrom'] = validFrom;
        }
        var validTo = query.validTo ? query.validTo : null;
        if (validTo != null) {
             filters['ValidTo'] = validTo;
        }
        var productCategoriesId = query.productCategoriesId ? query.productCategoriesId : null;
        if (productCategoriesId != null) {
             filters['ProductCategoriesId'] = productCategoriesId;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }
        var vendorsId = query.vendorsId ? query.vendorsId : null;
        if (vendorsId != null) {
             filters['VendorsId'] = vendorsId;
        }

        return filters;
    };

}
