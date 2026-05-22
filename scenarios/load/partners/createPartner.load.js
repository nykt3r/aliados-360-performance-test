import { check } from 'k6';
import { createPartner } from '../../../services/partners.service.js';
import { createPartnerPayload } from '../../../payloads/partners.payload.js'

export function createPartnerLoad(token) {
    const payload = createPartnerPayload.validRequest;
    const res = createPartner(payload, token);

    check(res, {
        'CREATE PARTNER - status is 201': (r) => 
            r.status === 201,

        'CREATE PARTNER - response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'CREATE PARTNER - returns id': (r) => {
            const body = JSON.parse(r.body);
            return body.id !== undefined;
        },
    });  
}
