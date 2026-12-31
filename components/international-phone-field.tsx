"use client";

import { useMemo, useState } from "react";
import countries from "@/lib/country-calling-codes.json";

type Country = { name: string; iso2: string; dialCode: string };

export default function InternationalPhoneField() {
  const options = useMemo(() => countries as Country[], []);
  const [iso2, setIso2] = useState("KE");
  const [search, setSearch] = useState("");
  const [nationalNumber, setNationalNumber] = useState("");
  const [open, setOpen] = useState(false);
  const country = options.find((item) => item.iso2 === iso2) ?? options.find((item) => item.iso2 === "KE")!;
  const digits = nationalNumber.replace(/[^0-9]/g, "");
  const internationalNumber = digits ? country.dialCode + digits.replace(/^0+/, "") : "";
  const filtered = options.filter((item) => (item.name + " " + item.dialCode + " " + item.iso2).toLowerCase().includes(search.toLowerCase())).slice(0, 30);

  return (
    <div className="form-section">
      <label htmlFor="journey-phone-search">Phone number</label>
      <div className="form-row">
        <div className="international-phone-country">
          <input
            id="journey-phone-search"
            type="search"
            autoComplete="off"
            role="combobox"
            aria-expanded={open}
            aria-controls="journey-phone-options"
            aria-label="Search country or calling code"
            placeholder={country.name + " (" + country.dialCode + ")"}
            value={search}
            onFocus={() => setOpen(true)}
            onChange={(event) => { setSearch(event.target.value); setOpen(true); }}
            onKeyDown={(event) => {
              if (event.key === "Escape") { setOpen(false); setSearch(""); }
              if (event.key === "Enter" && filtered[0]) { event.preventDefault(); setIso2(filtered[0].iso2); setSearch(""); setOpen(false); }
            }}
          />
          {open && <div id="journey-phone-options" role="listbox" className="international-phone-options">
            {filtered.map((item) => <button type="button" role="option" aria-selected={item.iso2 === iso2} key={item.iso2} onClick={() => { setIso2(item.iso2); setSearch(""); setOpen(false); }}>
              {item.name} ({item.dialCode})
            </button>)}
            {filtered.length === 0 && <span>No matching country or calling code</span>}
          </div>}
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
      <p className="fine">Selected calling code: {country.dialCode}. Enter your number without the country code.</p>
    </div>
  );
}
