"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyDetailsView } from "@/components/property/property-details-view";
import { fetchAPI, type Property } from "@/components/property/types";

export default function PropertyPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";

  const { data: property, isLoading, error } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchAPI(`/api/properties/${id}`) as Promise<Property>,
    enabled: !!id,
  });

  if (!id) {
    return (
      <div className="container py-12 text-center text-muted-foreground">
        Invalid property link.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container max-w-lg mx-auto py-20 text-center space-y-4">
        <p className="text-lg text-muted-foreground">
          {error instanceof Error ? error.message : "This property could not be loaded."}
        </p>
        <Button asChild variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  return <PropertyDetailsView property={property} showBackLink />;
}
