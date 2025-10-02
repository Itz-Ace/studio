"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Class } from "@/lib/mock-data";
import { MoreHorizontal, PlusCircle, Trash2, Edit, Upload } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

type ClassWithStudentCount = Class & { studentCount: number };

export default function ClassManagementClient({ initialClasses }: { initialClasses: ClassWithStudentCount[] }) {
  const [classes, setClasses] = useState(initialClasses);
  const { toast } = useToast();

  const handleAction = (message: string) => {
    toast({
      title: "Action Simulated",
      description: message,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Class
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Class</DialogTitle>
              <DialogDescription>
                Fill in the details for your new class.
              </DialogDescription>
            </DialogHeader>
            {/* Form can be added here */}
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button onClick={() => handleAction("New class created.")}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Class Name</TableHead>
              <TableHead>Class Code</TableHead>
              <TableHead>Enrolled Students</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {classes.map((cls) => (
              <TableRow key={cls.id}>
                <TableCell className="font-medium">{cls.class_name}</TableCell>
                <TableCell>{cls.class_code}</TableCell>
                <TableCell>{cls.studentCount}</TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DialogTrigger asChild>
                           <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                           </DropdownMenuItem>
                        </DialogTrigger>
                        <DropdownMenuItem>
                            <Upload className="mr-2 h-4 w-4" /> Upload Roster
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500" onClick={() => handleAction(`Class ${cls.class_code} deleted.`)}>
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                     <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Class: {cls.class_name}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="class-name" className="text-right">Name</Label>
                                <Input id="class-name" defaultValue={cls.class_name} className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="class-code" className="text-right">Code</Label>
                                <Input id="class-code" defaultValue={cls.class_code} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="geo-lat" className="text-right">Latitude</Label>
                                <Input id="geo-lat" defaultValue={cls.geofence_lat} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="geo-lon" className="text-right">Longitude</Label>
                                <Input id="geo-lon" defaultValue={cls.geofence_lon} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="geo-radius" className="text-right">Radius (m)</Label>
                                <Input id="geo-radius" defaultValue={cls.geofence_radius_meters} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button onClick={() => handleAction(`Class ${cls.class_code} updated.`)}>Save Changes</Button>
                        </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
