import { skillGroups } from '../data/profile'

export function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((group) => (
        <div className="skill-group" key={group.name}>
          <h3>{group.name}</h3>
          <ul className="inline-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
