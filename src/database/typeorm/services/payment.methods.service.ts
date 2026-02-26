import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    PaymentMethodsCreateModel,
    PaymentMethodsResponseDto,
    PaymentMethodsSearchFilters,
    PaymentMethodsSearchResults,
    PaymentMethodsUpdateModel } from '../../../domain.types/payment.methods.types';
import { PaymentMethodsMapper } from '../../mappers/payment.methods.mapper';

import { PaymentMethods } from '../models/payment.methods.entity';

///////////////////////////////////////////////////////////////////////

export class PaymentMethodsService extends BaseService {

    //#region Repositories

    
    _paymentMethodsRepository: Repository<PaymentMethods> = Source.getRepository(PaymentMethods);

    //#endregion

    public create = async (createModel: PaymentMethodsCreateModel)
        : Promise<PaymentMethodsResponseDto> => {

        

        const paymentMethods = this._paymentMethodsRepository.create({
            
            UserId : createModel.UserId,
MethodType : createModel.MethodType,
MethodName : createModel.MethodName,
IsDefualt : createModel.IsDefualt,
IsActive : createModel.IsActive,

        });
        var record = await this._paymentMethodsRepository.save(paymentMethods);
        const result = PaymentMethodsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<PaymentMethodsResponseDto> => {
        try {
            var paymentMethods = await this._paymentMethodsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return PaymentMethodsMapper.toResponseDto(paymentMethods);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: PaymentMethodsSearchFilters)
        : Promise<PaymentMethodsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._paymentMethodsRepository.findAndCount(search);
            const searchResults: PaymentMethodsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => PaymentMethodsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: PaymentMethodsUpdateModel)
        : Promise<PaymentMethodsResponseDto> => {
        try {
            const paymentMethods = await this._paymentMethodsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!paymentMethods) {
                ErrorHandler.throwNotFoundError('Payment methods not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    paymentMethods.UserId = model.UserId;
                }
                
                if (model.MethodType !== undefined && model.MethodType != null) {
                    paymentMethods.MethodType = model.MethodType;
                }
                
                if (model.MethodName !== undefined && model.MethodName != null) {
                    paymentMethods.MethodName = model.MethodName;
                }
                
                if (model.IsDefualt !== undefined && model.IsDefualt != null) {
                    paymentMethods.IsDefualt = model.IsDefualt;
                }
                
                if (model.IsActive !== undefined && model.IsActive != null) {
                    paymentMethods.IsActive = model.IsActive;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     paymentMethods.Client = client;
            // }
            var record = await this._paymentMethodsRepository.save(paymentMethods);
            const result = PaymentMethodsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._paymentMethodsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._paymentMethodsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: PaymentMethodsSearchFilters) => {

        var search : FindManyOptions<PaymentMethods> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
MethodType: true,
MethodName: true,
IsDefualt: true,
IsActive: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.UserId) {
                            search.where['UserId'] = Like(`%${filters.UserId}%`);
                        }
                        
                        if (filters.MethodType) {
                            search.where['MethodType'] = Like(`%${filters.MethodType}%`);
                        }
                        
                        if (filters.MethodName) {
                            search.where['MethodName'] = Like(`%${filters.MethodName}%`);
                        }
                        
                        if (filters.IsDefualt) {
                            search.where['IsDefualt'] = Like(`%${filters.IsDefualt}%`);
                        }
                        
                        if (filters.IsActive) {
                            search.where['IsActive'] = Like(`%${filters.IsActive}%`);
                        }
                        

        return search;
    };

    //#endregion

}
