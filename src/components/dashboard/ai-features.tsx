import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AiTaskPrioritization } from "./ai-task-prioritization"
import { SmartAutomationSuggestions } from "./smart-automation-suggestions"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Bot } from "lucide-react"
import { TaskReminders } from "./task-reminders"

export function AiFeatures() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-xl">AI Assistant</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="prioritize">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="prioritize">Task Prioritization</TabsTrigger>
            <TabsTrigger value="automate">Automations</TabsTrigger>
            <TabsTrigger value="reminders">Reminders</TabsTrigger>
          </TabsList>
          <TabsContent value="prioritize" className="pt-4">
            <AiTaskPrioritization />
          </TabsContent>
          <TabsContent value="automate" className="pt-4">
            <SmartAutomationSuggestions />
          </TabsContent>
          <TabsContent value="reminders" className="pt-4">
            <TaskReminders />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
