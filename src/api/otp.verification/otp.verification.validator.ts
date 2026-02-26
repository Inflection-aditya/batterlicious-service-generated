import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    OtpVerificationCreateModel, 
    OtpVerificationUpdateModel, 
    OtpVerificationSearchFilters 
} from '../../domain.types/otp.verification.types';
import { OtpPurpose } from '../../domain.types/enums/otp.purpose.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class OtpVerificationValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<OtpVerificationCreateModel> => {
        try {
            const otp_verifications = joi.object({
                                Phone: joi.string().max(64).min(0).required(),
                Otp: joi.string().max(64).min(0).required(),
                Purpose: joi.string().valid(...Object.values(OtpPurpose)).required(),
                IsVerified: joi.boolean().required(),
                Attempts: joi.number().integer().required(),
                ExpiresAt: joi.date().iso().required(),
                VerifiedAt: joi.date().iso().required()
            });
            await otp_verifications.validateAsync(request.body);
            const model: OtpVerificationCreateModel = {
                            Phone: request.body.Phone ? request.body.Phone : null,
            Otp: request.body.Otp ? request.body.Otp : null,
            Purpose: request.body.Purpose ? request.body.Purpose : null,
            IsVerified: request.body.IsVerified ? request.body.IsVerified : false,
            Attempts: request.body.Attempts ? request.body.Attempts : 0,
            ExpiresAt: request.body.ExpiresAt ? request.body.ExpiresAt : null,
            VerifiedAt: request.body.VerifiedAt ? request.body.VerifiedAt : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<OtpVerificationUpdateModel> => {
        try {
            const otp_verifications = joi.object({
                                Phone: joi.string().max(64).min(0).optional(),
                Otp: joi.string().max(64).min(0).optional(),
                Purpose: joi.string().valid(...Object.values(OtpPurpose)).optional(),
                IsVerified: joi.boolean().optional(),
                Attempts: joi.number().integer().optional(),
                ExpiresAt: joi.date().iso().optional(),
                VerifiedAt: joi.date().iso().optional()
            });
            await otp_verifications.validateAsync(request.body);
            
            const model: OtpVerificationUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'Phone')) {
                model.Phone = request.body.Phone;
            }
            if (TypeUtils.hasProperty(request.body, 'Otp')) {
                model.Otp = request.body.Otp;
            }
            if (TypeUtils.hasProperty(request.body, 'Purpose')) {
                model.Purpose = request.body.Purpose;
            }
            if (TypeUtils.hasProperty(request.body, 'IsVerified')) {
                model.IsVerified = request.body.IsVerified;
            }
            if (TypeUtils.hasProperty(request.body, 'Attempts')) {
                model.Attempts = request.body.Attempts;
            }
            if (TypeUtils.hasProperty(request.body, 'ExpiresAt')) {
                model.ExpiresAt = request.body.ExpiresAt;
            }
            if (TypeUtils.hasProperty(request.body, 'VerifiedAt')) {
                model.VerifiedAt = request.body.VerifiedAt;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<OtpVerificationSearchFilters> => {
        try {
            const otp_verifications = joi.object({
                                phone: joi.string().max(64).min(0).optional(),
                otp: joi.string().max(64).min(0).optional(),
                purpose: joi.string().valid(...Object.values(OtpPurpose)).optional(),
                isVerified: joi.boolean().optional(),
                attempts: joi.number().integer().optional(),
                expiresAt: joi.date().iso().optional(),
                verifiedAt: joi.date().iso().optional()
            });
            await otp_verifications.validateAsync(request.query);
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

    private getSearchFilters = (query): OtpVerificationSearchFilters => {

        var filters = {};

        
        var phone = query.phone ? query.phone : null;
        if (phone != null) {
             filters['Phone'] = phone;
        }
        var otp = query.otp ? query.otp : null;
        if (otp != null) {
             filters['Otp'] = otp;
        }
        var purpose = query.purpose ? query.purpose : null;
        if (purpose != null) {
             filters['Purpose'] = purpose;
        }
        var isVerified = query.isVerified ? query.isVerified : null;
        if (isVerified != null) {
             filters['IsVerified'] = isVerified;
        }
        var attempts = query.attempts ? query.attempts : null;
        if (attempts != null) {
             filters['Attempts'] = attempts;
        }
        var expiresAt = query.expiresAt ? query.expiresAt : null;
        if (expiresAt != null) {
             filters['ExpiresAt'] = expiresAt;
        }
        var verifiedAt = query.verifiedAt ? query.verifiedAt : null;
        if (verifiedAt != null) {
             filters['VerifiedAt'] = verifiedAt;
        }

        return filters;
    };

}
