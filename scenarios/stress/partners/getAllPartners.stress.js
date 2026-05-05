import { check } from 'k6';
import { getAllPartners } from '../../../services/partners.service.js';

export function getAllPartnersStress() {
    const res = getAllPartners();

    check(res, {
        'GET ALL status ok': (r) =>
            r.status === 200 || r.status === 500,

        'GET ALL under 1500ms': (r) =>
            r.timings.duration < 1500,
    });
}
