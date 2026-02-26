import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    ShoppingcartCreateModel, 
    ShoppingcartUpdateModel, 
    ShoppingcartSearchFilters 
} from '../../domain.types/shoppingcart.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class ShoppingcartValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<ShoppingcartCreateModel> => {
        try {
            const shoppingcarts = joi.object({
                                UserId: joi.string().uuid().required(),
                Quantity: joi.number().integer().required(),
                UnitPrice: joi.number().required(),
                SpecialInstructions: joi.string().max(64).min(0).required(),
                AddedAt: joi.date().iso().required(),
                ProductsId: joi.string().uuid().required(),
                VendorsId: joi.string().uuid().required(),
                ProductVariantsId: joi.string().uuid().required()
            });
            await shoppingcarts.validateAsync(request.body);
            const model: ShoppingcartCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            Quantity: request.body.Quantity ? request.body.Quantity : 1,
            UnitPrice: request.body.UnitPrice ? request.body.UnitPrice : null,
            SpecialInstructions: request.body.SpecialInstructions ? request.body.SpecialInstructions : null,
            AddedAt: request.body.AddedAt ? request.body.AddedAt : null,
            ProductsId: request.body.ProductsId,
            VendorsId: request.body.VendorsId,
            ProductVariantsId: request.body.ProductVariantsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<ShoppingcartUpdateModel> => {
        try {
            const shoppingcarts = joi.object({
                                UserId: joi.string().uuid().optional(),
                Quantity: joi.number().integer().optional(),
                UnitPrice: joi.number().optional(),
                SpecialInstructions: joi.string().max(64).min(0).optional(),
                AddedAt: joi.date().iso().optional(),
                ProductsId: joi.string().uuid().optional(),
                VendorsId: joi.string().uuid().optional(),
                ProductVariantsId: joi.string().uuid().optional()
            });
            await shoppingcarts.validateAsync(request.body);
            
            const model: ShoppingcartUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'Quantity')) {
                model.Quantity = request.body.Quantity;
            }
            if (TypeUtils.hasProperty(request.body, 'UnitPrice')) {
                model.UnitPrice = request.body.UnitPrice;
            }
            if (TypeUtils.hasProperty(request.body, 'SpecialInstructions')) {
                model.SpecialInstructions = request.body.SpecialInstructions;
            }
            if (TypeUtils.hasProperty(request.body, 'AddedAt')) {
                model.AddedAt = request.body.AddedAt;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
            }
            if (TypeUtils.hasProperty(request.body, 'VendorsId')) {
                model.VendorsId = request.body.VendorsId;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductVariantsId')) {
                model.ProductVariantsId = request.body.ProductVariantsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<ShoppingcartSearchFilters> => {
        try {
            const shoppingcarts = joi.object({
                                userId: joi.string().uuid().optional(),
                quantity: joi.number().integer().optional(),
                unitPrice: joi.number().optional(),
                specialInstructions: joi.string().max(64).min(0).optional(),
                addedAt: joi.date().iso().optional(),
                productsId: joi.string().uuid().optional(),
                vendorsId: joi.string().uuid().optional(),
                productVariantsId: joi.string().uuid().optional()
            });
            await shoppingcarts.validateAsync(request.query);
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

    private getSearchFilters = (query): ShoppingcartSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var quantity = query.quantity ? query.quantity : null;
        if (quantity != null) {
             filters['Quantity'] = quantity;
        }
        var unitPrice = query.unitPrice ? query.unitPrice : null;
        if (unitPrice != null) {
             filters['UnitPrice'] = unitPrice;
        }
        var specialInstructions = query.specialInstructions ? query.specialInstructions : null;
        if (specialInstructions != null) {
             filters['SpecialInstructions'] = specialInstructions;
        }
        var addedAt = query.addedAt ? query.addedAt : null;
        if (addedAt != null) {
             filters['AddedAt'] = addedAt;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }
        var vendorsId = query.vendorsId ? query.vendorsId : null;
        if (vendorsId != null) {
             filters['VendorsId'] = vendorsId;
        }
        var productVariantsId = query.productVariantsId ? query.productVariantsId : null;
        if (productVariantsId != null) {
             filters['ProductVariantsId'] = productVariantsId;
        }

        return filters;
    };

}
