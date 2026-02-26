import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('DeliverySlots API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create delivery-slots', function (done) {
        loadDeliverySlotsCreateModel();
        const createModel = getTestData('DeliverySlotsCreateModel');
        agent
        .post('/api/v1/delivery-slots')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_SLOTS_ID');
            expect(response.body.Data).to.have.property('SlotDate');
            expect(response.body.Data).to.have.property('StartTime');
            expect(response.body.Data).to.have.property('EndTime');
            expect(response.body.Data).to.have.property('MaxOrders');
            expect(response.body.Data).to.have.property('CurrentOrders');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('SlotName');
            
            expect(response.body.Data.SlotDate).to.equal(getTestData('DeliverySlotsCreateModel').SlotDate);
            expect(response.body.Data.StartTime).to.equal(getTestData('DeliverySlotsCreateModel').StartTime);
            expect(response.body.Data.EndTime).to.equal(getTestData('DeliverySlotsCreateModel').EndTime);
            expect(response.body.Data.MaxOrders).to.equal(getTestData('DeliverySlotsCreateModel').MaxOrders);
            expect(response.body.Data.CurrentOrders).to.equal(getTestData('DeliverySlotsCreateModel').CurrentOrders);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('DeliverySlotsCreateModel').IsAvailable);
            expect(response.body.Data.SlotName).to.equal(getTestData('DeliverySlotsCreateModel').SlotName);
            
        })
        .expect(201, done);
    });
    
    it('Get delivery-slots by id', function (done) {
        agent
        .get(`/api/v1/delivery-slots/${getTestData('DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('SlotDate');
            expect(response.body.Data).to.have.property('StartTime');
            expect(response.body.Data).to.have.property('EndTime');
            expect(response.body.Data).to.have.property('MaxOrders');
            expect(response.body.Data).to.have.property('CurrentOrders');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('SlotName');
            
            expect(response.body.Data.SlotDate).to.equal(getTestData('DeliverySlotsCreateModel').SlotDate);
            expect(response.body.Data.StartTime).to.equal(getTestData('DeliverySlotsCreateModel').StartTime);
            expect(response.body.Data.EndTime).to.equal(getTestData('DeliverySlotsCreateModel').EndTime);
            expect(response.body.Data.MaxOrders).to.equal(getTestData('DeliverySlotsCreateModel').MaxOrders);
            expect(response.body.Data.CurrentOrders).to.equal(getTestData('DeliverySlotsCreateModel').CurrentOrders);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('DeliverySlotsCreateModel').IsAvailable);
            expect(response.body.Data.SlotName).to.equal(getTestData('DeliverySlotsCreateModel').SlotName);
            
        })
        .expect(200, done);
    });
    
    it('Search delivery-slots records', function (done) {
        loadDeliverySlotsQueryString();
        agent
        .get(`/api/v1/delivery-slots/search${loadDeliverySlotsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.DeliverySlotsRecords).to.have.property('TotalCount');
            expect(response.body.Data.DeliverySlotsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.DeliverySlotsRecords).to.have.property('PageIndex');
            expect(response.body.Data.DeliverySlotsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.DeliverySlotsRecords).to.have.property('Order');
            expect(response.body.Data.DeliverySlotsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliverySlotsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliverySlotsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update delivery-slots', function (done) {
        loadDeliverySlotsUpdateModel();
        const updateModel = getTestData('DeliverySlotsUpdateModel');
        agent
        .put(`/api/v1/delivery-slots/${getTestData('DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('SlotDate');
            expect(response.body.Data).to.have.property('StartTime');
            expect(response.body.Data).to.have.property('EndTime');
            expect(response.body.Data).to.have.property('MaxOrders');
            expect(response.body.Data).to.have.property('CurrentOrders');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('SlotName');
            
            expect(response.body.Data.SlotDate).to.equal(getTestData('DeliverySlotsUpdateModel').SlotDate);
            expect(response.body.Data.StartTime).to.equal(getTestData('DeliverySlotsUpdateModel').StartTime);
            expect(response.body.Data.EndTime).to.equal(getTestData('DeliverySlotsUpdateModel').EndTime);
            expect(response.body.Data.MaxOrders).to.equal(getTestData('DeliverySlotsUpdateModel').MaxOrders);
            expect(response.body.Data.CurrentOrders).to.equal(getTestData('DeliverySlotsUpdateModel').CurrentOrders);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('DeliverySlotsUpdateModel').IsAvailable);
            expect(response.body.Data.SlotName).to.equal(getTestData('DeliverySlotsUpdateModel').SlotName);
            
        })
        .expect(200, done);
    });
    
    it('Delete delivery-slots', function (done) {
        agent
        .delete(`/api/v1/delivery-slots/${getTestData('DELIVERY_SLOTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create delivery-slots again', function (done) {
        loadDeliverySlotsCreateModel();
        const createModel = getTestData('DeliverySlotsCreateModel');
        agent
        .post('/api/v1/delivery-slots')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_SLOTS_ID');
            expect(response.body.Data).to.have.property('SlotDate');
            expect(response.body.Data).to.have.property('StartTime');
            expect(response.body.Data).to.have.property('EndTime');
            expect(response.body.Data).to.have.property('MaxOrders');
            expect(response.body.Data).to.have.property('CurrentOrders');
            expect(response.body.Data).to.have.property('IsAvailable');
            expect(response.body.Data).to.have.property('SlotName');
            
            expect(response.body.Data.SlotDate).to.equal(getTestData('DeliverySlotsCreateModel').SlotDate);
            expect(response.body.Data.StartTime).to.equal(getTestData('DeliverySlotsCreateModel').StartTime);
            expect(response.body.Data.EndTime).to.equal(getTestData('DeliverySlotsCreateModel').EndTime);
            expect(response.body.Data.MaxOrders).to.equal(getTestData('DeliverySlotsCreateModel').MaxOrders);
            expect(response.body.Data.CurrentOrders).to.equal(getTestData('DeliverySlotsCreateModel').CurrentOrders);
            expect(response.body.Data.IsAvailable).to.equal(getTestData('DeliverySlotsCreateModel').IsAvailable);
            expect(response.body.Data.SlotName).to.equal(getTestData('DeliverySlotsCreateModel').SlotName);
            
        })
        .expect(201, done);
    });
});

export const loadDeliverySlotsCreateModel = async () => {
    const model = {
        SlotDate: faker.date.past().toISOString(),
        StartTime: faker.date.past().toISOString(),
        EndTime: faker.date.past().toISOString(),
        MaxOrders: faker.number.int({ min: 1, max: 10000 }),
        CurrentOrders: faker.number.int({ min: 1, max: 10000 }),
        IsAvailable: faker.datatype.boolean(),
        SlotName: faker.person.fullName(),
        
    };
    setTestData(model, 'DeliverySlotsCreateModel');
};

export const loadDeliverySlotsUpdateModel = async () => {
    const model = {
        SlotDate: faker.date.past().toISOString(),
        StartTime: faker.date.past().toISOString(),
        EndTime: faker.date.past().toISOString(),
        MaxOrders: faker.number.int({ min: 1, max: 10000 }),
        CurrentOrders: faker.number.int({ min: 1, max: 10000 }),
        IsAvailable: faker.datatype.boolean(),
        SlotName: faker.person.fullName(),
        
    };
    setTestData(model, 'DeliverySlotsUpdateModel');
};

function loadDeliverySlotsQueryString() {
    const queryString = '?';
    return queryString;
}
