/** Preload the viewer on intent. Keep file reads, failures and retry in the
 * host's actual open path. Warm-up never reads or retains any PDF bytes. */
export function warmPdf() {
  void import("../components/viewers/PdfView")
    .then(({ warmPdfWorker }) => warmPdfWorker())
    .catch(() => {});
}
