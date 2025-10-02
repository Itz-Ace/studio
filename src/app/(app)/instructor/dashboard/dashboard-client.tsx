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
import { useUser } from "@/firebase/auth/use-user";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection, query, where } from "firebase/firestore";
import { useMemoFirebase, useFirestore } from "@/firebase/provider";
import type { Class } from "@/lib/mock-data";
import { Skeleton } from "@/components/ui/skeleton";


export default function DashboardClient() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  const classesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, "classes"), where("instructor_id", "==", user.uid));
  }, [firestore, user]);

  const { data: instructorClasses, loading: classesLoading } = useCollection<Class>(classesQuery);

  if (userLoading || classesLoading) {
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

  if (instructorClasses.length === 0) {
    return <p>You haven't created any classes yet.</p>
  }

  return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {instructorClasses.map((cls) => {
          // Note: studentCount is not available directly from the class document.
          // This would require another query. For now, we'll omit it.
          // const studentCount = getEnrolledStudents(cls.id).length;
          return (
            <Card key={cls.id}>
              <CardHeader>
                <CardTitle>{cls.class_name}</CardTitle>
                <CardDescription>{cls.class_code}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-muted-foreground">
                  <Users className="h-4 w-4 mr-2" />
                  {/* In a real app, you'd fetch enrollment count */}
                  <span>- Students Enrolled</span>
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
