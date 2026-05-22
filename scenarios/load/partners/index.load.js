import { sleep } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getAccessToken } from '../../../helpers/auth.helper.js';
import { getAllPartnersLoad } from './getAllPartners.load.js';
import { getPartnerByIdLoad } from './getPartnerById.load.js';
import { createPartnerLoad } from './createPartner.load.js';
import { updatePartnerLoad } from './updatePartner.load.js';

export const options = {
    thresholds: {
        ...baseThresholds,
        http_req_duration: ['p(95)<800'],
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

export function setup() {
    const token = getAccessToken();
    return { token };
}

export default function (data) {
    const rand = Math.random();

    // 🔵 70% GET ALL
    if (rand < 0.7) {
        getAllPartnersLoad();
    }

    // 🟢 15% GET BY ID
    else if (rand < 0.85) {
        getPartnerByIdLoad();
    }

    // 🟡 10% CREATE
    else if (rand < 0.95) {
        createPartnerLoad(data.token);
    }

    // 🔴 5% UPDATE
    else {
        updatePartnerLoad(data.token);
    }

    sleep(Math.random() * 1);
}
