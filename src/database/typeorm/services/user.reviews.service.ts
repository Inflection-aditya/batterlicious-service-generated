import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    UserReviewsCreateModel,
    UserReviewsResponseDto,
    UserReviewsSearchFilters,
    UserReviewsSearchResults,
    UserReviewsUpdateModel } from '../../../domain.types/user.reviews.types';
import { UserReviewsMapper } from '../../mappers/user.reviews.mapper';
import { Vendors } from '../models/vendors.entity';
import { DeliveryPartner } from '../models/delivery.partner.entity';
import { Products } from '../models/products.entity';
import { Order } from '../models/order.entity';

import { UserReviews } from '../models/user.reviews.entity';

///////////////////////////////////////////////////////////////////////

export class UserReviewsService extends BaseService {

    //#region Repositories

    _vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_deliveryPartnerRepository: Repository<DeliveryPartner> = Source.getRepository(DeliveryPartner);

_productsRepository: Repository<Products> = Source.getRepository(Products);

_orderRepository: Repository<Order> = Source.getRepository(Order);


    _userReviewsRepository: Repository<UserReviews> = Source.getRepository(UserReviews);

    //#endregion

    public create = async (createModel: UserReviewsCreateModel)
        : Promise<UserReviewsResponseDto> => {

        const vendors = await this.getVendors(createModel.VendorsId);
const deliveryPartner = await this.getDeliveryPartner(createModel.DeliveryPartnerId);
const products = await this.getProducts(createModel.ProductsId);
const order = await this.getOrder(createModel.OrderId);


        const userReviews = this._userReviewsRepository.create({
            Vendors : vendors,
DeliveryPartner : deliveryPartner,
Products : products,
Order : order,

            UserId : createModel.UserId,
ReviewType : createModel.ReviewType,
OverallRating : createModel.OverallRating,
FoodQualityRating : createModel.FoodQualityRating,
PackagingRating : createModel.PackagingRating,
ValueRating : createModel.ValueRating,
ServiceRating : createModel.ServiceRating,
ReviewTitle : createModel.ReviewTitle,
ReviewText : createModel.ReviewText,

        });
        var record = await this._userReviewsRepository.save(userReviews);
        const result = UserReviewsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<UserReviewsResponseDto> => {
        try {
            var userReviews = await this._userReviewsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Vendors: true,
DeliveryPartner: true,
Products: true,
Order: true,

                }
            });
            return UserReviewsMapper.toResponseDto(userReviews);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: UserReviewsSearchFilters)
        : Promise<UserReviewsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._userReviewsRepository.findAndCount(search);
            const searchResults: UserReviewsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => UserReviewsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: UserReviewsUpdateModel)
        : Promise<UserReviewsResponseDto> => {
        try {
            const userReviews = await this._userReviewsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!userReviews) {
                ErrorHandler.throwNotFoundError('User reviews not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    userReviews.UserId = model.UserId;
                }
                
                if (model.ReviewType !== undefined && model.ReviewType != null) {
                    userReviews.ReviewType = model.ReviewType;
                }
                
                if (model.OverallRating !== undefined && model.OverallRating != null) {
                    userReviews.OverallRating = model.OverallRating;
                }
                
                if (model.FoodQualityRating !== undefined && model.FoodQualityRating != null) {
                    userReviews.FoodQualityRating = model.FoodQualityRating;
                }
                
                if (model.PackagingRating !== undefined && model.PackagingRating != null) {
                    userReviews.PackagingRating = model.PackagingRating;
                }
                
                if (model.ValueRating !== undefined && model.ValueRating != null) {
                    userReviews.ValueRating = model.ValueRating;
                }
                
                if (model.ServiceRating !== undefined && model.ServiceRating != null) {
                    userReviews.ServiceRating = model.ServiceRating;
                }
                
                if (model.ReviewTitle !== undefined && model.ReviewTitle != null) {
                    userReviews.ReviewTitle = model.ReviewTitle;
                }
                
                if (model.ReviewText !== undefined && model.ReviewText != null) {
                    userReviews.ReviewText = model.ReviewText;
                }
                
            
                if (model.VendorsId != null) {
                    const vendors = await this.getVendors(model.VendorsId);
                    userReviews.Vendors = vendors;
                }
                
                if (model.DeliveryPartnerId != null) {
                    const deliveryPartner = await this.getDeliveryPartner(model.DeliveryPartnerId);
                    userReviews.DeliveryPartner = deliveryPartner;
                }
                
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    userReviews.Products = products;
                }
                
                if (model.OrderId != null) {
                    const order = await this.getOrder(model.OrderId);
                    userReviews.Order = order;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     userReviews.Client = client;
            // }
            var record = await this._userReviewsRepository.save(userReviews);
            const result = UserReviewsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._userReviewsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._userReviewsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: UserReviewsSearchFilters) => {

        var search : FindManyOptions<UserReviews> = {
            relations : {
                // Client: true
                Vendors: true,
DeliveryPartner: true,
Products: true,
Order: true,

            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
ReviewType: true,
OverallRating: true,
FoodQualityRating: true,
PackagingRating: true,
ValueRating: true,
ServiceRating: true,
ReviewTitle: true,
ReviewText: true,

                Vendors: {
id: true,
BusinessName: true,
BusinessType: true,
Description: true,
Logo: true,
ContactPhone: true,
ContactEmail: true,
OpeningHours: true,
Rating: true,
},
DeliveryPartner: {
id: true,
PartnerName: true,
PartnerType: true,
Phone: true,
Email: true,
VehicleType: true,
VehicleNo: true,
LicenseNo: true,
CoverageAreas: true,
Rating: true,
},
Products: {
id: true,
ProductName: true,
ProductDescription: true,
ProductImage: true,
Price: true,
IsAvailable: true,
ProductType: true,
Quantity: true,
Weight: true,
FinalPrice: true,
},
Order: {
id: true,
UserId: true,
OrderNumber: true,
DeliveryAddressId: true,
OrderStatus: true,
PaymentMethod: true,
DeliveryCharges: true,
TotalAmount: true,
PaymentStatus: true,
TaxAmount: true,
DiscountAmount: true,
SubTotal: true,
EstimateddeliveryTime: true,
ActualDeliveryTime: true,
CancellationReason: true,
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
        
                        if (filters.UserId) {
                            search.where['UserId'] = Like(`%${filters.UserId}%`);
                        }
                        
                        if (filters.ReviewType) {
                            search.where['ReviewType'] = Like(`%${filters.ReviewType}%`);
                        }
                        
                        if (filters.OverallRating) {
                            search.where['OverallRating'] = Like(`%${filters.OverallRating}%`);
                        }
                        
                        if (filters.FoodQualityRating) {
                            search.where['FoodQualityRating'] = Like(`%${filters.FoodQualityRating}%`);
                        }
                        
                        if (filters.PackagingRating) {
                            search.where['PackagingRating'] = Like(`%${filters.PackagingRating}%`);
                        }
                        
                        if (filters.ValueRating) {
                            search.where['ValueRating'] = Like(`%${filters.ValueRating}%`);
                        }
                        
                        if (filters.ServiceRating) {
                            search.where['ServiceRating'] = Like(`%${filters.ServiceRating}%`);
                        }
                        
                        if (filters.ReviewTitle) {
                            search.where['ReviewTitle'] = Like(`%${filters.ReviewTitle}%`);
                        }
                        
                        if (filters.ReviewText) {
                            search.where['ReviewText'] = Like(`%${filters.ReviewText}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getVendors(vendorsId: uuid) {
                    const vendors = await this._vendorsRepository.findOne({
                        where: {
                            id: vendorsId
                        }
                    });
                    if (!vendors) {
                        ErrorHandler.throwNotFoundError('Vendors cannot be found');
                    }
                    return vendors;
                }
                
                private async getDeliveryPartner(deliveryPartnerId: uuid) {
                    const deliveryPartner = await this._deliveryPartnerRepository.findOne({
                        where: {
                            id: deliveryPartnerId
                        }
                    });
                    if (!deliveryPartner) {
                        ErrorHandler.throwNotFoundError('DeliveryPartner cannot be found');
                    }
                    return deliveryPartner;
                }
                
                private async getProducts(productsId: uuid) {
                    const products = await this._productsRepository.findOne({
                        where: {
                            id: productsId
                        }
                    });
                    if (!products) {
                        ErrorHandler.throwNotFoundError('Products cannot be found');
                    }
                    return products;
                }
                
                private async getOrder(orderId: uuid) {
                    const order = await this._orderRepository.findOne({
                        where: {
                            id: orderId
                        }
                    });
                    if (!order) {
                        ErrorHandler.throwNotFoundError('Order cannot be found');
                    }
                    return order;
                }
                
}
