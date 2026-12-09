import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { getAiGatewayLicensePageCopy } from "@/copy/aiGatewayLicense";
import { getAiGatewayManualHref } from "@/features/offerings/routes";
import AiGatewayLicensePage from "./AiGatewayLicensePage";

describe.each(["en", "ko", "ja"] as const)("AiGatewayLicensePage (%s)", (locale) => {
  it("renders the license request form and installation guide", async () => {
    const copy = getAiGatewayLicensePageCopy(locale);
    const user = userEvent.setup();

    render(<AiGatewayLicensePage locale={locale} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(copy.titleLines[0]);
    expect(
      screen.getByRole("combobox", { name: copy.licenseTypeLabel }),
    ).toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole("combobox", { name: copy.licenseTypeLabel }),
      "community",
    );

    expect(
      screen.getByRole("textbox", { name: copy.installationIdLabel }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: copy.documentationLabel }),
    ).toHaveAttribute("href", getAiGatewayManualHref(locale));
  });
});
