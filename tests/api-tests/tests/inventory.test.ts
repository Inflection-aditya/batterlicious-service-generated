import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Inventory API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create inventories', function (done) {
        loadInventoryCreateModel();
        const createModel = getTestData('InventoryCreateModel');
        agent
        .post('/api/v1/inventories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'INVENTORY_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('ChangeType');
            expect(response.body.Data).to.have.property('QuantityChange');
            expect(response.body.Data).to.have.property('QuantityBefore');
            expect(response.body.Data).to.have.property('QuantityAfter');
            expect(response.body.Data).to.have.property('ReferenceType');
            expect(response.body.Data).to.have.property('Notes');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('InventoryCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('InventoryCreateModel').ProductVariantsId);
            expect(response.body.Data.ChangeType).to.equal(getTestData('InventoryCreateModel').ChangeType);
            expect(response.body.Data.QuantityChange).to.equal(getTestData('InventoryCreateModel').QuantityChange);
            expect(response.body.Data.QuantityBefore).to.equal(getTestData('InventoryCreateModel').QuantityBefore);
            expect(response.body.Data.QuantityAfter).to.equal(getTestData('InventoryCreateModel').QuantityAfter);
            expect(response.body.Data.ReferenceType).to.equal(getTestData('InventoryCreateModel').ReferenceType);
            expect(response.body.Data.Notes).to.equal(getTestData('InventoryCreateModel').Notes);
            
        })
        .expect(201, done);
    });
    
    it('Get inventories by id', function (done) {
        agent
        .get(`/api/v1/inventories/${getTestData('INVENTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('ChangeType');
            expect(response.body.Data).to.have.property('QuantityChange');
            expect(response.body.Data).to.have.property('QuantityBefore');
            expect(response.body.Data).to.have.property('QuantityAfter');
            expect(response.body.Data).to.have.property('ReferenceType');
            expect(response.body.Data).to.have.property('Notes');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('InventoryCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('InventoryCreateModel').ProductVariantsId);
            expect(response.body.Data.ChangeType).to.equal(getTestData('InventoryCreateModel').ChangeType);
            expect(response.body.Data.QuantityChange).to.equal(getTestData('InventoryCreateModel').QuantityChange);
            expect(response.body.Data.QuantityBefore).to.equal(getTestData('InventoryCreateModel').QuantityBefore);
            expect(response.body.Data.QuantityAfter).to.equal(getTestData('InventoryCreateModel').QuantityAfter);
            expect(response.body.Data.ReferenceType).to.equal(getTestData('InventoryCreateModel').ReferenceType);
            expect(response.body.Data.Notes).to.equal(getTestData('InventoryCreateModel').Notes);
            
        })
        .expect(200, done);
    });
    
    it('Search inventories records', function (done) {
        loadInventoryQueryString();
        agent
        .get(`/api/v1/inventories/search${loadInventoryQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.InventoryRecords).to.have.property('TotalCount');
            expect(response.body.Data.InventoryRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.InventoryRecords).to.have.property('PageIndex');
            expect(response.body.Data.InventoryRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.InventoryRecords).to.have.property('Order');
            expect(response.body.Data.InventoryRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.InventoryRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.InventoryRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update inventories', function (done) {
        loadInventoryUpdateModel();
        const updateModel = getTestData('InventoryUpdateModel');
        agent
        .put(`/api/v1/inventories/${getTestData('INVENTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('ChangeType');
            expect(response.body.Data).to.have.property('QuantityChange');
            expect(response.body.Data).to.have.property('QuantityBefore');
            expect(response.body.Data).to.have.property('QuantityAfter');
            expect(response.body.Data).to.have.property('ReferenceType');
            expect(response.body.Data).to.have.property('Notes');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('InventoryUpdateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('InventoryUpdateModel').ProductVariantsId);
            expect(response.body.Data.ChangeType).to.equal(getTestData('InventoryUpdateModel').ChangeType);
            expect(response.body.Data.QuantityChange).to.equal(getTestData('InventoryUpdateModel').QuantityChange);
            expect(response.body.Data.QuantityBefore).to.equal(getTestData('InventoryUpdateModel').QuantityBefore);
            expect(response.body.Data.QuantityAfter).to.equal(getTestData('InventoryUpdateModel').QuantityAfter);
            expect(response.body.Data.ReferenceType).to.equal(getTestData('InventoryUpdateModel').ReferenceType);
            expect(response.body.Data.Notes).to.equal(getTestData('InventoryUpdateModel').Notes);
            
        })
        .expect(200, done);
    });
    
    it('Delete inventories', function (done) {
        agent
        .delete(`/api/v1/inventories/${getTestData('INVENTORY_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create inventories again', function (done) {
        loadInventoryCreateModel();
        const createModel = getTestData('InventoryCreateModel');
        agent
        .post('/api/v1/inventories')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'INVENTORY_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('ProductVariantsId');
            expect(response.body.Data).to.have.property('ChangeType');
            expect(response.body.Data).to.have.property('QuantityChange');
            expect(response.body.Data).to.have.property('QuantityBefore');
            expect(response.body.Data).to.have.property('QuantityAfter');
            expect(response.body.Data).to.have.property('ReferenceType');
            expect(response.body.Data).to.have.property('Notes');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('InventoryCreateModel').ProductsId);
            expect(response.body.Data.ProductVariantsId).to.equal(getTestData('InventoryCreateModel').ProductVariantsId);
            expect(response.body.Data.ChangeType).to.equal(getTestData('InventoryCreateModel').ChangeType);
            expect(response.body.Data.QuantityChange).to.equal(getTestData('InventoryCreateModel').QuantityChange);
            expect(response.body.Data.QuantityBefore).to.equal(getTestData('InventoryCreateModel').QuantityBefore);
            expect(response.body.Data.QuantityAfter).to.equal(getTestData('InventoryCreateModel').QuantityAfter);
            expect(response.body.Data.ReferenceType).to.equal(getTestData('InventoryCreateModel').ReferenceType);
            expect(response.body.Data.Notes).to.equal(getTestData('InventoryCreateModel').Notes);
            
        })
        .expect(201, done);
    });
});

export const loadInventoryCreateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        ChangeType: "Return",
        QuantityChange: faker.number.int({ min: 1, max: 10000 }),
        QuantityBefore: faker.number.int({ min: 1, max: 10000 }),
        QuantityAfter: faker.number.int({ min: 1, max: 10000 }),
        ReferenceType: "Return",
        Notes: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'InventoryCreateModel');
};

export const loadInventoryUpdateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        ProductVariantsId: getTestData("PRODUCT_VARIANTS_ID"),
        ChangeType: "Return",
        QuantityChange: faker.number.int({ min: 1, max: 10000 }),
        QuantityBefore: faker.number.int({ min: 1, max: 10000 }),
        QuantityAfter: faker.number.int({ min: 1, max: 10000 }),
        ReferenceType: "Return",
        Notes: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'InventoryUpdateModel');
};

function loadInventoryQueryString() {
    const queryString = '?';
    return queryString;
}
