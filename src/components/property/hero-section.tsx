"use client";

import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface HeroSectionProps {
  onSearch: () => void;
  searchFilters: {
    location: string;
    bhk: string;
    propertyType: string;
    minPrice: string;
    maxPrice: string;
  };
  setSearchFilters: React.Dispatch<React.SetStateAction<{
    location: string;
    bhk: string;
    propertyType: string;
    minPrice: string;
    maxPrice: string;
  }>>;
}

export function HeroSection({ onSearch, searchFilters, setSearchFilters }: HeroSectionProps) {
  return (
    <section className="relative text-white min-h-[400px] md:min-h-[500px]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Find Your Dream Property
          </h1>
          <p className="text-lg md:text-xl text-white/90 drop-shadow">
            Discover the best properties for sale across India
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="bg-white/95 backdrop-blur shadow-xl">
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Location, City..."
                    className="pl-10"
                    value={searchFilters.location}
                    onChange={(e) => setSearchFilters(p => ({ ...p, location: e.target.value }))}
                  />
                </div>
                <Select
                  value={searchFilters.propertyType || "all"}
                  onValueChange={(v) => setSearchFilters(p => ({ ...p, propertyType: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="FLAT">Flat/Apartment</SelectItem>
                    <SelectItem value="HOUSE">House</SelectItem>
                    <SelectItem value="LAND">Land</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={searchFilters.bhk || "all"}
                  onValueChange={(v) => setSearchFilters(p => ({ ...p, bhk: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="BHK" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All BHK</SelectItem>
                    <SelectItem value="1">1 BHK</SelectItem>
                    <SelectItem value="2">2 BHK</SelectItem>
                    <SelectItem value="3">3 BHK</SelectItem>
                    <SelectItem value="4">4 BHK</SelectItem>
                    <SelectItem value="5">5+ BHK</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={searchFilters.minPrice || "0"}
                  onValueChange={(v) => setSearchFilters(p => ({ ...p, minPrice: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Min Budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No Min</SelectItem>
                    <SelectItem value="1000000">₹10 Lac</SelectItem>
                    <SelectItem value="2000000">₹20 Lac</SelectItem>
                    <SelectItem value="5000000">₹50 Lac</SelectItem>
                    <SelectItem value="10000000">₹1 Cr</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 gap-2"
                  onClick={onSearch}
                >
                  <Search className="w-4 h-4" />
                  Search
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
