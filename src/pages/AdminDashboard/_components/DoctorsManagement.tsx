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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Clock,
  Calendar,
  Phone,
  Mail,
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
  availableDays: string[];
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
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleOpenDialog = (doctor?: Doctor) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setFormData({
        name: doctor.name,
        specialization: doctor.specialization,
        qualification: doctor.qualification || "",
        phone: doctor.phone || "",
        email: doctor.email || "",
        chamberNumber: String(doctor.chamberNumber) as "1" | "2" | "3" | "4",
        availableDays: doctor.availableDays,
        startTime: doctor.startTime,
        endTime: doctor.endTime,
      });
    } else {
      resetForm();
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setTimeout(resetForm, 200);
  };

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.specialization || formData.availableDays.length === 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingDoctor) {
        await updateDoctor({
          id: editingDoctor._id,
          name: formData.name,
          specialization: formData.specialization,
          qualification: formData.qualification || undefined,
          phone: formData.phone || undefined,
          email: formData.email || undefined,
          chamberNumber: Number(formData.chamberNumber) as 1 | 2 | 3 | 4,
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
          chamberNumber: Number(formData.chamberNumber) as 1 | 2 | 3 | 4,
          availableDays: formData.availableDays,
          startTime: formData.startTime,
          endTime: formData.endTime,
        });
        toast.success("Doctor added successfully");
      }
      handleCloseDialog();
    } catch (error) {
      toast.error("Failed to save doctor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: Id<"doctors">) => {
    if (!confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await deleteDoctor({ id });
      toast.success("Doctor deleted successfully");
    } catch (error) {
      toast.error("Failed to delete doctor");
    }
  };

  const getChamberColor = (chamberNum: number) => {
    const colors = {
      1: "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
      2: "bg-green-500/10 text-green-700 border-green-200 dark:text-green-400",
      3: "bg-purple-500/10 text-purple-700 border-purple-200 dark:text-purple-400",
      4: "bg-orange-500/10 text-orange-700 border-orange-200 dark:text-orange-400",
    };
    return colors[chamberNum as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Doctors Management</h2>
          <p className="text-muted-foreground">Manage doctors assigned to chambers</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Doctor
        </Button>
      </div>

      {/* Chambers Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((chamberNum) => {
          const chamberDoctors = doctors?.filter((d) => d.chamberNumber === chamberNum && d.isActive) || [];
          return (
            <Card key={chamberNum} className={getChamberColor(chamberNum)}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  <CardTitle className="text-lg">Chamber {chamberNum}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{chamberDoctors.length}</p>
                <p className="text-xs opacity-80">
                  {chamberDoctors.length === 1 ? "doctor" : "doctors"}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Doctors Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Doctors</CardTitle>
          <CardDescription>View and manage all doctors in the system</CardDescription>
        </CardHeader>
        <CardContent>
          {doctors === undefined ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Building2 className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium mb-2">No doctors added yet</p>
              <p className="text-sm">Add your first doctor to get started</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Chamber</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctors.map((doctor) => (
                  <TableRow key={doctor._id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                        {doctor.qualification && (
                          <p className="text-xs text-muted-foreground">{doctor.qualification}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getChamberColor(doctor.chamberNumber)}>
                        Chamber {doctor.chamberNumber}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm space-y-1">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          <span>{doctor.startTime} - {doctor.endTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          <span className="text-xs text-muted-foreground">
                            {doctor.availableDays.length} days
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm space-y-1">
                        {doctor.phone && (
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3" />
                            <span>{doctor.phone}</span>
                          </div>
                        )}
                        {doctor.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            <span className="text-xs">{doctor.email}</span>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {doctor.isActive ? (
                        <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-200">
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-gray-500/10 text-gray-700 border-gray-200">
                          Inactive
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleOpenDialog(doctor)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleDelete(doctor._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Doctor Dialog */}
      <Dialog open={dialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingDoctor ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
            <DialogDescription>
              {editingDoctor ? "Update doctor information" : "Add a new doctor to the system"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Dr. John Doe"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization *</Label>
                <Input
                  id="specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  placeholder="Cardiologist"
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
                  placeholder="1234567890"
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

            <div className="space-y-2">
              <Label htmlFor="chamber">Chamber Number *</Label>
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Available Days *</Label>
              <div className="grid grid-cols-2 gap-3">
                {DAYS.map((day) => (
                  <div key={day} className="flex items-center space-x-2">
                    <Checkbox
                      id={day}
                      checked={formData.availableDays.includes(day)}
                      onCheckedChange={() => handleDayToggle(day)}
                    />
                    <label htmlFor={day} className="text-sm cursor-pointer">
                      {day}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseDialog} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : editingDoctor ? "Update Doctor" : "Add Doctor"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
