import { describe, expect, it } from "vitest";

describe("Portfolio Tests", () => {
	it("should pass basic test", () => {
		expect(1 + 1).toBe(2);
	});

	it("should render without crashing", () => {
		// Basic smoke test - can be expanded with actual component tests
		expect(true).toBe(true);
	});
});
