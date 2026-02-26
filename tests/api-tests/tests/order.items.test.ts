import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('OrderItems API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create order-items', function (done) {
        loadOrderItemsCreateModel();
        const createModel = getTestData('OrderItemsCreateModel');
        agent
        .post('/api/v1/order-items')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_ITEMS_ID');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('TotalPrice');
            expect(response.body.Data).to.have.property('ItemName');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderItemsCreateModel').OrderId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('OrderItemsCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('OrderItemsCreateModel').ProductVariantsId);
            expect(response.body.Data.Quantity).to.equal(getTestData('OrderItemsCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('OrderItemsCreateModel').UnitPrice);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('OrderItemsCreateModel').TotalPrice);
            expect(response.body.Data.ItemName).to.equal(getTestData('OrderItemsCreateModel').ItemName);
            
        })
        .expect(201, done);
    });
    
    it('Get order-items by id', function (done) {
        agent
        .get(`/api/v1/order-items/${getTestData('ORDER_ITEMS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('TotalPrice');
            expect(response.body.Data).to.have.property('ItemName');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderItemsCreateModel').OrderId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('OrderItemsCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('OrderItemsCreateModel').ProductVariantsId);
            expect(response.body.Data.Quantity).to.equal(getTestData('OrderItemsCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('OrderItemsCreateModel').UnitPrice);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('OrderItemsCreateModel').TotalPrice);
            expect(response.body.Data.ItemName).to.equal(getTestData('OrderItemsCreateModel').ItemName);
            
        })
        .expect(200, done);
    });
    
    it('Search order-items records', function (done) {
        loadOrderItemsQueryString();
        agent
        .get(`/api/v1/order-items/search${loadOrderItemsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.OrderItemsRecords).to.have.property('TotalCount');
            expect(response.body.Data.OrderItemsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.OrderItemsRecords).to.have.property('PageIndex');
            expect(response.body.Data.OrderItemsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.OrderItemsRecords).to.have.property('Order');
            expect(response.body.Data.OrderItemsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderItemsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.OrderItemsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update order-items', function (done) {
        loadOrderItemsUpdateModel();
        const updateModel = getTestData('OrderItemsUpdateModel');
        agent
        .put(`/api/v1/order-items/${getTestData('ORDER_ITEMS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('TotalPrice');
            expect(response.body.Data).to.have.property('ItemName');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderItemsUpdateModel').OrderId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('OrderItemsUpdateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('OrderItemsUpdateModel').ProductVariantsId);
            expect(response.body.Data.Quantity).to.equal(getTestData('OrderItemsUpdateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('OrderItemsUpdateModel').UnitPrice);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('OrderItemsUpdateModel').TotalPrice);
            expect(response.body.Data.ItemName).to.equal(getTestData('OrderItemsUpdateModel').ItemName);
            
        })
        .expect(200, done);
    });
    
    it('Delete order-items', function (done) {
        agent
        .delete(`/api/v1/order-items/${getTestData('ORDER_ITEMS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create order-items again', function (done) {
        loadOrderItemsCreateModel();
        const createModel = getTestData('OrderItemsCreateModel');
        agent
        .post('/api/v1/order-items')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'ORDER_ITEMS_ID');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('TotalPrice');
            expect(response.body.Data).to.have.property('ItemName');
            
            expect(response.body.Data.OrderId).to.equal(getTestData('OrderItemsCreateModel').OrderId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('OrderItemsCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('OrderItemsCreateModel').ProductVariantsId);
            expect(response.body.Data.Quantity).to.equal(getTestData('OrderItemsCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('OrderItemsCreateModel').UnitPrice);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('OrderItemsCreateModel').TotalPrice);
            expect(response.body.Data.ItemName).to.equal(getTestData('OrderItemsCreateModel').ItemName);
            
        })
        .expect(201, done);
    });
});

export const loadOrderItemsCreateModel = async () => {
    const model = {
        OrderId: getTestData("ORDER_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        UnitPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        ItemName: faker.person.fullName(),
        
    };
    setTestData(model, 'OrderItemsCreateModel');
};

export const loadOrderItemsUpdateModel = async () => {
    const model = {
        OrderId: getTestData("ORDER_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        UnitPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        ItemName: faker.person.fullName(),
        
    };
    setTestData(model, 'OrderItemsUpdateModel');
};

function loadOrderItemsQueryString() {
    const queryString = '?';
    return queryString;
}
