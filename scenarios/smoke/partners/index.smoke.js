import { sleep, group } from 'k6';
import { baseThresholds } from '../../../config/base.config.js';
import { getAllPartnersSmoke } from './getAllPartners.smoke.js';
import { getPartnerByIdSmoke } from './getPartnerById.smoke.js';
import { createPartnerSmoke } from './createPartner.smoke.js';
import { updatePartnerSmoke } from './updatePartner.smoke.js';

export const options = {
    vus: 1,
    iterations: 1,
    thresholds: baseThresholds,

    tags: {
        service: 'partners',
        type: 'smoke',
    },
};

export default function () {
    group('GET ALL PARTNERS SMOKE', () => {
        getAllPartnersSmoke();
    });

    sleep(1);

    group('GET PARTNER BY ID SMOKE', () => {
        getPartnerByIdSmoke();
    });

    sleep(1);

    group('CREATE PARTNER SMOKE', () => {
        createPartnerSmoke();
    });

    sleep(1);

    group('UPDATE PARTNER SMOKE', () => {
        updatePartnerSmoke();
    });

    sleep(1);
}
