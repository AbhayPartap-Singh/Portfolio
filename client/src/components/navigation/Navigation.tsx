import { useNavigate } from "react-router-dom";

import NavigationItem from "./NavigationItem";
import type { SenateSection } from "../../features/experience/experience.types";

interface NavigationProps {
  activeSection: SenateSection;
  onSectionChange: (
    section: SenateSection,
  ) => void;
}

const Navigation = ({
  onSectionChange,
}: NavigationProps) => {
  const navigate = useNavigate();

  return (
    <nav className="senate-navigation">
      <NavigationItem
        label="ABOUT"
        description="The man behind the work"
        position="navigation-item--top"
        section="about"
        onHover={onSectionChange}
      />

      <NavigationItem
        label="PROJECTS"
        description="Things I have built"
        position="navigation-item--left"
        section="projects"
        onHover={onSectionChange}
        onClick={() => navigate("/archive")}
      />

      <NavigationItem
        label="SKILLS"
        description="Tools of the craft"
        position="navigation-item--right"
        section="skills"
        onHover={onSectionChange}
      />

      <NavigationItem
        label="CONTACT"
        description="Enter the chamber"
        position="navigation-item--bottom"
        section="contact"
        onHover={onSectionChange}
      />
    </nav>
  );
};

export default Navigation;