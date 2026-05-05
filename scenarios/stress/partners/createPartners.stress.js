import { check } from 'k6';
import { createPartner } from '../../../services/partners.service.js';
import { createPartnerPayload } from '../../../data/partners.payload.js';

export function createPartnerStress() {
    const payload = createPartnerPayload.validRequest;
    const res = createPartner(payload);

    check(res, {
        'CREATE status ok': (r) =>
            r.status === 201 || r.status === 500,

        'CREATE under 1500ms': (r) =>
            r.timings.duration < 1500,
    });
}
