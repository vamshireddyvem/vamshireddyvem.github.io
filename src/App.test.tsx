import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'
import { education, profile, roles } from './data/profile'

describe('Portfolio', () => {
  it('shows the name and title as the page heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument()
    expect(screen.getByText(profile.title)).toBeInTheDocument()
  })

  it('lists every role from the profile data with its dates', () => {
    render(<App />)
    for (const role of roles) {
      expect(screen.getByRole('heading', { level: 3, name: role.title })).toBeInTheDocument()
      expect(screen.getByText(`${role.start} to ${role.end}`)).toBeInTheDocument()
    }
  })

  it('expands and collapses the extra highlights for a role', async () => {
    const user = userEvent.setup()
    render(<App />)
    const nationwide = roles[0]
    const hidden = nationwide.highlights.length - 3
    const button = screen.getByRole('button', { name: `Show ${hidden} more highlights` })

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(nationwide.highlights.at(-1)!, { exact: false })).not.toBeInTheDocument()

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Reviewed code and mentored junior engineers/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Show fewer highlights' }))
    expect(screen.queryByText(/Reviewed code and mentored junior engineers/)).not.toBeInTheDocument()
  })

  it('switches between light and dark themes and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem('theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })

  it('opens and closes the mobile menu from the menu button', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menuButton = screen.getByRole('button', { name: 'Open menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveFocus()
  })

  it('gives contact options without a phone number', () => {
    render(<App />)
    const contact = screen.getByRole('region', { name: 'Get in touch' })
    expect(within(contact).getByRole('link', { name: profile.contact.email })).toHaveAttribute(
      'href',
      `mailto:${profile.contact.email}`,
    )
    expect(within(contact).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', profile.contact.linkedin)
    expect(contact.textContent).not.toMatch(/\(\d{3}\)|\+1/)
  })

  it('lists each school', () => {
    render(<App />)
    for (const item of education) {
      expect(screen.getByRole('heading', { level: 3, name: item.school })).toBeInTheDocument()
    }
  })
})
