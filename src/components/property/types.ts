// Types for property-related data

import { getSession } from "next-auth/react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
  active: boolean;
  createdAt: string;
  _count?: {
    properties: number;
    enquiries: number;
  };
}

export interface Property {
  id: string;
  title: string;
  price: number;
  propertyType: string;
  bhk: number;
  location: string;
  address: string;
  areaSqft: number;
  facing?: string | null;
  overlooking?: string | null;
  propertyAge?: string | null;
  description: string;
  status: string;
  createdAt: string;
  updatedAt?: string | null;
  sellerId?: string;
  seller?: {
    id: string;
    name: string;
    phone?: string | null;
  };
  images: { id: string; imageUrl: string }[];
  furnishing?: {
    wardrobeCount: number;
    waterPurifier: boolean;
    fans: number;
    exhaustFans: number;
    lights: number;
    modularKitchen: boolean;
    chimney: boolean;
    ac: number;
    beds: number;
    diningTable: boolean;
    geyser: boolean;
    microwave: boolean;
    fridge: boolean;
    sofa: boolean;
    stove: boolean;
    tv: boolean;
    washingMachine: boolean;
  } | null;
  facilities?: {
    coveredParking: number;
    openParking: number;
    cornerProperty: boolean;
    gatedSociety: boolean;
    vastuCompliant: boolean;
    powerBackup: boolean;
    pipedGas: boolean;
  } | null;
}

export interface Enquiry {
  id: string;
  message: string;
  status: string;
  createdAt: string;
  buyer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
  property: {
    id: string;
    title: string;
    location: string;
    images: { imageUrl: string }[];
  };
}

function apiBase(): string {
  const base = process.env.NEXT_PUBLIC_API_URL || "";
  return base.replace(/\/$/, "");
}

/** Calls the FastAPI backend (NEXT_PUBLIC_API_URL). Attaches Bearer token when logged in. */
export const fetchAPI = async (path: string, options?: RequestInit) => {
  const base = apiBase();
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not set. Point it at the FastAPI server (e.g. http://localhost:8000)."
    );
  }

  const pathOnly = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${pathOnly}`;

  const session = await getSession();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options?.headers as Record<string, string> | undefined),
  };
  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let message = "Something went wrong";
    try {
      const err = (await res.json()) as {
        error?: string;
        detail?: string | { msg: string }[];
      };
      if (typeof err.detail === "string") {
        message = err.detail;
      } else if (Array.isArray(err.detail)) {
        message = err.detail.map((d) => d.msg).join(", ");
      } else if (err.error) {
        message = err.error;
      }
    } catch {
      message = res.statusText || message;
    }
    throw new Error(message);
  }
  return res.json();
};

/** Upload a local image file to Cloudinary via FastAPI. Requires seller (or any) JWT. */
export async function uploadImageFile(file: File): Promise<string> {
  const base = apiBase();
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not set. Point it at the FastAPI server (e.g. http://localhost:8000)."
    );
  }
  const session = await getSession();
  const formData = new FormData();
  formData.append("file", file);
  const headers: Record<string, string> = {};
  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }
  const res = await fetch(`${base}/api/upload/image`, {
    method: "POST",
    body: formData,
    headers,
  });
  if (!res.ok) {
    let message = "Upload failed";
    try {
      const err = (await res.json()) as {
        detail?: string | { msg: string }[];
      };
      if (typeof err.detail === "string") {
        message = err.detail;
      } else if (Array.isArray(err.detail)) {
        message = err.detail.map((d) => d.msg).join(", ");
      }
    } catch {
      message = res.statusText || message;
    }
    throw new Error(message);
  }
  const data = (await res.json()) as { url: string };
  if (!data.url) {
    throw new Error("Upload did not return a URL");
  }
  return data.url;
}
