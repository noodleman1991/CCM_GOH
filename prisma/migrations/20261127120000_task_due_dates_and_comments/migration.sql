-- Task due dates (a calendar day) + which due date was already reminded about.
ALTER TABLE "Task" ADD COLUMN "dueDate" DATE;
ALTER TABLE "Task" ADD COLUMN "dueRemindedFor" DATE;
CREATE INDEX "Task_dueDate_idx" ON "Task"("dueDate");

-- Tasks take comments (the polymorphic Comment engine).
ALTER TYPE "CommentTargetType" ADD VALUE 'collaborationTask';

-- "X commented on a task you're on".
ALTER TYPE "NotificationType" ADD VALUE 'TASK_COMMENT';
