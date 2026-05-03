import { check, sleep } from 'k6';
import { getAllPartners } from '../../../services/partners.service.js';

export function getAllPartnersSmoke() {
    const response = getAllPartners();

    check(response, {
        'GET ALL - status is 200': (r) =>
            r.status === 200,

        'GET ALL - response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'GET ALL - body is array': (r) => {
            const body = JSON.parse(r.body);
            return Array.isArray(body);
        },
    });
}
