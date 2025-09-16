import { buildInvoice } from "../builders/invoiceBuilder";

jest.mock("puppeteer", () => ({
  launch: jest.fn().mockResolvedValue({
    newPage: jest.fn().mockResolvedValue({
      setContent: jest.fn().mockResolvedValue(undefined),
      waitForNetworkIdle: jest.fn().mockResolvedValue(undefined),
      pdf: jest.fn().mockResolvedValue(Buffer.from("%PDF-1.4 fake")),
      close: jest.fn(),
    }),
    close: jest.fn(),
  }),
}));

describe("invoiceBuilder", () => {
  const validInput = {
    invoiceNumber: "INV-2025-001",
    customer: { name: "Acme Corp", email: "billing@acme.com" },
    lineItems: [
      { description: "Monthly service", amount: 120000 },
      { description: "Setup fee", amount: 25000 },
    ],
    issuedAt: new Date("2025-09-01"),
    dueAt: new Date("2025-09-30"),
  };

  it("returns a PDF buffer", async () => {
    const result = await buildInvoice(validInput);
    expect(result).toBeInstanceOf(Buffer);
    expect(result.toString().startsWith("%PDF")).toBe(true);
  });

  it("throws when line items array is empty", async () => {
    await expect(
      buildInvoice({ ...validInput, lineItems: [] })
    ).rejects.toThrow("lineItems must not be empty");
  });
});
