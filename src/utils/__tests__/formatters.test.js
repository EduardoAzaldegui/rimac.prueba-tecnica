import { formatDocumentNumber, formatPhoneNumber, capitalize } from "../formatters"

describe("Formatter Utils", () => {
  describe("formatDocumentNumber", () => {
    it("should remove non-numeric characters", () => {
      const result = formatDocumentNumber("302-16-147")
      expect(result).toBe("30216147")
    })

    it("should handle empty strings", () => {
      const result = formatDocumentNumber("")
      expect(result).toBe("")
    })
  })

  describe("formatPhoneNumber", () => {
    it("should format phone number correctly", () => {
      const result = formatPhoneNumber("5130216147")
      expect(result).toBe("513-021-6147")
    })

    it("should handle incomplete numbers", () => {
      const result = formatPhoneNumber("513")
      expect(result).toBe("513")
    })
  })

  describe("capitalize", () => {
    it("should capitalize first letter", () => {
      const result = capitalize("hello")
      expect(result).toBe("Hello")
    })
  })
})
