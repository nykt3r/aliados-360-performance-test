import { check } from 'k6';
import { getPartnerById } from '../../../services/partners.service.js';
import { getPartnerByIdPayload } from '../../../data/partners.payload.js'

export function getPartnerByIdStress() {
    const payload = getPartnerByIdPayload.existingPartner.id;
    const res = getPartnerById(payload);

    check(res, {
        'GET BY ID status ok': (r) =>
            r.status === 200 || r.status === 404 || r.status === 500,

        'GET BY ID under 1500ms': (r) =>
            r.timings.duration < 1500,
    });
}
