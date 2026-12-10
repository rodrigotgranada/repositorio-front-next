import { Badge, LayoutContainer, NavLink, Text, Title } from "@/shared/ui/atoms";
import { PublicFooter, PublicHeader } from "@/shared/ui/organisms";
import { HOME_PLACEHOLDER_CONSTANTS } from "./home.constants";

export default function HomePage() {
  return (
    <LayoutContainer layout="stack" gap="lg" fullWidth>
      <PublicHeader currentPath="/" />
      <LayoutContainer as="main" layout="page" padding="lg" gap="md">
        <LayoutContainer layout="card" padding="lg" gap="md">
          <LayoutContainer layout="row" align="center">
            <Badge tone="primary">{HOME_PLACEHOLDER_CONSTANTS.badge}</Badge>
          </LayoutContainer>
          <Title as="h1" size="display">
            {HOME_PLACEHOLDER_CONSTANTS.title}
          </Title>
          <Text tone="secondary" size="lg">
            {HOME_PLACEHOLDER_CONSTANTS.subtitle}
          </Text>
          <LayoutContainer layout="row-wrap" gap="sm">
            <NavLink href="/projetos" variant="button-secondary">
              {HOME_PLACEHOLDER_CONSTANTS.ctaProjects}
            </NavLink>
            <NavLink href="/contato" variant="button-secondary">
              {HOME_PLACEHOLDER_CONSTANTS.ctaContact}
            </NavLink>
          </LayoutContainer>
        </LayoutContainer>
      </LayoutContainer>
      <PublicFooter />
    </LayoutContainer>
  );
}
