import { Fragment, useId, useState } from 'react'
import { roles, type Role } from '../data/profile'

const VISIBLE_HIGHLIGHTS = 3

/** Bold the measured results (40%, 25%, ...) so they stand out when someone skims. */
function withResults(text: string) {
  return text.split(/(\d+%)/).map((part, index) =>
    /^\d+%$/.test(part) ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>,
  )
}

function RoleItem({ role }: { role: Role }) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const hiddenCount = role.highlights.length - VISIBLE_HIGHLIGHTS
  const shown = expanded ? role.highlights : role.highlights.slice(0, VISIBLE_HIGHLIGHTS)

  return (
    <li className="role">
      <div className="role-when">
        <p className="role-dates">
          {role.start} to {role.end}
        </p>
        <p className="role-where">
          {role.location}
          <br />
          {role.workplace}, {role.employment.toLowerCase()}
        </p>
      </div>

      <div className="role-body">
        <h3 className="role-title">{role.title}</h3>
        <p className="role-company">
          {role.company}
          {role.client && <span className="role-client">, client: {role.client}</span>}
        </p>
        <p className="role-summary">{role.summary}</p>

        <ul id={listId} className="highlights">
          {shown.map((highlight) => (
            <li key={highlight}>{withResults(highlight)}</li>
          ))}
        </ul>

        {hiddenCount > 0 && (
          <button
            type="button"
            className="text-button"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Show fewer highlights' : `Show ${hiddenCount} more highlights`}
          </button>
        )}

        <p className="role-tech">
          <span className="role-tech-label">Tech used:</span> {role.tech.join(', ')}
        </p>
      </div>
    </li>
  )
}

export function Experience() {
  return (
    <ol className="timeline">
      {roles.map((role) => (
        <RoleItem key={role.id} role={role} />
      ))}
    </ol>
  )
}
