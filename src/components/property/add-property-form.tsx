"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { fetchAPI, uploadImageFile } from "./types";

const MAX_PROPERTY_IMAGES = 20;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

interface AddPropertyFormProps {
  onSuccess: () => void;
}

export function AddPropertyForm({ onSuccess }: AddPropertyFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    propertyType: "FLAT",
    bhk: "2",
    location: "",
    address: "",
    areaSqft: "",
    facing: "",
    propertyAge: "",
    description: "",
    furnishing: {
      wardrobeCount: 0,
      waterPurifier: false,
      fans: 0,
      exhaustFans: 0,
      lights: 0,
      modularKitchen: false,
      chimney: false,
      ac: 0,
      beds: 0,
      diningTable: false,
      geyser: false,
      microwave: false,
      fridge: false,
      sofa: false,
      stove: false,
      tv: false,
      washingMachine: false,
    },
    facilities: {
      coveredParking: 0,
      openParking: 0,
      cornerProperty: false,
      gatedSociety: false,
      vastuCompliant: false,
      powerBackup: false,
      pipedGas: false,
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetchAPI("/api/properties", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          bhk: formData.propertyType === "LAND" ? 0 : parseInt(formData.bhk),
          areaSqft: parseFloat(formData.areaSqft),
          images,
        }),
      });
      toast.success("Property submitted for approval!");
      onSuccess();
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Failed to submit property");
    } finally {
      setLoading(false);
    }
  };

  const handleImageFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      const newUrls: string[] = [];
      for (const file of Array.from(files)) {
        if (images.length + newUrls.length >= MAX_PROPERTY_IMAGES) {
          toast.error(`You can add at most ${MAX_PROPERTY_IMAGES} images.`);
          break;
        }
        if (!file.type.startsWith("image/")) {
          toast.error(`${file.name} is not an image file.`);
          continue;
        }
        if (file.size > MAX_IMAGE_BYTES) {
          toast.error(`${file.name} is too large (max 10MB per image).`);
          continue;
        }
        const url = await uploadImageFile(file);
        newUrls.push(url);
      }
      if (newUrls.length) {
        setImages((prev) => [...prev, ...newUrls]);
        toast.success(
          newUrls.length === 1 ? "Image uploaded." : `${newUrls.length} images uploaded.`
        );
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const isLand = formData.propertyType === "LAND";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Property</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Property Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., 3 BHK Apartment in Green Valley"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="propertyType">Property Type *</Label>
              <Select
                value={formData.propertyType}
                onValueChange={(v) => setFormData({ ...formData, propertyType: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FLAT">Flat/Apartment</SelectItem>
                  <SelectItem value="HOUSE">House</SelectItem>
                  <SelectItem value="LAND">Land</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., 5000000"
                required
              />
            </div>
            {!isLand && (
              <div className="space-y-2">
                <Label htmlFor="bhk">BHK *</Label>
                <Select
                  value={formData.bhk}
                  onValueChange={(v) => setFormData({ ...formData, bhk: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={n.toString()}>
                        {n} BHK
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="location">Location / Society *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Green Valley, Mumbai"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Full Address *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="e.g., Wing A, Flat 101, Green Valley Society"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="areaSqft">Area (sqft) *</Label>
              <Input
                id="areaSqft"
                type="number"
                value={formData.areaSqft}
                onChange={(e) => setFormData({ ...formData, areaSqft: e.target.value })}
                placeholder="e.g., 1200"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="facing">Facing</Label>
              <Select
                value={formData.facing}
                onValueChange={(v) => setFormData({ ...formData, facing: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select facing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="North">North</SelectItem>
                  <SelectItem value="South">South</SelectItem>
                  <SelectItem value="East">East</SelectItem>
                  <SelectItem value="West">West</SelectItem>
                  <SelectItem value="North-East">North-East</SelectItem>
                  <SelectItem value="North-West">North-West</SelectItem>
                  <SelectItem value="South-East">South-East</SelectItem>
                  <SelectItem value="South-West">South-West</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="propertyAge">Property Age</Label>
              <Select
                value={formData.propertyAge}
                onValueChange={(v) => setFormData({ ...formData, propertyAge: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select age" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="New">New (0-1 years)</SelectItem>
                  <SelectItem value="1-3 years">1-3 years</SelectItem>
                  <SelectItem value="3-5 years">3-5 years</SelectItem>
                  <SelectItem value="5-10 years">5-10 years</SelectItem>
                  <SelectItem value="10+ years">10+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your property in detail..."
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Property images</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              className="hidden"
              onChange={handleImageFiles}
            />
            <div className="flex flex-wrap gap-4">
              {images.map((img, idx) => (
                <div key={`${img}-${idx}`} className="relative w-32 h-24 rounded overflow-hidden group border bg-muted">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-sm leading-none"
                    onClick={() => setImages(images.filter((_, i) => i !== idx))}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                disabled={uploading || images.length >= MAX_PROPERTY_IMAGES}
                className="w-32 h-24 border-2 border-dashed rounded flex flex-col items-center justify-center gap-1 hover:bg-muted/80 transition-colors disabled:opacity-50"
                onClick={() => fileInputRef.current?.click()}
              >
                {uploading ? (
                  <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                ) : (
                  <>
                    <ImagePlus className="w-6 h-6 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Add photos</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              Upload from your device (JPEG, PNG, WebP, GIF; max 10MB each, up to {MAX_PROPERTY_IMAGES}{" "}
              images). Files are stored on Cloudinary and the URLs are saved with your listing.
            </p>
          </div>

          {!isLand && (
            <>
              <div>
                <h3 className="font-semibold mb-3">Furnishing Details</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { key: "modularKitchen", label: "Modular Kitchen" },
                    { key: "chimney", label: "Chimney" },
                    { key: "waterPurifier", label: "Water Purifier" },
                    { key: "diningTable", label: "Dining Table" },
                    { key: "sofa", label: "Sofa" },
                    { key: "fridge", label: "Fridge" },
                    { key: "microwave", label: "Microwave" },
                    { key: "washingMachine", label: "Washing Machine" },
                    { key: "geyser", label: "Geyser" },
                    { key: "tv", label: "TV" },
                    { key: "stove", label: "Stove" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.key}
                        checked={formData.furnishing[item.key as keyof typeof formData.furnishing] as boolean}
                        onCheckedChange={(checked) =>
                          setFormData({
                            ...formData,
                            furnishing: { ...formData.furnishing, [item.key]: checked },
                          })
                        }
                      />
                      <label htmlFor={item.key} className="text-sm">
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Facilities</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { key: "gatedSociety", label: "Gated Society" },
                    { key: "powerBackup", label: "Power Backup" },
                    { key: "vastuCompliant", label: "Vastu Compliant" },
                    { key: "pipedGas", label: "Piped Gas" },
                    { key: "cornerProperty", label: "Corner Property" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.key}
                        checked={formData.facilities[item.key as keyof typeof formData.facilities] as boolean}
                        onCheckedChange={(checked) =>
                          setFormData({
                            ...formData,
                            facilities: { ...formData.facilities, [item.key]: checked },
                          })
                        }
                      />
                      <label htmlFor={item.key} className="text-sm">
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={loading || uploading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Submit for approval
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
