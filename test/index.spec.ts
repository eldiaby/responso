import { describe, expect, it } from "vitest";

import sendResponse, { ResponseStatus } from "../src/index";

describe("sendResponse", () => {
	it("should return correct structure for array data", () => {
		const fakeRes: any = {
			status(code: number) {
				this.statusCode = code;
				return this;
			},
			json(body: any) {
				this.body = body;
				return body;
			},
		};

		const data = [1, 2, 3];
		const response = sendResponse(fakeRes, { data });

		expect(response.data).toEqual(data);
		expect(response.meta.length).toBe(3);
		expect(response.status).toBe(ResponseStatus.SUCCESS);
		expect(response.statusCode).toBe(200);
	});

	it("should handle empty data", () => {
		const fakeRes: any = {
			status(code: number) {
				this.statusCode = code;
				return this;
			},
			json(body: any) {
				this.body = body;
				return body;
			},
		};

		const response = sendResponse(fakeRes, { data: null });
		expect(response.data).toBeNull();
		expect(response.meta.length).toBeUndefined();
	});
});
