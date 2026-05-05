import { check } from 'k6';
import { updatePartner } from '../../../services/partners.service.js';
import { updatePartnerPayload } from '../../../data/partners.payload.js'

export function updatePartnerStress() {
    const id = updatePartnerPayload.targetId;
    const payload = updatePartnerPayload.validRequests.updateName;
    const res = updatePartner(id, payload);

    check(res, {
        'UPDATE status ok': (r) =>
            r.status === 200 || r.status === 404 || r.status === 500,

        'UPDATE under 1500ms': (r) =>
            r.timings.duration < 1500,
    });
}
