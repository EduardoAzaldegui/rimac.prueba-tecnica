import { requestQuote, validateDocument } from "../api"
import apiClient from "../api"
import jest from "jest"

jest.mock("axios")

describe("API Services", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe("requestQuote", () => {
    it("should call the quotes endpoint with correct data", async () => {
      const mockData = {
        documentType: "DNI",
        documentNumber: "30216147",
        phone: "5130216147",
      }

      jest.spyOn(apiClient, "post").mockResolvedValue({
        data: { success: true, quoteId: "12345" },
      })

      const result = await requestQuote(mockData)
      expect(result).toEqual({ success: true, quoteId: "12345" })
      expect(apiClient.post).toHaveBeenCalledWith("/quotes", mockData)
    })

    it("should handle API errors gracefully", async () => {
      jest.spyOn(apiClient, "post").mockRejectedValue(new Error("Network error"))

      await expect(requestQuote({})).rejects.toThrow()
    })
  })

  describe("validateDocument", () => {
    it("should validate document correctly", async () => {
      const mockValidation = { isValid: true, document: "30216147" }

      jest.spyOn(apiClient, "post").mockResolvedValue({
        data: mockValidation,
      })

      const result = await validateDocument("DNI", "30216147")
      expect(result).toEqual(mockValidation)
    })

    it("should return validation error for invalid document", async () => {
      jest.spyOn(apiClient, "post").mockResolvedValue({
        data: { isValid: false, message: "Documento inválido" },
      })

      const result = await validateDocument("DNI", "INVALID")
      expect(result.isValid).toBe(false)
    })
  })
})
