import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Compass, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const CubeIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
);

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <header className="px-4 lg:px-6 h-16 flex items-center border-b">
                <Link href="/" className="flex items-center justify-center">
                    <CubeIcon />
                    <span className="ml-2 text-lg font-headline font-semibold">FlowHub</span>
                </Link>
                <nav className="ml-auto flex items-center gap-4 sm:gap-6">
                    <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4">
                        Features
                    </Link>
                    <Link href="/dashboard" className="text-sm font-medium hover:underline underline-offset-4">
                        Pricing
                    </Link>
                    <Button asChild variant="ghost">
                       <Link href="/dashboard">
                            Log In
                       </Link>
                    </Button>
                    <Button asChild>
                       <Link href="/dashboard">
                            Get Started <ArrowRight className="ml-2 h-4 w-4" />
                       </Link>
                    </Button>
                </nav>
            </header>
            <main className="flex-1">
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                            <div className="flex flex-col justify-center space-y-4">
                                <div className="space-y-4">
                                    <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none">
                                        Unify Your Workflow, Supercharge Your Productivity
                                    </h1>
                                    <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                        FlowHub centralizes tasks from all your favorite platforms, uses AI to automate processes, and helps your team collaborate seamlessly. Stop switching tabs, start flowing.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                                    <Button size="lg" asChild>
                                        <Link href="/dashboard">
                                            Go to Dashboard
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                            <Image
                                src="https://picsum.photos/seed/landing-hero/600/400"
                                width={600}
                                height={400}
                                data-ai-hint="abstract geometric"
                                alt="Hero"
                                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                            />
                        </div>
                    </div>
                </section>
                <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Everything You Need, in One Place</h2>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    FlowHub is packed with features designed to eliminate friction and boost your team's efficiency.
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
                            <div className="grid gap-2 rounded-lg border p-6">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                                        <Compass className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold font-headline">Task Central</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Aggregate tasks from Jira, Trello, Slack, and more. Your entire workflow, visualized in one unified board.
                                </p>
                            </div>
                            <div className="grid gap-2 rounded-lg border p-6">
                                 <div className="flex items-center gap-3">
                                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                                        <Bot className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold font-headline">AI Assistant</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Let our AI prioritize tasks based on urgency and workload, suggest automations for repetitive work, and generate summaries.
                                </p>
                            </div>
                            <div className="grid gap-2 rounded-lg border p-6">
                                 <div className="flex items-center gap-3">
                                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                                        <Zap className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold font-headline">Smart Automations</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Automatically send reminders, generate reports, and streamline processes across your integrated platforms.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-muted-foreground">&copy; 2024 FlowHub. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link href="#" className="text-xs hover:underline underline-offset-4">
                        Terms of Service
                    </Link>
                    <Link href="#" className="text-xs hover:underline underline-offset-4">
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    );
}
