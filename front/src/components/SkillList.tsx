import type { Skill } from "../pages/Dashboard";
import SkillItem from "./SkillItem";

type SkillListProps = {
  skills : Skill[];
  themeId : number;
  onSkillValidationChange : (themeId: number, index: number, newValidation: Skill["validation"]) => void;
}
export default function SkillList({ themeId , skills, onSkillValidationChange }: SkillListProps) {
  return (
    <ul className="skills" id="skills-list">
      {skills.map((skill : Skill, index : number) => (
        <SkillItem
          key={index}
          skill={skill}
          index={index}
          themeId={themeId}
          onSkillValidationChange={onSkillValidationChange}
        />
      ))}
    </ul>
  );
}
