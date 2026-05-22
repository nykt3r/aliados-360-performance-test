import { sleep, group } from "k6";
import { baseThresholds } from "../../../config/base.config.js";
import { getAccessToken } from "../../../helpers/auth.helper.js";
import { getAllPartnersSmoke } from "./getAllPartners.smoke.js";
import { getPartnerByIdSmoke } from "./getPartnerById.smoke.js";
import { createPartnerSmoke } from "./createPartner.smoke.js";
import { updatePartnerSmoke } from "./updatePartner.smoke.js";

export const options = {
  vus: 1,
  iterations: 1,
  thresholds: baseThresholds,

  tags: {
    service: "partners",
    type: "smoke",
  },
};

export function setup() {
  const token = getAccessToken();

  return { token };
}

export default function (data) {
  group("GET ALL PARTNERS SMOKE", () => {
    getAllPartnersSmoke();
  });

  sleep(1);

  group("GET PARTNER BY ID SMOKE", () => {
    getPartnerByIdSmoke();
  });

  sleep(1);

  group("CREATE PARTNER SMOKE", () => {
    createPartnerSmoke(data.token);
  });

  sleep(1);

  group("UPDATE PARTNER SMOKE", () => {
    updatePartnerSmoke(data.token);
  });

  sleep(1);
}
