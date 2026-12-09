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

  it("shows the Community form immediately without a license type selector", () => {
    renderForm();

    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(screen.getByText("Community")).toBeInTheDocument();
    expect(screen.getByText("Up to 5 users")).toBeInTheDocument();
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(
      screen.getByText("LLM providers: OpenAI and OpenAI-compatible custom"),
    ).toBeInTheDocument();
    expect(screen.getByText("Up to 20 MCP servers")).toBeInTheDocument();

    const installationId = screen.getByRole("textbox", { name: "Installation ID" });
    const seats = screen.getByRole("spinbutton", { name: "Seats" });

    expect(installationId).toBeRequired();
    expect(seats).toBeRequired();
    expect(seats).toHaveAttribute("max", "5");
    expect(screen.getByRole("textbox", { name: "First Name" })).toBeRequired();
    expect(screen.getByRole("button", { name: "Submit request" })).toBeDisabled();
  });

  it("only enables submission when the contact, installation, and seat values are valid", async () => {
    const user = userEvent.setup();
    renderForm();

    await fillContactFields(user);
    await fillInstallationId(user);

    const seats = screen.getByRole("spinbutton", { name: "Seats" });

    await user.type(seats, "6");
    expect(screen.getByRole("button", { name: "Submit request" })).toBeDisabled();

    await user.clear(seats);
    await user.type(seats, "5");

    expect(screen.getByRole("button", { name: "Submit request" })).toBeEnabled();
  });

  it("submits a Community request and shows the automatic issuance message", async () => {
    const user = userEvent.setup();
    renderForm();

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
