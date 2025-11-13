import { quoteService } from "@/services/api"

describe("Quote Service", () => {
  // Mock axios if needed in your setup

  it("has submitQuote method", () => {
    expect(typeof quoteService.submitQuote).toBe("function")
  })

  it("has validateDocument method", () => {
    expect(typeof quoteService.validateDocument).toBe("function")
  })
})
