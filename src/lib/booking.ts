const BOOKING_SEARCH_URL = "https://www.booking.com/searchresults.pt.html";

export function createBookingUrl(checkIn: string, checkOut: string): string {
  const url = new URL(BOOKING_SEARCH_URL);
  url.search = new URLSearchParams({
    dest_id: "17437981",
    highlighted_hotels: "17437981",
    dest_type: "hotel",
    checkin: checkIn,
    checkout: checkOut,
    group_adults: "2",
    req_adults: "2",
    group_children: "0",
    req_children: "0",
    no_rooms: "1",
    show_room: "1743798102_445800922_4_0_0",
    lang: "pt",
    selected_currency: "MZN",
  }).toString();
  return url.toString();
}