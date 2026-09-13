import { describe, expect, it } from "vitest";
import { BEE_PROTOCOL_SCHEMAS, BEE_PROTOCOL_VERSION_MANIFEST } from "../src/index.js";

describe("bee-dance-schema", () => {
	it("exports schema set and version manifest", () => {
		expect(BEE_PROTOCOL_VERSION_MANIFEST.protocolVersion).toBe("2026-04-02");
		expect(BEE_PROTOCOL_SCHEMAS.envelope.oneOf).toHaveLength(8);
		expect(BEE_PROTOCOL_SCHEMAS.protocolHello.properties).toHaveProperty("capabilities");
		expect(BEE_PROTOCOL_SCHEMAS.itemPart.oneOf).toHaveLength(9);
		expect(BEE_PROTOCOL_SCHEMAS.common.$defs).toHaveProperty("timestamp");
		expect(BEE_PROTOCOL_VERSION_MANIFEST.schemaVersion).toBe("0.1.1");
		const runCompleted = BEE_PROTOCOL_SCHEMAS.eventRun.oneOf.find((event) => event.title === "RunCompletedEvent");
		expect(runCompleted?.properties).toHaveProperty("usage");
	});
});
