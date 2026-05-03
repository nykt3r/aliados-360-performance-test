import { check, sleep } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getHealth } from '../../../services/health.service.js';

export const options = {
    vus: 1,
    iterations: 1,

    thresholds: baseThresholds,

    tags: {
        service: 'health',
        type: 'smoke',
    },
};

export default function () {
    const response = getHealth();

    check(response, {
        'HEALTH - status is 200': (r) =>
            r.status === 200,

        'HEALTH - response time < 1000ms': (r) =>
            r.timings.duration < 1000,

        'HEALTH - check res message': (r) => {
            const body = JSON.parse(r.body);

            return body.message === 'Aliados 360 API - Health'
        },
    });

    sleep(1);
}
