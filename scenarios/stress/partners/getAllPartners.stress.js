import { sleep, check } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getAllPartners } from '../../../services/partners.service.js';

export const options = {
    thresholds: {
        ...baseThresholds,
        http_req_failed: ['rate<0.2'], // más tolerante
    },

    stages: [
        { duration: '30s', target: 20 },
        { duration: '30s', target: 50 },
        { duration: '30s', target: 100 },
        { duration: '30s', target: 200 }, // presión fuerte
        { duration: '30s', target: 0 },
    ],

    tags: {
        service: 'partners',
        type: 'stress',
    },
};

export default function () {
    const res = getAllPartners();

    check(res, {
        'status is 200 or 500 tolerated': (r) =>
            r.status === 200 || r.status === 500,
    });

    sleep(0.5);
}
