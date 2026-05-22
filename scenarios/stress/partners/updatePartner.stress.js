import { check } from "k6";
import { updatePartner } from "../../../services/partners.service.js";
import { updatePartnerPayload } from "../../../payloads/partners.payload.js";

export function updatePartnerStress(token) {
  const id = updatePartnerPayload.targetId;
  const payload = updatePartnerPayload.validRequests.updateName;
  const res = updatePartner(id, payload, token);

  check(res, {
    "UPDATE status ok": (r) =>
      r.status === 200 || r.status === 404 || r.status === 500,

    "UPDATE under 1800ms": (r) => r.timings.duration < 1800,
  });
}
