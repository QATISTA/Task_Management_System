import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth.js';
import { formatTask, isValidStatus, normalizeStatus } from '../utils/status.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticate);

function parseBody(body) {
  const { taskName, devTlName, qaTlName, taskEta, clientName, assignedQaName, status } = body;
  if (
    !taskName?.trim() ||
    !devTlName?.trim() ||
    !qaTlName?.trim() ||
    !taskEta ||
    !clientName?.trim() ||
    !assignedQaName?.trim() ||
    !status
  ) {
    return { error: 'All task fields are required.' };
  }
  const eta = new Date(taskEta);
  if (Number.isNaN(eta.getTime())) {
    return { error: 'Invalid task ETA value.' };
  }
  const normalizedStatus = normalizeStatus(status);
  if (!isValidStatus(normalizedStatus)) {
    return { error: 'Invalid task status value.' };
  }
  return {
    taskName: taskName.trim(),
    devTlName: devTlName.trim(),
    qaTlName: qaTlName.trim(),
    taskEta: eta,
    clientName: clientName.trim(),
    assignedQaName: assignedQaName.trim(),
    status: normalizedStatus,
  };
}

router.get('/', async (_req, res) => {
  try {
    const tasks = await prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(tasks.map(formatTask));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch tasks.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const parsed = parseBody(req.body);
    if (parsed.error) return res.status(400).json({ message: parsed.error });

    const task = await prisma.task.create({
      data: {
        ...parsed,
        userId: req.user.id,
      },
    });

    res.status(201).json(formatTask(task));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create task.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const parsed = parseBody(req.body);
    if (parsed.error) return res.status(400).json({ message: parsed.error });

    const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ message: 'Task not found.' });

    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: parsed,
    });

    res.json(formatTask(task));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update task.' });
  }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const nextStatus = normalizeStatus(req.body.status);
    if (!isValidStatus(nextStatus)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ message: 'Task not found.' });

    const currentStatus = normalizeStatus(existing.status);

    if (currentStatus === nextStatus) {
      return res.json(formatTask(existing));
    }

    const task = await prisma.task.update({
      where: { id: req.params.id },
      data: { status: nextStatus },
    });

    res.json(formatTask(task));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update status.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ message: 'Task not found.' });

    await prisma.task.delete({ where: { id: req.params.id } });
    res.json({ message: 'Task deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete task.' });
  }
});

export default router;
