import { useEffect, useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useUser } from "@/hooks/use-auth";
import { SignInButton } from "@/components/ui/signin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  EmptyState,
  EmptyStateContent,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateDescription,
} from "@/components/ui/empty-state";
import {
  Stethoscope,
  Calendar,
  Clock,
  Home,
  Building,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Eye,
  Trash2,
  ClipboardList,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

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
  createdBy?: Id<"users">;
};

export default function AdminDashboard() {
  const { isAuthenticated, isLoading: authLoading } = useUser();
  const currentUser = useQuery(api.users.getCurrentUser);
  const createOrUpdateUser = useMutation(api.users.createOrUpdateUser);
  const bookings = useQuery(api.bookings.getAllBookings);
  const stats = useQuery(api.bookings.getBookingStats);
  const updateStatus = useMutation(api.bookings.updateBookingStatus);
  const deleteBooking = useMutation(api.bookings.deleteBooking);

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    if (isAuthenticated && !currentUser) {
      createOrUpdateUser();
    }
  }, [isAuthenticated, currentUser, createOrUpdateUser]);

  if (authLoading || (isAuthenticated && !currentUser)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Stethoscope className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Admin Dashboard</CardTitle>
            <p className="text-muted-foreground">
              Sign in to access the Urban Diagnostics admin panel
            </p>
          </CardHeader>
          <CardContent className="flex justify-center">
            <SignInButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (currentUser?.role !== "admin" && currentUser?.role !== "staff") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <XCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
            <CardTitle>Access Denied</CardTitle>
            <p className="text-muted-foreground">
              You don't have permission to access the admin dashboard.
            </p>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button onClick={() => (window.location.href = "/")}>
              Go to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusBadge = (status: Booking["status"]) => {
    const variants: Record<
      Booking["status"],
      { variant: "default" | "secondary" | "destructive" | "outline"; icon: typeof CheckCircle }
    > = {
      pending: { variant: "secondary", icon: Clock },
      confirmed: { variant: "default", icon: CheckCircle },
      in_progress: { variant: "default", icon: Loader2 },
      completed: { variant: "outline", icon: CheckCircle },
      cancelled: { variant: "destructive", icon: XCircle },
    };

    const { variant, icon: Icon } = variants[status];

    return (
      <Badge variant={variant} className="flex items-center gap-1 w-fit">
        <Icon className="w-3 h-3" />
        {status.replace("_", " ")}
      </Badge>
    );
  };

  const handleStatusChange = async (bookingId: Id<"bookings">, newStatus: Booking["status"]) => {
    try {
      await updateStatus({ bookingId, status: newStatus });
      toast.success("Booking status updated successfully");
    } catch (error) {
      toast.error("Failed to update booking status");
    }
  };

  const handleDeleteBooking = async (bookingId: Id<"bookings">) => {
    if (!confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    try {
      await deleteBooking({ bookingId });
      toast.success("Booking deleted successfully");
      setSelectedBooking(null);
    } catch (error) {
      toast.error("Failed to delete booking");
    }
  };

  const filteredBookings = bookings?.filter((booking) => {
    if (statusFilter === "all") return true;
    return booking.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Urban Diagnostics</h1>
              <p className="text-xs text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{currentUser?.name}</p>
              <Badge variant="secondary" className="text-xs">
                {currentUser?.role}
              </Badge>
            </div>
            <SignInButton />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Bookings
              </CardTitle>
              <ClipboardList className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {stats ? (
                <div className="text-2xl font-bold">{stats.total}</div>
              ) : (
                <Skeleton className="h-8 w-16" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending
              </CardTitle>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {stats ? (
                <div className="text-2xl font-bold">{stats.pending}</div>
              ) : (
                <Skeleton className="h-8 w-16" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Progress
              </CardTitle>
              <Loader2 className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {stats ? (
                <div className="text-2xl font-bold">{stats.inProgress}</div>
              ) : (
                <Skeleton className="h-8 w-16" />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
              <CheckCircle className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {stats ? (
                <div className="text-2xl font-bold">{stats.completed}</div>
              ) : (
                <Skeleton className="h-8 w-16" />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Bookings Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle>All Bookings</CardTitle>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Bookings</SelectItem>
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
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Services</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBookings.map((booking) => (
                      <TableRow key={booking._id}>
                        <TableCell className="font-medium">
                          <div>
                            <p>{booking.patientName}</p>
                            {booking.patientAge && (
                              <p className="text-xs text-muted-foreground">
                                {booking.patientAge} years
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {booking.patientPhone}
                            </p>
                            {booking.patientEmail && (
                              <p className="text-xs text-muted-foreground">
                                {booking.patientEmail}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              booking.bookingType === "home_collection"
                                ? "default"
                                : "secondary"
                            }
                            className="flex items-center gap-1 w-fit"
                          >
                            {booking.bookingType === "home_collection" ? (
                              <Home className="w-3 h-3" />
                            ) : (
                              <Building className="w-3 h-3" />
                            )}
                            {booking.bookingType === "home_collection"
                              ? "Home"
                              : "Lab"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {booking.preferredDate}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {booking.preferredTime}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs">
                            {booking.services.slice(0, 2).join(", ")}
                            {booking.services.length > 2 && (
                              <span className="text-muted-foreground">
                                {" "}
                                +{booking.services.length - 2} more
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedBooking(booking)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Booking Details</DialogTitle>
                                <DialogDescription>
                                  Booking ID: {booking._id}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-6">
                                {/* Patient Information */}
                                <div>
                                  <h3 className="font-semibold mb-3">
                                    Patient Information
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <p className="text-muted-foreground">Name</p>
                                      <p className="font-medium">{booking.patientName}</p>
                                    </div>
                                    {booking.patientAge && (
                                      <div>
                                        <p className="text-muted-foreground">Age</p>
                                        <p className="font-medium">
                                          {booking.patientAge} years
                                        </p>
                                      </div>
                                    )}
                                    {booking.patientGender && (
                                      <div>
                                        <p className="text-muted-foreground">Gender</p>
                                        <p className="font-medium capitalize">
                                          {booking.patientGender}
                                        </p>
                                      </div>
                                    )}
                                    <div>
                                      <p className="text-muted-foreground">Phone</p>
                                      <p className="font-medium">{booking.patientPhone}</p>
                                    </div>
                                    {booking.patientEmail && (
                                      <div className="col-span-2">
                                        <p className="text-muted-foreground">Email</p>
                                        <p className="font-medium">
                                          {booking.patientEmail}
                                        </p>
                                      </div>
                                    )}
                                    <div className="col-span-2">
                                      <p className="text-muted-foreground">Address</p>
                                      <p className="font-medium">{booking.address}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Booking Information */}
                                <div>
                                  <h3 className="font-semibold mb-3">
                                    Booking Information
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <p className="text-muted-foreground">Type</p>
                                      <Badge
                                        variant={
                                          booking.bookingType === "home_collection"
                                            ? "default"
                                            : "secondary"
                                        }
                                        className="mt-1"
                                      >
                                        {booking.bookingType === "home_collection"
                                          ? "Home Collection"
                                          : "Lab Visit"}
                                      </Badge>
                                    </div>
                                    <div>
                                      <p className="text-muted-foreground">Status</p>
                                      <div className="mt-1">{getStatusBadge(booking.status)}</div>
                                    </div>
                                    <div>
                                      <p className="text-muted-foreground">Preferred Date</p>
                                      <p className="font-medium">
                                        {booking.preferredDate}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-muted-foreground">Preferred Time</p>
                                      <p className="font-medium">
                                        {booking.preferredTime}
                                      </p>
                                    </div>
                                    {booking.assignedCollector && (
                                      <div className="col-span-2">
                                        <p className="text-muted-foreground">
                                          Assigned Collector
                                        </p>
                                        <p className="font-medium">
                                          {booking.assignedCollector}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Services */}
                                <div>
                                  <h3 className="font-semibold mb-3">Services</h3>
                                  <div className="flex flex-wrap gap-2">
                                    {booking.services.map((service, index) => (
                                      <Badge key={index} variant="outline">
                                        {service}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {/* Notes */}
                                {booking.notes && (
                                  <div>
                                    <h3 className="font-semibold mb-3">Notes</h3>
                                    <p className="text-sm text-muted-foreground">
                                      {booking.notes}
                                    </p>
                                  </div>
                                )}

                                {/* Actions */}
                                <div>
                                  <h3 className="font-semibold mb-3">Update Status</h3>
                                  <Select
                                    value={booking.status}
                                    onValueChange={(value) =>
                                      handleStatusChange(
                                        booking._id,
                                        value as Booking["status"]
                                      )
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="confirmed">Confirmed</SelectItem>
                                      <SelectItem value="in_progress">
                                        In Progress
                                      </SelectItem>
                                      <SelectItem value="completed">Completed</SelectItem>
                                      <SelectItem value="cancelled">Cancelled</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                {/* Delete Button */}
                                {currentUser?.role === "admin" && (
                                  <div className="pt-4 border-t">
                                    <Button
                                      variant="destructive"
                                      onClick={() => handleDeleteBooking(booking._id)}
                                      className="w-full"
                                    >
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete Booking
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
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
                    <ClipboardList />
                  </EmptyStateIcon>
                  <EmptyStateTitle>No bookings found</EmptyStateTitle>
                  <EmptyStateDescription>
                    {statusFilter === "all"
                      ? "No bookings have been created yet."
                      : `No ${statusFilter} bookings found.`}
                  </EmptyStateDescription>
                </EmptyStateContent>
              </EmptyState>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
