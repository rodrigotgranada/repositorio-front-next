"use client";

import React from "react";
import { FolderPlus, Plus, Save, Trash2 } from "lucide-react";
import { Button, Input, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import type { IndexedStackItem } from "../hooks/useProfileStackTabs";

export interface ProfileStackTabsViewModel {
  categories: string[];
  activeCategory: string | null;
  categoryCounts: Record<string, number>;
  activeItems: IndexedStackItem[];
  newCategoryName: string;
  newTechName: string;
  setNewCategoryName: (value: string) => void;
  setNewTechName: (value: string) => void;
  selectCategory: (category: string) => void;
  createCategory: () => void;
  removeCategory: (category: string) => void;
  addTechsToActiveCategory: () => void;
  updateTechName: (globalIndex: number, name: string) => void;
  removeTechAt: (globalIndex: number) => void;
}

export interface ProfileStacksSectionProps {
  tabs: ProfileStackTabsViewModel;
  isSaving: boolean;
  disabled: boolean;
  onSave: () => void;
}

function ActiveCategoryPanel({
  activeCategory,
  tabs,
}: {
  activeCategory: string;
  tabs: ProfileStackTabsViewModel;
}) {
  return (
    <LayoutContainer layout="surface" padding="md" gap="sm">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
        <Text as="span" size="sm" weight="semibold">
          {activeCategory}
        </Text>
        <Button
          variant="danger-ghost"
          size="sm"
          iconOnly
          ariaLabel={`${ADMIN_CONSTANTS.profile.fields.removeCategoryAria}: ${activeCategory}`}
          leftIcon={<Trash2 size={15} />}
          onClick={() => tabs.removeCategory(activeCategory)}
        />
      </LayoutContainer>

      <LayoutContainer layout="inline-add" gap="sm" align="center">
        <Input
          aria-label={ADMIN_CONSTANTS.profile.fields.stackName}
          placeholder={ADMIN_CONSTANTS.profile.fields.newTechPlaceholder}
          value={tabs.newTechName}
          onChange={(e) => tabs.setNewTechName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              tabs.addTechsToActiveCategory();
            }
          }}
        />
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<Plus size={14} />}
          onClick={tabs.addTechsToActiveCategory}
        >
          {ADMIN_CONSTANTS.profile.fields.addTechButton}
        </Button>
      </LayoutContainer>

      {tabs.activeItems.length === 0 ? (
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.emptyTabTechsHint}
        </Text>
      ) : (
        <LayoutContainer layout="stack" gap="xs">
          {tabs.activeItems.map(({ item, globalIndex }) => (
            <LayoutContainer
              key={`${activeCategory}-${globalIndex}`}
              layout="inline-add"
              gap="xs"
              align="center"
            >
              <Input
                aria-label={`${ADMIN_CONSTANTS.profile.fields.stackName} ${globalIndex + 1}`}
                value={item.name}
                onChange={(e) => tabs.updateTechName(globalIndex, e.target.value)}
              />
              <Button
                variant="danger-ghost"
                size="sm"
                iconOnly
                ariaLabel={`${ADMIN_CONSTANTS.profile.fields.removeTechAria}: ${item.name}`}
                leftIcon={<Trash2 size={15} />}
                onClick={() => tabs.removeTechAt(globalIndex)}
              />
            </LayoutContainer>
          ))}
        </LayoutContainer>
      )}
    </LayoutContainer>
  );
}

export function ProfileStacksSection({
  tabs,
  isSaving,
  disabled,
  onSave,
}: ProfileStacksSectionProps) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.fields.stacksTitle}
        </Title>
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.stacksSubtitle}
        </Text>
      </LayoutContainer>

      <LayoutContainer layout="inline-add" gap="sm" align="center">
        <Input
          aria-label={ADMIN_CONSTANTS.profile.fields.stackCategory}
          placeholder={ADMIN_CONSTANTS.profile.fields.newCategoryPlaceholder}
          value={tabs.newCategoryName}
          onChange={(e) => tabs.setNewCategoryName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              tabs.createCategory();
            }
          }}
        />
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<FolderPlus size={14} />}
          onClick={tabs.createCategory}
        >
          {ADMIN_CONSTANTS.profile.fields.createCategoryButton}
        </Button>
      </LayoutContainer>

      {tabs.categories.length === 0 ? (
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.emptyCategoriesHint}
        </Text>
      ) : (
        <LayoutContainer layout="stack" gap="sm">
          <LayoutContainer layout="row-wrap" align="center" gap="xs">
            {tabs.categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={tabs.activeCategory === category ? "primary" : "secondary"}
                onClick={() => tabs.selectCategory(category)}
              >
                {`${category} (${tabs.categoryCounts[category] ?? 0})`}
              </Button>
            ))}
          </LayoutContainer>

          {tabs.activeCategory ? (
            <ActiveCategoryPanel activeCategory={tabs.activeCategory} tabs={tabs} />
          ) : null}
        </LayoutContainer>
      )}

      <LayoutContainer layout="divider" gap="none">
        <LayoutContainer layout="row" justify="end">
          <Button
            variant="primary"
            size="sm"
            isLoading={isSaving}
            disabled={disabled}
            leftIcon={<Save size={15} />}
            onClick={onSave}
          >
            {ADMIN_CONSTANTS.profile.saveStacksButton}
          </Button>
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}
