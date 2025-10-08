import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel.d.ts";
import { useUser } from "@/hooks/use-auth.ts";
import { SignInButton } from "@/components/ui/signin.tsx";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  Calendar,
  Users,
  FileText,
  Eye,
  Trash2,
  Home,
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  Stethoscope,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import DoctorsManagement from "./AdminDashboard/_components/DoctorsManagement.tsx";

type Booking = {
  _id: Id<"bookings">;
  _creationTime: number;
  patientName: string;
  patientEmail?: string;
  patientPhone: string;
  patientAge?: number;
  patientGender?: "male" | "female" | "other";
  address: string;
  services: Array<string>;
  bookingType: "home_collection" | "lab_visit";
  preferredDate: string;
  preferredTime: string;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
  notes?: string;
  assignedCollector?: string;
  totalAmount?: number;
  paymentStatus?: "pending" | "paid" | "partial";
};

export default function AdminDashboard() {
  const { isAuthenticated, isLoading: authLoading } = useUser();
  const bookings = useQuery(api.bookings.getBookings, isAuthenticated ? {} : "skip");
  const updateStatus = useMutation(api.bookings.updateBookingStatus);
  const deleteBooking = useMutation(api.bookings.deleteBooking);

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deletingId, setDeletingId] = useState<Id<"bookings"> | null>(null);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Admin Dashboard</CardTitle>
            <CardDescription>
              Sign in to access the Urban Diagnostics admin panel
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <SignInButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setDialogOpen(true);
  };

  const handleStatusUpdate = async (bookingId: Id<"bookings">, newStatus: Booking["status"]) => {
    setUpdatingStatus(true);
    try {
      await updateStatus({ bookingId, status: newStatus });
      toast.success("Booking status updated successfully");
      if (selectedBooking && selectedBooking._id === bookingId) {
        setSelectedBooking({ ...selectedBooking, status: newStatus });
      }
    } catch (error) {
      toast.error("Failed to update booking status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async (bookingId: Id<"bookings">) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    
    setDeletingId(bookingId);
    try {
      await deleteBooking({ bookingId });
      toast.success("Booking deleted successfully");
      setDialogOpen(false);
    } catch (error) {
      toast.error("Failed to delete booking");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredBookings = bookings?.filter(
    (booking) => statusFilter === "all" || booking.status === statusFilter
  );

  const stats = {
    total: bookings?.length || 0,
    pending: bookings?.filter((b) => b.status === "pending").length || 0,
    inProgress: bookings?.filter((b) => b.status === "in_progress").length || 0,
    completed: bookings?.filter((b) => b.status === "completed").length || 0,
  };

  const getStatusBadge = (status: Booking["status"]) => {
    const variants: Record<Booking["status"], { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      pending: { label: "Pending", variant: "secondary" },
      confirmed: { label: "Confirmed", variant: "default" },
      in_progress: { label: "In Progress", variant: "outline" },
      completed: { label: "Completed", variant: "default" },
      cancelled: { label: "Cancelled", variant: "destructive" },
    };
    const { label, variant } = variants[status];
    return <Badge variant={variant}>{label}</Badge>;
  };

  const getStatusIcon = (status: Booking["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "confirmed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "in_progress":
        return <AlertCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage bookings and appointments for Urban Diagnostics
            </p>
          </div>
          <SignInButton />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="bookings" className="space-y-8">
          <TabsList>
            <TabsTrigger value="bookings">
              <Calendar className="w-4 h-4 mr-2" />
              Bookings
            </TabsTrigger>
            <TabsTrigger value="doctors">
              <Stethoscope className="w-4 h-4 mr-2" />
              Doctors
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <FileText className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pending}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.inProgress}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completed}</div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>View and manage patient bookings</CardDescription>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {!bookings ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : filteredBookings && filteredBookings.length > 0 ? (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Services</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBookings.map((booking) => (
                      <TableRow key={booking._id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{booking.patientName}</div>
                            <div className="text-sm text-muted-foreground">
                              {booking.patientPhone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {booking.bookingType === "home_collection" ? (
                              <>
                                <Home className="w-4 h-4" />
                                <span className="text-sm">Home</span>
                              </>
                            ) : (
                              <>
                                <Building2 className="w-4 h-4" />
                                <span className="text-sm">Lab</span>
                              </>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm">{booking.preferredDate}</div>
                            <div className="text-xs text-muted-foreground">
                              {booking.preferredTime}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <div className="text-sm">{booking.services.length} service(s)</div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewBooking(booking)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(booking._id)}
                              disabled={deletingId === booking._id}
                            >
                              {deletingId === booking._id ? (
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
                    <Calendar />
                  </EmptyStateIcon>
                  <EmptyStateTitle>No bookings found</EmptyStateTitle>
                  <EmptyStateDescription>
                    {statusFilter === "all"
                      ? "No bookings have been created yet"
                      : `No ${statusFilter} bookings found`}
                  </EmptyStateDescription>
                </EmptyStateContent>
              </EmptyState>
            )}
          </CardContent>
        </Card>
        </TabsContent>

          <TabsContent value="doctors" className="space-y-8">
            <DoctorsManagement />
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Details Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>
              View and manage booking information
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Patient Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Patient Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedBooking.patientName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedBooking.patientPhone}</p>
                  </div>
                  {selectedBooking.patientEmail && (
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{selectedBooking.patientEmail}</p>
                    </div>
                  )}
                  {selectedBooking.patientAge && (
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium">{selectedBooking.patientAge} years</p>
                    </div>
                  )}
                  {selectedBooking.patientGender && (
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium capitalize">{selectedBooking.patientGender}</p>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{selectedBooking.address}</p>
                </div>
              </div>

              {/* Booking Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Booking Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-medium flex items-center gap-2">
                      {selectedBooking.bookingType === "home_collection" ? (
                        <>
                          <Home className="w-4 h-4" />
                          Home Collection
                        </>
                      ) : (
                        <>
                          <Building2 className="w-4 h-4" />
                          Lab Visit
                        </>
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">{selectedBooking.preferredDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">{selectedBooking.preferredTime}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Booked On</p>
                    <p className="font-medium">
                      {format(new Date(selectedBooking._creationTime), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Services Requested</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedBooking.services.map((service, index) => (
                    <Badge key={index} variant="secondary">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {selectedBooking.notes && (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold">Additional Notes</h3>
                  <p className="text-sm text-muted-foreground">{selectedBooking.notes}</p>
                </div>
              )}

              {/* Status Update */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Update Status</h3>
                <div className="flex items-center gap-4">
                  <Select
                    value={selectedBooking.status}
                    onValueChange={(value) =>
                      handleStatusUpdate(selectedBooking._id, value as Booking["status"])
                    }
                    disabled={updatingStatus}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-between pt-4 border-t">
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(selectedBooking._id)}
                  disabled={deletingId === selectedBooking._id}
                >
                  {deletingId === selectedBooking._id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4 mr-2" />
                  )}
                  Delete Booking
                </Button>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}