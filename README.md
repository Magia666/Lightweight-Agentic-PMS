# 轻量级 AI 驱动项目管理系统 (Lightweight Agentic PMS) 开发文档

## 1. 项目概述
### 1.1 项目背景
针对中小型团队、个人开发者或 AI Agent 协作场景，开发一款无负担、上手即用的项目与任务协作平台。系统摒弃传统工具（如 Jira）的繁重配置，聚焦于**任务流转**，并深度结合 **Hermes Agent** 实现自动化开发与智能化业务闭环。

### 1.2 核心设计原则
*   **极简看板 (KISS 原则)**：通过看板和列表管理任务，三步内完成创建与分配。
*   **轻量化技术栈**：采用高性能、低代码量的 Python 后端框架，方便部署与二次开发。
*   **Agent First (智能体优先)**：不仅使用 Agent 开发代码，还将 Agent 作为系统内的“虚拟员工”参与任务执行与调度。

---

## 2. 技术栈选型
### 2.1 后端架构
*   **核心框架**：Python 3.10+ & **FastAPI** (高性能，自带自动生成 OpenAPI 文档)。
*   **数据库**：**MySQL 8.0** (持久化存储) + **SQLAlchemy 2.0** (ORM框架)。
*   **数据校验**：**Pydantic V2**。
*   **数据库驱动**：PyMySQL。

### 2.2 前端架构（建议）
*   Vue 3 (Composition API) / React 18。
*   UI 组件库：Tailwind CSS + Element Plus / Ant Design。
*   拖拽组件：Vue.Draggable / dnd-kit (用于看板交互)。

### 2.3 Agent 框架
*   **Hermes Agent**：用于项目的自动化编写、环境配置，以及后续作为系统内的自动化任务处理中心。

---

## 3. 核心功能模块划分
### 3.1 基础业务模块
1.  **用户与鉴权 (Auth)**：用户注册、JWT 登录、信息管理。
2.  **项目管理 (Projects)**：项目的 CRUD 操作、项目成员轻量化权限（Owner/Member）。
3.  **任务看板 (Tasks)**：
    *   状态流转：`todo` (待办) -> `in_progress` (进行中) -> `done` (已完成)。
    *   拖拽排序：支持在同一列或不同列之间拖拽，平滑更新排序。
    *   基础属性：标题、描述（Markdown）、优先级、截止日期、负责人。

### 3.2 AI 智能体特色模块 (Agentic Features)
1.  **AI 任务拆解**：输入一句大需求，后端调用 Agent 自动拆解为多个子任务并入库。
2.  **AI 自动执行**：特定标签（如 `auto-fix`）的任务分配给 Hermes Agent，由 Agent 读取数据库获取任务，修改本地代码后自动将状态流转为 `done`。
3.  **自动早会/日报生成**：定时读取数据库增量，通过大模型生成项目进度自然语言简报。

---

## 4. 数据库设计 (MySQL ORM 模型)

系统基于 SQLAlchemy 构建，核心包含三张关联表：

| 表名 (Table) | 描述 (Description) | 关键字段 (Fields) |
| :--- | :--- | :--- |
| `users` | 用户表 | `id` (UUID-PK), `username`, `email` (Unique), `password_hash`, `created_at` |
| `projects` | 项目表 | `id` (UUID-PK), `name`, `description`, `owner_id` (FK->users.id), `created_at` |
| `tasks` | 任务表 | `id` (UUID-PK), `project_id` (FK->projects.id), `title`, `description`, `status` (Enum), `priority` (Enum), **`sort_order` (Float)**, `created_at` |

**架构核心技巧：看板拖拽的排序算法**
为避免拖拽任务时引起全表排序字段更新，`tasks` 表的 `sort_order` 采用 `Float` 类型。当任务 C 拖拽到任务 A（排序1.0）和任务 B（排序2.0）之间时，后端直接计算 `(1.0 + 2.0) / 2 = 1.5` 覆盖 C 的排序值，实现 O(1) 复杂度的数据库更新。

