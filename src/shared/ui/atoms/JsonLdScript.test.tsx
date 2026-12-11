import { render } from "@testing-library/react";
import { JsonLdScript } from "./JsonLdScript";

describe("JsonLdScript", () => {
  it("serializes structured data into application/ld+json script", () => {
    const { container } = render(
      <JsonLdScript data={{ "@type": "Person", name: "Rodrigo <Dev>" }} />
    );

    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeInTheDocument();
    expect(script?.innerHTML).toContain("Rodrigo \\u003cDev>");
  });
});
