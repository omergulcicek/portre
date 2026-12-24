import { expect, it } from "vitest"

import { publicDomain } from "@/helpers/public-domain"

it.each([
  ["https://portre.example.com", "portre.example.com"],
  ["https://example.com:8443/tr", "example.com"],
  ["http://localhost:3000", undefined],
  ["http://192.168.1.20:3000", undefined]
])("reads the domain of %s", (url, domain) => {
  expect(publicDomain(url)).toBe(domain)
})
