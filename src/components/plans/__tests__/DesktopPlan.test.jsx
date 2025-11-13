import { render, screen, fireEvent } from "@testing-library/react"
import DesktopPlan from "../DesktopPlan"
import jest from "jest"

// Mock data
const mockPlans = [
  {
    id: 1,
    name: "Plan Básico",
    price: 150,
    coverage: ["Consultas", "Medicinas"],
  },
  {
    id: 2,
    name: "Plan Plus",
    price: 250,
    coverage: ["Consultas", "Medicinas", "Cirugías"],
  },
]

const mockUserData = {
  name: "Rocío",
  lastName: "Miranda Díaz",
  birthDay: "02-04-1990",
}

describe("DesktopPlan Component", () => {
  const mockOnPlanSelect = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("should render plan cards", () => {
    render(<DesktopPlan plans={mockPlans} userData={mockUserData} onPlanSelect={mockOnPlanSelect} />)

    expect(screen.getByText("Plan Básico")).toBeInTheDocument()
    expect(screen.getByText("Plan Plus")).toBeInTheDocument()
  })

  it("should display user name in header", () => {
    render(<DesktopPlan plans={mockPlans} userData={mockUserData} onPlanSelect={mockOnPlanSelect} />)

    expect(screen.getByText(/Rocío/i)).toBeInTheDocument()
  })

  it("should display plan prices correctly", () => {
    render(<DesktopPlan plans={mockPlans} userData={mockUserData} onPlanSelect={mockOnPlanSelect} />)

    expect(screen.getByText("S/ 150")).toBeInTheDocument()
    expect(screen.getByText("S/ 250")).toBeInTheDocument()
  })

  it("should call onPlanSelect when plan is selected", () => {
    render(<DesktopPlan plans={mockPlans} userData={mockUserData} onPlanSelect={mockOnPlanSelect} />)

    const selectButtons = screen.getAllByText(/Seleccionar plan/i)
    fireEvent.click(selectButtons[0])

    expect(mockOnPlanSelect).toHaveBeenCalledWith(mockPlans[0])
  })

  it("should handle back navigation", () => {
    const mockOnBack = jest.fn()
    render(
      <DesktopPlan plans={mockPlans} userData={mockUserData} onPlanSelect={mockOnPlanSelect} onBack={mockOnBack} />,
    )

    const backButton = screen.getByText(/Volver/i)
    fireEvent.click(backButton)

    expect(mockOnBack).toHaveBeenCalled()
  })
})
