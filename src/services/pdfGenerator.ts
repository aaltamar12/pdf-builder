import puppeteer from "puppeteer";
import Handlebars from "handlebars";
import fs from "fs";
import path from "path";

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  from: { name: string; address: string; email: string };
  to: { name: string; address: string; email: string };
  items: Array<{ description: string; quantity: number; unitPrice: number }>;
  taxRate: number;
  notes?: string;
}

export async function generateInvoicePdf(data: InvoiceData): Promise<Buffer> {
  Handlebars.registerHelper("currency", (v: number) => `$${v.toFixed(2)}`);
  Handlebars.registerHelper("lineTotal", (qty: number, price: number) => `$${(qty * price).toFixed(2)}`);

  const subtotal = data.items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const tax = subtotal * data.taxRate;
  const source = fs.readFileSync(path.join(__dirname, "../templates/invoice.html"), "utf-8");
  const html = Handlebars.compile(source)({ ...data, subtotal, tax, total: subtotal + tax });

  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdf = await page.pdf({ format: "A4", printBackground: true, margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" } });
    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}
