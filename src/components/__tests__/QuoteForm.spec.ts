import { mount } from "@vue/test-utils"
import { createPinia, setActivePinia } from "pinia"
import QuoteForm from "@/components/forms/QuoteForm.vue"

describe("QuoteForm Component", () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it("renders form elements correctly", () => {
    const wrapper = mount(QuoteForm, {
      global: {
        plugins: [createPinia()],
      },
    })

    expect(wrapper.find("#documentType").exists()).toBe(true)
    expect(wrapper.find("#documentNumber").exists()).toBe(true)
    expect(wrapper.find("#cellphone").exists()).toBe(true)
    expect(wrapper.find("#privacyPolicy").exists()).toBe(true)
  })

  it("displays error message for invalid cellphone", async () => {
    const wrapper = mount(QuoteForm, {
      global: {
        plugins: [createPinia()],
      },
    })

    const cellphoneInput = wrapper.find("#cellphone")
    await cellphoneInput.setValue("12345")
    await wrapper.find("form").trigger("submit")

    // Wait for validation
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain("El celular debe tener 10 dígitos")
  })

  it("submits form with valid data", async () => {
    const wrapper = mount(QuoteForm, {
      global: {
        plugins: [createPinia()],
      },
    })

    const inputs = wrapper.findAll("input")
    await wrapper.find("#documentNumber").setValue("30216147")
    await wrapper.find("#cellphone").setValue("5130216147")
    await wrapper.find("#privacyPolicy").setValue(true)

    await wrapper.find("form").trigger("submit")
    await wrapper.vm.$nextTick()

    // Form should be submitted without errors
    expect(wrapper.find(".quote-form__error").exists()).toBe(false)
  })

  it("button is disabled while loading", async () => {
    const wrapper = mount(QuoteForm, {
      global: {
        plugins: [createPinia()],
      },
    })

    const store = wrapper.vm.$pinia._s.get("quote")
    store.loading = true
    await wrapper.vm.$nextTick()

    expect(wrapper.find("button").attributes("disabled")).toBeDefined()
  })
})
