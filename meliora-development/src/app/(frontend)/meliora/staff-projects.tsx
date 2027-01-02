'use client'

import { useState, type FormEvent } from 'react'
import { projectActions, projectCategories, projectStateLabels, type ProjectState } from '@/lib/lab-projects'
import { lab, useLab, type Project } from './client'
import { ErrorLine, selectClass } from './student'
import { Action, Field } from './ui'

const pane = 'rounded-xl bg-paper p-6'

function ProjectFields({ project }: { project?: Project }) {
  return <>
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Project name" name="title" required maxLength={120} defaultValue={project?.title} />
      <label className="grid gap-2 font-label text-sm font-semibold">Category<select name="category" className={`${selectClass} h-14`} defaultValue={project?.category || 'Other'}>{projectCategories.map((category) => <option key={category}>{category}</option>)}</select></label>
    </div>
    <label className="grid gap-2 font-label text-sm font-semibold">Description<textarea name="description" required maxLength={1400} defaultValue={project?.description} className={`${selectClass} min-h-24 font-inter font-normal`} /></label>
    <Field className="max-w-xs" label="Deadline" name="deadline" type="date" required defaultValue={project?.deadline} />
  </>
}

export default function ProjectManagement() {
  const [page, setPage] = useState(1)
  const projects = useLab(`admin-projects?page=${page}`, { docs: [] as Project[], hasNextPage: false })
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  async function save(event: FormEvent<HTMLFormElement>, project?: Project, status?: ProjectState) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const id = project ? `/${encodeURIComponent(project.id)}` : ''
    setBusy(true); setNotice(''); setError('')
    try {
      const result = await lab<{ doc: Project }>(`admin-projects${id}${status ? '/status' : ''}`, status ? { status } : Object.fromEntries(new FormData(form)))
      if (!project) { form.reset(); setPage(1) }
      if (project) projects.setData({ ...projects.data, docs: projects.data.docs.map((row) => row.id === result.doc.id ? result.doc : row) })
      projects.refresh()
      setNotice(status ? `${result.doc.title}: ${projectStateLabels[status]}.` : project ? 'Project details saved.' : 'Project added. Activate it when it’s ready to share.')
    } catch (e) { setError((e as Error).message) }
    finally { setBusy(false) }
  }

  return <>
    <p>Review student submissions and manage the shared catalog. Activating a project makes its title, category, description and deadline visible without sign-in.</p>
    <ErrorLine text={error || projects.error} />
    {notice && <p role="status" className="rounded-xl bg-sky px-4 py-3 text-sm">{notice}</p>}
    <details className={pane}>
      <summary className="min-h-11 cursor-pointer font-label text-lg font-semibold">Add project</summary>
      <form className="grid gap-4" onSubmit={save}>
        <ProjectFields />
        <Action type="submit" disabled={busy} className="w-fit">Add approved project</Action>
      </form>
    </details>
    <section aria-labelledby="project-list-title" className="grid gap-4" aria-busy={projects.loading}>
      <h2 id="project-list-title" className="font-label text-2xl font-semibold">Project submissions</h2>
      {projects.loading && <p role="status" className="text-sm">Loading projects…</p>}
      {!projects.loading && !projects.error && !projects.data.docs.length && <p>No projects have been submitted yet.</p>}
      {projects.data.docs.map((project) => {
        const current = project.projectStatus ?? 'pending'
        return <details key={project.id} className={pane}>
          <summary className="min-h-11 cursor-pointer break-words"><span className="font-label font-semibold">{project.title}</span><span className="ml-3 inline-block rounded-full bg-lilac px-3 py-1 text-xs">{projectStateLabels[current]}</span></summary>
          <div className="grid gap-4">
            {!project.projectStatus && <p className="text-sm">Existing project with no recorded approval.</p>}
            <form className="grid gap-4" onSubmit={(event) => save(event, project)}>
              <ProjectFields project={project} />
              <Action type="submit" tone="blue" disabled={busy || projects.loading} className="w-fit">Save details</Action>
            </form>
            {projectActions[current].length > 0 && <div className="flex flex-wrap gap-3 border-t border-ink/15 pt-4">{projectActions[current].map(({ label, status }) =>
              <form key={status} onSubmit={(event) => save(event, project, status)}>
                <Action type="submit" disabled={busy || projects.loading} arrow={false}>{label}</Action>
              </form>,
            )}</div>}
          </div>
        </details>
      })}
      {(page > 1 || projects.data.hasNextPage) && <div className="flex flex-wrap items-center gap-4">
        <Action tone="blue" arrow={false} disabled={page === 1 || projects.loading || busy} onClick={() => setPage(page - 1)}>Previous</Action>
        <p className="text-sm">Page {page}</p>
        <Action tone="blue" arrow={false} disabled={!projects.data.hasNextPage || projects.loading || busy} onClick={() => setPage(page + 1)}>Next</Action>
      </div>}
    </section>
  </>
}
