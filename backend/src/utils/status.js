export const VALID_STATUSES = ['in_queue', 'in_progress', 'completed'];

const LEGACY_STATUS_MAP = {
  QA_IN_PROGRESS: 'in_progress',
  QA_DONE: 'completed',
  MAIL_SENT_TO_DEV: 'completed',
  qa_in_progress: 'in_progress',
  qa_done: 'completed',
  mail_sent_to_dev: 'completed',
};

export function normalizeStatus(status) {
  if (typeof status !== 'string') return null;
  if (VALID_STATUSES.includes(status)) return status;
  return LEGACY_STATUS_MAP[status] ?? null;
}

export function isValidStatus(status) {
  return normalizeStatus(status) !== null;
}

export function canTransition(from, to) {
  const normalizedFrom = normalizeStatus(from);
  const normalizedTo = normalizeStatus(to);

  return normalizedFrom !== null && normalizedTo !== null && normalizedFrom !== normalizedTo;
}

export function formatTask(task) {
  return {
    id: task.id,
    taskName: task.taskName,
    devTlName: task.devTlName,
    qaTlName: task.qaTlName,
    taskEta: task.taskEta.toISOString(),
    clientName: task.clientName,
    assignedQaName: task.assignedQaName,
    status: normalizeStatus(task.status) ?? 'in_queue',
    createdAt: task.createdAt.toISOString(),
    userId: task.userId,
  };
}
