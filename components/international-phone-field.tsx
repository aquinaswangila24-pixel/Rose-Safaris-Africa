"use client";

import { useMemo, useRef, useState } from "react";
import countries from "@/lib/country-calling-codes.json";

type Country = { name: string; iso2: string; dialCode: string };

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim();
}

export default function InternationalPhoneField() {
  const options = useMemo(() => countries as Country[], []);
  const kenya = options.find((item) => item.iso2 === "KE")!;
  const countryInput = useRef<HTMLInputElement>(null);
  const [country, setCountry] = useState<Country>(kenya);
  const [countrySearch, setCountrySearch] = useState(`${kenya.name} (${kenya.dialCode})`);
  const [countryValid, setCountryValid] = useState(true);
  const [showOptions, setShowOptions] = useState(false);
  const [nationalNumber, setNationalNumber] = useState("");

  const filteredOptions = useMemo(() => {
    const query = normalizeSearch(countrySearch);
    const selectedLabel = normalizeSearch(`${country.name} (${country.dialCode})`);
    if (!query || query === selectedLabel) return options;

    const digits = query.replace(/[^0-9]/g, "");
    return options.filter((item) => {
      const name = normalizeSearch(item.name);
      const iso2 = item.iso2.toLocaleLowerCase();
      const dialDigits = item.dialCode.replace(/[^0-9]/g, "");
      return name.includes(query) ||
        iso2 === query ||
        iso2.startsWith(query) ||
        (digits.length > 0 && dialDigits.startsWith(digits));
    });
  }, [countrySearch, country, options]);

  const digits = nationalNumber.replace(/[^0-9]/g, "");
  // Italy and San Marino retain a leading zero in their international numbers.
  const nationalDigits = ["IT", "SM"].includes(country.iso2) ? digits : digits.replace(/^0+/, "");
  const internationalNumber = countryValid && nationalDigits ? country.dialCode + nationalDigits : "";

  function chooseCountry(selected: Country) {
    setCountry(selected);
    setCountrySearch(`${selected.name} (${selected.dialCode})`);
    setCountryValid(true);
    if (countryInput.current) countryInput.current.setCustomValidity("");
    setShowOptions(false);
  }

  function searchCountry(value: string) {
    setCountrySearch(value);
    setCountryValid(false);
    setShowOptions(true);
    const query = normalizeSearch(value);
    const digitsQuery = query.replace(/[^0-9]/g, "");
    const exactMatches = options.filter((item) =>
      normalizeSearch(item.name) === query ||
      item.iso2.toLocaleLowerCase() === query ||
      (digitsQuery.length > 0 && item.dialCode.replace(/[^0-9]/g, "") === digitsQuery)
    );
    if (exactMatches.length === 1) {
      chooseCountry(exactMatches[0]);
    } else if (countryInput.current) {
      countryInput.current.setCustomValidity("Select a country from the results before submitting.");
    }
  }

  return (
    <div className="form-section">
      <label htmlFor="journey-phone-country">Phone number</label>
      <div className="form-row">
        <div className="phone-country-picker">
          <input
            ref={countryInput}
            id="journey-phone-country"
            type="search"
            autoComplete="off"
            aria-label="Search country or calling code"
            aria-expanded={showOptions && filteredOptions.length > 0}
            aria-controls="journey-phone-country-options"
            aria-invalid={!countryValid}
            aria-describedby="journey-phone-help"
            placeholder="Search country or +code"
            value={countrySearch}
            onFocus={() => setShowOptions(true)}
            onChange={(event) => searchCountry(event.target.value)}
            onBlur={(event) => {
              const next = event.relatedTarget;
              if (!(next instanceof Node) || !event.currentTarget.parentElement?.contains(next)) setShowOptions(false);
            }}
            required
          />
          {showOptions && (
            <ul id="journey-phone-country-options" className="phone-country-options" role="listbox">
              {filteredOptions.length > 0 ? filteredOptions.map((item) => (
                <li key={item.iso2}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={item.iso2 === country.iso2}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseCountry(item)}
                  >
                    <span>{item.name}</span><strong>{item.dialCode}</strong>
                  </button>
                </li>
              )) : (
                <li className="phone-country-empty" role="option" aria-disabled="true">
                  No matching country. Try its full name, two-letter code, or calling code.
                </li>
              )}
            </ul>
          )}
        </div>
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
        Kenya is selected by default. Search by country name, ISO code, or calling code (for example, United Kingdom, GB, or +44). Your number is saved in international format ({country.dialCode}).
      </p>
      {!countryValid && <p className="form-message" role="status">Select a country from the results before submitting.</p>}
    </div>
  );
}
