import { render, screen, fireEvent } from "@testing-library/react"
import PlansSelection from "../PlansSelection"
import jest from "jest"

const mockUserData = {
  name: "Rocío",
  lastName: "Miranda Díaz",
}

const mockPlans = [
  {
    id: 1,
    name: "Plan Para mí",
    description: "Cobertura de salud y seguro familias y al asegurado.",
    icon: "personal",
  },
  {
    id: 2,
    name: "Plan Para alguien más",
    description: "Realiza una cotización para uno de tus familiares o cualquier persona.",
    icon: "family",
  },
]

describe("PlansSelection Component", () => {
  const mockOnPlanSelect = jest.fn()
  const mockOnBack = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should render the main heading", () => {
    render(<PlansSelection userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />)

    expect(screen.getByText(/¿Para quién deseas cotizar?/i)).toBeInTheDocument()
  })

  it("should display plan options with descriptions", () => {
    render(<PlansSelection userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />)

    expect(screen.getByText(/Para mí/i)).toBeInTheDocument()
    expect(screen.getByText(/Para alguien más/i)).toBeInTheDocument()
  })

  it("should call onPlanSelect when a plan is selected", () => {
    render(<PlansSelection userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />)

    const selectButtons = screen.getAllByRole("button", {
      name: /Seleccionar plan/i,
    })
    fireEvent.click(selectButtons[0])

    expect(mockOnPlanSelect).toHaveBeenCalled()
  })

  it("should handle back navigation", () => {
    render(<PlansSelection userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />)

    const backButton = screen.getByText(/Volver/i)
    fireEvent.click(backButton)

    expect(mockOnBack).toHaveBeenCalled()
  })

  it("should display user name in the section", () => {
    render(<PlansSelection userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />)

    expect(screen.getByText(/Rocío/i)).toBeInTheDocument()
  })
})
