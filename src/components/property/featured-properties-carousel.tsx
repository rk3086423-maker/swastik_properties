"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PropertyCard } from "./property-card";
import { fetchAPI, type Property } from "./types";

export function FeaturedPropertiesCarousel() {
  const { data, isLoading } = useQuery({
    queryKey: ["featured-properties-carousel"],
    queryFn: () =>
      fetchAPI("/api/properties?page=1&limit=12") as Promise<{
        properties: Property[];
      }>,
  });

  const properties = data?.properties ?? [];

  if (isLoading) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 flex justify-center py-16">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        </div>
      </section>
    );
  }

  if (properties.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Featured properties</h2>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {properties.map((property: Property) => (
              <CarouselItem
                key={property.id}
                className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <PropertyCard property={property} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4 lg:-left-12" />
          <CarouselNext className="hidden sm:flex -right-4 lg:-right-12" />
        </Carousel>
      </div>
    </section>
  );
}
