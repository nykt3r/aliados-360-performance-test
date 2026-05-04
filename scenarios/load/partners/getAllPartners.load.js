import { sleep, check } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getAllPartners } from '../../../services/partners.service.js';

export const options = {
    thresholds: {
        ...baseThresholds,
        http_req_duration: ['p(95)<800'], // más exigente
    },

    stages: [
        { duration: '20s', target: 10 },
        { duration: '1m', target: 10 },

        { duration: '20s', target: 30 },
        { duration: '1m', target: 30 },

        { duration: '20s', target: 0 },
    ],

    tags: {
        service: 'partners',
        type: 'load',
    },
};

export default function () {
    const res = getAllPartners();

    check(res, {
        'status 200': (r) => r.status === 200,
    });

    sleep(1);
}
