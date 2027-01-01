"use client";

import { useMemo, useState } from "react";
import countries from "@/lib/country-calling-codes.json";

type Country = { name: string; iso2: string; dialCode: string };

export default function InternationalPhoneField() {
  const options = useMemo(() => countries as Country[], []);
  const [selectedIso2, setSelectedIso2] = useState("KE");
  const [countrySearch, setCountrySearch] = useState("Kenya (+254)");
  const [nationalNumber, setNationalNumber] = useState("");
  const country = options.find((item) => item.iso2 === selectedIso2) ?? options.find((item) => item.iso2 === "KE")!;
  const digits = nationalNumber.replace(/[^0-9]/g, "");
  const internationalNumber = digits ? country.dialCode + digits.replace(/^0+/, "") : "";
  const suggestions = options.map((item) => `${item.name} (${item.dialCode})`);

  function chooseCountry(value: string) {
    setCountrySearch(value);
    const match = options.find((item) => `${item.name} (${item.dialCode})` === value);
    if (match) setSelectedIso2(match.iso2);
  }

  return (
    <div className="form-section">
      <label htmlFor="journey-phone-country">Phone number</label>
      <div className="form-row">
        <input
          id="journey-phone-country"
          type="text"
          list="journey-phone-country-options"
          autoComplete="country-name"
          aria-label="Search country or calling code"
          placeholder="Search country or code"
          value={countrySearch}
          onChange={(event) => chooseCountry(event.target.value)}
          required
        />
        <datalist id="journey-phone-country-options">
          {suggestions.map((value) => <option key={value} value={value} />)}
        </datalist>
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
      <p className="fine">Search for your country or calling code, then enter your number. We save it in international format ({country.dialCode}).</p>
    </div>
  );
}