---

## 5. 项目目录结构

通过 Hermes Agent 初始化的标准后端目录结构：

```text
light_pms_backend/
├── main.py                 # FastAPI 应用实例、中间件、路由挂载、建表入口
├── database.py             # SQLAlchemy 引擎配置、MySQL 连接池、会话生成器
├── models.py               # 数据库实体表模型 (User, Project, Task)
├── schemas.py              # Pydantic 验证模型 (Req/Res Schema)
├── routers/                # 路由分层管理
│   ├── auth.py             # JWT 登录鉴权路由
│   ├── projects.py         # 项目相关接口
│   └── tasks.py            # 任务 CRUD 与拖拽移动接口
└── requirements.txt        # 依赖清单
```

---

## 6. 后端核心 API 定义

基础统一返回格式：
```json
{
  "code": 200,
  "data": { ... },
  "message": "success"
}
```

| 模块 | Method | Endpoint | 说明 | 请求体核心参数 |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | POST | `/api/v1/auth/login` | 账号密码登录 | `email`, `password` |
| **Project** | GET | `/api/v1/projects` | 获取项目列表 | 无 |
| **Task** | GET | `/api/v1/projects/{pid}/tasks` | 获取按排序好的任务表 | 无 |
| **Task** | POST | `/api/v1/projects/{pid}/tasks` | 新建任务 | `title`, `description`, `priority` |
| **Task** | PATCH | `/api/v1/tasks/{tid}/move` | 拖拽更新任务状态/排序 | **`status`**, **`sort_order`** |

---

## 7. Hermes Agent 自动开发工作流 (SOP)

您可以直接将以下 Prompt 分阶段发送给 Hermes，利用其**终端控制和文件操作**能力全自动生成上述后端系统。

### 阶段一：环境与脚手架搭建
**发送给 Hermes 的指令：**
> "你是资深 Python 架构师。请在当前目录创建 `light_pms_backend` 文件夹并进入。创建并激活 Python 虚拟环境。使用 `pip` 安装 `fastapi`, `uvicorn`, `sqlalchemy`, `pymysql`, `pydantic` 并生成 `requirements.txt`。请执行并报告结果。"

### 阶段二：配置数据库与 ORM 模型
**发送给 Hermes 的指令：**
> "在 `light_pms_backend` 目录下创建 `database.py`，配置基于 pymysql 的 SQLAlchemy 连接，提供 `get_db`。接着创建 `models.py`，定义 `User`, `Project`, `Task` 三个表（参照典型看板架构，Task需包含 Float 类型的 `sort_order` 字段以及 `status` 字段，全表使用 UUID 主键）。保存文件。"

### 阶段三：接口业务逻辑与启动入口
**发送给 Hermes 的指令：**
> "创建 `schemas.py` 编写上述模型的 Pydantic Req/Res 类（重点包含 TaskMove 验证器：包含 status 和 sort_order）。然后创建 `routers/tasks.py`，实现任务的 GET 列表、POST 创建、PATCH 拖拽移动（`/tasks/{task_id}/move`）。最后创建 `main.py` 挂载路由，设置 CORS 并在启动时同步数据库表。完成后尝试用终端运行 `uvicorn main:app` 测试语法。"

---

## 8. 未来演进路线图 (Roadmap)

*   **V 1.0 (MVP 阶段)**：完成 Python + MySQL 的基础 CRUD，跑通前端看板拖拽的前后端联调。
*   **V 1.5 (鉴权与协作)**：引入 JWT Token 和用户体系，实现项目邀请与多用户数据隔离。
*   **V 2.0 (Agent 融合)**：在后端接入大模型 API，上线【AI一键拆解任务】功能。
*   **V 3.0 (自驱智能体)**：打通 Hermes API，让系统内的特定任务指派给 Hermes 自动完成本地代码修改与状态同步，实现真正意义上的 Agentic PMS。
