"use client";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users } from "lucide-react";
import type { Class } from "@/lib/mock-data";
import { Skeleton } from "@/components/ui/skeleton";
import { getEnrolledStudents } from "@/lib/mock-data";

export default function DashboardClient({ classes, loading }: { classes: Class[], loading: boolean }) {

  if (loading) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/4" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                    <CardFooter>
                        <Skeleton className="h-10 w-full" />
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
  }

  if (classes.length === 0) {
    return <p>You haven't created any classes yet.</p>
  }

  return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => {
          const studentCount = getEnrolledStudents(cls.id).length;
          return (
            <Card key={cls.id}>
              <CardHeader>
                <CardTitle>{cls.class_name}</CardTitle>
                <CardDescription>{cls.class_code}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{studentCount} Students Enrolled</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="secondary" className="w-full">
                  <Link href={`/instructor/classes/${cls.id}`}>
                    View Live Attendance <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
  );
}
