import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    InventoryCreateModel, 
    InventoryUpdateModel, 
    InventorySearchFilters 
} from '../../domain.types/inventory.types';
import { Inventorytype } from '../../domain.types/enums/inventorytype.enum';
import { InventoryReferenceType } from '../../domain.types/enums/inventory.reference.type.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class InventoryValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<InventoryCreateModel> => {
        try {
            const inventories = joi.object({
                                ChangeType: joi.string().valid(...Object.values(Inventorytype)).required(),
                QuantityChange: joi.number().integer().required(),
                QuantityBefore: joi.number().integer().required(),
                QuantityAfter: joi.number().integer().required(),
                ReferenceType: joi.string().valid(...Object.values(InventoryReferenceType)).required(),
                Notes: joi.string().max(64).min(0).required(),
                ProductsId: joi.string().uuid().required(),
                ProductVariantsId: joi.string().uuid().required()
            });
            await inventories.validateAsync(request.body);
            const model: InventoryCreateModel = {
                            ChangeType: request.body.ChangeType ? request.body.ChangeType : null,
            QuantityChange: request.body.QuantityChange ? request.body.QuantityChange : null,
            QuantityBefore: request.body.QuantityBefore ? request.body.QuantityBefore : null,
            QuantityAfter: request.body.QuantityAfter ? request.body.QuantityAfter : null,
            ReferenceType: request.body.ReferenceType ? request.body.ReferenceType : null,
            Notes: request.body.Notes ? request.body.Notes : null,
            ProductsId: request.body.ProductsId,
            ProductVariantsId: request.body.ProductVariantsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<InventoryUpdateModel> => {
        try {
            const inventories = joi.object({
                                ChangeType: joi.string().valid(...Object.values(Inventorytype)).optional(),
                QuantityChange: joi.number().integer().optional(),
                QuantityBefore: joi.number().integer().optional(),
                QuantityAfter: joi.number().integer().optional(),
                ReferenceType: joi.string().valid(...Object.values(InventoryReferenceType)).optional(),
                Notes: joi.string().max(64).min(0).optional(),
                ProductsId: joi.string().uuid().optional(),
                ProductVariantsId: joi.string().uuid().optional()
            });
            await inventories.validateAsync(request.body);
            
            const model: InventoryUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'ChangeType')) {
                model.ChangeType = request.body.ChangeType;
            }
            if (TypeUtils.hasProperty(request.body, 'QuantityChange')) {
                model.QuantityChange = request.body.QuantityChange;
            }
            if (TypeUtils.hasProperty(request.body, 'QuantityBefore')) {
                model.QuantityBefore = request.body.QuantityBefore;
            }
            if (TypeUtils.hasProperty(request.body, 'QuantityAfter')) {
                model.QuantityAfter = request.body.QuantityAfter;
            }
            if (TypeUtils.hasProperty(request.body, 'ReferenceType')) {
                model.ReferenceType = request.body.ReferenceType;
            }
            if (TypeUtils.hasProperty(request.body, 'Notes')) {
                model.Notes = request.body.Notes;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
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
        : Promise<InventorySearchFilters> => {
        try {
            const inventories = joi.object({
                                changeType: joi.string().valid(...Object.values(Inventorytype)).optional(),
                quantityChange: joi.number().integer().optional(),
                quantityBefore: joi.number().integer().optional(),
                quantityAfter: joi.number().integer().optional(),
                referenceType: joi.string().valid(...Object.values(InventoryReferenceType)).optional(),
                notes: joi.string().max(64).min(0).optional(),
                productsId: joi.string().uuid().optional(),
                productVariantsId: joi.string().uuid().optional()
            });
            await inventories.validateAsync(request.query);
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

    private getSearchFilters = (query): InventorySearchFilters => {

        var filters = {};

        
        var changeType = query.changeType ? query.changeType : null;
        if (changeType != null) {
             filters['ChangeType'] = changeType;
        }
        var quantityChange = query.quantityChange ? query.quantityChange : null;
        if (quantityChange != null) {
             filters['QuantityChange'] = quantityChange;
        }
        var quantityBefore = query.quantityBefore ? query.quantityBefore : null;
        if (quantityBefore != null) {
             filters['QuantityBefore'] = quantityBefore;
        }
        var quantityAfter = query.quantityAfter ? query.quantityAfter : null;
        if (quantityAfter != null) {
             filters['QuantityAfter'] = quantityAfter;
        }
        var referenceType = query.referenceType ? query.referenceType : null;
        if (referenceType != null) {
             filters['ReferenceType'] = referenceType;
        }
        var notes = query.notes ? query.notes : null;
        if (notes != null) {
             filters['Notes'] = notes;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }
        var productVariantsId = query.productVariantsId ? query.productVariantsId : null;
        if (productVariantsId != null) {
             filters['ProductVariantsId'] = productVariantsId;
        }

        return filters;
    };

}
