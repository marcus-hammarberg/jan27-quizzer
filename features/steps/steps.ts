import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
import release from "../../package.json" with { type: "json" };

const { When, Then } = createBdd();

When("I open Quizzer on my phone", async ({ page }) => {
  await page.goto("/");
});

Then("I see {string}", async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: true })).toBeVisible();
});

Then("I see the version number of the release", async ({ page }) => {
  await expect(page.getByText(`Version ${release.version}`, { exact: true })).toBeVisible();
});
