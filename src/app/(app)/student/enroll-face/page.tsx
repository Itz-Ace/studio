"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Camera, CheckCircle } from "lucide-react";

export default function FaceEnrollmentPage() {
  const { toast } = useToast();

  const handleEnroll = () => {
    toast({
      title: "Enrollment Successful",
      description: "Your facial data has been securely saved.",
      variant: "default",
    });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Facial Enrollment</h1>
        <p className="text-muted-foreground">
          Set up facial recognition for quick and secure check-ins.
        </p>
      </header>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle>Webcam View</CardTitle>
          <CardDescription>
            Position your face within the frame and ensure good lighting.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center text-muted-foreground space-y-2">
              <Camera className="h-16 w-16 mx-auto" />
              <p>Webcam feed placeholder</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button size="lg" onClick={handleEnroll}>
            <CheckCircle className="mr-2 h-5 w-5" />
            Capture and Save Face ID
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
