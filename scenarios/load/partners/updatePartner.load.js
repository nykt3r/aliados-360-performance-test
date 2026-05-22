import { check } from 'k6';
import { updatePartner } from '../../../services/partners.service.js';
import { updatePartnerPayload } from '../../../payloads/partners.payload.js'

export function updatePartnerLoad(token) {
    const id = updatePartnerPayload.targetId;
    const payload = updatePartnerPayload.validRequests.updateName;
    const res = updatePartner(id, payload, token);

    check(res, {
        'UPDATE PARTNER - status is 200': (r) =>
            r.status === 200,

        'UPDATE PARTNER - response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'UPDATE PARTNER - returns partner with name updated': (r) => {
            const body = JSON.parse(r.body);
            return body.name === payload.name;
        },
    });
}
