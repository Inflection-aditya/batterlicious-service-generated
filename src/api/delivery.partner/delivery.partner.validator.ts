import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    DeliveryPartnerCreateModel, 
    DeliveryPartnerUpdateModel, 
    DeliveryPartnerSearchFilters 
} from '../../domain.types/delivery.partner.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class DeliveryPartnerValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<DeliveryPartnerCreateModel> => {
        try {
            const delivery_partners = joi.object({
                                PartnerName: joi.string().max(64).min(0).required(),
                PartnerType: joi.string().max(64).min(0).required(),
                Phone: joi.string().max(64).min(0).required(),
                Email: joi.string().max(64).min(0).required(),
                VehicleType: joi.string().max(64).min(0).required(),
                VehicleNo: joi.string().max(64).min(0).required(),
                LicenseNo: joi.string().max(64).min(0).required(),
                CoverageAreas: joi.string().max(64).min(0).required(),
                Rating: joi.number().integer().required()
            });
            await delivery_partners.validateAsync(request.body);
            const model: DeliveryPartnerCreateModel = {
                            PartnerName: request.body.PartnerName ? request.body.PartnerName : null,
            PartnerType: request.body.PartnerType ? request.body.PartnerType : null,
            Phone: request.body.Phone ? request.body.Phone : null,
            Email: request.body.Email ? request.body.Email : null,
            VehicleType: request.body.VehicleType ? request.body.VehicleType : null,
            VehicleNo: request.body.VehicleNo ? request.body.VehicleNo : null,
            LicenseNo: request.body.LicenseNo ? request.body.LicenseNo : null,
            CoverageAreas: request.body.CoverageAreas ? request.body.CoverageAreas : null,
            Rating: request.body.Rating ? request.body.Rating : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<DeliveryPartnerUpdateModel> => {
        try {
            const delivery_partners = joi.object({
                                PartnerName: joi.string().max(64).min(0).optional(),
                PartnerType: joi.string().max(64).min(0).optional(),
                Phone: joi.string().max(64).min(0).optional(),
                Email: joi.string().max(64).min(0).optional(),
                VehicleType: joi.string().max(64).min(0).optional(),
                VehicleNo: joi.string().max(64).min(0).optional(),
                LicenseNo: joi.string().max(64).min(0).optional(),
                CoverageAreas: joi.string().max(64).min(0).optional(),
                Rating: joi.number().integer().optional()
            });
            await delivery_partners.validateAsync(request.body);
            
            const model: DeliveryPartnerUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'PartnerName')) {
                model.PartnerName = request.body.PartnerName;
            }
            if (TypeUtils.hasProperty(request.body, 'PartnerType')) {
                model.PartnerType = request.body.PartnerType;
            }
            if (TypeUtils.hasProperty(request.body, 'Phone')) {
                model.Phone = request.body.Phone;
            }
            if (TypeUtils.hasProperty(request.body, 'Email')) {
                model.Email = request.body.Email;
            }
            if (TypeUtils.hasProperty(request.body, 'VehicleType')) {
                model.VehicleType = request.body.VehicleType;
            }
            if (TypeUtils.hasProperty(request.body, 'VehicleNo')) {
                model.VehicleNo = request.body.VehicleNo;
            }
            if (TypeUtils.hasProperty(request.body, 'LicenseNo')) {
                model.LicenseNo = request.body.LicenseNo;
            }
            if (TypeUtils.hasProperty(request.body, 'CoverageAreas')) {
                model.CoverageAreas = request.body.CoverageAreas;
            }
            if (TypeUtils.hasProperty(request.body, 'Rating')) {
                model.Rating = request.body.Rating;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<DeliveryPartnerSearchFilters> => {
        try {
            const delivery_partners = joi.object({
                                partnerName: joi.string().max(64).min(0).optional(),
                partnerType: joi.string().max(64).min(0).optional(),
                phone: joi.string().max(64).min(0).optional(),
                email: joi.string().max(64).min(0).optional(),
                vehicleType: joi.string().max(64).min(0).optional(),
                vehicleNo: joi.string().max(64).min(0).optional(),
                licenseNo: joi.string().max(64).min(0).optional(),
                coverageAreas: joi.string().max(64).min(0).optional(),
                rating: joi.number().integer().optional()
            });
            await delivery_partners.validateAsync(request.query);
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

    private getSearchFilters = (query): DeliveryPartnerSearchFilters => {

        var filters = {};

        
        var partnerName = query.partnerName ? query.partnerName : null;
        if (partnerName != null) {
             filters['PartnerName'] = partnerName;
        }
        var partnerType = query.partnerType ? query.partnerType : null;
        if (partnerType != null) {
             filters['PartnerType'] = partnerType;
        }
        var phone = query.phone ? query.phone : null;
        if (phone != null) {
             filters['Phone'] = phone;
        }
        var email = query.email ? query.email : null;
        if (email != null) {
             filters['Email'] = email;
        }
        var vehicleType = query.vehicleType ? query.vehicleType : null;
        if (vehicleType != null) {
             filters['VehicleType'] = vehicleType;
        }
        var vehicleNo = query.vehicleNo ? query.vehicleNo : null;
        if (vehicleNo != null) {
             filters['VehicleNo'] = vehicleNo;
        }
        var licenseNo = query.licenseNo ? query.licenseNo : null;
        if (licenseNo != null) {
             filters['LicenseNo'] = licenseNo;
        }
        var coverageAreas = query.coverageAreas ? query.coverageAreas : null;
        if (coverageAreas != null) {
             filters['CoverageAreas'] = coverageAreas;
        }
        var rating = query.rating ? query.rating : null;
        if (rating != null) {
             filters['Rating'] = rating;
        }

        return filters;
    };

}
