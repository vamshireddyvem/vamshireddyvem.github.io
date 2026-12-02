import { education } from '../data/profile'

export function Education() {
  return (
    <ul className="education">
      {education.map((item) => (
        <li key={item.school}>
          <h3>{item.school}</h3>
          <p className="degree">{item.degree}</p>
          <p className="muted">
            {item.start} to {item.end}
            {item.note && <>, {item.note.toLowerCase()}</>}
          </p>
        </li>
      ))}
    </ul>
  )
}
