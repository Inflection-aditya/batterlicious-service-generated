import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('DeliveryPartner API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create delivery-partners', function (done) {
        loadDeliveryPartnerCreateModel();
        const createModel = getTestData('DeliveryPartnerCreateModel');
        agent
        .post('/api/v1/delivery-partners')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_PARTNER_ID');
            expect(response.body.Data).to.have.property('PartnerName');
            expect(response.body.Data).to.have.property('PartnerType');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Email');
            expect(response.body.Data).to.have.property('VehicleType');
            expect(response.body.Data).to.have.property('VehicleNo');
            expect(response.body.Data).to.have.property('LicenseNo');
            expect(response.body.Data).to.have.property('CoverageAreas');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.PartnerName).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerName);
            expect(response.body.Data.PartnerType).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerType);
            expect(response.body.Data.Phone).to.equal(getTestData('DeliveryPartnerCreateModel').Phone);
            expect(response.body.Data.Email).to.equal(getTestData('DeliveryPartnerCreateModel').Email);
            expect(response.body.Data.VehicleType).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleType);
            expect(response.body.Data.VehicleNo).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleNo);
            expect(response.body.Data.LicenseNo).to.equal(getTestData('DeliveryPartnerCreateModel').LicenseNo);
            expect(response.body.Data.CoverageAreas).to.equal(getTestData('DeliveryPartnerCreateModel').CoverageAreas);
            expect(response.body.Data.Rating).to.equal(getTestData('DeliveryPartnerCreateModel').Rating);
            
        })
        .expect(201, done);
    });
    
    it('Get delivery-partners by id', function (done) {
        agent
        .get(`/api/v1/delivery-partners/${getTestData('DELIVERY_PARTNER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('PartnerName');
            expect(response.body.Data).to.have.property('PartnerType');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Email');
            expect(response.body.Data).to.have.property('VehicleType');
            expect(response.body.Data).to.have.property('VehicleNo');
            expect(response.body.Data).to.have.property('LicenseNo');
            expect(response.body.Data).to.have.property('CoverageAreas');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.PartnerName).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerName);
            expect(response.body.Data.PartnerType).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerType);
            expect(response.body.Data.Phone).to.equal(getTestData('DeliveryPartnerCreateModel').Phone);
            expect(response.body.Data.Email).to.equal(getTestData('DeliveryPartnerCreateModel').Email);
            expect(response.body.Data.VehicleType).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleType);
            expect(response.body.Data.VehicleNo).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleNo);
            expect(response.body.Data.LicenseNo).to.equal(getTestData('DeliveryPartnerCreateModel').LicenseNo);
            expect(response.body.Data.CoverageAreas).to.equal(getTestData('DeliveryPartnerCreateModel').CoverageAreas);
            expect(response.body.Data.Rating).to.equal(getTestData('DeliveryPartnerCreateModel').Rating);
            
        })
        .expect(200, done);
    });
    
    it('Search delivery-partners records', function (done) {
        loadDeliveryPartnerQueryString();
        agent
        .get(`/api/v1/delivery-partners/search${loadDeliveryPartnerQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.DeliveryPartnerRecords).to.have.property('TotalCount');
            expect(response.body.Data.DeliveryPartnerRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.DeliveryPartnerRecords).to.have.property('PageIndex');
            expect(response.body.Data.DeliveryPartnerRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.DeliveryPartnerRecords).to.have.property('Order');
            expect(response.body.Data.DeliveryPartnerRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliveryPartnerRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.DeliveryPartnerRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update delivery-partners', function (done) {
        loadDeliveryPartnerUpdateModel();
        const updateModel = getTestData('DeliveryPartnerUpdateModel');
        agent
        .put(`/api/v1/delivery-partners/${getTestData('DELIVERY_PARTNER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('PartnerName');
            expect(response.body.Data).to.have.property('PartnerType');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Email');
            expect(response.body.Data).to.have.property('VehicleType');
            expect(response.body.Data).to.have.property('VehicleNo');
            expect(response.body.Data).to.have.property('LicenseNo');
            expect(response.body.Data).to.have.property('CoverageAreas');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.PartnerName).to.equal(getTestData('DeliveryPartnerUpdateModel').PartnerName);
            expect(response.body.Data.PartnerType).to.equal(getTestData('DeliveryPartnerUpdateModel').PartnerType);
            expect(response.body.Data.Phone).to.equal(getTestData('DeliveryPartnerUpdateModel').Phone);
            expect(response.body.Data.Email).to.equal(getTestData('DeliveryPartnerUpdateModel').Email);
            expect(response.body.Data.VehicleType).to.equal(getTestData('DeliveryPartnerUpdateModel').VehicleType);
            expect(response.body.Data.VehicleNo).to.equal(getTestData('DeliveryPartnerUpdateModel').VehicleNo);
            expect(response.body.Data.LicenseNo).to.equal(getTestData('DeliveryPartnerUpdateModel').LicenseNo);
            expect(response.body.Data.CoverageAreas).to.equal(getTestData('DeliveryPartnerUpdateModel').CoverageAreas);
            expect(response.body.Data.Rating).to.equal(getTestData('DeliveryPartnerUpdateModel').Rating);
            
        })
        .expect(200, done);
    });
    
    it('Delete delivery-partners', function (done) {
        agent
        .delete(`/api/v1/delivery-partners/${getTestData('DELIVERY_PARTNER_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create delivery-partners again', function (done) {
        loadDeliveryPartnerCreateModel();
        const createModel = getTestData('DeliveryPartnerCreateModel');
        agent
        .post('/api/v1/delivery-partners')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DELIVERY_PARTNER_ID');
            expect(response.body.Data).to.have.property('PartnerName');
            expect(response.body.Data).to.have.property('PartnerType');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Email');
            expect(response.body.Data).to.have.property('VehicleType');
            expect(response.body.Data).to.have.property('VehicleNo');
            expect(response.body.Data).to.have.property('LicenseNo');
            expect(response.body.Data).to.have.property('CoverageAreas');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.PartnerName).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerName);
            expect(response.body.Data.PartnerType).to.equal(getTestData('DeliveryPartnerCreateModel').PartnerType);
            expect(response.body.Data.Phone).to.equal(getTestData('DeliveryPartnerCreateModel').Phone);
            expect(response.body.Data.Email).to.equal(getTestData('DeliveryPartnerCreateModel').Email);
            expect(response.body.Data.VehicleType).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleType);
            expect(response.body.Data.VehicleNo).to.equal(getTestData('DeliveryPartnerCreateModel').VehicleNo);
            expect(response.body.Data.LicenseNo).to.equal(getTestData('DeliveryPartnerCreateModel').LicenseNo);
            expect(response.body.Data.CoverageAreas).to.equal(getTestData('DeliveryPartnerCreateModel').CoverageAreas);
            expect(response.body.Data.Rating).to.equal(getTestData('DeliveryPartnerCreateModel').Rating);
            
        })
        .expect(201, done);
    });
});

export const loadDeliveryPartnerCreateModel = async () => {
    const model = {
        PartnerName: faker.person.fullName(),
        PartnerType: faker.lorem.sentence(3),
        Phone: faker.phone.number(),
        Email: faker.internet.email(),
        VehicleType: faker.lorem.sentence(3),
        VehicleNo: faker.lorem.sentence(3),
        LicenseNo: faker.lorem.sentence(3),
        CoverageAreas: faker.lorem.sentence(3),
        Rating: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'DeliveryPartnerCreateModel');
};

export const loadDeliveryPartnerUpdateModel = async () => {
    const model = {
        PartnerName: faker.person.fullName(),
        PartnerType: faker.lorem.sentence(3),
        Phone: faker.phone.number(),
        Email: faker.internet.email(),
        VehicleType: faker.lorem.sentence(3),
        VehicleNo: faker.lorem.sentence(3),
        LicenseNo: faker.lorem.sentence(3),
        CoverageAreas: faker.lorem.sentence(3),
        Rating: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'DeliveryPartnerUpdateModel');
};

function loadDeliveryPartnerQueryString() {
    const queryString = '?';
    return queryString;
}
