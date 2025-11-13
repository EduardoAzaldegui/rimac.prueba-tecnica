import { render, screen, fireEvent } from "@testing-library/react"
import SummaryDesktop from "../SummaryDesktop"
import jest from "jest"

const mockUserData = {
  name: "Rocío",
  lastName: "Miranda Díaz",
  documentNumber: "71333169",
  phone: "994941751",
}

const mockSelectedPlan = {
  id: 1,
  name: "Plan Clínica Básico",
  price: 250,
  coverage: ["Consultas", "Medicinas"],
}

describe("SummaryDesktop Component", () => {
  const mockOnBack = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should render summary title", () => {
    render(<SummaryDesktop userData={mockUserData} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    expect(screen.getByText("Resumen del seguro")).toBeInTheDocument()
  })

  it("should display user information", () => {
    render(<SummaryDesktop userData={mockUserData} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    expect(screen.getByText(/Rocío Miranda Díaz/)).toBeInTheDocument()
    expect(screen.getByText("71333169")).toBeInTheDocument()
    expect(screen.getByText("994941751")).toBeInTheDocument()
  })

  it("should display selected plan details", () => {
    render(<SummaryDesktop userData={mockUserData} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    expect(screen.getByText("Plan Clínica Básico")).toBeInTheDocument()
    expect(screen.getByText(/Costo del Plan: \$250/)).toBeInTheDocument()
  })

  it("should render back button and handle click", () => {
    render(<SummaryDesktop userData={mockUserData} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    const backButton = screen.getByText(/Volver/)
    fireEvent.click(backButton)

    expect(mockOnBack).toHaveBeenCalled()
  })

  it("should display step indicators", () => {
    render(<SummaryDesktop userData={mockUserData} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    expect(screen.getByText("Planes y coberturas")).toBeInTheDocument()
    expect(screen.getByText("Resumen")).toBeInTheDocument()
  })

  it("should handle missing user data gracefully", () => {
    render(<SummaryDesktop userData={null} selectedPlan={mockSelectedPlan} onBack={mockOnBack} />)

    expect(screen.getByText("Resumen del seguro")).toBeInTheDocument()
  })
})
