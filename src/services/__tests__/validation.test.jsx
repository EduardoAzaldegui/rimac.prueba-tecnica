import { validateForm } from "../validation"

describe("Form Validation Service", () => {
  describe("Document Number Validation", () => {
    it("should return error if document number is empty", () => {
      const formData = {
        documentNumber: "",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.documentNumber).toBeDefined()
    })

    it("should return error if document number contains non-numeric characters", () => {
      const formData = {
        documentNumber: "123ABC45",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.documentNumber).toBeDefined()
    })

    it("should return error if document number is too short", () => {
      const formData = {
        documentNumber: "12345",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.documentNumber).toBeDefined()
    })

    it("should pass validation with valid document number", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.errors.documentNumber).toBeUndefined()
    })
  })

  describe("Phone Number Validation", () => {
    it("should return error if phone is empty", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.phone).toBeDefined()
    })

    it("should return error if phone contains non-numeric characters", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "513ABC6147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.phone).toBeDefined()
    })

    it("should pass validation with valid phone number", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.errors.phone).toBeUndefined()
    })
  })

  describe("Policy Acceptance Validation", () => {
    it("should return error if privacy policy not accepted", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "5130216147",
        privacyPolicy: false,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.privacyPolicy).toBeDefined()
    })

    it("should return error if commercial policy not accepted", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: false,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.commercialPolicy).toBeDefined()
    })
  })

  describe("Complete Form Validation", () => {
    it("should validate complete form successfully", () => {
      const formData = {
        documentNumber: "30216147",
        phone: "5130216147",
        privacyPolicy: true,
        commercialPolicy: true,
      }
      const result = validateForm(formData)
      expect(result.isValid).toBe(true)
      expect(Object.keys(result.errors).length).toBe(0)
    })
  })
})
