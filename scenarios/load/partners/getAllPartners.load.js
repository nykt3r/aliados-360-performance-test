import { check } from 'k6';
import { getAllPartners } from '../../../services/partners.service.js';

export function getAllPartnersLoad() {
    const res = getAllPartners();

    check(res, {
        'GET ALL - partners status is 200': (r) =>
            r.status === 200,

        'GET ALL - partners response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'GET ALL - partners body is array': (r) => {
            const body = JSON.parse(r.body);
            return Array.isArray(body);
        },
    });
}
