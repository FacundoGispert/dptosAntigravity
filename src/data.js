import { Wifi, Car, Snowflake, Tv, Coffee } from 'lucide-react';

export const apartmentData = [
  {
    id: 1,
    name: "Moderno departamento en pleno centro",
    unit: "Unidad Elegance",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000",
    description: "Cada unidad tiene un baño privado, ducha, aire acondicionado, televisión de pantalla plana y heladera.",
    maxGuests: 4,
    features: [
      { name: "Wi-Fi Gratis", icon: Wifi },
      { name: "Estacionamiento (Adicional)", icon: Car },
      { name: "Aire Acondicionado", icon: Snowflake },
      { name: "TV Pantalla Plana", icon: Tv }
    ]
  },
  {
    id: 2,
    name: "Moderno departamento en pleno centro",
    unit: "Unidad Comfort",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000",
    description: "Confort ideal. Algunas unidades también tienen una cocina equipada con un horno y tostadora.",
    maxGuests: 4,
    features: [
      { name: "Wi-Fi Gratis", icon: Wifi },
      { name: "Cocina Equipada", icon: Coffee },
      { name: "Aire Acondicionado", icon: Snowflake },
      { name: "TV Pantalla Plana", icon: Tv }
    ]
  },
  {
    id: 3,
    name: "Moderno departamento en pleno centro",
    unit: "Unidad Premium",
    image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=1000",
    description: "Alojamiento con sala de estar, vistas espectaculares y ubicación inmejorable para tu viaje.",
    maxGuests: 2,
    features: [
      { name: "Wi-Fi Gratis", icon: Wifi },
      { name: "Estacionamiento (Adicional)", icon: Car },
      { name: "Aire Acondicionado", icon: Snowflake },
      { name: "TV Pantalla Plana", icon: Tv }
    ]
  }
];
