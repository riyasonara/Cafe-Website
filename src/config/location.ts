export const CAFE_LOCATION = {
  name: "Velvet Roast",
  phone: "+1 (555) 123-4567",
  email: "hello@velvetroast.com",
  address: "123 Coffee Street, Downtown, New York, NY 10001",
  coordinates: {
    lat: 40.7484405,
    lng: -73.985428,
  },
  hours: {
    weekdays: "8 AM - 10 PM",
    weekends: "9 AM - 11 PM",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.4282361735736!2d-73.985428!3d40.74844049999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=40.7484405%2C-73.985428",
} as const;
