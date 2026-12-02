import type { Worktree, WorktreeRowView } from '../workspace-list/workspace-list-types'

// Match desktop indentation.ts steps and its six-level cap.
const PROJECT_GROUP_HEADER_INDENT = 12
const TREE_INDENT = 18
const MAX_PROJECT_GROUP_DEPTH = 6

function cappedDepth(depth: number | undefined): number {
  return Math.min(Math.max(0, Math.floor(depth ?? 0)), MAX_PROJECT_GROUP_DEPTH)
}

export function projectGroupHeaderIndent(depth: number | undefined): number {
  return cappedDepth(depth) * PROJECT_GROUP_HEADER_INDENT
}

// Match desktop indentation.ts: grouped rows indent one step under their parent header.
export function projectGroupRowIndent(
  row: Pick<Worktree, 'workspaceKind'>,
  view: Pick<WorktreeRowView, 'projectGroupDepth' | 'botWorkspace'>,
  grouped = false
): number {
  const depth = view.projectGroupDepth ?? 0
  if (view.botWorkspace) {
    return cappedDepth(depth) * TREE_INDENT
  }
  if (!grouped) {
    return 0
  }
  const parentDepth = row.workspaceKind === 'folder-workspace' ? Math.max(0, depth - 1) : depth
  return (cappedDepth(parentDepth) + 1) * PROJECT_GROUP_HEADER_INDENT
}
