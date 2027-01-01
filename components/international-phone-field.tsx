"use client";

import { useMemo, useState } from "react";
import countries from "@/lib/country-calling-codes.json";

type Country = { name: string; iso2: string; dialCode: string };

export default function InternationalPhoneField() {
  const options = useMemo(() => countries as Country[], []);
  const [selectedIso2, setSelectedIso2] = useState("KE");
  const [countrySearch, setCountrySearch] = useState("Kenya (+254)");
  const [countryValid, setCountryValid] = useState(true);
  const [nationalNumber, setNationalNumber] = useState("");
  const country = options.find((item) => item.iso2 === selectedIso2) ?? options.find((item) => item.iso2 === "KE")!;
  const digits = nationalNumber.replace(/[^0-9]/g, "");
  // Italy and San Marino retain a leading zero in their international numbers.
  const nationalDigits = ["IT", "SM"].includes(country.iso2) ? digits : digits.replace(/^0+/, "");
  const internationalNumber = countryValid && nationalDigits ? country.dialCode + nationalDigits : "";
  const suggestions = options.map((item) => `${item.name} (${item.dialCode})`);

  function chooseCountry(value: string, input?: HTMLInputElement) {
    setCountrySearch(value);
    const query = value.trim().toLocaleLowerCase();
    const exactLabel = options.find((item) => `${item.name} (${item.dialCode})`.toLocaleLowerCase() === query);
    const countryName = options.find((item) => item.name.toLocaleLowerCase() === query);
    const dialMatches = options.filter((item) => item.dialCode.toLocaleLowerCase() === query);
    const exactCode = dialMatches.length === 1 ? dialMatches[0] : undefined;
    const match = exactLabel ?? countryName ?? exactCode;
    const valid = Boolean(match);
    setCountryValid(valid);
    input?.setCustomValidity(valid ? "" : "Choose a country from the suggestions so we use the correct calling code.");
    if (match) {
      setSelectedIso2(match.iso2);
      setCountrySearch(`${match.name} (${match.dialCode})`);
    }
  }

  function restoreCountry(input?: HTMLInputElement) {
    if (!countryValid) {
      setCountrySearch(`${country.name} (${country.dialCode})`);
      setCountryValid(true);
      input?.setCustomValidity("");
    }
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
          aria-invalid={!countryValid}
          aria-describedby="journey-phone-help"
          placeholder="Search country or code"
          value={countrySearch}
          onChange={(event) => chooseCountry(event.target.value, event.currentTarget)}
          onBlur={(event) => restoreCountry(event.currentTarget)}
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
      <p id="journey-phone-help" className="fine">
        Search and select your country or its full calling code, then enter your national number. We save it in international format ({country.dialCode}).
      </p>
    </div>
  );
}
