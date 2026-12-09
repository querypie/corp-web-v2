import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getAiGatewayLicensePageCopy } from "@/copy/aiGatewayLicense";
import { getAiGatewayManualHref } from "@/features/offerings/routes";
import AiGatewayLicensePage from "./AiGatewayLicensePage";

describe.each(["en", "ko", "ja"] as const)("AiGatewayLicensePage (%s)", (locale) => {
  it("renders the Community request form and installation guide", () => {
    const copy = getAiGatewayLicensePageCopy(locale);

    render(<AiGatewayLicensePage locale={locale} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(copy.titleLines[0]);
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: copy.installationIdLabel }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: copy.contactFields[0].label }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: copy.documentationLabel }),
    ).toHaveAttribute("href", getAiGatewayManualHref(locale));
  });
});
