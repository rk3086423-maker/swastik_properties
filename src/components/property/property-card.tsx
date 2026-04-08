"use client";

import Link from "next/link";
import { MapPin, IndianRupee, BedDouble, Maximize, Image as ImageIcon, Home, Building, Trees } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Property } from "./types";

interface PropertyCardProps {
  property: Property;
}

const propertyTypeIcons = {
  FLAT: Building,
  HOUSE: Home,
  LAND: Trees,
};

const propertyTypeLabels = {
  FLAT: "Flat/Apartment",
  HOUSE: "House",
  LAND: "Land",
};

export function PropertyCard({ property }: PropertyCardProps) {
  const PropertyTypeIcon = propertyTypeIcons[property.propertyType as keyof typeof propertyTypeIcons] || Building;
  const propertyTypeLabel = propertyTypeLabels[property.propertyType as keyof typeof propertyTypeLabels] || property.propertyType;
  const href = `/properties/${property.id}`;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link href={href} className="block relative h-48 bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-t-xl">
        {property.images.length > 0 ? (
          <img
            src={property.images[0].imageUrl}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <ImageIcon className="w-12 h-12 text-gray-300" />
          </div>
        )}
        <Badge
          className="absolute top-2 left-2 gap-1 bg-blue-600"
        >
          <PropertyTypeIcon className="w-3 h-3" />
          {propertyTypeLabel}
        </Badge>
        <Badge
          className={`absolute top-2 right-2 ${property.status === "APPROVED" ? "bg-green-500" : property.status === "PENDING" ? "bg-yellow-500" : "bg-red-500"}`}
        >
          {property.status}
        </Badge>
      </Link>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {property.location}
            </p>
          </div>
          <p className="text-xl font-bold text-blue-600 flex items-center">
            <IndianRupee className="w-4 h-4" />
            {property.price >= 10000000
              ? `${(property.price / 10000000).toFixed(1)} Cr`
              : `${(property.price / 100000).toFixed(1)} Lac`}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          {property.bhk > 0 && (
            <span className="flex items-center gap-1">
              <BedDouble className="w-4 h-4" />
              {property.bhk} BHK
            </span>
          )}
          <span className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            {property.areaSqft} sqft
          </span>
        </div>
        <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
          <Link href={href}>View details</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
