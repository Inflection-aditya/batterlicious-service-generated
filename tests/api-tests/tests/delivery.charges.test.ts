import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('DeliveryCharges API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create delivery-charges', function (done) {
        loadDeliveryChargesCreateModel();
        const createModel = getTestData('DeliveryChargesCreateModel');
        agent
        .post('/api/v1/delivery-charges')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_CHARGES_ID');
            expect(response.body.Data).to.have.property('ServiceType');
            expect(response.body.Data).to.have.property('MinDistance');
            expect(response.body.Data).to.have.property('MaxDistance');
            expect(response.body.Data).to.have.property('BaseCharge');
            expect(response.body.Data).to.have.property('PerKmCharge');
            
            expect(response.body.Data.ServiceType).to.equal(getTestData('DeliveryChargesCreateModel').ServiceType);
            expect(response.body.Data.MinDistance).to.equal(getTestData('DeliveryChargesCreateModel').MinDistance);
            expect(response.body.Data.MaxDistance).to.equal(getTestData('DeliveryChargesCreateModel').MaxDistance);
            expect(response.body.Data.BaseCharge).to.equal(getTestData('DeliveryChargesCreateModel').BaseCharge);
            expect(response.body.Data.PerKmCharge).to.equal(getTestData('DeliveryChargesCreateModel').PerKmCharge);
            
        })
        .expect(201, done);
    });
    
    it('Get delivery-charges by id', function (done) {
        agent
        .get(`/api/v1/delivery-charges/${getTestData('DELIVERY_CHARGES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ServiceType');
            expect(response.body.Data).to.have.property('MinDistance');
            expect(response.body.Data).to.have.property('MaxDistance');
            expect(response.body.Data).to.have.property('BaseCharge');
            expect(response.body.Data).to.have.property('PerKmCharge');
            
            expect(response.body.Data.ServiceType).to.equal(getTestData('DeliveryChargesCreateModel').ServiceType);
            expect(response.body.Data.MinDistance).to.equal(getTestData('DeliveryChargesCreateModel').MinDistance);
            expect(response.body.Data.MaxDistance).to.equal(getTestData('DeliveryChargesCreateModel').MaxDistance);
            expect(response.body.Data.BaseCharge).to.equal(getTestData('DeliveryChargesCreateModel').BaseCharge);
            expect(response.body.Data.PerKmCharge).to.equal(getTestData('DeliveryChargesCreateModel').PerKmCharge);
            
        })
        .expect(200, done);
    });
    
    it('Search delivery-charges records', function (done) {
        loadDeliveryChargesQueryString();
        agent
        .get(`/api/v1/delivery-charges/search${loadDeliveryChargesQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.DeliveryChargesRecords).to.have.property('TotalCount');
            expect(response.body.Data.DeliveryChargesRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.DeliveryChargesRecords).to.have.property('PageIndex');
            expect(response.body.Data.DeliveryChargesRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.DeliveryChargesRecords).to.have.property('Order');
            expect(response.body.Data.DeliveryChargesRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliveryChargesRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliveryChargesRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update delivery-charges', function (done) {
        loadDeliveryChargesUpdateModel();
        const updateModel = getTestData('DeliveryChargesUpdateModel');
        agent
        .put(`/api/v1/delivery-charges/${getTestData('DELIVERY_CHARGES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ServiceType');
            expect(response.body.Data).to.have.property('MinDistance');
            expect(response.body.Data).to.have.property('MaxDistance');
            expect(response.body.Data).to.have.property('BaseCharge');
            expect(response.body.Data).to.have.property('PerKmCharge');
            
            expect(response.body.Data.ServiceType).to.equal(getTestData('DeliveryChargesUpdateModel').ServiceType);
            expect(response.body.Data.MinDistance).to.equal(getTestData('DeliveryChargesUpdateModel').MinDistance);
            expect(response.body.Data.MaxDistance).to.equal(getTestData('DeliveryChargesUpdateModel').MaxDistance);
            expect(response.body.Data.BaseCharge).to.equal(getTestData('DeliveryChargesUpdateModel').BaseCharge);
            expect(response.body.Data.PerKmCharge).to.equal(getTestData('DeliveryChargesUpdateModel').PerKmCharge);
            
        })
        .expect(200, done);
    });
    
    it('Delete delivery-charges', function (done) {
        agent
        .delete(`/api/v1/delivery-charges/${getTestData('DELIVERY_CHARGES_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create delivery-charges again', function (done) {
        loadDeliveryChargesCreateModel();
        const createModel = getTestData('DeliveryChargesCreateModel');
        agent
        .post('/api/v1/delivery-charges')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_CHARGES_ID');
            expect(response.body.Data).to.have.property('ServiceType');
            expect(response.body.Data).to.have.property('MinDistance');
            expect(response.body.Data).to.have.property('MaxDistance');
            expect(response.body.Data).to.have.property('BaseCharge');
            expect(response.body.Data).to.have.property('PerKmCharge');
            
            expect(response.body.Data.ServiceType).to.equal(getTestData('DeliveryChargesCreateModel').ServiceType);
            expect(response.body.Data.MinDistance).to.equal(getTestData('DeliveryChargesCreateModel').MinDistance);
            expect(response.body.Data.MaxDistance).to.equal(getTestData('DeliveryChargesCreateModel').MaxDistance);
            expect(response.body.Data.BaseCharge).to.equal(getTestData('DeliveryChargesCreateModel').BaseCharge);
            expect(response.body.Data.PerKmCharge).to.equal(getTestData('DeliveryChargesCreateModel').PerKmCharge);
            
        })
        .expect(201, done);
    });
});

export const loadDeliveryChargesCreateModel = async () => {
    const model = {
        ServiceType: faker.lorem.sentence(3),
        MinDistance: faker.number.int({ min: 1, max: 10000 }),
        MaxDistance: faker.number.int({ min: 1, max: 10000 }),
        BaseCharge: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        PerKmCharge: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'DeliveryChargesCreateModel');
};

export const loadDeliveryChargesUpdateModel = async () => {
    const model = {
        ServiceType: faker.lorem.sentence(3),
        MinDistance: faker.number.int({ min: 1, max: 10000 }),
        MaxDistance: faker.number.int({ min: 1, max: 10000 }),
        BaseCharge: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        PerKmCharge: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'DeliveryChargesUpdateModel');
};

function loadDeliveryChargesQueryString() {
    const queryString = '?';
    return queryString;
}
