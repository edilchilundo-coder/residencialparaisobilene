import { describe, expect, it } from "vitest";
import { createBookingUrl } from "@/lib/booking";

describe("createBookingUrl", () => {
  it("opens the supplied Residencial Paraíso Bilene listing with selected dates", () => {
    const url = new URL(createBookingUrl("2026-11-16", "2026-11-17"));

    expect(url.origin).toBe("https://www.booking.com");
    expect(url.pathname).toBe("/searchresults.pt.html");
    expect(url.searchParams.get("dest_id")).toBe("17437981");
    expect(url.searchParams.get("highlighted_hotels")).toBe("17437981");
    expect(url.searchParams.get("checkin")).toBe("2026-11-16");
    expect(url.searchParams.get("checkout")).toBe("2026-11-17");
    expect(url.searchParams.get("group_adults")).toBe("2");
    expect(url.searchParams.get("selected_currency")).toBe("MZN");
  });
});