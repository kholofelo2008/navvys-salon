// Change salon details, services, hours and image URLs in this single CONFIG object.
const CONFIG = {
  name: "Navvy's Salon",
  brandInitial: "N",
  tagline: "Braids, weaves and styles for you.",
  address: "Phomolong Ext 8, Phagameng, Modimolle, 0510, South Africa",
  phone: "+27 71 223 1029",
  whatsapp: "27712231029",
  googleRating: 4.2,
  googleReviewCount: 19,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Navvy%%27s%%20Salon%%2C%%20Phomolong%%20Ext%%208%%2C%%20Phagameng%%2C%%20Modimolle%%2C%%200510%%2C%%20South%%20Africa",
  hoursSourceNote: "Hours supplied for this demo; confirm with the salon before launch.",
  hours: [
    { day: "Monday", open: "08:00", close: "21:00" },
    { day: "Tuesday", open: "08:00", close: "21:00" },
    { day: "Wednesday", open: "08:00", close: "21:00" },
    { day: "Thursday", open: "08:00", close: "21:00" },
    { day: "Friday", open: "08:00", close: "21:00" },
    { day: "Saturday", open: "08:00", close: "21:30" },
    { day: "Sunday", open: "08:00", close: "21:30" }
  ],
  services: [
    { name: "Knotless braids", category: "Braids", duration: null, price: null },
    { name: "Box braids", category: "Braids", duration: null, price: null },
    { name: "Cornrows", category: "Braids", duration: null, price: null },
    { name: "Weave installation", category: "Weaves", duration: null, price: null },
    { name: "Wig installation", category: "Weaves", duration: null, price: null },
    { name: "Haircuts and trims", category: "Cuts & styling", duration: null, price: null },
    { name: "Wash and styling", category: "Cuts & styling", duration: null, price: null },
    { name: "Hair treatments", category: "Treatments", duration: null, price: null }
  ],
  galleryImages: [
    "images/hair-01.jpg",
    "images/hair-02.jpg",
    "images/hair-03.jpg",
    "images/hair-04.jpg",
    "images/hair-05.jpg",
    "images/hair-06.jpg",
    "images/hair-07.jpg",
    "images/hair-08.jpg",
    "images/hair-09.jpg"
  ],
  aboutText: "[OWNER: Add the salon's real story and details about the service experience.]",
  bookingNotePlaceholder: "Anything you’d like us to know? (optional)",
  footerCredit: "Website by Kasi Sites, 066 424 0595",
  featuredServices: ["Knotless braids", "Weave installation", "Haircuts and trims"]
};
window.CONFIG = CONFIG;
