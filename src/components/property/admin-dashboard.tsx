"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Clock,
  Building2,
  MessageCircle,
  Users,
  Check,
  X,
  Loader2,
  Image as ImageIcon,
  Phone,
  Ban,
  Trash2,
  BadgeCheck,
  AlertCircle,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { User, Property, Enquiry, fetchAPI } from "./types";

export function AdminDashboard() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  const { data: pendingProperties, isLoading: pendingLoading } = useQuery({
    queryKey: ["admin-pending-properties"],
    queryFn: () => fetchAPI("/api/properties?status=PENDING"),
    enabled: session?.user?.role === "ADMIN",
  });

  const { data: allProperties, isLoading: allLoading } = useQuery({
    queryKey: ["admin-all-properties"],
    queryFn: () => fetchAPI("/api/properties?status=all"),
    enabled: session?.user?.role === "ADMIN",
  });

  const { data: enquiries, isLoading: enquiriesLoading } = useQuery({
    queryKey: ["admin-enquiries"],
    queryFn: () => fetchAPI("/api/enquiries"),
    enabled: session?.user?.role === "ADMIN",
  });

  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => fetchAPI("/api/users"),
    enabled: session?.user?.role === "ADMIN",
  });

  const updatePropertyStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      fetchAPI(`/api/properties/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      toast.success("Property status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-pending-properties"] });
      queryClient.invalidateQueries({ queryKey: ["admin-all-properties"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const updateEnquiryStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      fetchAPI(`/api/enquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      toast.success("Enquiry status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
    },
  });

  const toggleUserStatus = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      fetchAPI(`/api/users/${id}`, {
        method: "PUT",
        body: JSON.stringify({ active }),
      }),
    onSuccess: () => {
      toast.success("User status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const deleteProperty = useMutation({
    mutationFn: (id: string) =>
      fetchAPI(`/api/properties/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Property deleted");
      queryClient.invalidateQueries({ queryKey: ["admin"] });
    },
  });

  if (session?.user?.role !== "ADMIN") {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Admin access required</p>
      </div>
    );
  }

  const stats = [
    {
      label: "Pending Approvals",
      value: pendingProperties?.properties?.length || 0,
      icon: Clock,
      color: "text-yellow-500",
    },
    {
      label: "Total Properties",
      value: allProperties?.properties?.length || 0,
      icon: Building2,
      color: "text-emerald-500",
    },
    {
      label: "New Enquiries",
      value: enquiries?.enquiries?.filter((e: Enquiry) => e.status === "NEW").length || 0,
      icon: MessageCircle,
      color: "text-blue-500",
    },
    {
      label: "Total Users",
      value: users?.users?.length || 0,
      icon: Users,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="pending">
        <TabsList className="mb-6">
          <TabsTrigger value="pending" className="gap-2">
            <Clock className="w-4 h-4" />
            Pending Approvals
          </TabsTrigger>
          <TabsTrigger value="properties" className="gap-2">
            <Building2 className="w-4 h-4" />
            All Properties
          </TabsTrigger>
          <TabsTrigger value="enquiries" className="gap-2">
            <MessageCircle className="w-4 h-4" />
            Enquiries
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="w-4 h-4" />
            Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Properties Pending Approval</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
              ) : pendingProperties?.properties?.length === 0 ? (
                <div className="text-center py-8">
                  <BadgeCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No pending approvals</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingProperties?.properties?.map((property: Property) => (
                    <div
                      key={property.id}
                      className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg"
                    >
                      <div className="w-full md:w-40 h-28 bg-gray-100 rounded overflow-hidden shrink-0">
                        {property.images.length > 0 ? (
                          <img
                            src={property.images[0].imageUrl}
                            alt={property.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-gray-300" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{property.title}</h3>
                        <p className="text-sm text-gray-500">{property.location}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                          <span>{property.bhk} BHK</span>
                          <span>{property.areaSqft} sqft</span>
                          <span className="font-semibold text-emerald-600">
                            ₹{(property.price / 100000).toFixed(1)} Lac
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">
                          Seller: {property.seller?.name}
                        </p>
                      </div>
                      <div className="flex flex-wrap md:flex-col gap-2">
                        <Button variant="outline" size="sm" asChild className="gap-1">
                          <Link href={`/properties/${property.id}`}>
                            <Eye className="w-4 h-4" />
                            View details
                          </Link>
                        </Button>
                        <Button
                          className="bg-green-500 hover:bg-green-600"
                          size="sm"
                          onClick={() =>
                            updatePropertyStatus.mutate({
                              id: property.id,
                              status: "APPROVED",
                            })
                          }
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            updatePropertyStatus.mutate({
                              id: property.id,
                              status: "REJECTED",
                            })
                          }
                        >
                          <X className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="properties">
          <Card>
            <CardHeader>
              <CardTitle>All Properties</CardTitle>
            </CardHeader>
            <CardContent>
              {allLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
              ) : (
                <ScrollArea className="h-[500px]">
                  <table className="w-full">
                    <thead className="sticky top-0 bg-white">
                      <tr className="border-b">
                        <th className="text-left p-2">Title</th>
                        <th className="text-left p-2">Location</th>
                        <th className="text-left p-2">Price</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Details</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allProperties?.properties?.map((property: Property) => (
                        <tr key={property.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">{property.title}</td>
                          <td className="p-2">{property.location}</td>
                          <td className="p-2">₹{(property.price / 100000).toFixed(1)} Lac</td>
                          <td className="p-2">
                            <Badge
                              className={
                                property.status === "APPROVED"
                                  ? "bg-green-500"
                                  : property.status === "PENDING"
                                  ? "bg-yellow-500"
                                  : property.status === "SOLD"
                                  ? "bg-blue-500"
                                  : "bg-red-500"
                              }
                            >
                              {property.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <Button variant="ghost" size="sm" asChild className="h-8 px-2">
                              <Link href={`/properties/${property.id}`} className="gap-1">
                                <Eye className="w-4 h-4" />
                                View
                              </Link>
                            </Button>
                          </td>
                          <td className="p-2">
                            <div className="flex gap-2">
                              <Select
                                onValueChange={(v) =>
                                  updatePropertyStatus.mutate({ id: property.id, status: v })
                                }
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue placeholder="Change" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="APPROVED">Approved</SelectItem>
                                  <SelectItem value="PENDING">Pending</SelectItem>
                                  <SelectItem value="SOLD">Sold</SelectItem>
                                  <SelectItem value="REJECTED">Rejected</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteProperty.mutate(property.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="enquiries">
          <Card>
            <CardHeader>
              <CardTitle>Buyer Enquiries</CardTitle>
            </CardHeader>
            <CardContent>
              {enquiriesLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
              ) : enquiries?.enquiries?.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No enquiries yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries?.enquiries?.map((enquiry: Enquiry) => (
                    <div
                      key={enquiry.id}
                      className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{enquiry.buyer.name}</h3>
                            <p className="text-sm text-gray-500">{enquiry.buyer.email}</p>
                            {enquiry.buyer.phone && (
                              <p className="text-sm text-gray-500">{enquiry.buyer.phone}</p>
                            )}
                          </div>
                          <Badge
                            className={
                              enquiry.status === "NEW"
                                ? "bg-blue-500"
                                : enquiry.status === "CONTACTED"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                            }
                          >
                            {enquiry.status}
                          </Badge>
                        </div>
                        <div className="bg-gray-50 p-3 rounded mb-2">
                          <p className="text-sm text-gray-600">{enquiry.message}</p>
                        </div>
                        <p className="text-sm text-gray-500">
                          Property: {enquiry.property.title} - {enquiry.property.location}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(enquiry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Select
                          value={enquiry.status}
                          onValueChange={(v) =>
                            updateEnquiryStatus.mutate({ id: enquiry.id, status: v })
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="NEW">New</SelectItem>
                            <SelectItem value="CONTACTED">Contacted</SelectItem>
                            <SelectItem value="CLOSED">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                        {enquiry.buyer.phone && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={`tel:${enquiry.buyer.phone}`}>
                              <Phone className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
              {usersLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
              ) : (
                <ScrollArea className="h-[500px]">
                  <table className="w-full">
                    <thead className="sticky top-0 bg-white">
                      <tr className="border-b">
                        <th className="text-left p-2">Name</th>
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">Role</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users?.users?.map((user: User) => (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">{user.name}</td>
                          <td className="p-2">{user.email}</td>
                          <td className="p-2">
                            <Badge variant="outline">{user.role}</Badge>
                          </td>
                          <td className="p-2">
                            <Badge className={user.active ? "bg-green-500" : "bg-red-500"}>
                              {user.active ? "Active" : "Inactive"}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                toggleUserStatus.mutate({
                                  id: user.id,
                                  active: !user.active,
                                })
                              }
                            >
                              {user.active ? (
                                <Ban className="w-4 h-4 mr-1" />
                              ) : (
                                <Check className="w-4 h-4 mr-1" />
                              )}
                              {user.active ? "Deactivate" : "Activate"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
