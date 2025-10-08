import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, EmptyStateContent, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import {
  Stethoscope,
  Plus,
  Pencil,
  Trash2,
  Building2,
  Calendar,
  Clock,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

type Doctor = {
  _id: Id<"doctors">;
  name: string;
  specialization: string;
  qualification?: string;
  phone?: string;
  email?: string;
  chamberNumber: 1 | 2 | 3 | 4;
  availableDays: Array<string>;
  startTime: string;
  endTime: string;
  isActive: boolean;
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function DoctorsManagement() {
  const doctors = useQuery(api.doctors.getAllDoctors);
  const createDoctor = useMutation(api.doctors.createDoctor);
  const updateDoctor = useMutation(api.doctors.updateDoctor);
  const deleteDoctor = useMutation(api.doctors.deleteDoctor);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<Id<"doctors"> | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    qualification: "",
    phone: "",
    email: "",
    chamberNumber: "1" as "1" | "2" | "3" | "4",
    availableDays: [] as string[],
    startTime: "08:00",
    endTime: "20:00",
  });

  const resetForm = () => {
    setFormData({
      name: "",
      specialization: "",
      qualification: "",
      phone: "",
      email: "",
      chamberNumber: "1",
      availableDays: [],
      startTime: "08:00",
      endTime: "20:00",
    });
    setEditingDoctor(null);
  };

  const handleAdd = () => {
    resetForm();
    setDialogOpen(true);
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      qualification: doctor.qualification || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      chamberNumber: doctor.chamberNumber.toString() as "1" | "2" | "3" | "4",
      availableDays: doctor.availableDays,
      startTime: doctor.startTime,
      endTime: doctor.endTime,
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.specialization || formData.availableDays.length === 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      if (editingDoctor) {
        await updateDoctor({
          id: editingDoctor._id,
          name: formData.name,
          specialization: formData.specialization,
          qualification: formData.qualification || undefined,
          phone: formData.phone || undefined,
          email: formData.email || undefined,
          chamberNumber: parseInt(formData.chamberNumber) as 1 | 2 | 3 | 4,
          availableDays: formData.availableDays,
          startTime: formData.startTime,
          endTime: formData.endTime,
        });
        toast.success("Doctor updated successfully");
      } else {
        await createDoctor({
          name: formData.name,
          specialization: formData.specialization,
          qualification: formData.qualification || undefined,
          phone: formData.phone || undefined,
          email: formData.email || undefined,
          chamberNumber: parseInt(formData.chamberNumber) as 1 | 2 | 3 | 4,
          availableDays: formData.availableDays,
          startTime: formData.startTime,
          endTime: formData.endTime,
        });
        toast.success("Doctor added successfully");
      }
      setDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error(editingDoctor ? "Failed to update doctor" : "Failed to add doctor");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (doctorId: Id<"doctors">) => {
    if (!confirm("Are you sure you want to delete this doctor?")) return;
    
    setDeletingId(doctorId);
    try {
      await deleteDoctor({ id: doctorId });
      toast.success("Doctor deleted successfully");
    } catch (error) {
      toast.error("Failed to delete doctor");
    } finally {
      setDeletingId(null);
    }
  };

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  };

  const stats = {
    total: doctors?.length || 0,
    chamber1: doctors?.filter((d) => d.chamberNumber === 1).length || 0,
    chamber2: doctors?.filter((d) => d.chamberNumber === 2).length || 0,
    chamber3: doctors?.filter((d) => d.chamberNumber === 3).length || 0,
    chamber4: doctors?.filter((d) => d.chamberNumber === 4).length || 0,
  };

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
            <Stethoscope className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        
        {[1, 2, 3, 4].map((num) => (
          <Card key={num}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Chamber {num}</CardTitle>
              <Building2 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats[`chamber${num}` as keyof typeof stats]}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Doctors Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Doctors Directory</CardTitle>
              <CardDescription>Manage doctors and their chamber assignments</CardDescription>
            </div>
            <Button onClick={handleAdd}>
              <Plus className="w-4 h-4 mr-2" />
              Add Doctor
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!doctors ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : doctors.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Chamber</TableHead>
                    <TableHead>Specialization</TableHead>
                    <TableHead>Available Days</TableHead>
                    <TableHead>Timings</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doctors.map((doctor) => (
                    <TableRow key={doctor._id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{doctor.name}</div>
                          {doctor.qualification && (
                            <div className="text-sm text-muted-foreground">
                              {doctor.qualification}
                            </div>
                          )}
                          {doctor.phone && (
                            <div className="text-xs text-muted-foreground">
                              {doctor.phone}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          <span className="font-medium">Chamber {doctor.chamberNumber}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{doctor.specialization}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {doctor.availableDays.map((day) => (
                            <Badge key={day} variant="outline" className="text-xs">
                              {day.substring(0, 3)}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {doctor.startTime} - {doctor.endTime}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={doctor.isActive ? "default" : "secondary"}>
                          {doctor.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(doctor)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(doctor._id)}
                            disabled={deletingId === doctor._id}
                          >
                            {deletingId === doctor._id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <EmptyState>
              <EmptyStateContent>
                <EmptyStateIcon>
                  <Stethoscope />
                </EmptyStateIcon>
                <EmptyStateTitle>No doctors found</EmptyStateTitle>
                <EmptyStateDescription>
                  Add your first doctor to get started
                </EmptyStateDescription>
              </EmptyStateContent>
            </EmptyState>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDoctor ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
            <DialogDescription>
              {editingDoctor ? "Update doctor information" : "Add a new doctor to your diagnostic center"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Doctor Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Dr. John Doe"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialization">
                    Specialization <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="specialization"
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    placeholder="Cardiologist"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="qualification">Qualification</Label>
                <Input
                  id="qualification"
                  value={formData.qualification}
                  onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                  placeholder="MBBS, MD"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="9876543210"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="doctor@example.com"
                  />
                </div>
              </div>
            </div>

            {/* Chamber Assignment */}
            <div className="space-y-2">
              <Label htmlFor="chamber">
                Chamber Number <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.chamberNumber}
                onValueChange={(value) => setFormData({ ...formData, chamberNumber: value as "1" | "2" | "3" | "4" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Chamber 1</SelectItem>
                  <SelectItem value="2">Chamber 2</SelectItem>
                  <SelectItem value="3">Chamber 3</SelectItem>
                  <SelectItem value="4">Chamber 4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Available Days */}
            <div className="space-y-2">
              <Label>
                Available Days <span className="text-destructive">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {DAYS.map((day) => (
                  <div key={day} className="flex items-center space-x-2">
                    <Checkbox
                      id={day}
                      checked={formData.availableDays.includes(day)}
                      onCheckedChange={() => handleDayToggle(day)}
                    />
                    <Label htmlFor={day} className="font-normal cursor-pointer">
                      {day}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Timings */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">
                  Start Time <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">
                  End Time <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  required
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {editingDoctor ? "Updating..." : "Adding..."}
                  </>
                ) : (
                  <>{editingDoctor ? "Update Doctor" : "Add Doctor"}</>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
