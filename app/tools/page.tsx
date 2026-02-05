import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Scale, Timer } from "lucide-react";

export default function ToolsPage() {
    const tools = [
        {
            title: "BMI Calculator",
            href: "/tools/bmi",
            icon: Scale,
            description: "Check your Body Mass Index",
            color: "text-blue-500",
        },
        {
            title: "1RM Calculator",
            href: "/tools/orm",
            icon: Calculator,
            description: "Estimate your One-Rep Max",
            color: "text-red-500",
        },
        {
            title: "Rest Timer",
            href: "/tools/timer",
            icon: Timer,
            description: "Countdown for rest periods",
            color: "text-green-500",
        },
        {
            title: "Plate Calculator",
            href: "/tools/plates",
            icon: Scale,
            description: "Load the bar perfectly",
            color: "text-yellow-500",
        },
    ];

    return (
        <div className="p-4 space-y-6 pb-20">
            <header className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Tools</h1>
                <p className="text-muted-foreground"> utilities to optimize your training</p>
            </header>

            <div className="grid gap-4">
                {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                        <Link key={tool.href} href={tool.href}>
                            <Card className="hover:bg-muted/50 transition-colors border-border">
                                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                    <div className={`p-3 rounded-xl bg-muted ${tool.color} bg-opacity-10`}>
                                        <Icon className={`w-6 h-6 ${tool.color}`} />
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg">{tool.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
