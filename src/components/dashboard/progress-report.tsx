
'use client';

import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';
import { tasks, users } from '@/lib/mock-data';

export function ProgressReport() {
  const tasksPerUser = users.map((user) => ({
    name: user.name.split(' ')[0],
    tasks: tasks.filter((task) => task.assignee.id === user.id).length,
  }));

  const tasksByPriority = ['High', 'Medium', 'Low'].map((priority) => ({
    name: priority,
    count: tasks.filter((task) => task.priority === priority).length,
    fill: `var(--chart-${priority === 'High' ? '2' : priority === 'Medium' ? '1' : '5'})`,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Progress & Reports</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold mb-2">Tasks per Team Member</h4>
          <ChartContainer config={{}} className="h-[150px] w-full">
            <BarChart accessibilityLayer data={tasksPerUser} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="tasks" fill="var(--color-primary)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-2">Tasks by Priority</h4>
          <ChartContainer config={{}} className="h-[150px] w-full">
            <PieChart>
              <Tooltip content={<ChartTooltipContent nameKey="count" hideLabel />} />
              <Pie data={tasksByPriority} dataKey="count" nameKey="name" innerRadius={40} strokeWidth={2} />
            </PieChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
