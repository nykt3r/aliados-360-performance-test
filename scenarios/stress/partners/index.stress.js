import { sleep } from "k6";
import { getAccessToken } from "../../../helpers/auth.helper.js";
import { getAllPartnersStress } from "./getAllPartners.stress.js";
import { getPartnerByIdStress } from "./getPartnerById.stress.js";
import { createPartnerStress } from "./createPartner.stress.js";
import { updatePartnerStress } from "./updatePartner.stress.js";

export const options = {
  stages: [
    { duration: "20s", target: 20 },
    { duration: "20s", target: 50 },
    { duration: "20s", target: 100 },
    { duration: "20s", target: 200 },
    { duration: "20s", target: 400 },
    { duration: "20s", target: 0 },
  ],

  thresholds: {
    http_req_failed: ["rate<0.3"],
  },

  tags: {
    service: "partners",
    type: "stress",
  },
};

export function setup() {
  const token = getAccessToken();
  return { token };
}

export default function (data) {
  const rand = Math.random();

  // 🔵 60% GET ALL
  if (rand < 0.6) {
    getAllPartnersStress();
  }

  // 🟢 20% GET BY ID
  else if (rand < 0.8) {
    getPartnerByIdStress();
  }

  // 🟡 15% CREATE
  else if (rand < 0.95) {
    createPartnerStress(data.token);
  }

  // 🔴 5% UPDATE
  else {
    updatePartnerStress(data.token);
  }

  sleep(0.2);
}
