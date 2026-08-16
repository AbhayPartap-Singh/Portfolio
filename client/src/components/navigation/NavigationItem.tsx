import { motion } from "motion/react";
import type { SenateSection } from "../../features/experience/experience.types";

interface NavigationItemProps {
  label: string;
  description?: string;
  position: string;
  section: SenateSection;
  onClick?: () => void;
  onHover?: (section: SenateSection) => void;
}

const NavigationItem = ({
  label,
  description,
  position,
  section,
  onClick,
  onHover,
}: NavigationItemProps) => {
  return (
    <motion.button
      type="button"
      data-cursor="interactive"
      className={`navigation-item ${position}`}
      onMouseEnter={() => onHover?.(section)}
      onMouseLeave={() => onHover?.(null)}
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.97,
      }}
    >
      <span className="navigation-item__label">
        {label}
      </span>

      {description && (
        <span className="navigation-item__description">
          {description}
        </span>
      )}

      <span className="navigation-item__line" />
    </motion.button>
  );
};

export default NavigationItem;