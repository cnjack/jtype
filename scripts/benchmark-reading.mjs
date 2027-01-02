// Run against a production desktop frontend build. The Tauri bridge is
// synthetic so this measures UI work separately from native startup and I/O.
import { chromium } from "@playwright/test";
import { preview } from "vite";
import { resolve } from "node:path";

const [directory = "dist", count = "30", repetitions = "7", lastPage = "200", sections = "0", pause = "110"] = process.argv.slice(2);
const size = Number(count),
  rounds = Number(repetitions),
  pages = Number(lastPage),
  length = Number(sections),
  dwell = Number(pause);
if (![size, rounds, pages, length, dwell].every(Number.isSafeInteger) ||
    size < 3 || rounds < 1 || pages < 2 || length < 0 || dwell < 0) {
  throw new Error("Usage: node scripts/benchmark-reading.mjs dist notes rounds pages [long-note-sections] [dwell-ms]");
}

function desktop({ size, pdf, other, pages, length }) {
  const root = "/test/Vault";
  localStorage.setItem("jtype.lastWorkspacePath", JSON.stringify(root));
  localStorage.setItem("jtype.lastFilePath", JSON.stringify(root + "/A.md"));
  const inventory = () =>
    [
      "A.md",
      "B.md",
      "C.md",
      "Trip.pdf",
      "Atlas.pdf",
      ...Array.from({ length: size - 3 }, (_, i) => "Train-" + String(i + 1).padStart(6, "0") + ".md"),
    ].map((name) => ({
      kind: name.endsWith(".pdf") ? "asset" : "markdown",
      path: root + "/" + name,
      relativePath: name,
      name,
      children: [],
    }));
  window.isTauri = true;
  window.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
  window.__TAURI_INTERNALS__ = {
    metadata: { currentWindow: { label: "main" }, currentWebview: { label: "main" } },
    transformCallback: () => 1,
    unregisterCallback() {},
    convertFileSrc: (x) => x,
    invoke: async (cmd, args) => {
      switch (cmd) {
        case "initial_open_paths":
        case "list_vault_bindings":
        case "list_workspace_trash":
        case "collect_sync_documents":
          return [];
        case "load_cloud_profile":
          return { serverUrl: "", username: "", token: "", siteUrl: "", deviceId: "test" };
        case "open_workspace":
          return { rootPath: root, name: "Vault", entries: inventory(), metadataCreated: false };
        case "read_markdown_file":
          if (length) {
            const name = args.path.split("/").pop().replace(".md", "");
            const part = (i) =>
              "## " + name + " 车站 " + i + "\n\n" +
              ("Train departures. 沿途换乘，经过六个车站。 **City walk** / 地铁 " + name + " 路线和时间，夜间请注意运营时间变化。\n\n").repeat(5) +
              "- First line\n- Second line\n\n```text\nroute " + name + " " + i + "\n```\n\n";
            return "# " + name + " stop\n\n" + Array.from({ length }, (_, i) => part(i + 1)).join("") + "END OF " + name;
          }
          return (
            "# " +
            args.path.split("/").pop().replace(".md", "") +
            " stop\n\nFind the railway station. 地铁\n\n" +
            "Follow the map. 地铁\n\n".repeat(20) +
            "[[Atlas.pdf#page=" +
            pages +
            "|Last page]]"
          );
        case "read_binary_file":
          return Uint8Array.from(atob(args.path.endsWith("Atlas.pdf") ? other : pdf), (c) => c.charCodeAt(0));
        case "plugin:event|listen":
          return 1;
        default:
          return null;
      }
    },
  };
}

async function makePdf(browser, count, label) {
  const printer = await browser.newPage();
  await printer.setContent(
    "<style>section{break-after:page;font:13px Arial}</style>" +
      Array.from(
        { length: count },
        (_, i) => `<section>Station ${i + 1}<p>${label.repeat(28)}</p></section>`,
      ).join(""),
  );
  const bytes = await printer.pdf({ width: "430px", height: "510px" });
  await printer.close();
  return bytes.toString("base64");
}

