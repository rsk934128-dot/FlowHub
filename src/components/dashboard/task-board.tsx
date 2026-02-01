'use client';

import { useState } from 'react';
import { tasks as initialTasks, taskStatuses, type TaskPlatform, type Task } from '@/lib/mock-data';
import { TaskColumn } from './task-column';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Filter, Plus } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../ui/dialog';
import { AddTaskForm } from './add-task-form';
import { useToast } from '@/hooks/use-toast';

const platforms: TaskPlatform[] = ['Jira', 'Trello', 'Slack', 'Google Workspace'];

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedPlatforms, setSelectedPlatforms] = useState<TaskPlatform[]>(platforms);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handlePlatformToggle = (platform: TaskPlatform) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform) 
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleTaskAdd = (newTask: Task) => {
    setTasks(prevTasks => [newTask, ...prevTasks]);
    setIsDialogOpen(false);
    toast({
        title: "Task Created!",
        description: `"${newTask.title}" has been successfully added to your board.`,
    })
  }

  const filteredTasks = tasks.filter(task => selectedPlatforms.includes(task.platform));

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-headline text-xl">Task Central</CardTitle>
          <div className="flex items-center gap-2">
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                          <Filter className="mr-2 h-4 w-4" />
                          Filter
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Filter by Platform</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {platforms.map(platform => (
                           <DropdownMenuCheckboxItem
                              key={platform}
                              checked={selectedPlatforms.includes(platform)}
                              onCheckedChange={() => handlePlatformToggle(platform)}
                           >
                              {platform}
                          </DropdownMenuCheckboxItem>
                      ))}
                  </DropdownMenuContent>
              </DropdownMenu>
              <DialogTrigger asChild>
                <Button size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                </Button>
              </DialogTrigger>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid h-[600px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {taskStatuses.map((status) => (
              <TaskColumn
                key={status}
                status={status}
                tasks={filteredTasks.filter((task) => task.status === status)}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new task to your board.
          </DialogDescription>
        </DialogHeader>
        <AddTaskForm onTaskAdd={handleTaskAdd} />
      </DialogContent>
    </Dialog>
  );
}
