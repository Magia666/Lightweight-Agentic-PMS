import { Task, Project } from '../types';

export const mockProject: Project = {
  id: 'proj-1',
  name: 'Hermes Agent 自动化集成',
  description: '将 Hermes Agent 深度集成到轻量级项目管理系统中，实现自动化任务执行与流转。',
  owner_id: 'user-1',
  created_at: new Date().toISOString(),
};

export const mockTasks: Task[] = [
  {
    id: 'task-1',
    project_id: 'proj-1',
    title: '搭建 FastAPI 后端脚手架',
    description: '使用 Pydantic 和 SQLAlchemy 构建初始 FastAPI 框架，并完成环境配置。',
    status: 'done',
    priority: 'high',
    sort_order: 1.0,
    created_at: new Date().toISOString(),
    assignee: 'Hermes Agent',
  },
  {
    id: 'task-2',
    project_id: 'proj-1',
    title: '实现鉴权(Auth)路由逻辑',
    description: '添加基于 JWT 的用户登录验证以及基础信息管理接口。',
    status: 'in_progress',
    priority: 'high',
    sort_order: 2.0,
    created_at: new Date().toISOString(),
    assignee: 'Alice',
  },
  {
    id: 'task-3',
    project_id: 'proj-1',
    title: '看板拖拽顺序更新接口',
    description: '创建 PATCH /api/v1/tasks/{tid}/move 接口，支持 O(1) 复杂度的 sort_order float 算法逻辑。',
    status: 'todo',
    priority: 'medium',
    sort_order: 3.0,
    created_at: new Date().toISOString(),
  },
  {
    id: 'task-4',
    project_id: 'proj-1',
    title: 'Agent 自动化工作流与状态同步',
    description: '触发 Hermes Agent 自动处理标有 auto-fix 标签的任务，完成后自动修改状态为已完成。',
    status: 'todo',
    priority: 'high',
    sort_order: 4.0,
    created_at: new Date().toISOString(),
    assignee: 'Hermes Agent',
  },
];
