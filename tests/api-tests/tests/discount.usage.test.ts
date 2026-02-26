import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('DiscountUsage API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create discount-usages', function (done) {
        loadDiscountUsageCreateModel();
        const createModel = getTestData('DiscountUsageCreateModel');
        agent
        .post('/api/v1/discount-usages')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DISCOUNT_USAGE_ID');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('UsedAt');
            
            expect(response.body.Data.DiscountsId).to.equal(getTestData('DiscountUsageCreateModel').DiscountsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('DiscountUsageCreateModel').OrderId);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('DiscountUsageCreateModel').DiscountAmount);
            expect(response.body.Data.UsedAt).to.equal(getTestData('DiscountUsageCreateModel').UsedAt);
            
        })
        .expect(201, done);
    });
    
    it('Get discount-usages by id', function (done) {
        agent
        .get(`/api/v1/discount-usages/${getTestData('DISCOUNT_USAGE_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('UsedAt');
            
            expect(response.body.Data.DiscountsId).to.equal(getTestData('DiscountUsageCreateModel').DiscountsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('DiscountUsageCreateModel').OrderId);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('DiscountUsageCreateModel').DiscountAmount);
            expect(response.body.Data.UsedAt).to.equal(getTestData('DiscountUsageCreateModel').UsedAt);
            
        })
        .expect(200, done);
    });
    
    it('Search discount-usages records', function (done) {
        loadDiscountUsageQueryString();
        agent
        .get(`/api/v1/discount-usages/search${loadDiscountUsageQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.DiscountUsageRecords).to.have.property('TotalCount');
            expect(response.body.Data.DiscountUsageRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.DiscountUsageRecords).to.have.property('PageIndex');
            expect(response.body.Data.DiscountUsageRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.DiscountUsageRecords).to.have.property('Order');
            expect(response.body.Data.DiscountUsageRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.DiscountUsageRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.DiscountUsageRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update discount-usages', function (done) {
        loadDiscountUsageUpdateModel();
        const updateModel = getTestData('DiscountUsageUpdateModel');
        agent
        .put(`/api/v1/discount-usages/${getTestData('DISCOUNT_USAGE_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('UsedAt');
            
            expect(response.body.Data.DiscountsId).to.equal(getTestData('DiscountUsageUpdateModel').DiscountsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('DiscountUsageUpdateModel').OrderId);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('DiscountUsageUpdateModel').DiscountAmount);
            expect(response.body.Data.UsedAt).to.equal(getTestData('DiscountUsageUpdateModel').UsedAt);
            
        })
        .expect(200, done);
    });
    
    it('Delete discount-usages', function (done) {
        agent
        .delete(`/api/v1/discount-usages/${getTestData('DISCOUNT_USAGE_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create discount-usages again', function (done) {
        loadDiscountUsageCreateModel();
        const createModel = getTestData('DiscountUsageCreateModel');
        agent
        .post('/api/v1/discount-usages')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DISCOUNT_USAGE_ID');
            expect(response.body.Data).to.have.property('DiscountsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('DiscountAmount');
            expect(response.body.Data).to.have.property('UsedAt');
            
            expect(response.body.Data.DiscountsId).to.equal(getTestData('DiscountUsageCreateModel').DiscountsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('DiscountUsageCreateModel').OrderId);
            expect(response.body.Data.DiscountAmount).to.equal(getTestData('DiscountUsageCreateModel').DiscountAmount);
            expect(response.body.Data.UsedAt).to.equal(getTestData('DiscountUsageCreateModel').UsedAt);
            
        })
        .expect(201, done);
    });
});

export const loadDiscountUsageCreateModel = async () => {
    const model = {
        DiscountsId: getTestData("DISCOUNTS_ID"),
        OrderId: getTestData("ORDER_ID"),
        DiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        UsedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'DiscountUsageCreateModel');
};

export const loadDiscountUsageUpdateModel = async () => {
    const model = {
        DiscountsId: getTestData("DISCOUNTS_ID"),
        OrderId: getTestData("ORDER_ID"),
        DiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        UsedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'DiscountUsageUpdateModel');
};

function loadDiscountUsageQueryString() {
    const queryString = '?';
    return queryString;
}
