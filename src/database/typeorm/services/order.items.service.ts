import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    OrderItemsCreateModel,
    OrderItemsResponseDto,
    OrderItemsSearchFilters,
    OrderItemsSearchResults,
    OrderItemsUpdateModel } from '../../../domain.types/order.items.types';
import { OrderItemsMapper } from '../../mappers/order.items.mapper';
import { Order } from '../models/order.entity';
import { Products } from '../models/products.entity';
import { ProductVariants } from '../models/product.variants.entity';

import { OrderItems } from '../models/order.items.entity';

///////////////////////////////////////////////////////////////////////

export class OrderItemsService extends BaseService {

    //#region Repositories

    _orderRepository: Repository<Order> = Source.getRepository(Order);

_productsRepository: Repository<Products> = Source.getRepository(Products);

_productVariantsRepository: Repository<ProductVariants> = Source.getRepository(ProductVariants);


    _orderItemsRepository: Repository<OrderItems> = Source.getRepository(OrderItems);

    //#endregion

    public create = async (createModel: OrderItemsCreateModel)
        : Promise<OrderItemsResponseDto> => {

        const order = await this.getOrder(createModel.OrderId);
const products = await this.getProducts(createModel.ProductsId);
const productVariants = await this.getProductVariants(createModel.ProductVariantsId);


        const orderItems = this._orderItemsRepository.create({
            Order : order,
Products : products,
ProductVariants : productVariants,

            Quantity : createModel.Quantity,
UnitPrice : createModel.UnitPrice,
TotalPrice : createModel.TotalPrice,
ItemName : createModel.ItemName,

        });
        var record = await this._orderItemsRepository.save(orderItems);
        const result = OrderItemsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<OrderItemsResponseDto> => {
        try {
            var orderItems = await this._orderItemsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Order: true,
Products: true,
ProductVariants: true,

                }
            });
            return OrderItemsMapper.toResponseDto(orderItems);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: OrderItemsSearchFilters)
        : Promise<OrderItemsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._orderItemsRepository.findAndCount(search);
            const searchResults: OrderItemsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => OrderItemsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: OrderItemsUpdateModel)
        : Promise<OrderItemsResponseDto> => {
        try {
            const orderItems = await this._orderItemsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!orderItems) {
                ErrorHandler.throwNotFoundError('Order items not found!');
            }
            
                if (model.Quantity !== undefined && model.Quantity != null) {
                    orderItems.Quantity = model.Quantity;
                }
                
                if (model.UnitPrice !== undefined && model.UnitPrice != null) {
                    orderItems.UnitPrice = model.UnitPrice;
                }
                
                if (model.TotalPrice !== undefined && model.TotalPrice != null) {
                    orderItems.TotalPrice = model.TotalPrice;
                }
                
                if (model.ItemName !== undefined && model.ItemName != null) {
                    orderItems.ItemName = model.ItemName;
                }
                
            
                if (model.OrderId != null) {
                    const order = await this.getOrder(model.OrderId);
                    orderItems.Order = order;
                }
                
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    orderItems.Products = products;
                }
                
                if (model.ProductVariantsId != null) {
                    const productVariants = await this.getProductVariants(model.ProductVariantsId);
                    orderItems.ProductVariants = productVariants;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     orderItems.Client = client;
            // }
            var record = await this._orderItemsRepository.save(orderItems);
            const result = OrderItemsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._orderItemsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._orderItemsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: OrderItemsSearchFilters) => {

        var search : FindManyOptions<OrderItems> = {
            relations : {
                // Client: true
                Order: true,
Products: true,
ProductVariants: true,

            },
            where : {
            },
            select : {
                id      : true,
                Quantity: true,
UnitPrice: true,
TotalPrice: true,
ItemName: true,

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
ProductVariants: {
id: true,
VariantName: true,
VariantType: true,
PriceAdjustments: true,
StockQuantity: true,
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
        
                        if (filters.Quantity) {
                            search.where['Quantity'] = Like(`%${filters.Quantity}%`);
                        }
                        
                        if (filters.UnitPrice) {
                            search.where['UnitPrice'] = Like(`%${filters.UnitPrice}%`);
                        }
                        
                        if (filters.TotalPrice) {
                            search.where['TotalPrice'] = Like(`%${filters.TotalPrice}%`);
                        }
                        
                        if (filters.ItemName) {
                            search.where['ItemName'] = Like(`%${filters.ItemName}%`);
                        }
                        

        return search;
    };

    //#endregion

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
                
                private async getProductVariants(productVariantsId: uuid) {
                    const productVariants = await this._productVariantsRepository.findOne({
                        where: {
                            id: productVariantsId
                        }
                    });
                    if (!productVariants) {
                        ErrorHandler.throwNotFoundError('ProductVariants cannot be found');
                    }
                    return productVariants;
                }
                
}
