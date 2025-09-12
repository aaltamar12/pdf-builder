# pdf-builder

PDF generation service using Puppeteer and Handlebars — invoice generator, HTML-to-PDF report builder.

## Setup

```bash
npm install
cp .env.example .env
```

## Environment Variables

| Variable | Description |
|---|---|
| `PDF_STORAGE_PATH` | Local path for generated PDFs |
| `PDF_BASE_URL` | Base URL for serving generated PDFs |
| `PUPPETEER_EXECUTABLE_PATH` | Path to Chrome/Chromium (optional) |

## Usage

```ts
import { buildInvoice } from "./src/builders/invoiceBuilder";

const pdf = await buildInvoice({
  invoiceNumber: "INV-2025-001",
  customer: { name: "Acme Corp", email: "billing@acme.com" },
  lineItems: [{ description: "Service fee", amount: 1200_00 }],
});
```
