export const baseThresholds = {
    http_req_failed: ['rate<0.05'],
    http_req_duration: [
    'p(90)<1000',
    'p(95)<1500',
    'p(99)<2500',
    'avg<800',
    ],
    http_req_waiting: ['avg<700'],
    checks: ['rate>0.9'],
};
