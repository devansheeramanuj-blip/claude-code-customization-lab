
import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "../src/calculator";

describe("Calculator", () => {
    it("should add two numbers", () => {
        expect(add(10, 5)).toBe(15);
    });

    it("should subtract two numbers", () => {
        expect(subtract(10, 5)).toBe(5);
    });

    it("should multiply two numbers", () => {
        expect(multiply(10, 5)).toBe(50);
    });

    it("should divide two numbers", () => {
        expect(divide(10, 5)).toBe(2);
    });

    it("should handle negative numbers", () => {
        expect(add(-10, 5)).toBe(-5);
    });

    it("should throw an error when dividing by zero", () => {
        expect(() => divide(10, 0)).toThrow(
            "Division by zero is not allowed"
        );
    });
});
