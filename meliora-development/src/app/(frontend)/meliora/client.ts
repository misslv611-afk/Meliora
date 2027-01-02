'use client'

import { useCallback, useEffect, useState } from 'react'
import type { ProjectState } from '@/lib/lab-projects'

export type Account = { id: string; name: string; usn?: string; role: 'student' | 'operator' }
export type PC = { id: string; code: string; lab: string; specifications: string; status: 'available' | 'maintenance' | 'offline' }
export type Project = { id: string; title: string; description?: string; deadline: string; category?: string | null; projectStatus?: ProjectState | null }
export type Booking = {
  id: string; reference: string; workstation: PC | string; project: Project | string; owner: Account | string
  day: string; start: string; minutes: number; purpose: string; status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'rejected'; reason?: string
}
export type Report = { id: string; title: string; description: string; category: string; priority: string; status: string; response?: string; workstation?: string; createdAt: string }
export type Waiting = { id: string; owner: Account | string; workstation: PC | string; project: Project | string; day: string; start: string; deadline: string; status: 'waiting' | 'offered'; position?: number | null }

export async function lab<T>(path: string, body?: object): Promise<T> {
  const response = await fetch(`/api/meliora/${path}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'The lab service is unavailable. Try again.')
  return result as T
}

export function useLab<T>(path: string | null, initial: T) {
  const [data, setData] = useState(initial), [error, setError] = useState(''), [loading, setLoading] = useState(Boolean(path))
  const [revision, setRevision] = useState(0)
  const refresh = useCallback(() => setRevision((value) => value + 1), [])
  useEffect(() => {
    if (!path) return
    let live = true
    setLoading(true)
    setError('')
    lab<T>(path).then((value) => { if (live) setData(value) }).catch((error: Error) => { if (live) setError(error.message) }).finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [path, revision])
  return { data, error, loading, refresh, setData }
}

export const workstationName = (entry: Booking) => typeof entry.workstation === 'object' && entry.workstation ? entry.workstation.code : 'Workstation'
export const labName = (entry: Booking) => typeof entry.workstation === 'object' && entry.workstation ? entry.workstation.lab : 'AI Laboratory'
export const studentName = (entry: Booking) => typeof entry.owner === 'object' && entry.owner ? entry.owner.name : 'Student'
export const projectName = (entry: Booking) => typeof entry.project === 'object' && entry.project ? entry.project.title : 'Project'
export const referenceLabel = (reference: string) => reference?.replace(/^((?:MEL-)\d{4}-[A-Z0-9]{8}).*$/, '$1')
export const labelStatus = (status: string) => status === 'maintenance' ? 'Under Maintenance' : status.replace(/(^|-)(\w)/g, (_, dash, char: string) => `${dash ? ' ' : ''}${char.toUpperCase()}`)
