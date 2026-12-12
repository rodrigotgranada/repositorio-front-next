import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ProfileStackItem } from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useProfileStackTabs } from "../hooks/useProfileStackTabs";
import { ProfileStacksSection } from "./ProfileStacksSection";

function Harness({ onSave }: { onSave: () => void }) {
  const [stacks, setStacks] = useState<ProfileStackItem[]>([
    { category: "Back-end & APIs", name: "Java 21", displayOrder: 0 },
  ]);
  const tabs = useProfileStackTabs(stacks, setStacks);
  return <ProfileStacksSection tabs={tabs} isSaving={false} disabled={false} onSave={onSave} />;
}

describe("ProfileStacksSection", () => {
  it("creates category tabs, adds technologies as removable chips, and saves", async () => {
    const user = userEvent.setup();
    const onSave = jest.fn();

    render(<Harness onSave={onSave} />);

    expect(screen.getByRole("button", { name: "Back-end & APIs (1)" })).toBeInTheDocument();

    await user.type(
      screen.getByLabelText(ADMIN_CONSTANTS.profile.fields.stackCategory),
      "Front-end & Mobile"
    );
    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.fields.createCategoryButton })
    );

    expect(screen.getByRole("button", { name: "Front-end & Mobile (0)" })).toBeInTheDocument();

    await user.type(
      screen.getByLabelText(ADMIN_CONSTANTS.profile.fields.stackName),
      "Next.js, Tailwind CSS"
    );
    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.fields.addTechButton })
    );

    expect(screen.getByRole("button", { name: "Front-end & Mobile (2)" })).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: `${ADMIN_CONSTANTS.profile.fields.removeTechAria}: Next.js`,
      })
    );
    expect(screen.queryByText("Next.js")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Front-end & Mobile (1)" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveStacksButton }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
