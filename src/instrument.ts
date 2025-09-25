import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV ?? "development",
  tracesSampleRate: 0.1,
});

export function capturePdfError(
  err: unknown,
  context: { template?: string; invoiceId?: string; pageCount?: number }
): void {
  Sentry.withScope((scope) => {
    if (context.template) scope.setTag("pdf.template", context.template);
    if (context.invoiceId) scope.setTag("pdf.invoice_id", context.invoiceId);
    if (context.pageCount !== undefined)
      scope.setTag("pdf.page_count", String(context.pageCount));
    Sentry.captureException(err);
  });
}
