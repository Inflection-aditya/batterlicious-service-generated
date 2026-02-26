import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('OtpVerification API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create otp-verifications', function (done) {
        loadOtpVerificationCreateModel();
        const createModel = getTestData('OtpVerificationCreateModel');
        agent
        .post('/api/v1/otp-verifications')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'OTP_VERIFICATION_ID');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Otp');
            expect(response.body.Data).to.have.property('Purpose');
            expect(response.body.Data).to.have.property('IsVerified');
            expect(response.body.Data).to.have.property('Attempts');
            expect(response.body.Data).to.have.property('ExpiresAt');
            expect(response.body.Data).to.have.property('VerifiedAt');
            
            expect(response.body.Data.Phone).to.equal(getTestData('OtpVerificationCreateModel').Phone);
            expect(response.body.Data.Otp).to.equal(getTestData('OtpVerificationCreateModel').Otp);
            expect(response.body.Data.Purpose).to.equal(getTestData('OtpVerificationCreateModel').Purpose);
            expect(response.body.Data.IsVerified).to.equal(getTestData('OtpVerificationCreateModel').IsVerified);
            expect(response.body.Data.Attempts).to.equal(getTestData('OtpVerificationCreateModel').Attempts);
            expect(response.body.Data.ExpiresAt).to.equal(getTestData('OtpVerificationCreateModel').ExpiresAt);
            expect(response.body.Data.VerifiedAt).to.equal(getTestData('OtpVerificationCreateModel').VerifiedAt);
            
        })
        .expect(201, done);
    });
    
    it('Get otp-verifications by id', function (done) {
        agent
        .get(`/api/v1/otp-verifications/${getTestData('OTP_VERIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Otp');
            expect(response.body.Data).to.have.property('Purpose');
            expect(response.body.Data).to.have.property('IsVerified');
            expect(response.body.Data).to.have.property('Attempts');
            expect(response.body.Data).to.have.property('ExpiresAt');
            expect(response.body.Data).to.have.property('VerifiedAt');
            
            expect(response.body.Data.Phone).to.equal(getTestData('OtpVerificationCreateModel').Phone);
            expect(response.body.Data.Otp).to.equal(getTestData('OtpVerificationCreateModel').Otp);
            expect(response.body.Data.Purpose).to.equal(getTestData('OtpVerificationCreateModel').Purpose);
            expect(response.body.Data.IsVerified).to.equal(getTestData('OtpVerificationCreateModel').IsVerified);
            expect(response.body.Data.Attempts).to.equal(getTestData('OtpVerificationCreateModel').Attempts);
            expect(response.body.Data.ExpiresAt).to.equal(getTestData('OtpVerificationCreateModel').ExpiresAt);
            expect(response.body.Data.VerifiedAt).to.equal(getTestData('OtpVerificationCreateModel').VerifiedAt);
            
        })
        .expect(200, done);
    });
    
    it('Search otp-verifications records', function (done) {
        loadOtpVerificationQueryString();
        agent
        .get(`/api/v1/otp-verifications/search${loadOtpVerificationQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.OtpVerificationRecords).to.have.property('TotalCount');
            expect(response.body.Data.OtpVerificationRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.OtpVerificationRecords).to.have.property('PageIndex');
            expect(response.body.Data.OtpVerificationRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.OtpVerificationRecords).to.have.property('Order');
            expect(response.body.Data.OtpVerificationRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.OtpVerificationRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.OtpVerificationRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update otp-verifications', function (done) {
        loadOtpVerificationUpdateModel();
        const updateModel = getTestData('OtpVerificationUpdateModel');
        agent
        .put(`/api/v1/otp-verifications/${getTestData('OTP_VERIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Otp');
            expect(response.body.Data).to.have.property('Purpose');
            expect(response.body.Data).to.have.property('IsVerified');
            expect(response.body.Data).to.have.property('Attempts');
            expect(response.body.Data).to.have.property('ExpiresAt');
            expect(response.body.Data).to.have.property('VerifiedAt');
            
            expect(response.body.Data.Phone).to.equal(getTestData('OtpVerificationUpdateModel').Phone);
            expect(response.body.Data.Otp).to.equal(getTestData('OtpVerificationUpdateModel').Otp);
            expect(response.body.Data.Purpose).to.equal(getTestData('OtpVerificationUpdateModel').Purpose);
            expect(response.body.Data.IsVerified).to.equal(getTestData('OtpVerificationUpdateModel').IsVerified);
            expect(response.body.Data.Attempts).to.equal(getTestData('OtpVerificationUpdateModel').Attempts);
            expect(response.body.Data.ExpiresAt).to.equal(getTestData('OtpVerificationUpdateModel').ExpiresAt);
            expect(response.body.Data.VerifiedAt).to.equal(getTestData('OtpVerificationUpdateModel').VerifiedAt);
            
        })
        .expect(200, done);
    });
    
    it('Delete otp-verifications', function (done) {
        agent
        .delete(`/api/v1/otp-verifications/${getTestData('OTP_VERIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create otp-verifications again', function (done) {
        loadOtpVerificationCreateModel();
        const createModel = getTestData('OtpVerificationCreateModel');
        agent
        .post('/api/v1/otp-verifications')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'OTP_VERIFICATION_ID');
            expect(response.body.Data).to.have.property('Phone');
            expect(response.body.Data).to.have.property('Otp');
            expect(response.body.Data).to.have.property('Purpose');
            expect(response.body.Data).to.have.property('IsVerified');
            expect(response.body.Data).to.have.property('Attempts');
            expect(response.body.Data).to.have.property('ExpiresAt');
            expect(response.body.Data).to.have.property('VerifiedAt');
            
            expect(response.body.Data.Phone).to.equal(getTestData('OtpVerificationCreateModel').Phone);
            expect(response.body.Data.Otp).to.equal(getTestData('OtpVerificationCreateModel').Otp);
            expect(response.body.Data.Purpose).to.equal(getTestData('OtpVerificationCreateModel').Purpose);
            expect(response.body.Data.IsVerified).to.equal(getTestData('OtpVerificationCreateModel').IsVerified);
            expect(response.body.Data.Attempts).to.equal(getTestData('OtpVerificationCreateModel').Attempts);
            expect(response.body.Data.ExpiresAt).to.equal(getTestData('OtpVerificationCreateModel').ExpiresAt);
            expect(response.body.Data.VerifiedAt).to.equal(getTestData('OtpVerificationCreateModel').VerifiedAt);
            
        })
        .expect(201, done);
    });
});

export const loadOtpVerificationCreateModel = async () => {
    const model = {
        Phone: faker.phone.number(),
        Otp: faker.string.numeric(6),
        Purpose: "Login",
        IsVerified: faker.datatype.boolean(),
        Attempts: faker.number.int({ min: 1, max: 10000 }),
        ExpiresAt: faker.date.past().toISOString(),
        VerifiedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'OtpVerificationCreateModel');
};

export const loadOtpVerificationUpdateModel = async () => {
    const model = {
        Phone: faker.phone.number(),
        Otp: faker.string.numeric(6),
        Purpose: "Login",
        IsVerified: faker.datatype.boolean(),
        Attempts: faker.number.int({ min: 1, max: 10000 }),
        ExpiresAt: faker.date.past().toISOString(),
        VerifiedAt: faker.date.past().toISOString(),
        
    };
    setTestData(model, 'OtpVerificationUpdateModel');
};

function loadOtpVerificationQueryString() {
    const queryString = '?';
    return queryString;
}
