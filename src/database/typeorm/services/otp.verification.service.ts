import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    OtpVerificationCreateModel,
    OtpVerificationResponseDto,
    OtpVerificationSearchFilters,
    OtpVerificationSearchResults,
    OtpVerificationUpdateModel } from '../../../domain.types/otp.verification.types';
import { OtpVerificationMapper } from '../../mappers/otp.verification.mapper';

import { OtpVerification } from '../models/otp.verification.entity';

///////////////////////////////////////////////////////////////////////

export class OtpVerificationService extends BaseService {

    //#region Repositories

    
    _otpVerificationRepository: Repository<OtpVerification> = Source.getRepository(OtpVerification);

    //#endregion

    public create = async (createModel: OtpVerificationCreateModel)
        : Promise<OtpVerificationResponseDto> => {

        

        const otpVerification = this._otpVerificationRepository.create({
            
            Phone : createModel.Phone,
Otp : createModel.Otp,
Purpose : createModel.Purpose,
IsVerified : createModel.IsVerified,
ExpiresAt : createModel.ExpiresAt,
VerifiedAt : createModel.VerifiedAt,

        });
        var record = await this._otpVerificationRepository.save(otpVerification);
        const result = OtpVerificationMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<OtpVerificationResponseDto> => {
        try {
            var otpVerification = await this._otpVerificationRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return OtpVerificationMapper.toResponseDto(otpVerification);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: OtpVerificationSearchFilters)
        : Promise<OtpVerificationSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._otpVerificationRepository.findAndCount(search);
            const searchResults: OtpVerificationSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => OtpVerificationMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: OtpVerificationUpdateModel)
        : Promise<OtpVerificationResponseDto> => {
        try {
            const otpVerification = await this._otpVerificationRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!otpVerification) {
                ErrorHandler.throwNotFoundError('Otp verification not found!');
            }
            
                if (model.Phone !== undefined && model.Phone != null) {
                    otpVerification.Phone = model.Phone;
                }
                
                if (model.Otp !== undefined && model.Otp != null) {
                    otpVerification.Otp = model.Otp;
                }
                
                if (model.Purpose !== undefined && model.Purpose != null) {
                    otpVerification.Purpose = model.Purpose;
                }
                
                if (model.IsVerified !== undefined && model.IsVerified != null) {
                    otpVerification.IsVerified = model.IsVerified;
                }
                
                if (model.ExpiresAt !== undefined && model.ExpiresAt != null) {
                    otpVerification.ExpiresAt = model.ExpiresAt;
                }
                
                if (model.VerifiedAt !== undefined && model.VerifiedAt != null) {
                    otpVerification.VerifiedAt = model.VerifiedAt;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     otpVerification.Client = client;
            // }
            var record = await this._otpVerificationRepository.save(otpVerification);
            const result = OtpVerificationMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._otpVerificationRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._otpVerificationRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: OtpVerificationSearchFilters) => {

        var search : FindManyOptions<OtpVerification> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                Phone: true,
Otp: true,
Purpose: true,
IsVerified: true,
Attempts: true,
ExpiresAt: true,
VerifiedAt: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.Phone) {
                            search.where['Phone'] = Like(`%${filters.Phone}%`);
                        }
                        
                        if (filters.Otp) {
                            search.where['Otp'] = Like(`%${filters.Otp}%`);
                        }
                        
                        if (filters.Purpose) {
                            search.where['Purpose'] = Like(`%${filters.Purpose}%`);
                        }
                        
                        if (filters.IsVerified) {
                            search.where['IsVerified'] = Like(`%${filters.IsVerified}%`);
                        }
                        
                        if (filters.Attempts) {
                            search.where['Attempts'] = Like(`%${filters.Attempts}%`);
                        }
                        
                        if (filters.ExpiresAt) {
                            search.where['ExpiresAt'] = Like(`%${filters.ExpiresAt}%`);
                        }
                        
                        if (filters.VerifiedAt) {
                            search.where['VerifiedAt'] = Like(`%${filters.VerifiedAt}%`);
                        }
                        

        return search;
    };

    //#endregion

}
