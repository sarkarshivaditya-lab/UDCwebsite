import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { useAuth } from "@/hooks/use-auth.ts";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Home,
  MapPin,
  Phone,
  Eye,
  Trash2,
  Clock,
  Stethoscope,
  ClipboardList,
  Building2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldAlert,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";
import { EmptyState, EmptyStateContent, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state.tsx";
import { format } from "date-fns";
import DoctorsManagement from "./AdminDashboard/_components/DoctorsManagement.tsx";
import type { Id } from "@/convex/_generated/dataModel.d.ts";

type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

type Booking = {
  _id: Id<"bookings">;
  _creationTime: number;
  patientName: string;
  patientEmail?: string;
  patientPhone: string;
  patientAge?: number;
  patientGender?: "male" | "female" | "other";
  address: string;
  services: string[];
  bookingType: "home_collection" | "lab_visit";
  preferredDate: string;
  preferredTime: string;
  status: BookingStatus;
  notes?: string;
  assignedCollector?: string;
  totalAmount?: number;
  paymentStatus?: "pending" | "paid" | "partial";
  createdBy?: Id<"users">;
};

function AdminDashboardContent() {
  const { user } = useAuth();
  const bookings = useQuery(api.bookings.getBookings);
  const updateBookingStatus = useMutation(api.bookings.updateBookingStatus);
  const deleteBooking = useMutation(api.bookings.deleteBooking);

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
  };

  const handleStatusUpdate = async (bookingId: Id<"bookings">, newStatus: BookingStatus) => {
    try {
      await updateBookingStatus({ bookingId, status: newStatus });
    } catch (error) {
      console.error("Failed to update booking status", error);
    }
  };

  const handleDelete = async (bookingId: Id<"bookings">) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    
    try {
      await deleteBooking({ bookingId });
      setSelectedBooking(null);
    } catch (error) {
      console.error("Failed to delete booking", error);
    }
  };

  const filteredBookings = bookings?.filter((booking) => {
    if (statusFilter === "all") return true;
    return booking.status === statusFilter;
  }) ?? [];

  const stats = {
    total: bookings?.length || 0,
    pending: bookings?.filter((b) => b.status === "pending").length || 0,
    inProgress: bookings?.filter((b) => b.status === "in_progress").length || 0,
    completed: bookings?.filter((b) => b.status === "completed").length || 0,
  };

  const getStatusBadge = (status: BookingStatus) => {
    const variants: Record<BookingStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      pending: { label: "Pending", variant: "secondary" },
      confirmed: { label: "Confirmed", variant: "default" },
      in_progress: { label: "In Progress", variant: "outline" },
      completed: { label: "Completed", variant: "default" },
      cancelled: { label: "Cancelled", variant: "destructive" },
    };
    const { label, variant } = variants[status];
    return <Badge variant={variant}>{label}</Badge>;
  };

  // Check if user email matches admin email
  const isAdmin = user?.profile.email === "urbandiagnostic7@gmail.com";

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <div className="flex items-center gap-2 text-destructive mb-2">
              <ShieldAlert className="w-6 h-6" />
              <CardTitle>Access Denied</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              You do not have permission to access the admin dashboard. Only authorized administrators can access this page.
            </p>
            <p className="text-sm text-muted-foreground">
              Current user: <span className="font-medium">{user?.profile.email || "Not logged in"}</span>
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => window.location.href = "/"}>
                Return to Home
              </Button>
              <SignInButton />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Admin Dashboard | Urban Diagnostics</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage bookings and appointments for Urban Diagnostics
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Logged in as: {user?.profile.email}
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
              <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as BookingStatus | "all")}>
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
                            >
                              <Trash2 className="w-4 h-4" />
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
      <Dialog open={selectedBooking !== null} onOpenChange={() => setSelectedBooking(null)}>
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
                      handleStatusUpdate(selectedBooking._id, value as BookingStatus)
                    }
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
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Booking
                </Button>
                <Button variant="outline" onClick={() => setSelectedBooking(null)}>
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

export default function AdminDashboard() {
  return (
    <>
      <Unauthenticated>
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Admin Login Required</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Please sign in with your admin account to access the dashboard.
              </p>
              <p className="text-sm text-muted-foreground">
                Only <span className="font-medium">urbandiagnostic7@gmail.com</span> has access to this admin panel.
              </p>
              <div className="flex gap-2">
                <SignInButton />
                <Button variant="outline" onClick={() => window.location.href = "/"}>
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Unauthenticated>
      
      <AuthLoading>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="h-4 w-48 mx-auto" />
            <p className="text-sm text-muted-foreground">Checking authentication...</p>
          </div>
        </div>
      </AuthLoading>
      
      <Authenticated>
        <AdminDashboardContent />
      </Authenticated>
    </>
  );
}