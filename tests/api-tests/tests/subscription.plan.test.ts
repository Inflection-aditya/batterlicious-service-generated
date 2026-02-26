import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('SubscriptionPlan API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create subscription-plans', function (done) {
        loadSubscriptionPlanCreateModel();
        const createModel = getTestData('SubscriptionPlanCreateModel');
        agent
        .post('/api/v1/subscription-plans')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'SUBSCRIPTION_PLAN_ID');
            expect(response.body.Data).to.have.property('PlanName');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Duration');
            expect(response.body.Data).to.have.property('PricePerDay');
            expect(response.body.Data).to.have.property('TotalPrice');
            
            expect(response.body.Data.PlanName).to.equal(getTestData('SubscriptionPlanCreateModel').PlanName);
            expect(response.body.Data.Description).to.equal(getTestData('SubscriptionPlanCreateModel').Description);
            expect(response.body.Data.Duration).to.equal(getTestData('SubscriptionPlanCreateModel').Duration);
            expect(response.body.Data.PricePerDay).to.equal(getTestData('SubscriptionPlanCreateModel').PricePerDay);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('SubscriptionPlanCreateModel').TotalPrice);
            
        })
        .expect(201, done);
    });
    
    it('Get subscription-plans by id', function (done) {
        agent
        .get(`/api/v1/subscription-plans/${getTestData('SUBSCRIPTION_PLAN_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('PlanName');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Duration');
            expect(response.body.Data).to.have.property('PricePerDay');
            expect(response.body.Data).to.have.property('TotalPrice');
            
            expect(response.body.Data.PlanName).to.equal(getTestData('SubscriptionPlanCreateModel').PlanName);
            expect(response.body.Data.Description).to.equal(getTestData('SubscriptionPlanCreateModel').Description);
            expect(response.body.Data.Duration).to.equal(getTestData('SubscriptionPlanCreateModel').Duration);
            expect(response.body.Data.PricePerDay).to.equal(getTestData('SubscriptionPlanCreateModel').PricePerDay);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('SubscriptionPlanCreateModel').TotalPrice);
            
        })
        .expect(200, done);
    });
    
    it('Search subscription-plans records', function (done) {
        loadSubscriptionPlanQueryString();
        agent
        .get(`/api/v1/subscription-plans/search${loadSubscriptionPlanQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.SubscriptionPlanRecords).to.have.property('TotalCount');
            expect(response.body.Data.SubscriptionPlanRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.SubscriptionPlanRecords).to.have.property('PageIndex');
            expect(response.body.Data.SubscriptionPlanRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.SubscriptionPlanRecords).to.have.property('Order');
            expect(response.body.Data.SubscriptionPlanRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.SubscriptionPlanRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.SubscriptionPlanRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update subscription-plans', function (done) {
        loadSubscriptionPlanUpdateModel();
        const updateModel = getTestData('SubscriptionPlanUpdateModel');
        agent
        .put(`/api/v1/subscription-plans/${getTestData('SUBSCRIPTION_PLAN_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('PlanName');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Duration');
            expect(response.body.Data).to.have.property('PricePerDay');
            expect(response.body.Data).to.have.property('TotalPrice');
            
            expect(response.body.Data.PlanName).to.equal(getTestData('SubscriptionPlanUpdateModel').PlanName);
            expect(response.body.Data.Description).to.equal(getTestData('SubscriptionPlanUpdateModel').Description);
            expect(response.body.Data.Duration).to.equal(getTestData('SubscriptionPlanUpdateModel').Duration);
            expect(response.body.Data.PricePerDay).to.equal(getTestData('SubscriptionPlanUpdateModel').PricePerDay);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('SubscriptionPlanUpdateModel').TotalPrice);
            
        })
        .expect(200, done);
    });
    
    it('Delete subscription-plans', function (done) {
        agent
        .delete(`/api/v1/subscription-plans/${getTestData('SUBSCRIPTION_PLAN_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create subscription-plans again', function (done) {
        loadSubscriptionPlanCreateModel();
        const createModel = getTestData('SubscriptionPlanCreateModel');
        agent
        .post('/api/v1/subscription-plans')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'SUBSCRIPTION_PLAN_ID');
            expect(response.body.Data).to.have.property('PlanName');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Duration');
            expect(response.body.Data).to.have.property('PricePerDay');
            expect(response.body.Data).to.have.property('TotalPrice');
            
            expect(response.body.Data.PlanName).to.equal(getTestData('SubscriptionPlanCreateModel').PlanName);
            expect(response.body.Data.Description).to.equal(getTestData('SubscriptionPlanCreateModel').Description);
            expect(response.body.Data.Duration).to.equal(getTestData('SubscriptionPlanCreateModel').Duration);
            expect(response.body.Data.PricePerDay).to.equal(getTestData('SubscriptionPlanCreateModel').PricePerDay);
            expect(response.body.Data.TotalPrice).to.equal(getTestData('SubscriptionPlanCreateModel').TotalPrice);
            
        })
        .expect(201, done);
    });
});

export const loadSubscriptionPlanCreateModel = async () => {
    const model = {
        PlanName: faker.person.fullName(),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        Duration: faker.number.int({ min: 1, max: 10000 }),
        PricePerDay: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'SubscriptionPlanCreateModel');
};

export const loadSubscriptionPlanUpdateModel = async () => {
    const model = {
        PlanName: faker.person.fullName(),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        Duration: faker.number.int({ min: 1, max: 10000 }),
        PricePerDay: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        TotalPrice: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'SubscriptionPlanUpdateModel');
};

function loadSubscriptionPlanQueryString() {
    const queryString = '?';
    return queryString;
}
