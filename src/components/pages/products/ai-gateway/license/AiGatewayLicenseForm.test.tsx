import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getAiGatewayLicensePageCopy } from "@/copy/aiGatewayLicense";
import AiGatewayLicenseForm from "./AiGatewayLicenseForm";

const copy = getAiGatewayLicensePageCopy("en");
const fetchMock = vi.fn();

function renderForm() {
  render(<AiGatewayLicenseForm copy={copy} locale="en" />);
}

async function fillContactFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole("textbox", { name: "First Name" }), "Ada");
  await user.type(screen.getByRole("textbox", { name: "Last Name" }), "Lovelace");
  await user.type(screen.getByRole("textbox", { name: "Email" }), "ada@example.com");
  await user.type(screen.getByRole("textbox", { name: "Company" }), "Analytical Engines");
}

async function fillInstallationId(user: ReturnType<typeof userEvent.setup>) {
  await user.type(
    screen.getByRole("textbox", { name: "Installation ID" }),
    "123e4567-e89b-12d3-a456-426614174000",
  );
}

async function chooseLicenseType(
  user: ReturnType<typeof userEvent.setup>,
  value: "community" | "standard" | "enterprise",
) {
  await user.selectOptions(
    screen.getByRole("combobox", { name: "License type" }),
    value,
  );
}

describe("AiGatewayLicenseForm", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, status: "issued" }),
    } as Response);
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("asks for a plan before showing the license or contact fields", () => {
    renderForm();

    expect(screen.getByRole("combobox", { name: "License type" })).toBeRequired();
    expect(screen.queryByRole("textbox", { name: "First Name" })).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "Installation ID" })).not.toBeInTheDocument();
    expect(screen.queryByRole("spinbutton", { name: "Seats" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Submit request" })).not.toBeInTheDocument();
  });

  it("shows the Community form with an installation ID and capped seats", async () => {
    const user = userEvent.setup();
    renderForm();

    await chooseLicenseType(user, "community");

    expect(screen.getByText("Up to 5 users")).toBeInTheDocument();
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(
      screen.getByText("LLM providers: OpenAI and OpenAI-compatible custom"),
    ).toBeInTheDocument();
    expect(screen.getByText("Up to 20 MCP servers")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "First Name" })).toBeRequired();

    const installationId = screen.getByRole("textbox", { name: "Installation ID" });
    const seats = screen.getByRole("spinbutton", { name: "Seats" });

    expect(installationId).toBeRequired();
    expect(seats).toBeRequired();
    expect(seats).toHaveAttribute("max", "5");
    expect(screen.getByRole("button", { name: "Submit request" })).toBeDisabled();

    await fillContactFields(user);
    await fillInstallationId(user);
    await user.type(seats, "6");

    expect(screen.getByRole("button", { name: "Submit request" })).toBeDisabled();

    await user.clear(seats);
    await user.type(seats, "5");

    expect(screen.getByRole("button", { name: "Submit request" })).toBeEnabled();
  });

  it("guides Standard to Contact us without showing the license form", async () => {
    const user = userEvent.setup();
    renderForm();

    await chooseLicenseType(user, "standard");

    expect(screen.getByText("Minimum 10 users")).toBeInTheDocument();
    expect(screen.getByText("All LLM providers")).toBeInTheDocument();
    expect(screen.getByText("Unlimited MCP servers")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: copy.salesPlanTitle })).toBeInTheDocument();
    expect(screen.getByText(copy.salesPlanDescription)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: copy.salesPlanCta })).toHaveAttribute(
      "href",
      "/en/contact-us?inquiry=pricing&product=aig",
    );
    expect(screen.queryByRole("textbox", { name: "First Name" })).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "Installation ID" })).not.toBeInTheDocument();
    expect(screen.queryByRole("spinbutton", { name: "Seats" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Submit request" })).not.toBeInTheDocument();
  });

  it("guides Enterprise to Contact us and keeps the pre-install path open", async () => {
    const user = userEvent.setup();
    renderForm();

    await chooseLicenseType(user, "enterprise");

    expect(screen.getByText("Flexible user count")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: copy.salesPlanTitle })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: copy.salesPlanCta })).toHaveAttribute(
      "href",
      "/en/contact-us?inquiry=pricing&product=aig",
    );
    expect(screen.queryByRole("textbox", { name: "Installation ID" })).not.toBeInTheDocument();
    expect(screen.queryByRole("spinbutton", { name: "Seats" })).not.toBeInTheDocument();
  });

  it("clears Community fields when switching to a sales plan", async () => {
    const user = userEvent.setup();
    renderForm();

    await chooseLicenseType(user, "community");
    await fillContactFields(user);
    await fillInstallationId(user);
    await user.type(screen.getByRole("spinbutton", { name: "Seats" }), "5");

    expect(screen.getByRole("textbox", { name: "First Name" })).toHaveValue("Ada");

    await chooseLicenseType(user, "standard");

    expect(screen.queryByRole("textbox", { name: "First Name" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: copy.salesPlanCta })).toBeInTheDocument();
  });

  it("shows the automatic issuance message for Community", async () => {
    const user = userEvent.setup();
    renderForm();

    await chooseLicenseType(user, "community");
    await fillContactFields(user);
    await fillInstallationId(user);
    await user.type(screen.getByRole("spinbutton", { name: "Seats" }), "5");
    await user.click(screen.getByRole("button", { name: "Submit request" }));

    expect(
      await screen.findByRole("heading", { name: copy.successTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(/issued automatically/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: copy.successButton })).toHaveAttribute(
      "href",
      "/en/ai-gateway",
    );
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/ai-gateway-license",
      expect.objectContaining({
        method: "POST",
        body: expect.stringContaining('"licenseType":"community"'),
      }),
    );
  });

  it("shows the server error and keeps the Community form when issuance fails", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce({
      ok: false,
      json: async () => ({
        success: false,
        errorMessage: "License service is unavailable.",
      }),
    } as Response);
    renderForm();

    await chooseLicenseType(user, "community");
    await fillContactFields(user);
    await fillInstallationId(user);
    await user.type(screen.getByRole("spinbutton", { name: "Seats" }), "5");
    await user.click(screen.getByRole("button", { name: "Submit request" }));

    expect(await screen.findByText("License service is unavailable.")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: copy.successTitle }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: copy.submitLabel }),
    ).toBeEnabled();
  });
});
