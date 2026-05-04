import { sleep, check } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getHealth } from '../../../services/health.service.js';

export const options = {
    thresholds: {
        ...baseThresholds,
        http_req_duration: [ // más exigente que otros endpoints
            'p(95)<300',
            'avg<200',
        ],
    },

    stages: [
        { duration: '20s', target: 10 },
        { duration: '1m', target: 10 },

        { duration: '20s', target: 30 },
        { duration: '1m', target: 30 },

        { duration: '20s', target: 0 },
    ],

    tags: {
        service: 'health',
        type: 'load',
    },
};

export default function () {
    const res = getHealth();

    check(res, {
        'status is 200': (r) => r.status === 200,

        'response time < 300ms': (r) =>
            r.timings.duration < 300,
    });

    sleep(0.5);
}
