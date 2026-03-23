export type ProductCategory = "Handicraft" | "Raw Material" | "Safety Gear";

export interface Product {
  item_id: string;
  item_name: string;
  category: ProductCategory;
  image_url: string;
  technical_specs: string[];
}

export const products: Product[] = [
  {
    item_id: "RM-001",
    item_name: "Hammered Metal Disc (Brass)",
    category: "Raw Material",
    image_url: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technical_specs: ["Diameter: 30cm", "Material: 100% Brass", "Finish: Hand-hammered texture"],
  },
  {
    item_id: "RM-002",
    item_name: "Polished Chrome Cup Base",
    category: "Raw Material",
    image_url: "https://images.unsplash.com/photo-1558227096-7ddc8e92f256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technical_specs: ["Diameter: 15cm", "Material: Chrome plated steel", "Thickness: 2mm"],
  },
  {
    item_id: "HC-001",
    item_name: "The Industrial Vase",
    category: "Handicraft",
    image_url: "https://images.unsplash.com/photo-1622397441581-22eeb06f52e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technical_specs: ["Height: 45cm", "Weight: 2.5kg", "Design: Minimalist Geometry"],
  },
  {
    item_id: "HC-002",
    item_name: "Geometric Metallic Planter",
    category: "Handicraft",
    image_url: "https://images.unsplash.com/photo-1606822452814-2ea074b62e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technical_specs: ["Dimensions: 20x20x20cm", "Material: Oxidized Iron", "Usage: Indoor/Outdoor"],
  },
  {
    item_id: "SG-001",
    item_name: "High-Heat Safety Gloves",
    category: "Safety Gear",
    image_url: "https://images.unsplash.com/photo-1542318451-b84176464f1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technical_specs: ["Material: Kevlar-infused leather", "Heat Resistance: up to 500°C", "Size: Universal Large"],
  }
];

export const WHATSAPP_NUMBER = "918377040443";
