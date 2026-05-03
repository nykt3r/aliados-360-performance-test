import http from 'k6/http';
import { config } from '../config/env.js';

const headers = {
    headers: {
        'Content-Type': 'application/json',
    },
};

export function getHealth() {
    return http.get(
        `${config.BASE_URL}/health`,
        headers
    );
}
