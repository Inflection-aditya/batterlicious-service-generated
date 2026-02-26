import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    VendorsCreateModel,
    VendorsResponseDto,
    VendorsSearchFilters,
    VendorsSearchResults,
    VendorsUpdateModel } from '../../../domain.types/vendors.types';
import { VendorsMapper } from '../../mappers/vendors.mapper';
import { Products } from '../models/products.entity';
import { Shoppingcart } from '../models/shoppingcart.entity';
import { Order } from '../models/order.entity';
import { UserReviews } from '../models/user.reviews.entity';
import { UsersAddress } from '../models/users.address.entity';
import { Discounts } from '../models/discounts.entity';

import { Vendors } from '../models/vendors.entity';

///////////////////////////////////////////////////////////////////////

export class VendorsService extends BaseService {

    //#region Repositories

    _productsRepository: Repository<Products> = Source.getRepository(Products);

_shoppingcartRepository: Repository<Shoppingcart> = Source.getRepository(Shoppingcart);

_orderRepository: Repository<Order> = Source.getRepository(Order);

_userReviewsRepository: Repository<UserReviews> = Source.getRepository(UserReviews);

_usersAddressRepository: Repository<UsersAddress> = Source.getRepository(UsersAddress);

_discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);


    _vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

    //#endregion

    public create = async (createModel: VendorsCreateModel)
        : Promise<VendorsResponseDto> => {

        const usersAddress = await this.getUsersAddress(createModel.UsersAddressId);


        const vendors = this._vendorsRepository.create({
            UsersAddress : usersAddress,

            BusinessName : createModel.BusinessName,
BusinessType : createModel.BusinessType,
Description : createModel.Description,
Logo : createModel.Logo,
ContactPhone : createModel.ContactPhone,
ContactEmail : createModel.ContactEmail,
OpeningHours : createModel.OpeningHours,
Rating : createModel.Rating,

        });
        var record = await this._vendorsRepository.save(vendors);
        const result = VendorsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<VendorsResponseDto> => {
        try {
            var vendors = await this._vendorsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    UsersAddress: true,

                }
            });
            return VendorsMapper.toResponseDto(vendors);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: VendorsSearchFilters)
        : Promise<VendorsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._vendorsRepository.findAndCount(search);
            const searchResults: VendorsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => VendorsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: VendorsUpdateModel)
        : Promise<VendorsResponseDto> => {
        try {
            const vendors = await this._vendorsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!vendors) {
                ErrorHandler.throwNotFoundError('Vendors not found!');
            }
            
                if (model.BusinessName !== undefined && model.BusinessName != null) {
                    vendors.BusinessName = model.BusinessName;
                }
                
                if (model.BusinessType !== undefined && model.BusinessType != null) {
                    vendors.BusinessType = model.BusinessType;
                }
                
                if (model.Description !== undefined && model.Description != null) {
                    vendors.Description = model.Description;
                }
                
                if (model.Logo !== undefined && model.Logo != null) {
                    vendors.Logo = model.Logo;
                }
                
                if (model.ContactPhone !== undefined && model.ContactPhone != null) {
                    vendors.ContactPhone = model.ContactPhone;
                }
                
                if (model.ContactEmail !== undefined && model.ContactEmail != null) {
                    vendors.ContactEmail = model.ContactEmail;
                }
                
                if (model.OpeningHours !== undefined && model.OpeningHours != null) {
                    vendors.OpeningHours = model.OpeningHours;
                }
                
                if (model.Rating !== undefined && model.Rating != null) {
                    vendors.Rating = model.Rating;
                }
                
            
                if (model.UsersAddressId != null) {
                    const usersAddress = await this.getUsersAddress(model.UsersAddressId);
                    vendors.UsersAddress = usersAddress;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     vendors.Client = client;
            // }
            var record = await this._vendorsRepository.save(vendors);
            const result = VendorsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._vendorsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._vendorsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: VendorsSearchFilters) => {

        var search : FindManyOptions<Vendors> = {
            relations : {
                // Client: true
                UsersAddress: true,

            },
            where : {
            },
            select : {
                id      : true,
                BusinessName: true,
BusinessType: true,
Description: true,
Logo: true,
ContactPhone: true,
ContactEmail: true,
OpeningHours: true,
Rating: true,

                UsersAddress: {
id: true,
UserId: true,
AddressType: true,
AddressLine1: true,
City: true,
PostalCode: true,
IsDefault: true,
AddressLine2: true,
State: true,
},

                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.BusinessName) {
                            search.where['BusinessName'] = Like(`%${filters.BusinessName}%`);
                        }
                        
                        if (filters.BusinessType) {
                            search.where['BusinessType'] = Like(`%${filters.BusinessType}%`);
                        }
                        
                        if (filters.Description) {
                            search.where['Description'] = Like(`%${filters.Description}%`);
                        }
                        
                        if (filters.Logo) {
                            search.where['Logo'] = Like(`%${filters.Logo}%`);
                        }
                        
                        if (filters.ContactPhone) {
                            search.where['ContactPhone'] = Like(`%${filters.ContactPhone}%`);
                        }
                        
                        if (filters.ContactEmail) {
                            search.where['ContactEmail'] = Like(`%${filters.ContactEmail}%`);
                        }
                        
                        if (filters.OpeningHours) {
                            search.where['OpeningHours'] = Like(`%${filters.OpeningHours}%`);
                        }
                        
                        if (filters.Rating) {
                            search.where['Rating'] = Like(`%${filters.Rating}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getUsersAddress(usersAddressId: uuid) {
                    const usersAddress = await this._usersAddressRepository.findOne({
                        where: {
                            id: usersAddressId
                        }
                    });
                    if (!usersAddress) {
                        ErrorHandler.throwNotFoundError('UsersAddress cannot be found');
                    }
                    return usersAddress;
                }
                
}