// Require a real painted bitmap and selectable text, not just a reserved page.
function installProbe({ pages, length }) {
  function visible(name) {
    if (name !== "1" && name !== String(pages)) {
      const input = document.querySelector("#editor");
      const heading = document.querySelector("#preview h1");
      return (
        input?.value.startsWith("# " + name + " stop") &&
        heading?.textContent === name + " stop" &&
        (!length || (input.value.endsWith("END OF " + name) &&
          heading.closest("#preview").textContent.includes("END OF " + name))) &&
        heading.getBoundingClientRect().height > 0
      );
    }
    const wrapper = document.querySelector(`[data-page-number="${name}"]`);
    const canvas = wrapper?.querySelector("canvas");
    if (!canvas || !wrapper.querySelector(".textLayer")?.textContent.includes("Station " + name)) return false;
    const rect = canvas.getBoundingClientRect();
    if (rect.top >= innerHeight || rect.bottom < 0) return false;
    const pixels = canvas.getContext("2d").getImageData(0, 0, 180, 90).data;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] && pixels[i] < 200) return true;
    }
    return false;
  }
  window.untilVisible = (name, start) =>
    new Promise((resolve, reject) => {
      let input;
      function check() {
        if (performance.now() - start > 30000) return reject(new Error("Timeout for " + name));
        if (input === undefined && document.querySelector("#editor")?.value.startsWith("# " + name + " stop")) {
          input = performance.now() - start;
        }
        if (visible(name)) requestAnimationFrame(() => resolve({ frame: performance.now() - start, input }));
        else requestAnimationFrame(check);
      }
      check();
    });
  window.firstNote = window.untilVisible("A", 0);
}

const samples = {};
function record(key, duration) {
  (samples[key] ??= []).push(Math.round(duration * 10) / 10);
}
const browser = await chromium.launch();
const service = await preview({
  configFile: false,
  build: { outDir: resolve(directory) },
  preview: { host: "127.0.0.1", port: 0 },
});
try {
  const url = service.resolvedUrls.local[0];
  const pdf = size <= 30 ? await makePdf(browser, 200, "Keep the map. ") : "";
  const other = pdf && !length ? await makePdf(browser, pages, "Atlas street. ") : "";
  for (let i = 0; i < rounds; i++) {
    const page = await browser.newPage({ viewport: { width: 1360, height: 850 }, locale: "en-US" });
    await page.addInitScript(desktop, { size, pdf, other, pages, length });
    await page.addInitScript(installProbe, { pages, length });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const first = await page.evaluate(() => window.firstNote);
    record("start", first.frame);
    record("startEditor", first.input);
    await page.waitForTimeout(175);
    let previousPdf = false;
    const files = ["B", "C", "A"];
    if (pdf) files.push("1", "A");
    if (other) files.push(String(pages));
    for (const name of files) {
      const elapsed = await page.evaluate(
        ({ name, pages }) => {
          const trigger =
            name === String(pages)
              ? document.querySelector("[data-wikilink]")
              : Array.from(document.querySelectorAll("nav .tree-button")).find(
                  (button) => button.textContent.trim() === (name === "1" ? "Trip.pdf" : name + ".md"),
                );
          const start = performance.now();
          trigger.click();
          return window.untilVisible(name, start);
        },
        { name, pages },
      );
      const isPdf = /^\d+$/.test(name);
      if (isPdf) record("pdf" + name, elapsed.frame);
      else {
        record("md", elapsed.frame);
        record("input", elapsed.input);
        record(previousPdf ? "pdfToEditor" : "mdToEditor", elapsed.input);
        record(previousPdf ? "pdfToMd" : "mdToMd", elapsed.frame);
      }
      previousPdf = isPdf;
      await page.waitForTimeout(dwell);
    }
    await page.close();
  }
  console.log(JSON.stringify({ size, rounds, pages, length, dwell, unit: "ms", samples }));
} finally {
  await browser.close();
  await service.close();
}
