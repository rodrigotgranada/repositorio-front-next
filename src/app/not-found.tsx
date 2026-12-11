import { NavLink } from "@/shared/ui/atoms";
import { EmptyState } from "@/shared/ui/molecules";
import { PublicPageShell } from "@/shared/ui/organisms";
import { NOT_FOUND_CONSTANTS } from "./not-found.constants";

export default function NotFoundPage() {
  return (
    <PublicPageShell currentPath="/404">
      <EmptyState
        title={NOT_FOUND_CONSTANTS.title}
        description={NOT_FOUND_CONSTANTS.description}
        action={
          <NavLink href="/" variant="button-secondary">
            {NOT_FOUND_CONSTANTS.backHomeLabel}
          </NavLink>
        }
      />
    </PublicPageShell>
  );
}
