"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  Plus,
  Eye,
  Trash2,
  Loader2,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Property, fetchAPI } from "./types";
import { AddPropertyForm } from "./add-property-form";

export function SellerDashboard() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState("my-properties");
  const queryClient = useQueryClient();

  const { data: properties, isLoading } = useQuery({
    queryKey: ["seller-properties", session?.user?.id],
    queryFn: () =>
      fetchAPI(`/api/properties?sellerId=${session?.user?.id}&status=all`),
    enabled: !!session?.user?.id,
  });

  const deleteProperty = useMutation({
    mutationFn: (id: string) =>
      fetchAPI(`/api/properties/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Property deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["seller-properties"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  if (session?.user?.role !== "SELLER") {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Only sellers can access this page</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 shrink-0">
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-2">
                <Button
                  variant={activeTab === "my-properties" ? "default" : "ghost"}
                  className="w-full justify-start gap-2"
                  onClick={() => setActiveTab("my-properties")}
                >
                  <Building2 className="w-4 h-4" />
                  My Properties
                </Button>
                <Button
                  variant={activeTab === "add-property" ? "default" : "ghost"}
                  className="w-full justify-start gap-2"
                  onClick={() => setActiveTab("add-property")}
                >
                  <Plus className="w-4 h-4" />
                  Add Property
                </Button>
              </nav>
            </CardContent>
          </Card>
        </div>

        <div className="flex-1">
          {activeTab === "my-properties" && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>My Properties</CardTitle>
                <Button
                  className="bg-emerald-600 hover:bg-emerald-700 gap-2"
                  onClick={() => setActiveTab("add-property")}
                >
                  <Plus className="w-4 h-4" />
                  Add New
                </Button>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                  </div>
                ) : properties?.properties?.length === 0 ? (
                  <div className="text-center py-8">
                    <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No properties listed yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {properties?.properties?.map((property: Property) => (
                      <div
                        key={property.id}
                        className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="w-full md:w-32 h-24 bg-gray-100 rounded overflow-hidden shrink-0">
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
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{property.title}</h3>
                              <p className="text-sm text-gray-500">{property.location}</p>
                            </div>
                            <Badge
                              className={
                                property.status === "APPROVED"
                                  ? "bg-green-500"
                                  : property.status === "PENDING"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }
                            >
                              {property.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                            <span>{property.bhk} BHK</span>
                            <span>{property.areaSqft} sqft</span>
                            <span className="font-semibold text-emerald-600">
                              ₹{(property.price / 100000).toFixed(1)} Lac
                            </span>
                          </div>
                        </div>
                        <div className="flex md:flex-col gap-2">
                          <Button variant="outline" size="sm" asChild title="View full details">
                            <Link href={`/properties/${property.id}`}>
                              <Eye className="w-4 h-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteProperty.mutate(property.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeTab === "add-property" && (
            <AddPropertyForm
              onSuccess={() => {
                setActiveTab("my-properties");
                queryClient.invalidateQueries({ queryKey: ["seller-properties"] });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
