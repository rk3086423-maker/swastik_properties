"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useMutation } from "@tanstack/react-query";
import {
  MapPin,
  IndianRupee,
  BedDouble,
  Maximize,
  ArrowRightLeft,
  Clock,
  Check,
  X,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  Home,
  Building,
  Trees,
  ChevronLeft,
  User,
  Calendar,
  Eye,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { Property, fetchAPI } from "./types";
import { toast } from "sonner";

const propertyTypeIcons = {
  FLAT: Building,
  HOUSE: Home,
  LAND: Trees,
};

const propertyTypeLabels: Record<string, string> = {
  FLAT: "Flat/Apartment",
  HOUSE: "House",
  LAND: "Land",
};

const FURNISHING_LABELS: Record<string, string> = {
  wardrobeCount: "Wardrobes",
  waterPurifier: "Water purifier",
  fans: "Fans",
  exhaustFans: "Exhaust fans",
  lights: "Lights",
  modularKitchen: "Modular kitchen",
  chimney: "Chimney",
  ac: "AC units",
  beds: "Beds",
  diningTable: "Dining table",
  geyser: "Geyser",
  microwave: "Microwave",
  fridge: "Refrigerator",
  sofa: "Sofa",
  stove: "Stove",
  tv: "TV",
  washingMachine: "Washing machine",
};

const FACILITY_LABELS: Record<string, string> = {
  coveredParking: "Covered parking",
  openParking: "Open parking",
  cornerProperty: "Corner property",
  gatedSociety: "Gated society",
  vastuCompliant: "Vastu compliant",
  powerBackup: "Power backup",
  pipedGas: "Piped gas",
};

function formatPrice(price: number) {
  if (price >= 10000000) {
    return `${(price / 10000000).toFixed(2)} Cr`;
  }
  return `${(price / 100000).toFixed(2)} Lac`;
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

interface PropertyDetailsViewProps {
  property: Property;
  /** Show link back to home (property detail page). */
  showBackLink?: boolean;
}

export function PropertyDetailsView({ property, showBackLink }: PropertyDetailsViewProps) {
  const { data: session } = useSession();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState("");

  const PropertyTypeIcon = propertyTypeIcons[property.propertyType as keyof typeof propertyTypeIcons] || Building;
  const propertyTypeLabel =
    propertyTypeLabels[property.propertyType] || property.propertyType;

  const isLand = property.propertyType === "LAND";

  const submitEnquiry = useMutation({
    mutationFn: () =>
      fetchAPI("/api/enquiries", {
        method: "POST",
        body: JSON.stringify({
          propertyId: property.id,
          message: enquiryMessage,
        }),
      }),
    onSuccess: () => {
      toast.success("Enquiry submitted successfully!");
      setEnquiryOpen(false);
      setEnquiryMessage("");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return (
    <div className="min-h-screen bg-muted/30">
      {showBackLink && (
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sticky top-0 z-10">
          <div className="container mx-auto px-4 py-3 flex items-center gap-4 max-w-6xl">
            <Button variant="ghost" size="sm" asChild className="gap-1 -ml-2">
              <Link href="/">
                <ChevronLeft className="w-4 h-4" />
                Back to listings
              </Link>
            </Button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="rounded-xl overflow-hidden border bg-card shadow-sm">
          <div className="relative h-72 md:h-[28rem] bg-muted">
            {property.images.length > 0 ? (
              <Carousel className="w-full h-full">
                <CarouselContent className="h-72 md:h-[28rem]">
                  {property.images.map((img, idx) => (
                    <CarouselItem key={img.id || idx} className="basis-full">
                      <img
                        src={img.imageUrl}
                        alt={`${property.title} ${idx + 1}`}
                        className="w-full h-72 md:h-[28rem] object-cover"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            ) : (
              <div className="w-full h-full min-h-[18rem] flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                <ImageIcon className="w-20 h-20 text-muted-foreground/40" />
              </div>
            )}
            <Badge className="absolute top-4 left-4 gap-1 bg-blue-600 text-sm px-3 py-1">
              <PropertyTypeIcon className="w-3.5 h-3.5" />
              {propertyTypeLabel}
            </Badge>
            <Badge
              className={`absolute top-4 right-4 text-sm px-3 py-1 ${
                property.status === "APPROVED"
                  ? "bg-green-600"
                  : property.status === "PENDING"
                    ? "bg-amber-500"
                    : property.status === "SOLD"
                      ? "bg-slate-600"
                      : "bg-red-600"
              }`}
            >
              {property.status}
            </Badge>
          </div>

          <div className="p-6 md:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{property.title}</h1>
                <p className="text-muted-foreground flex items-start gap-2 text-lg">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    {property.address}
                    <span className="text-muted-foreground/80"> · {property.location}</span>
                  </span>
                </p>
              </div>
              <div className="text-left lg:text-right shrink-0">
                <p className="text-sm text-muted-foreground mb-1">Price</p>
                <p className="text-3xl md:text-4xl font-bold text-blue-600 flex items-center gap-1">
                  <IndianRupee className="w-7 h-7 shrink-0" />
                  {formatPrice(property.price)}
                </p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Key details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Building className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Type</p>
                      <p className="font-semibold">{propertyTypeLabel}</p>
                    </div>
                  </div>
                  {!isLand && property.bhk > 0 && (
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <BedDouble className="w-5 h-5 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Bedrooms</p>
                        <p className="font-semibold">{property.bhk} BHK</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Maximize className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Area</p>
                      <p className="font-semibold">{property.areaSqft} sqft</p>
                    </div>
                  </div>
                  {property.facing && (
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <ArrowRightLeft className="w-5 h-5 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Facing</p>
                        <p className="font-semibold">{property.facing}</p>
                      </div>
                    </div>
                  )}
                  {property.overlooking && (
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <Eye className="w-5 h-5 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">View / overlooking</p>
                        <p className="font-semibold">{property.overlooking}</p>
                      </div>
                    </div>
                  )}
                  {property.propertyAge && (
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <Clock className="w-5 h-5 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Property age</p>
                        <p className="font-semibold">{property.propertyAge}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Listed</p>
                      <p className="font-semibold">{formatDate(property.createdAt)}</p>
                    </div>
                  </div>
                  {property.updatedAt && (
                    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <Calendar className="w-5 h-5 text-blue-600 shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Last updated</p>
                        <p className="font-semibold">{formatDate(property.updatedAt)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {property.seller && session?.user?.role === "ADMIN" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Listed by
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium text-lg">{property.seller.name}</p>
                  {property.seller.phone && (
                    <p className="text-muted-foreground mt-1 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {property.seller.phone}
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {!isLand && property.furnishing && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Furnishing</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {Object.entries(property.furnishing).map(([key, value]) => {
                      if (key === "id" || key === "propertyId") return null;
                      const label = FURNISHING_LABELS[key] || key.replace(/([A-Z])/g, " $1").trim();
                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg bg-muted/40 border border-transparent"
                        >
                          <span className="text-sm font-medium">{label}</span>
                          {typeof value === "boolean" ? (
                            value ? (
                              <Check className="w-5 h-5 text-green-600 shrink-0" />
                            ) : (
                              <X className="w-5 h-5 text-muted-foreground/40 shrink-0" />
                            )
                          ) : (
                            <span className="text-sm font-semibold tabular-nums">{value as number}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {!isLand && property.facilities && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Facilities & parking</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {Object.entries(property.facilities).map(([key, value]) => {
                      if (key === "id" || key === "propertyId") return null;
                      const label = FACILITY_LABELS[key] || key.replace(/([A-Z])/g, " $1").trim();
                      const isParking = key === "coveredParking" || key === "openParking";
                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg bg-muted/40"
                        >
                          <span className="text-sm font-medium">{label}</span>
                          {typeof value === "boolean" ? (
                            value ? (
                              <Check className="w-5 h-5 text-green-600 shrink-0" />
                            ) : (
                              <X className="w-5 h-5 text-muted-foreground/40 shrink-0" />
                            )
                          ) : (
                            <span className="text-sm font-semibold tabular-nums">
                              {isParking ? `${value} spot(s)` : String(value)}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line text-base">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-3 pt-2">
              {session?.user?.role === "BUYER" ? (
                <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Contact
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Send enquiry</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Textarea
                        placeholder="Enter your message or query about this property..."
                        value={enquiryMessage}
                        onChange={(e) => setEnquiryMessage(e.target.value)}
                        rows={4}
                      />
                      <Button
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        onClick={() => submitEnquiry.mutate()}
                        disabled={submitEnquiry.isPending || !enquiryMessage.trim()}
                      >
                        {submitEnquiry.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        ) : (
                          <Send className="w-4 h-4 mr-2" />
                        )}
                        Submit enquiry
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              ) : !session ? (
                <Alert className="max-w-xl">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>
                    Log in as a buyer to send an enquiry about this property.
                  </AlertDescription>
                </Alert>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
