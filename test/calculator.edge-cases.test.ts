import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../src/calculator";

// These tests document the CURRENT behaviour of src/calculator.ts.
// The calculator does no input validation beyond rejecting a zero divisor,
// so NaN, Infinity and overflow results are expected to pass straight through.

describe("Calculator edge cases", () => {
    describe("negative numbers", () => {
        it("adds two negative numbers", () => {
            expect(add(-7, -3)).toBe(-10);
        });

        it("subtracts a larger number from a smaller one to give a negative result", () => {
            expect(subtract(5, 10)).toBe(-5);
        });

        it("subtracts a negative number, which increases the value", () => {
            expect(subtract(-10, -5)).toBe(-5);
            expect(subtract(3, -4)).toBe(7);
        });

        it("multiplies a negative by a positive to give a negative result", () => {
            expect(multiply(-4, 5)).toBe(-20);
        });

        it("multiplies two negative numbers to give a positive result", () => {
            expect(multiply(-4, -5)).toBe(20);
        });

        it("divides a negative by a positive to give a negative result", () => {
            expect(divide(-10, 2)).toBe(-5);
        });

        it("divides two negative numbers to give a positive result", () => {
            expect(divide(-10, -2)).toBe(5);
        });
    });

    describe("decimal calculations", () => {
        it("adds 0.1 and 0.2 to approximately 0.3", () => {
            expect(add(0.1, 0.2)).toBeCloseTo(0.3);
        });

        it("does not return exactly 0.3 for 0.1 + 0.2 because of floating-point precision", () => {
            expect(add(0.1, 0.2)).not.toBe(0.3);
        });

        it("subtracts decimals to approximately the expected value", () => {
            expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
        });

        it("multiplies decimals to approximately the expected value", () => {
            expect(multiply(0.1, 3)).toBeCloseTo(0.3);
            expect(multiply(1.5, -2.5)).toBeCloseTo(-3.75);
        });

        it("divides to a repeating decimal within 10 decimal places", () => {
            expect(divide(1, 3)).toBeCloseTo(0.3333333333, 10);
        });

        it("divides decimals to approximately the expected value", () => {
            expect(divide(0.3, 0.1)).toBeCloseTo(3);
        });
    });

    describe("division involving zero and negative zero", () => {
        it("throws when dividing by negative zero, just as for positive zero", () => {
            expect(() => divide(10, -0)).toThrow("Division by zero is not allowed");
        });

        it("throws when dividing a negative number by negative zero", () => {
            expect(() => divide(-5, -0)).toThrow("Division by zero is not allowed");
        });

        it("throws when dividing zero by zero", () => {
            expect(() => divide(0, 0)).toThrow("Division by zero is not allowed");
        });

        it("returns positive zero when dividing zero by a positive number", () => {
            expect(divide(0, 5)).toBe(0);
        });

        it("returns negative zero when dividing negative zero by a positive number", () => {
            expect(divide(-0, 5)).toBe(-0);
        });

        it("returns negative zero when dividing zero by a negative number", () => {
            expect(divide(0, -5)).toBe(-0);
        });
    });

    describe("NaN inputs (no validation: NaN propagates)", () => {
        it("returns NaN when adding NaN", () => {
            expect(add(NaN, 1)).toBeNaN();
        });

        it("returns NaN when subtracting NaN", () => {
            expect(subtract(1, NaN)).toBeNaN();
        });

        it("returns NaN when multiplying NaN by zero", () => {
            expect(multiply(NaN, 0)).toBeNaN();
        });

        it("returns NaN when dividing NaN by a number", () => {
            expect(divide(NaN, 2)).toBeNaN();
        });

        it("returns NaN instead of throwing when the divisor is NaN", () => {
            expect(() => divide(1, NaN)).not.toThrow();
            expect(divide(1, NaN)).toBeNaN();
        });

        it("still throws when NaN is divided by zero, because the zero check runs first", () => {
            expect(() => divide(NaN, 0)).toThrow("Division by zero is not allowed");
        });
    });

    describe("Infinity inputs (no validation: Infinity passes through)", () => {
        it("returns Infinity when adding a finite number to Infinity", () => {
            expect(add(Infinity, 1)).toBe(Infinity);
        });

        it("returns NaN when adding Infinity and -Infinity", () => {
            expect(add(Infinity, -Infinity)).toBeNaN();
        });

        it("returns NaN when subtracting Infinity from Infinity", () => {
            expect(subtract(Infinity, Infinity)).toBeNaN();
        });

        it("returns NaN when multiplying Infinity by zero", () => {
            expect(multiply(Infinity, 0)).toBeNaN();
        });

        it("returns -Infinity when multiplying -Infinity by a positive number", () => {
            expect(multiply(-Infinity, 2)).toBe(-Infinity);
        });

        it("returns Infinity when dividing Infinity by a finite number", () => {
            expect(divide(Infinity, 2)).toBe(Infinity);
        });

        it("returns zero when dividing a finite number by Infinity", () => {
            expect(divide(5, Infinity)).toBe(0);
            expect(divide(-5, Infinity)).toBe(-0);
        });

        it("returns NaN when dividing Infinity by Infinity", () => {
            expect(divide(Infinity, Infinity)).toBeNaN();
        });

        it("throws when dividing Infinity by zero", () => {
            expect(() => divide(Infinity, 0)).toThrow("Division by zero is not allowed");
        });
    });

    describe("very large numbers and overflow", () => {
        it("overflows to Infinity when adding two values near Number.MAX_VALUE", () => {
            expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity);
        });

        it("overflows to -Infinity when subtracting Number.MAX_VALUE from -Number.MAX_VALUE", () => {
            expect(subtract(-Number.MAX_VALUE, Number.MAX_VALUE)).toBe(-Infinity);
        });

        it("overflows to Infinity when multiplying Number.MAX_VALUE by 2", () => {
            expect(multiply(Number.MAX_VALUE, 2)).toBe(Infinity);
        });

        it("overflows to Infinity when multiplying two very large numbers", () => {
            expect(multiply(1e200, 1e200)).toBe(Infinity);
        });

        it("overflows to Infinity when dividing Number.MAX_VALUE by a fraction", () => {
            expect(divide(Number.MAX_VALUE, 0.5)).toBe(Infinity);
        });

        it("underflows to zero when dividing Number.MIN_VALUE by 2", () => {
            expect(divide(Number.MIN_VALUE, 2)).toBe(0);
        });

        it("adds exactly up to Number.MAX_SAFE_INTEGER", () => {
            expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER);
        });

        it("loses integer precision beyond Number.MAX_SAFE_INTEGER", () => {
            // 2^53 + 1 cannot be represented, so it rounds to 2^53.
            expect(add(Number.MAX_SAFE_INTEGER, 2)).toBe(2 ** 53);
            expect(add(Number.MAX_SAFE_INTEGER, 2)).toBe(add(Number.MAX_SAFE_INTEGER, 1));
        });
    });
});
