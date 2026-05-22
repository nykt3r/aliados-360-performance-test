import { check } from "k6";
import { createPartner } from "../../../services/partners.service.js";
import { createPartnerPayload } from "../../../payloads/partners.payload.js";

export function createPartnerSmoke(token) {
  const payload = createPartnerPayload.validRequest;
  const response = createPartner(payload, token);
  const body = JSON.parse(response.body);

  check(response, {
    "CREATE PARTNER - status is 201": (r) => r.status === 201,

    "CREATE PARTNER - response time < 1000ms": (r) => r.timings.duration < 1000,

    "CREATE PARTNER - returns id": () => body.id !== undefined,
  });
}
