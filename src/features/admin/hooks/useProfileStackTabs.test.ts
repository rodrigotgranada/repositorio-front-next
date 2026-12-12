import { useState } from "react";
import { act, renderHook } from "@testing-library/react";
import type { ProfileStackItem } from "@/shared/types";
import { useProfileStackTabs } from "./useProfileStackTabs";

describe("useProfileStackTabs", () => {
  it("creates category tabs, selects tabs, adds single or batch technologies and removes items", () => {
    const initial: ProfileStackItem[] = [
      { category: "Back-end & APIs", name: "Java 21", displayOrder: 0 },
    ];

    const { result } = renderHook(() => {
      const [stacks, setStacks] = useState<ProfileStackItem[]>(initial);
      const tabs = useProfileStackTabs(stacks, setStacks);
      return { stacks, tabs };
    });

    expect(result.current.tabs.categories).toEqual(["Back-end & APIs"]);
    expect(result.current.tabs.activeCategory).toBe("Back-end & APIs");
    expect(result.current.tabs.categoryCounts["Back-end & APIs"]).toBe(1);

    act(() => {
      result.current.tabs.setNewCategoryName("Front-end & Mobile");
    });
    act(() => {
      result.current.tabs.createCategory();
    });

    expect(result.current.tabs.categories).toEqual(["Back-end & APIs", "Front-end & Mobile"]);
    expect(result.current.tabs.activeCategory).toBe("Front-end & Mobile");

    act(() => {
      result.current.tabs.setNewTechName("Next.js, React, TypeScript");
    });
    act(() => {
      result.current.tabs.addTechsToActiveCategory();
    });

    expect(result.current.tabs.activeItems).toHaveLength(3);
    expect(result.current.tabs.categoryCounts["Front-end & Mobile"]).toBe(3);

    const firstGlobalIdx = result.current.tabs.activeItems[0].globalIndex;
    act(() => {
      result.current.tabs.updateTechName(firstGlobalIdx, "Next.js 16");
    });
    expect(result.current.stacks[firstGlobalIdx].name).toBe("Next.js 16");

    act(() => {
      result.current.tabs.removeCategory("Front-end & Mobile");
    });
    expect(result.current.tabs.categories).toEqual(["Back-end & APIs"]);
    expect(result.current.stacks).toHaveLength(1);
  });
});
