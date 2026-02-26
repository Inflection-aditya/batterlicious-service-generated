import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    DeliveryChargesCreateModel,
    DeliveryChargesResponseDto,
    DeliveryChargesSearchFilters,
    DeliveryChargesSearchResults,
    DeliveryChargesUpdateModel } from '../../../domain.types/delivery.charges.types';
import { DeliveryChargesMapper } from '../../mappers/delivery.charges.mapper';

import { DeliveryCharges } from '../models/delivery.charges.entity';

///////////////////////////////////////////////////////////////////////

export class DeliveryChargesService extends BaseService {

    //#region Repositories

    
    _deliveryChargesRepository: Repository<DeliveryCharges> = Source.getRepository(DeliveryCharges);

    //#endregion

    public create = async (createModel: DeliveryChargesCreateModel)
        : Promise<DeliveryChargesResponseDto> => {

        

        const deliveryCharges = this._deliveryChargesRepository.create({
            
            ServiceType : createModel.ServiceType,
MinDistance : createModel.MinDistance,
MaxDistance : createModel.MaxDistance,
BaseCharge : createModel.BaseCharge,
PerKmCharge : createModel.PerKmCharge,

        });
        var record = await this._deliveryChargesRepository.save(deliveryCharges);
        const result = DeliveryChargesMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<DeliveryChargesResponseDto> => {
        try {
            var deliveryCharges = await this._deliveryChargesRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return DeliveryChargesMapper.toResponseDto(deliveryCharges);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: DeliveryChargesSearchFilters)
        : Promise<DeliveryChargesSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._deliveryChargesRepository.findAndCount(search);
            const searchResults: DeliveryChargesSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => DeliveryChargesMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: DeliveryChargesUpdateModel)
        : Promise<DeliveryChargesResponseDto> => {
        try {
            const deliveryCharges = await this._deliveryChargesRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!deliveryCharges) {
                ErrorHandler.throwNotFoundError('Delivery charges not found!');
            }
            
                if (model.ServiceType !== undefined && model.ServiceType != null) {
                    deliveryCharges.ServiceType = model.ServiceType;
                }
                
                if (model.MinDistance !== undefined && model.MinDistance != null) {
                    deliveryCharges.MinDistance = model.MinDistance;
                }
                
                if (model.MaxDistance !== undefined && model.MaxDistance != null) {
                    deliveryCharges.MaxDistance = model.MaxDistance;
                }
                
                if (model.BaseCharge !== undefined && model.BaseCharge != null) {
                    deliveryCharges.BaseCharge = model.BaseCharge;
                }
                
                if (model.PerKmCharge !== undefined && model.PerKmCharge != null) {
                    deliveryCharges.PerKmCharge = model.PerKmCharge;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     deliveryCharges.Client = client;
            // }
            var record = await this._deliveryChargesRepository.save(deliveryCharges);
            const result = DeliveryChargesMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._deliveryChargesRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._deliveryChargesRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: DeliveryChargesSearchFilters) => {

        var search : FindManyOptions<DeliveryCharges> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                ServiceType: true,
MinDistance: true,
MaxDistance: true,
BaseCharge: true,
PerKmCharge: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.ServiceType) {
                            search.where['ServiceType'] = Like(`%${filters.ServiceType}%`);
                        }
                        
                        if (filters.MinDistance) {
                            search.where['MinDistance'] = Like(`%${filters.MinDistance}%`);
                        }
                        
                        if (filters.MaxDistance) {
                            search.where['MaxDistance'] = Like(`%${filters.MaxDistance}%`);
                        }
                        
                        if (filters.BaseCharge) {
                            search.where['BaseCharge'] = Like(`%${filters.BaseCharge}%`);
                        }
                        
                        if (filters.PerKmCharge) {
                            search.where['PerKmCharge'] = Like(`%${filters.PerKmCharge}%`);
                        }
                        

        return search;
    };

    //#endregion

}
