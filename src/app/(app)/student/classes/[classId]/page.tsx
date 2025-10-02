"use client";

import { use } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { classes, getInstructorName } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Clock, MapPin, User, Camera } from "lucide-react";

export default function StudentCheckInPage({ params }: { params: Promise<{ classId: string }> }) {
  const { toast } = useToast();
  const { classId } = use(params);
  const aClass = classes.find(c => c.id === classId);

  if (!aClass) {
    notFound();
  }

  const handleCheckIn = () => {
    // Simulate check-in logic
    const methods = ['Face', 'GPS'];
    const method = methods[Math.floor(Math.random() * methods.length)];
    
    toast({
      title: "Check-in Successful!",
      description: `You've been marked as present for ${aClass.class_name} via ${method} verification.`,
    });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">{aClass.class_name}</h1>
        <p className="text-muted-foreground">{aClass.class_code}</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Class Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
           <div className="flex items-center">
            <User className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Instructor: Dr. {getInstructorName(aClass.instructor_id)}</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Time: 10:00 AM - 11:30 AM</span>
          </div>
          {aClass.geofence_lat && (
             <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>Location: Geofence Active</span>
            </div>
          )}
        </CardContent>
      </Card>
      
       <Card className="text-center">
        <CardHeader>
          <CardTitle>Ready to Check In?</CardTitle>
          <CardDescription>
            Ensure you are within the designated class area and your face is visible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="lg" onClick={handleCheckIn}>
            <Camera className="mr-2 h-5 w-5" />
            Check In Now
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
