import { setActivePinia, createPinia } from "pinia"
import { useQuoteStore } from "@/stores/quoteStore"

describe("Quote Store", () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it("initializes with default values", () => {
    const store = useQuoteStore()

    expect(store.formData.documentType).toBe("DNI")
    expect(store.formData.documentNumber).toBe("")
    expect(store.formData.cellphone).toBe("")
    expect(store.formData.privacyPolicy).toBe(false)
  })

  it("updates form data", () => {
    const store = useQuoteStore()

    store.updateFormData({
      documentNumber: "30216147",
      cellphone: "5130216147",
    })

    expect(store.formData.documentNumber).toBe("30216147")
    expect(store.formData.cellphone).toBe("5130216147")
  })

  it("validates form correctly", () => {
    const store = useQuoteStore()

    const isValid = store.validateForm()

    expect(isValid).toBe(false)
    expect(store.errors.length).toBeGreaterThan(0)
  })

  it("validates cellphone format", () => {
    const store = useQuoteStore()

    store.updateFormData({
      documentNumber: "30216147",
      cellphone: "12345",
      privacyPolicy: true,
    })

    const isValid = store.validateForm()

    expect(isValid).toBe(false)
    expect(store.errors.some((e) => e.field === "cellphone")).toBe(true)
  })

  it("resets form to initial state", () => {
    const store = useQuoteStore()

    store.updateFormData({
      documentNumber: "30216147",
      cellphone: "5130216147",
      privacyPolicy: true,
    })

    store.resetForm()

    expect(store.formData.documentNumber).toBe("")
    expect(store.formData.cellphone).toBe("")
    expect(store.formData.privacyPolicy).toBe(false)
    expect(store.errors.length).toBe(0)
  })

  it("sets and gets user data", () => {
    const store = useQuoteStore()

    const userData = {
      name: "Rocío",
      lastName: "Miranda Díaz",
      birthDay: "02-04-1990",
    }

    store.setUserData(userData)

    const retrieved = store.getUserData()
    expect(retrieved.name).toBe("Rocío")
    expect(retrieved.lastName).toBe("Miranda Díaz")
  })

  it("merges user data correctly", () => {
    const store = useQuoteStore()

    store.setUserData({ name: "Rocío" })
    store.setUserData({ lastName: "Miranda" })

    const userData = store.getUserData()
    expect(userData.name).toBe("Rocío")
    expect(userData.lastName).toBe("Miranda")
  })

  it("validates complete form with all required fields", () => {
    const store = useQuoteStore()

    store.updateFormData({
      documentNumber: "30216147",
      cellphone: "5130216147",
      privacyPolicy: true,
      commercialPolicy: true,
    })

    const isValid = store.validateForm()

    expect(isValid).toBe(true)
    expect(store.errors.length).toBe(0)
  })
})
