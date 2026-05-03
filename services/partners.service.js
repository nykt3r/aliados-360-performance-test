import http from 'k6/http';
import { config } from '../config/env.js';

const version = "/v1"

const headers = {
    headers: {
        'Content-Type': 'application/json',
    },
};

export function getAllPartners() {
    return http.get(
        `${config.BASE_URL}${version}/partners`,
        headers
    );
}

export function getPartnerById(id) {
    return http.get(
        `${config.BASE_URL}${version}/partners/${id}`,
        headers
    );
}

export function createPartner(payload) {
    return http.post(
        `${config.BASE_URL}${version}/partners`,
        JSON.stringify(payload),
        headers
    );
}

export function updatePartner(id, payload) {
    return http.patch(
        `${config.BASE_URL}${version}/partners/${id}`,
        JSON.stringify(payload),
        headers
    );
}
