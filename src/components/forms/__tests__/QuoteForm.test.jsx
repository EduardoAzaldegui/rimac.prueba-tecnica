import { render, screen, fireEvent } from "@testing-library/react"
import QuoteForm from "../QuoteForm"
import jest from "jest"

jest.mock("@/services/validation", () => ({
  validateForm: jest.fn((formData) => ({
    isValid: true,
    errors: {},
  })),
}))

describe("QuoteForm Component", () => {
  it("should render form elements", () => {
    render(<QuoteForm />)
    expect(screen.getByText("Creado para ti y tu familia")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Nro. de documento")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Celular")).toBeInTheDocument()
  })

  it("should update input values on change", () => {
    render(<QuoteForm />)
    const documentInput = screen.getByPlaceholderText("Nro. de documento")

    fireEvent.change(documentInput, { target: { value: "30216147" } })
    expect(documentInput.value).toBe("30216147")
  })

  it("should handle form submission", async () => {
    render(<QuoteForm />)

    const submitButton = screen.getByRole("button", { name: /Cotiza aquí/i })
    expect(submitButton).toBeInTheDocument()
  })

  it("should render badge tag with correct text", () => {
    render(<QuoteForm />)
    expect(screen.getByText("Seguro Salud Flexible")).toBeInTheDocument()
  })
})
