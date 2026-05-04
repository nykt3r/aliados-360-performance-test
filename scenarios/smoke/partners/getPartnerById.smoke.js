import { check } from 'k6';
import { getPartnerById } from '../../../services/partners.service.js';
import { getPartnerByIdPayload } from '../../../data/partners.payload.js'

export function getPartnerByIdSmoke() {
    const payload = getPartnerByIdPayload.existingPartner.id;
    const response = getPartnerById(payload);
    
    check(response, {
        'GET PARTNER BY ID - status is 200': (r) =>
            r.status === 200,
    
        'GET PARTNER BY ID - response time < 1000ms': (r) =>
            r.timings.duration < 1000,
    
        'GET PARTNER BY ID - return correct partner': (r) => {
            const body = JSON.parse(r.body);
            return body.id === payload
        },
    });
}
