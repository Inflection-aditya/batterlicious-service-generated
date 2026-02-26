import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Shoppingcart API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create shoppingcarts', function (done) {
        loadShoppingcartCreateModel();
        const createModel = getTestData('ShoppingcartCreateModel');
        agent
        .post('/api/v1/shoppingcarts')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'SHOPPINGCART_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('SpecialInstructions');
            expect(response.body.Data).to.have.property('AddedAt');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ShoppingcartCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ShoppingcartCreateModel').VendorsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('ShoppingcartCreateModel').ProductVariantsId);
            expect(response.body.Data.UserId).to.equal(getTestData('ShoppingcartCreateModel').UserId);
            expect(response.body.Data.Quantity).to.equal(getTestData('ShoppingcartCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('ShoppingcartCreateModel').UnitPrice);
            expect(response.body.Data.SpecialInstructions).to.equal(getTestData('ShoppingcartCreateModel').SpecialInstructions);
            expect(response.body.Data.AddedAt).to.equal(getTestData('ShoppingcartCreateModel').AddedAt);
            
        })
        .expect(201, done);
    });
    
    it('Get shoppingcarts by id', function (done) {
        agent
        .get(`/api/v1/shoppingcarts/${getTestData('SHOPPINGCART_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('SpecialInstructions');
            expect(response.body.Data).to.have.property('AddedAt');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ShoppingcartCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ShoppingcartCreateModel').VendorsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('ShoppingcartCreateModel').ProductVariantsId);
            expect(response.body.Data.UserId).to.equal(getTestData('ShoppingcartCreateModel').UserId);
            expect(response.body.Data.Quantity).to.equal(getTestData('ShoppingcartCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('ShoppingcartCreateModel').UnitPrice);
            expect(response.body.Data.SpecialInstructions).to.equal(getTestData('ShoppingcartCreateModel').SpecialInstructions);
            expect(response.body.Data.AddedAt).to.equal(getTestData('ShoppingcartCreateModel').AddedAt);
            
        })
        .expect(200, done);
    });
    
    it('Search shoppingcarts records', function (done) {
        loadShoppingcartQueryString();
        agent
        .get(`/api/v1/shoppingcarts/search${loadShoppingcartQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.ShoppingcartRecords).to.have.property('TotalCount');
            expect(response.body.Data.ShoppingcartRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.ShoppingcartRecords).to.have.property('PageIndex');
            expect(response.body.Data.ShoppingcartRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.ShoppingcartRecords).to.have.property('Order');
            expect(response.body.Data.ShoppingcartRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.ShoppingcartRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.ShoppingcartRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update shoppingcarts', function (done) {
        loadShoppingcartUpdateModel();
        const updateModel = getTestData('ShoppingcartUpdateModel');
        agent
        .put(`/api/v1/shoppingcarts/${getTestData('SHOPPINGCART_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('SpecialInstructions');
            expect(response.body.Data).to.have.property('AddedAt');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ShoppingcartUpdateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ShoppingcartUpdateModel').VendorsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('ShoppingcartUpdateModel').ProductVariantsId);
            expect(response.body.Data.UserId).to.equal(getTestData('ShoppingcartUpdateModel').UserId);
            expect(response.body.Data.Quantity).to.equal(getTestData('ShoppingcartUpdateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('ShoppingcartUpdateModel').UnitPrice);
            expect(response.body.Data.SpecialInstructions).to.equal(getTestData('ShoppingcartUpdateModel').SpecialInstructions);
            expect(response.body.Data.AddedAt).to.equal(getTestData('ShoppingcartUpdateModel').AddedAt);
            
        })
        .expect(200, done);
    });
    
    it('Delete shoppingcarts', function (done) {
        agent
        .delete(`/api/v1/shoppingcarts/${getTestData('SHOPPINGCART_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create shoppingcarts again', function (done) {
        loadShoppingcartCreateModel();
        const createModel = getTestData('ShoppingcartCreateModel');
        agent
        .post('/api/v1/shoppingcarts')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'SHOPPINGCART_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Quantity');
            expect(response.body.Data).to.have.property('UnitPrice');
            expect(response.body.Data).to.have.property('SpecialInstructions');
            expect(response.body.Data).to.have.property('AddedAt');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ShoppingcartCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('ShoppingcartCreateModel').VendorsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('ShoppingcartCreateModel').ProductVariantsId);
            expect(response.body.Data.UserId).to.equal(getTestData('ShoppingcartCreateModel').UserId);
            expect(response.body.Data.Quantity).to.equal(getTestData('ShoppingcartCreateModel').Quantity);
            expect(response.body.Data.UnitPrice).to.equal(getTestData('ShoppingcartCreateModel').UnitPrice);
            expect(response.body.Data.SpecialInstructions).to.equal(getTestData('ShoppingcartCreateModel').SpecialInstructions);
            expect(response.body.Data.AddedAt).to.equal(getTestData('ShoppingcartCreateModel').AddedAt);
            
        })
        .expect(201, done);
    });
});

export const loadShoppingcartCreateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        UserId: getTestData('USER_ID'),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        UnitPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        SpecialInstructions: faker.lorem.sentence(3),
        AddedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'ShoppingcartCreateModel');
};

export const loadShoppingcartUpdateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        UserId: getTestData('USER_ID'),
        Quantity: faker.number.int({ min: 1, max: 10000 }),
        UnitPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        SpecialInstructions: faker.lorem.sentence(3),
        AddedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'ShoppingcartUpdateModel');
};

function loadShoppingcartQueryString() {
    const queryString = '?';
    return queryString;
}
