#!/usr/bin/env tsx

import { submitToIndexNow } from "../lib/indexnow";

async function main() {
  const urls = process.argv.slice(2);

  if (urls.length === 0) {
    console.error("Usage: tsx scripts/indexnow-submit.ts <url1> <url2> ...");
    console.error(
      "Example: tsx scripts/indexnow-submit.ts https://www.steffer.com.br/blog/my-post",
    );
    process.exit(1);
  }

  console.log(`Submitting ${urls.length} URL(s) to IndexNow...`);
  console.log("URLs:", urls);

  const result = await submitToIndexNow(urls);

  console.log("\nResult:");
  console.log(`  Status: ${result.status}`);
  console.log(`  Success: ${result.ok}`);
  if (result.error) {
    console.log(`  Error: ${result.error}`);
  }

  if (result.ok) {
    console.log(
      "\n✓ URLs submitted successfully! (200/202 means accepted by IndexNow)",
    );
  } else {
    console.log("\n✗ Submission failed!");
    console.log("Common status codes:");
    console.log("  - 403: Key not found at the specified location");
    console.log("  - 422: Invalid URL or host mismatch");
    console.log("  - 429: Too many requests");
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
