import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { CaseStudyGallery } from "./CaseStudyGallery";

describe("CaseStudyGallery", () => {
  it("opens Lightbox when clicking gallery zoom button", async () => {
    const user = userEvent.setup();
    render(
      <CaseStudyGallery
        projectTitle="Portal EC Pelotas"
        gallery={[
          { imageUrl: "https://cdn.example.com/screen1.png", caption: "Fluxo de socios", displayOrder: 0 },
        ]}
      />
    );

    await user.click(screen.getByRole("button", { name: PROJECTS_FEATURE_CONSTANTS.galleryZoomLabel }));
    expect(screen.getByRole("dialog", { name: "Fluxo de socios" })).toBeInTheDocument();
  });

  it("renders nothing when gallery is empty", () => {
    const { container } = render(<CaseStudyGallery projectTitle="Projeto" gallery={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
