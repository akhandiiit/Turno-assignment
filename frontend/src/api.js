const BASE = "http://localhost:5000/api";

export const api = {
  getVehicles: (query = "") => fetch(`${BASE}/vehicles${query}`).then(r => r.json()),
  getVehicle: id => fetch(`${BASE}/vehicles/${id}`).then(r => r.json()),
  addVehicle: data =>
    fetch(`${BASE}/vehicles`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(r => r.json()),

  getVehicleSummary: () => fetch(`${BASE}/vehicles/summary`).then(r => r.json()),


addBookmark: vId =>
  fetch(`${BASE}/bookmarks`, {
    method: "POST",
    headers: { "Content-Type": "application/json"},
    body: JSON.stringify({ vehicleId: vId }),
  }).then(r => r.json()),

  getBookmarks: () => fetch(`${BASE}/bookmarks`).then(r => r.json()),
  removeBookmark: id => fetch(`${BASE}/bookmarks/${id}`, { method: "DELETE" }),

  bookVehicle: data =>
    fetch(`${BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify(data),
    }),

  getBookings: () => fetch(`${BASE}/bookings`).then(r => r.json()),
  
};
