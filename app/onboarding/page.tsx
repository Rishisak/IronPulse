"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/context/AuthContext";
// import { doc, setDoc } from "firebase/firestore"; 
// import { db } from "@/lib/firebase";

export default function OnboardingPage() {
    const router = useRouter();
    const { user } = useAuth();

    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [experience, setExperience] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!user) return;

        try {
            // TODO: Save to Firestore
            // await setDoc(doc(db, "users", user.uid), {
            //   height: parseFloat(height),
            //   weight: parseFloat(weight),
            //   experience,
            //   createdAt: new Date(),
            // });

            // For MVP without firestore rules setup, just local log and redirect
            console.log("Saving user profile:", { height, weight, experience });
            localStorage.setItem("userProfile", JSON.stringify({ height, weight, experience }));

            router.push("/");
        } catch (error) {
            console.error("Error saving profile:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-background">
            <Card className="w-full max-w-md border-border">
                <CardHeader>
                    <CardTitle>Welcome to IronPulse</CardTitle>
                    <CardDescription>Let's personalize your experience.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="height">Height (cm)</Label>
                            <Input
                                id="height"
                                type="number"
                                placeholder="180"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="weight">Weight (kg)</Label>
                            <Input
                                id="weight"
                                type="number"
                                placeholder="75"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="experience">Experience Level</Label>
                            <Select value={experience} onValueChange={setExperience} required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select level" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="beginner">Beginner (0-1 years)</SelectItem>
                                    <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
                                    <SelectItem value="advanced">Advanced (3+ years)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Button type="submit" className="w-full mt-4" disabled={loading}>
                            {loading ? "Saving..." : "Start Journey"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
