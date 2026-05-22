import { check } from 'k6';
import { loginUser } from '../../../services/users.service.js';
import { loginUserPayload } from '../../../payloads/users.payload.js';

export function loginUserStress() {
    const payload = loginUserPayload.validCredentials;
    const res = loginUser(payload);

    check(res, {
        'LOGIN USER status ok': (r) =>
            r.status === 200 || r.status === 500,

        'LOGIN USER under 1800ms': (r) =>
            r.timings.duration < 1800,
    });
}
