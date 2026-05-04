import { sleep, check } from 'k6';
import { getHealth } from '../../../services/health.service.js';
import { baseThresholds } from '../../../config/base.config.js';

export const options = {
    thresholds: {
        ...baseThresholds,
        http_req_failed: ['rate<0.3'], // tolerancia mayor
    },

    stages: [
        { duration: '20s', target: 20 },
        { duration: '20s', target: 50 },
        { duration: '20s', target: 100 },
        { duration: '20s', target: 200 },
        { duration: '20s', target: 400 },
        { duration: '20s', target: 0 },
    ],

    tags: {
        service: 'health',
        type: 'stress',
    },
};

export default function () {
    const res = getHealth();

    check(res, {
        'status is OK or degraded': (r) =>
            r.status === 200 || r.status === 503,

        'response under 1000ms': (r) =>
            r.timings.duration < 1000,
    });

    sleep(0.2);
}
