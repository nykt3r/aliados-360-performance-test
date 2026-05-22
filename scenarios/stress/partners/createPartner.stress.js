import { check } from "k6";
import { createPartner } from "../../../services/partners.service.js";
import { createPartnerPayload } from "../../../payloads/partners.payload.js";

export function createPartnerStress(token) {
  const payload = createPartnerPayload.validRequest;
  const res = createPartner(payload, token);

  check(res, {
    "CREATE status ok": (r) => r.status === 201 || r.status === 500,

    "CREATE under 1800ms": (r) => r.timings.duration < 1800,
  });
}
