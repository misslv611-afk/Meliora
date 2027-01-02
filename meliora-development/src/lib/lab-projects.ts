export const projectCategories = ['Computer Vision', 'Machine Learning', 'Natural Language Processing', 'Data Science', 'Other'] as const
export const projectStates = ['pending', 'approved', 'rejected', 'active', 'inactive', 'completed'] as const
export type ProjectState = typeof projectStates[number]

export const projectStateLabels: Record<ProjectState, string> = {
  pending: 'Pending approval',
  approved: 'Approved · not yet active',
  rejected: 'Rejected',
  active: 'Active · shared',
  inactive: 'Inactive',
  completed: 'Completed',
}

export const projectActions: Record<ProjectState, readonly { label: string; status: ProjectState }[]> = {
  pending: [{ label: 'Approve', status: 'approved' }, { label: 'Reject', status: 'rejected' }],
  approved: [{ label: 'Activate and share', status: 'active' }, { label: 'Reject', status: 'rejected' }],
  rejected: [{ label: 'Reopen review', status: 'pending' }],
  active: [{ label: 'Deactivate', status: 'inactive' }, { label: 'Mark completed', status: 'completed' }],
  inactive: [{ label: 'Reactivate and share', status: 'active' }, { label: 'Mark completed', status: 'completed' }],
  completed: [],
}
