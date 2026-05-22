import { check } from "k6";
import { updatePartner } from "../../../services/partners.service.js";
import { updatePartnerPayload } from "../../../payloads/partners.payload.js";

export function updatePartnerSmoke(token) {
  const id = updatePartnerPayload.targetId;
  const payload = updatePartnerPayload.validRequests.updateName;
  const response = updatePartner(id, payload, token);
  const body = JSON.parse(response.body);

  check(response, {
    "UPDATE PARTNER - status is 200": (r) => r.status === 200,

    "UPDATE PARTNER - response time < 1000ms": (r) => r.timings.duration < 1000,

    "UPDATE PARTNER - returns updated name": () => body.name === payload.name,
  });
}
