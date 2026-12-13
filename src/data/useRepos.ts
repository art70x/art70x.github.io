import { useEffect, useState } from 'react'

import { username } from './projects'

export type Repo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
}

const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`

/** Live repos from GitHub. Stays empty on failure or rate limit (60 req/h unauthenticated). */
export function useRepos(): Array<Repo> {
  const [repos, setRepos] = useState<Array<Repo>>([])

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(url, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error('GitHub API unavailable')
        return r.json() as Promise<Array<Repo>>
      })
      .then(setRepos)
      .catch(() => {}) // snapshot in projects.ts stays on screen
    return () => ctrl.abort()
  }, [])

  return repos
}
