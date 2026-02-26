import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    DeliveryPartnerCreateModel,
    DeliveryPartnerResponseDto,
    DeliveryPartnerSearchFilters,
    DeliveryPartnerSearchResults,
    DeliveryPartnerUpdateModel } from '../../../domain.types/delivery.partner.types';
import { DeliveryPartnerMapper } from '../../mappers/delivery.partner.mapper';
import { Order } from '../models/order.entity';
import { UserReviews } from '../models/user.reviews.entity';

import { DeliveryPartner } from '../models/delivery.partner.entity';

///////////////////////////////////////////////////////////////////////

export class DeliveryPartnerService extends BaseService {

    //#region Repositories

    _orderRepository: Repository<Order> = Source.getRepository(Order);

_userReviewsRepository: Repository<UserReviews> = Source.getRepository(UserReviews);


    _deliveryPartnerRepository: Repository<DeliveryPartner> = Source.getRepository(DeliveryPartner);

    //#endregion

    public create = async (createModel: DeliveryPartnerCreateModel)
        : Promise<DeliveryPartnerResponseDto> => {

        

        const deliveryPartner = this._deliveryPartnerRepository.create({
            
            PartnerName : createModel.PartnerName,
PartnerType : createModel.PartnerType,
Phone : createModel.Phone,
Email : createModel.Email,
VehicleType : createModel.VehicleType,
VehicleNo : createModel.VehicleNo,
LicenseNo : createModel.LicenseNo,
CoverageAreas : createModel.CoverageAreas,
Rating : createModel.Rating,

        });
        var record = await this._deliveryPartnerRepository.save(deliveryPartner);
        const result = DeliveryPartnerMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<DeliveryPartnerResponseDto> => {
        try {
            var deliveryPartner = await this._deliveryPartnerRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return DeliveryPartnerMapper.toResponseDto(deliveryPartner);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: DeliveryPartnerSearchFilters)
        : Promise<DeliveryPartnerSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._deliveryPartnerRepository.findAndCount(search);
            const searchResults: DeliveryPartnerSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => DeliveryPartnerMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: DeliveryPartnerUpdateModel)
        : Promise<DeliveryPartnerResponseDto> => {
        try {
            const deliveryPartner = await this._deliveryPartnerRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!deliveryPartner) {
                ErrorHandler.throwNotFoundError('Delivery partner not found!');
            }
            
                if (model.PartnerName !== undefined && model.PartnerName != null) {
                    deliveryPartner.PartnerName = model.PartnerName;
                }
                
                if (model.PartnerType !== undefined && model.PartnerType != null) {
                    deliveryPartner.PartnerType = model.PartnerType;
                }
                
                if (model.Phone !== undefined && model.Phone != null) {
                    deliveryPartner.Phone = model.Phone;
                }
                
                if (model.Email !== undefined && model.Email != null) {
                    deliveryPartner.Email = model.Email;
                }
                
                if (model.VehicleType !== undefined && model.VehicleType != null) {
                    deliveryPartner.VehicleType = model.VehicleType;
                }
                
                if (model.VehicleNo !== undefined && model.VehicleNo != null) {
                    deliveryPartner.VehicleNo = model.VehicleNo;
                }
                
                if (model.LicenseNo !== undefined && model.LicenseNo != null) {
                    deliveryPartner.LicenseNo = model.LicenseNo;
                }
                
                if (model.CoverageAreas !== undefined && model.CoverageAreas != null) {
                    deliveryPartner.CoverageAreas = model.CoverageAreas;
                }
                
                if (model.Rating !== undefined && model.Rating != null) {
                    deliveryPartner.Rating = model.Rating;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     deliveryPartner.Client = client;
            // }
            var record = await this._deliveryPartnerRepository.save(deliveryPartner);
            const result = DeliveryPartnerMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._deliveryPartnerRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._deliveryPartnerRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: DeliveryPartnerSearchFilters) => {

        var search : FindManyOptions<DeliveryPartner> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                PartnerName: true,
PartnerType: true,
Phone: true,
Email: true,
VehicleType: true,
VehicleNo: true,
LicenseNo: true,
CoverageAreas: true,
Rating: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.PartnerName) {
                            search.where['PartnerName'] = Like(`%${filters.PartnerName}%`);
                        }
                        
                        if (filters.PartnerType) {
                            search.where['PartnerType'] = Like(`%${filters.PartnerType}%`);
                        }
                        
                        if (filters.Phone) {
                            search.where['Phone'] = Like(`%${filters.Phone}%`);
                        }
                        
                        if (filters.Email) {
                            search.where['Email'] = Like(`%${filters.Email}%`);
                        }
                        
                        if (filters.VehicleType) {
                            search.where['VehicleType'] = Like(`%${filters.VehicleType}%`);
                        }
                        
                        if (filters.VehicleNo) {
                            search.where['VehicleNo'] = Like(`%${filters.VehicleNo}%`);
                        }
                        
                        if (filters.LicenseNo) {
                            search.where['LicenseNo'] = Like(`%${filters.LicenseNo}%`);
                        }
                        
                        if (filters.CoverageAreas) {
                            search.where['CoverageAreas'] = Like(`%${filters.CoverageAreas}%`);
                        }
                        
                        if (filters.Rating) {
                            search.where['Rating'] = Like(`%${filters.Rating}%`);
                        }
                        

        return search;
    };

    //#endregion

}
