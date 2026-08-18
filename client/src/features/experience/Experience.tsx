import { useState } from "react";

import RomanScene from "./RomanScene";

import Navigation from "../../components/navigation/Navigation";

import type { SenateSection } from "./experience.types";

const Experience = () => {
  const [activeSection, setActiveSection] =
    useState<SenateSection>(null);
  const [isChamberOpen, setIsChamberOpen] =
  useState(false);

  return (
    <section className="experience">
      <RomanScene
        activeSection={activeSection}
        onChestOpen={() => setIsChamberOpen(true)}
      />

      <div className="senate-identity">
        <span className="senate-identity__mark">
          ◈
        </span>

        <div>
          <p className="senate-identity__title">
            SENATUS
          </p>

          <p className="senate-identity__subtitle">
            DIGITAL ARCHIVE
          </p>
        </div>
      </div>

    <div
  className={`experience__interface ${
    isChamberOpen
      ? "experience__interface--open"
      : ""
  }`}
>
  {isChamberOpen && (
    <Navigation
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    />
  )}
</div>
    </section>
  );
};

export default Experience;