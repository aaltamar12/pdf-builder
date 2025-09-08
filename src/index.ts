import express from "express";
import { generateInvoicePdf } from "./services/pdfGenerator";

const app = express();
app.use(express.json());

app.post("/pdf/invoice", async (req, res) => {
  const pdf = await generateInvoicePdf(req.body);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="invoice-${req.body.invoiceNumber}.pdf"`);
  res.send(pdf);
});

app.listen(3000, () => console.log("PDF service on :3000"));
