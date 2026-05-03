import { check, sleep } from 'k6';
import { updatePartner } from '../../../services/partners.service.js';
import { updatePartnerPayload } from '../../../data/partners.payload.js'

export function updatePartnerSmoke() {
    const id = updatePartnerPayload.targetId;
    const payload = updatePartnerPayload.validRequests.updateName;
    const response = updatePartner(id, payload);

    check(response, {
        'UPDATE - status is 200': (r) =>
            r.status === 200,

        'UPDATE - response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'UPDATE - partner updated': (r) => {
            const body = JSON.parse(r.body);
            return body.name === payload.name;
        },
    });
}
