import { TaskBoard } from './task-board';
import { ProgressReport } from './progress-report';
import { AiFeatures } from './ai-features';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { users } from '@/lib/mock-data';

export function DashboardView() {
    const currentUser = users[0];
  return (
    <div className="p-4 md:p-6 space-y-6">
       <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Welcome back, {currentUser.name.split(' ')[0]}!</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">Here's a snapshot of your unified workspace. Let's make today productive.</p>
        </CardContent>
       </Card>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <TaskBoard />
        </div>
        <div className="space-y-6">
          <AiFeatures />
          <ProgressReport />
        </div>
      </div>
    </div>
  );
}
