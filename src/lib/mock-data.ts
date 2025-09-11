import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
};

export type TaskStatus = 'To Do' | 'In Progress' | 'Done' | 'Backlog';
export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskPlatform = 'Jira' | 'Trello' | 'Slack' | 'Google Workspace';

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  platform: TaskPlatform;
  assignee: User;
  deadline: string;
};

export const users: User[] = [
  { id: 'user-1', name: 'Alex Johnson', avatar: PlaceHolderImages.find(img => img.id === 'user-1')! },
  { id: 'user-2', name: 'Maria Garcia', avatar: PlaceHolderImages.find(img => img.id === 'user-2')! },
  { id: 'user-3', name: 'Sam Wilson', avatar: PlaceHolderImages.find(img => img.id === 'user-3')! },
  { id: 'user-4', name: 'Priya Patel', avatar: PlaceHolderImages.find(img => img.id === 'user-4')! },
  { id: 'user-5', name: 'David Chen', avatar: PlaceHolderImages.find(img => img.id === 'user-5')! },
];

export const teamWorkload = {
  'Alex Johnson': 5,
  'Maria Garcia': 3,
  'Sam Wilson': 7,
  'Priya Patel': 4,
  'David Chen': 5,
};

export const tasks: Task[] = [
  {
    id: 'TASK-101',
    title: 'Design new landing page mockups',
    status: 'In Progress',
    priority: 'High',
    platform: 'Jira',
    assignee: users[0],
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'TASK-102',
    title: 'Develop user authentication flow',
    status: 'In Progress',
    priority: 'High',
    platform: 'Jira',
    assignee: users[4],
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'TRELLO-A5',
    title: 'Plan Q3 social media campaign',
    status: 'To Do',
    priority: 'Medium',
    platform: 'Trello',
    assignee: users[1],
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'SLACK-MSG-9',
    title: 'Follow up with design team on branding',
    status: 'To Do',
    priority: 'Low',
    platform: 'Slack',
    assignee: users[0],
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'GWS-DOC-3',
    title: 'Draft weekly project report',
    status: 'Done',
    priority: 'Medium',
    platform: 'Google Workspace',
    assignee: users[3],
    deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'TASK-103',
    title: 'Fix API response caching issue',
    status: 'To Do',
    priority: 'High',
    platform: 'Jira',
    assignee: users[2],
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'TRELLO-B2',
    title: 'Onboard new marketing intern',
    status: 'To Do',
    priority: 'Medium',
    platform: 'Trello',
    assignee: users[1],
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    id: 'TASK-104',
    title: 'Update documentation for v2.5 release',
    status: 'Done',
    priority: 'Low',
    platform: 'Jira',
    assignee: users[4],
    deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
   {
    id: 'GWS-MEET-1',
    title: 'Schedule retrospective meeting',
    status: 'Done',
    priority: 'Medium',
    platform: 'Google Workspace',
    assignee: users[3],
    deadline: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
   {
    id: 'TASK-105',
    title: 'Refactor database query for performance',
    status: 'Backlog',
    priority: 'Medium',
    platform: 'Jira',
    assignee: users[2],
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
];

export const taskStatuses: TaskStatus[] = ['Backlog', 'To Do', 'In Progress', 'Done'];
