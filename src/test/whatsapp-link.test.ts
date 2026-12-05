import { describe, expect, it } from "vitest";

import { createEnquiryMessage, createWhatsAppUrl } from "@/lib/contact";

describe("WhatsApp contact link", () => {
  it("opens the provided WhatsApp number with a prepared message", () => {
    expect(createWhatsAppUrl("Hello, Morden Wood Work & Interior")).toBe(
      "https://wa.me/917977788951?text=Hello%2C%20Morden%20Wood%20Work%20%26%20Interior",
    );
  });
});

describe("enquiry WhatsApp message", () => {
  it("includes every submitted detail in the expected format", () => {
    const message = createEnquiryMessage({
      name: "Asha Sharma",
      phone: "9876543210",
      service: "Modular Kitchen",
      propertyType: "Apartment",
      message: "Plan a new kitchen",
    });

    expect(message).toBe(
      [
        "Hello Morden Wood Work & Interior,",
        "",
        "I would like to enquire about your services.",
        "",
        "Name: Asha Sharma",
        "Customer Mobile: 9876543210",
        "Service Required: Modular Kitchen",
        "Property Type: Apartment",
        "Project Details: Plan a new kitchen",
        "",
        "Please contact me regarding this enquiry.",
        "",
        "Thank you.",
      ].join("\n"),
    );
    expect(createWhatsAppUrl(message)).toContain("https://wa.me/917977788951?text=");
  });

  it("marks an omitted property type as not specified", () => {
    expect(
      createEnquiryMessage({
        name: "Asha",
        phone: "9876543210",
        service: "Other",
        message: "Need a call",
      }),
    ).toContain("Property Type: Not specified");
  });
});
