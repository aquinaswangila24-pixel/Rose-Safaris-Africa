"use client";

import { useMemo, useState } from "react";
import countries from "@/lib/country-calling-codes.json";

type Country = { name: string; iso2: string; dialCode: string };

export default function InternationalPhoneField() {
  const options = useMemo(() => countries as Country[], []);
  const [iso2, setIso2] = useState("KE");
  const [nationalNumber, setNationalNumber] = useState("");
  const country = options.find((item) => item.iso2 === iso2) ?? options.find((item) => item.iso2 === "KE")!;
  const digits = nationalNumber.replace(/[^0-9]/g, "");
  const internationalNumber = digits ? country.dialCode + digits.replace(/^0+/, "") : "";

  return (
    <div className="form-section">
      <label htmlFor="journey-phone-country">Phone number</label>
      <div className="form-row">
        <select id="journey-phone-country" aria-label="Country calling code" value={iso2} onChange={(event) => setIso2(event.target.value)}>
          {options.map((item) => <option key={item.iso2} value={item.iso2}>{item.name} ({item.dialCode})</option>)}
        </select>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          aria-label="Phone number without country code"
          placeholder="Phone number"
          value={nationalNumber}
          onChange={(event) => setNationalNumber(event.target.value)}
          required
          maxLength={24}
        />
      </div>
      <input type="hidden" name="phone" value={internationalNumber} />
      <p className="fine">Choose your country, then enter your number. We will save it in international format.</p>
    </div>
  );
}
