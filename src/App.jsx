import React, { useEffect, useRef, useState } from "react";
import { airports } from "./data/airports.js";

const AGENCY_NAME = "NOM DE L’AGENCE";

const fares = [
  { route: "PAR → DXB", city: "Paris — Dubaï", cabin: "Business", publicPrice: "4 280 €", agencyPrice: "2 990 €", saving: "−30 %", image: "dubai.jpg" },
  { route: "CDG → JFK", city: "Paris — New York", cabin: "Business", publicPrice: "5 140 €", agencyPrice: "3 590 €", saving: "−30 %", image: "new-york.jpg" },
  { route: "LYS → MLE", city: "Lyon — Malé", cabin: "Business", publicPrice: "6 750 €", agencyPrice: "4 390 €", saving: "−35 %", image: "hero-wing.jpg" },
  { route: "PAR → SIN", city: "Paris — Singapour", cabin: "First", publicPrice: "12 400 €", agencyPrice: "8 680 €", saving: "−30 %", image: "singapore.jpg" },
  { route: "NCE → DOH", city: "Nice — Doha", cabin: "Business", publicPrice: "3 960 €", agencyPrice: "2 770 €", saving: "−30 %", image: "dubai.jpg" },
];

const destinations = [
  { code: "DXB", city: "Dubaï", image: "dubai.jpg" },
  { code: "JFK", city: "New York", image: "new-york.jpg" },
  { code: "HND", city: "Tokyo", image: "tokyo.jpg" },
  { code: "DPS", city: "Bali", image: "bali.jpg" },
  { code: "SIN", city: "Singapour", image: "singapore.jpg" },
];
const steps = [
  { number: "01", title: "Envoyez votre route", text: "Départ, destination, dates et nombre de voyageurs. Même une demande encore flexible nous suffit." },
  { number: "02", title: "Obtenez votre prix", text: "Nous cherchons les options disponibles et vous répondons avec un tarif détaillé, sans engagement." },
  { number: "03", title: "Réservez", text: "Le tarif vous convient ? Nous vous guidons pour confirmer votre réservation et recevoir vos billets." },
];

const testimonials = [
  { quote: "Un tarif très compétitif et des échanges simples du début à la fin.", name: "Prénom à remplacer", detail: "Paris — Dubaï" },
  { quote: "J’ai pu comparer plusieurs options avant de choisir celle qui me convenait.", name: "Prénom à remplacer", detail: "Lyon — New York" },
  { quote: "Réponse rapide, billets reçus sans mauvaise surprise.", name: "Prénom à remplacer", detail: "Bordeaux — Singapour" },
];

const questions = [
  { question: "Comment se passe le paiement ?", answer: "Les modalités de paiement vous sont communiquées par email avec la proposition, avant toute confirmation. Ne transmettez jamais vos coordonnées bancaires par email." },
  { question: "Quel est votre délai de réponse ?", answer: "Nous faisons notre possible pour vous répondre rapidement pendant nos heures d’ouverture. Le délai peut varier selon la disponibilité des tarifs et les horaires de l’équipe." },
  { question: "Les billets sont-ils officiels ?", answer: "Oui. Une réservation confirmée donne lieu à un billet électronique émis par la compagnie aérienne ou son partenaire de réservation. Vérifiez les détails du billet avant le départ." },
  { question: "Puis-je modifier ou annuler mon billet ?", answer: "Cela dépend des conditions du tarif choisi et de la compagnie. Nous vous précisons les règles de modification et d’annulation avant votre réservation." },
  { question: "Avec quelles compagnies travaillez-vous ?", answer: "Les compagnies disponibles varient selon votre route, vos dates et les places proposées. Envoyez-nous votre itinéraire pour connaître les options du moment." },
];

function dateInputValue(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

function formatDate(value) {
  if (!value) return "À préciser";
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" })
    .format(new Date(`${value}T12:00:00`));
}

function airportLabel(airport) {
  return `${airport.code} – ${airport.city}`;
}

function AirportField({ id, label, value, onChange, error }) {
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const matches = value.trim()
    ? airports.filter((airport) => airportLabel(airport).toLocaleLowerCase().includes(value.toLocaleLowerCase())).slice(0, 6)
    : [];
  const listVisible = focused && matches.length > 0;
  const errorId = `${id}-error`;

  function chooseAirport(airport) {
    onChange(airportLabel(airport));
    setFocused(false);
  }

  function handleKeyDown(event) {
    if (!listVisible) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      chooseAirport(matches[activeIndex]);
    } else if (event.key === "Escape") {
      setFocused(false);
    }
  }

  return (
    <div className={`search-field airport-field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={listVisible}
        aria-controls={`${id}-options`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        placeholder="Code IATA ou ville"
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setActiveIndex(0);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
      />
      {listVisible && (
        <ul className="airport-options" id={`${id}-options`} role="listbox">
          {matches.map((airport, index) => (
            <li
              key={airport.code}
              role="option"
              aria-selected={index === activeIndex}
            >
              <button
                type="button"
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => chooseAirport(airport)}
              >
                <span>{airport.code}</span>
                <span>{airport.city}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <span className="field-error" id={errorId} aria-live="polite">{error}</span>}
    </div>
  );
}

function QuantityField({ label, value, minimum, onChange }) {
  return (
    <div className="quantity-field" role="group" aria-label={label}>
      <span className="search-label">{label}</span>
      <div className="quantity-control">
        <button
          type="button"
          aria-label={`Retirer un ${label.toLocaleLowerCase()}`}
          disabled={value <= minimum}
          onClick={() => onChange(Math.max(minimum, value - 1))}
        >
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button
          type="button"
          aria-label={`Ajouter un ${label.toLocaleLowerCase()}`}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

function SearchWidget({ onSearch, prefill, focusRequest }) {
  const [tab, setTab] = useState("flights");
  const [tripType, setTripType] = useState("roundTrip");
  const [flight, setFlight] = useState({
    origin: "",
    destination: "",
    departDate: "",
    returnDate: "",
    adults: 1,
    children: 0,
    cabin: "Business",
  });
  const [hotel, setHotel] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: 2,
    rooms: 1,
  });
  const [errors, setErrors] = useState({});
  const widgetRef = useRef(null);
  const today = dateInputValue();

  useEffect(() => {
    if (!prefill) return;
    setTab("flights");
    setTripType("roundTrip");
    setFlight((current) => ({
      ...current,
      origin: prefill.origin,
      destination: prefill.destination,
      cabin: prefill.cabin,
    }));
    setErrors({});
  }, [prefill]);

  useEffect(() => {
    if (!focusRequest) return undefined;
    setTab(focusRequest.tab);
    const frame = window.requestAnimationFrame(() => {
      widgetRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      const target = document.getElementById(focusRequest.tab === "hotels" ? "hotel-destination" : "flight-origin");
      target?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focusRequest]);

  function updateFlight(key, value) {
    setFlight((current) => ({ ...current, [key]: value }));
  }

  function updateHotel(key, value) {
    setHotel((current) => ({ ...current, [key]: value }));
  }

  function validateAndContinue(event) {
    event.preventDefault();
    const nextErrors = {};

    if (tab === "flights") {
      const origin = airports.find((airport) => airportLabel(airport) === flight.origin);
      const destination = airports.find((airport) => airportLabel(airport) === flight.destination);
      if (!origin) nextErrors.origin = "Choisissez un aéroport dans la liste.";
      if (!destination) nextErrors.destination = "Choisissez un aéroport dans la liste.";
      if (origin && destination && origin.code === destination.code) {
        nextErrors.destination = "L’arrivée doit être différente du départ.";
      }
      if (!flight.departDate) nextErrors.departDate = "Indiquez une date de départ.";
      else if (flight.departDate < today) nextErrors.departDate = "Choisissez une date à venir.";
      if (tripType === "roundTrip") {
        if (!flight.returnDate) nextErrors.returnDate = "Indiquez une date de retour.";
        else if (flight.departDate && flight.returnDate <= flight.departDate) {
          nextErrors.returnDate = "Le retour doit être après l’aller.";
        }
      }
      if (Object.keys(nextErrors).length === 0) {
        onSearch({ type: "flight", tripType, ...flight });
      }
    } else {
      if (!hotel.destination.trim()) nextErrors.hotelDestination = "Indiquez une destination.";
      if (!hotel.checkIn) nextErrors.checkIn = "Indiquez votre date d’arrivée.";
      else if (hotel.checkIn < today) nextErrors.checkIn = "Choisissez une date à venir.";
      if (!hotel.checkOut) nextErrors.checkOut = "Indiquez votre date de départ.";
      else if (hotel.checkIn && hotel.checkOut <= hotel.checkIn) {
        nextErrors.checkOut = "Le départ doit être après l’arrivée.";
      }
      if (Object.keys(nextErrors).length === 0) {
        onSearch({ type: "hotel", ...hotel });
      }
    }

    setErrors(nextErrors);
  }

  return (
    <section ref={widgetRef} className="search-widget" aria-labelledby="search-widget-title">
      <div className="search-widget-top">
        <p className="search-widget-kicker">RECHERCHE · SANS ENGAGEMENT</p>
        <h2 id="search-widget-title">Votre prochain départ</h2>
      </div>
      <div className="search-tabs" role="tablist" aria-label="Type de réservation">
        <button
          id="search-tab-flights"
          type="button"
          role="tab"
          aria-selected={tab === "flights"}
          aria-controls="search-panel"
          onClick={() => { setTab("flights"); setErrors({}); }}
        >
          Vols
        </button>
        <button
          id="search-tab-hotels"
          type="button"
          role="tab"
          aria-selected={tab === "hotels"}
          aria-controls="search-panel"
          onClick={() => { setTab("hotels"); setErrors({}); }}
        >
          Hôtels
        </button>
      </div>
      <form className="search-form" id="search-panel" role="tabpanel" aria-labelledby={`search-tab-${tab}`} onSubmit={validateAndContinue} noValidate>
        {tab === "flights" ? (
          <>
            <div className="trip-type" role="group" aria-label="Type de trajet">
              <button type="button" aria-pressed={tripType === "roundTrip"} onClick={() => setTripType("roundTrip")}>Aller-retour</button>
              <button type="button" aria-pressed={tripType === "oneWay"} onClick={() => setTripType("oneWay")}>Aller simple</button>
            </div>
            <div className="search-fields flight-fields">
              <AirportField id="flight-origin" label="DÉPART" value={flight.origin} onChange={(value) => updateFlight("origin", value)} error={errors.origin} />
              <AirportField id="flight-destination" label="ARRIVÉE" value={flight.destination} onChange={(value) => updateFlight("destination", value)} error={errors.destination} />
              <div className={`search-field${errors.departDate ? " has-error" : ""}`}>
                <label htmlFor="flight-depart">DATE ALLER</label>
                <input id="flight-depart" type="date" min={today} value={flight.departDate} aria-invalid={Boolean(errors.departDate)} aria-describedby={errors.departDate ? "flight-depart-error" : undefined} onChange={(event) => updateFlight("departDate", event.target.value)} />
                {errors.departDate && <span className="field-error" id="flight-depart-error" aria-live="polite">{errors.departDate}</span>}
              </div>
              {tripType === "roundTrip" && (
                <div className={`search-field${errors.returnDate ? " has-error" : ""}`}>
                  <label htmlFor="flight-return">DATE RETOUR</label>
                  <input id="flight-return" type="date" min={flight.departDate || today} value={flight.returnDate} aria-invalid={Boolean(errors.returnDate)} aria-describedby={errors.returnDate ? "flight-return-error" : undefined} onChange={(event) => updateFlight("returnDate", event.target.value)} />
                  {errors.returnDate && <span className="field-error" id="flight-return-error" aria-live="polite">{errors.returnDate}</span>}
                </div>
              )}
              <QuantityField label="ADULTES" value={flight.adults} minimum={1} onChange={(value) => updateFlight("adults", value)} />
              <QuantityField label="ENFANTS" value={flight.children} minimum={0} onChange={(value) => updateFlight("children", value)} />
              <div className="search-field cabin-field">
                <label htmlFor="flight-cabin">CLASSE</label>
                <select id="flight-cabin" value={flight.cabin} onChange={(event) => updateFlight("cabin", event.target.value)}>
                  <option>Business</option>
                  <option>First</option>
                </select>
              </div>
            </div>
          </>
        ) : (
          <div className="search-fields hotel-fields">
            <div className={`search-field${errors.hotelDestination ? " has-error" : ""}`}>
              <label htmlFor="hotel-destination">DESTINATION</label>
              <input id="hotel-destination" type="text" placeholder="Ex. Bali, Indonésie" value={hotel.destination} aria-invalid={Boolean(errors.hotelDestination)} aria-describedby={errors.hotelDestination ? "hotel-destination-error" : undefined} onChange={(event) => updateHotel("destination", event.target.value)} />
              {errors.hotelDestination && <span className="field-error" id="hotel-destination-error" aria-live="polite">{errors.hotelDestination}</span>}
            </div>
            <div className={`search-field${errors.checkIn ? " has-error" : ""}`}>
              <label htmlFor="hotel-check-in">ARRIVÉE</label>
              <input id="hotel-check-in" type="date" min={today} value={hotel.checkIn} aria-invalid={Boolean(errors.checkIn)} aria-describedby={errors.checkIn ? "hotel-check-in-error" : undefined} onChange={(event) => updateHotel("checkIn", event.target.value)} />
              {errors.checkIn && <span className="field-error" id="hotel-check-in-error" aria-live="polite">{errors.checkIn}</span>}
            </div>
            <div className={`search-field${errors.checkOut ? " has-error" : ""}`}>
              <label htmlFor="hotel-check-out">DÉPART</label>
              <input id="hotel-check-out" type="date" min={hotel.checkIn || today} value={hotel.checkOut} aria-invalid={Boolean(errors.checkOut)} aria-describedby={errors.checkOut ? "hotel-check-out-error" : undefined} onChange={(event) => updateHotel("checkOut", event.target.value)} />
              {errors.checkOut && <span className="field-error" id="hotel-check-out-error" aria-live="polite">{errors.checkOut}</span>}
            </div>
            <QuantityField label="VOYAGEURS" value={hotel.guests} minimum={1} onChange={(value) => updateHotel("guests", value)} />
            <QuantityField label="CHAMBRES" value={hotel.rooms} minimum={1} onChange={(value) => updateHotel("rooms", value)} />
          </div>
        )}
        <div className="search-submit-row">
          <p>Tarifs selon dates et disponibilités.</p>
          <button className="button button-dark" type="submit">Obtenir mon prix <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>
  );
}

function QuoteSummary({ search }) {
  const isFlight = search.type === "flight";
  const originCode = search.origin?.split(" – ")[0] || "";
  const destinationCode = search.destination?.split(" – ")[0] || "";
  const passengerCount = isFlight
    ? `${search.adults} adulte${search.adults === 1 ? "" : "s"}${search.children ? `, ${search.children} enfant${search.children === 1 ? "" : "s"}` : ""}`
    : `${search.guests} voyageurs · ${search.rooms} chambre${search.rooms === 1 ? "" : "s"}`;

  return (
    <aside className="quote-summary" aria-label="Récapitulatif du voyage">
      <p className="quote-kicker">RÉCAPITULATIF · {isFlight ? "VOL" : "HÔTEL"}</p>
      {isFlight ? (
        <>
          <div className="quote-route">
            <span>{originCode}</span><span aria-hidden="true">→</span><span>{destinationCode}</span>
          </div>
          <p className="quote-cities">{search.origin} — {search.destination}</p>
          <dl>
            <div><dt>ALLER</dt><dd>{formatDate(search.departDate)}</dd></div>
            {search.tripType === "roundTrip" && <div><dt>RETOUR</dt><dd>{formatDate(search.returnDate)}</dd></div>}
            <div><dt>VOYAGEURS</dt><dd>{passengerCount}</dd></div>
            <div><dt>CLASSE</dt><dd>{search.cabin}</dd></div>
          </dl>
        </>
      ) : (
        <>
          <h2>{search.destination}</h2>
          <dl>
            <div><dt>ARRIVÉE</dt><dd>{formatDate(search.checkIn)}</dd></div>
            <div><dt>DÉPART</dt><dd>{formatDate(search.checkOut)}</dd></div>
            <div><dt>VOYAGEURS</dt><dd>{passengerCount}</dd></div>
          </dl>
        </>
      )}
    </aside>
  );
}

function QuoteForm({ search, onBack, onComplete }) {
  const titleRef = useRef(null);
  const [contact, setContact] = useState({
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+33",
    phone: "",
    flexibility: "exact",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();
    function handleDialogKeys(event) {
      if (event.key === "Escape") {
        if (!submittingRef.current) onBack();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = titleRef.current?.closest(".quote-screen");
      const focusable = dialog?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if ((event.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current))
        || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener("keydown", handleDialogKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleDialogKeys);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onBack]);

  function updateContact(key, value) {
    setContact((current) => ({ ...current, [key]: value }));
  }

  async function submitQuote(event) {
    event.preventDefault();
    if (submittingRef.current) return;
    const nextErrors = {};
    if (!contact.title) nextErrors.title = "Choisissez une civilité.";
    if (!contact.firstName.trim()) nextErrors.firstName = "Indiquez votre prénom.";
    if (!contact.lastName.trim()) nextErrors.lastName = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) nextErrors.email = "Vérifiez votre adresse email.";
    if (contact.phone.replace(/\D/g, "").length < 7) nextErrors.phone = "Vérifiez votre numéro de téléphone.";
    if (!contact.consent) nextErrors.consent = "Votre accord est nécessaire pour être recontacté(e).";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    const requestData = {
      reference: `VX-${Math.floor(10000 + Math.random() * 90000)}`,
      search,
      contact: {
        ...contact,
        phone: `${contact.countryCode} ${contact.phone.trim()}`,
      },
    };
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    console.log("Demande de devis simulée :", requestData);
    submittingRef.current = false;
    setIsSubmitting(false);
    onComplete(requestData);
  }

  const fieldError = (key) => errors[key] && <span className="field-error" id={`contact-${key}-error`} aria-live="polite">{errors[key]}</span>;

  return (
    <div className="quote-screen" role="dialog" aria-modal="true" aria-labelledby="quote-title" aria-busy={isSubmitting}>
      <div className="quote-topbar">
        <button type="button" className="quote-back" onClick={onBack} disabled={isSubmitting}>← Modifier la recherche</button>
        <span className="quote-step-label">DEMANDE DE DEVIS · 02 / 02</span>
      </div>
      <div className="quote-layout">
        <div className="quote-intro">
          <p className="section-index">VOTRE VOYAGE</p>
          <h1 id="quote-title" ref={titleRef} tabIndex={-1}>Votre<br /><em>demande.</em></h1>
          <QuoteSummary search={search} />
        </div>
        <form className="contact-form" onSubmit={submitQuote} noValidate>
          <p className="quote-kicker">COORDONNÉES DU VOYAGEUR</p>
          <div className="contact-fields">
            <div className={`search-field${errors.title ? " has-error" : ""}`}>
              <label htmlFor="contact-title">CIVILITÉ</label>
              <select id="contact-title" value={contact.title} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "contact-title-error" : undefined} onChange={(event) => updateContact("title", event.target.value)}>
                <option value="">Choisir</option><option value="Mme">Mme</option><option value="M.">M.</option><option value="Mx">Mx</option>
              </select>
              {fieldError("title")}
            </div>
            <div className={`search-field${errors.firstName ? " has-error" : ""}`}>
              <label htmlFor="contact-first-name">PRÉNOM</label>
              <input id="contact-first-name" autoComplete="given-name" value={contact.firstName} aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "contact-firstName-error" : undefined} onChange={(event) => updateContact("firstName", event.target.value)} />
              {fieldError("firstName")}
            </div>
            <div className={`search-field${errors.lastName ? " has-error" : ""}`}>
              <label htmlFor="contact-last-name">NOM</label>
              <input id="contact-last-name" autoComplete="family-name" value={contact.lastName} aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "contact-lastName-error" : undefined} onChange={(event) => updateContact("lastName", event.target.value)} />
              {fieldError("lastName")}
            </div>
            <div className={`search-field${errors.email ? " has-error" : ""}`}>
              <label htmlFor="contact-email">EMAIL</label>
              <input id="contact-email" type="email" autoComplete="email" value={contact.email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} onChange={(event) => updateContact("email", event.target.value)} />
              {fieldError("email")}
            </div>
            <div className={`search-field phone-field${errors.phone ? " has-error" : ""}`}>
              <label htmlFor="contact-phone">TÉLÉPHONE</label>
              <div className="phone-inputs">
                <select aria-label="Indicatif pays" value={contact.countryCode} onChange={(event) => updateContact("countryCode", event.target.value)}>
                  <option value="+33">+33 FR</option><option value="+32">+32 BE</option><option value="+41">+41 CH</option><option value="+1">+1 US</option>
                </select>
                <input id="contact-phone" type="tel" autoComplete="tel-national" value={contact.phone} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "contact-phone-error" : undefined} onChange={(event) => updateContact("phone", event.target.value)} />
              </div>
              {fieldError("phone")}
            </div>
          </div>
          <fieldset className="flexibility-field">
            <legend>FLEXIBILITÉ DES DATES</legend>
            <label><input type="radio" name="date-flexibility" value="exact" checked={contact.flexibility === "exact"} onChange={(event) => updateContact("flexibility", event.target.value)} /> Dates exactes</label>
            <label><input type="radio" name="date-flexibility" value="plus-minus-3" checked={contact.flexibility === "plus-minus-3"} onChange={(event) => updateContact("flexibility", event.target.value)} /> ± 3 jours</label>
          </fieldset>
          <div className="search-field message-field">
            <label htmlFor="contact-message">MESSAGE <span>(FACULTATIF)</span></label>
            <textarea id="contact-message" rows="3" value={contact.message} onChange={(event) => updateContact("message", event.target.value)} />
          </div>
          <div className="consent-field">
            <label>
              <input type="checkbox" checked={contact.consent} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "contact-consent-error" : undefined} onChange={(event) => updateContact("consent", event.target.checked)} />
              <span>J’accepte d’être recontacté(e) au sujet de ma demande.</span>
            </label>
            {fieldError("consent")}
          </div>
          {Object.keys(errors).length > 0 && <p className="form-error-summary" role="alert" aria-live="assertive">Vérifiez les champs signalés avant de continuer.</p>}
          <button type="submit" className="button button-dark quote-submit" disabled={isSubmitting}>
            {isSubmitting ? "Envoi en cours…" : "Envoyer ma demande"} <span aria-hidden="true">{isSubmitting ? "…" : "→"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

function Confirmation({ requestData, onNewSearch }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();
    function trapDialogFocus(event) {
      if (event.key !== "Tab") return;
      const dialog = titleRef.current?.closest(".quote-screen");
      const focusable = dialog?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if ((event.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current))
        || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener("keydown", trapDialogFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", trapDialogFocus);
    };
  }, []);

  return (
    <div className="quote-screen" role="dialog" aria-modal="true" aria-labelledby="confirmation-title">
      <div className="quote-topbar">
        <span className="quote-step-label">DEMANDE DE DEVIS · CONFIRMATION</span>
        <span className="quote-step-label">SIMULATION EN LIGNE</span>
      </div>
      <div className="confirmation-layout">
        <div className="confirmation-copy">
          <p className="section-index">DEMANDE ENREGISTRÉE</p>
          <h1 id="confirmation-title" ref={titleRef} tabIndex={-1}>Demande<br /><em>envoyée.</em></h1>
          <p className="confirmation-reference-label">NUMÉRO DE DOSSIER</p>
          <p className="confirmation-reference">{requestData.reference}</p>
          <p className="confirmation-response">Un conseiller vous répond par email sous 2 heures avec votre meilleur prix.</p>
          <p className="confirmation-disclaimer">Cette démonstration est simulée : aucune donnée n’a été transmise à l’agence.</p>
          <button type="button" className="button button-dark confirmation-start-over" onClick={onNewSearch}>Nouvelle recherche <span aria-hidden="true">→</span></button>
        </div>
        <QuoteSummary search={requestData.search} />
      </div>
    </div>
  );
}

function ActionButton({ children, onClick, className = "" }) {
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

function FlipText({ children }) {
  const text = String(children);

  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className="flip-text" aria-hidden="true">
        {Array.from(text, (character, index) => (
          <span
            className="flip-character"
            key={`${character}-${index}`}
            style={{ "--char-index": index }}
          >
            {character === " " ? "\u00a0" : character}
          </span>
        ))}
      </span>
    </>
  );
}

function Header({ onRequestPrice }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#accueil" aria-label={`${AGENCY_NAME}, accueil`}>
        {AGENCY_NAME}<span className="wordmark-period">.</span>
      </a>
      <nav className="main-nav" aria-label="Navigation principale">
        <a href="#offres">Offres</a>
        <a href="#methode">Comment ça marche</a>
        <a href="#faq">FAQ</a>
      </nav>
      <ActionButton className="header-contact" onClick={() => onRequestPrice("flights")}>
        Obtenir mon prix <span aria-hidden="true">→</span>
      </ActionButton>
    </header>
  );
}

function BoardingPass() {
  const barcode = "101101001110100101101110010101001101011101001011010011101010110101001110010101101";

  return (
    <aside className="boarding-pass" aria-label="Carte d’embarquement exemple">
      <div className="pass-topline">
        <span>CARTE D’EMBARQUEMENT</span>
        <span>EXEMPLE</span>
      </div>
      <div className="pass-route">
        <div>
          <span className="airport-code">PAR</span>
          <span className="airport-city">PARIS</span>
        </div>
        <svg className="route-drawing" viewBox="0 0 180 56" role="img" aria-label="Itinéraire Paris vers Dubaï">
          <path className="route-path" pathLength="1" d="M8 28 C52 28 128 28 172 28" />
          <g className="route-plane">
            <animateMotion begin="indefinite" dur="3.5s" repeatCount="1" fill="freeze" rotate="auto" path="M8 28 C52 28 128 28 172 28" />
            <path d="M-7 0 L-2 -2 L1 -9 L4 -9 L3 -2 L9 1 L9 3 L2 2 L0 7 L-2 7 L-2 2 L-7 2 Z" />
          </g>
        </svg>
        <div className="route-destination">
          <span className="airport-code">DXB</span>
          <span className="airport-city">DUBAÏ</span>
        </div>
      </div>
      <div className="pass-detail">
        <div><span>PASSAGER</span><strong>VOTRE NOM</strong></div>
        <div><span>CLASSE</span><strong>BUSINESS</strong></div>
      </div>
      <div className="pass-detail pass-flight-info">
        <div><span>SIÈGE</span><strong>02A</strong></div>
        <div><span>PORTE</span><strong>F12</strong></div>
        <div><span>EMBARQUEMENT</span><strong>19:45</strong></div>
      </div>
      <div className="boarding-barcode" aria-hidden="true">
        {Array.from(barcode, (bar, index) => (
          <span className={bar === "1" ? "barcode-bar" : "barcode-space"} key={index} />
        ))}
      </div>
      <div className="pass-foot">
        <span>EXEMPLE DE PROPOSITION</span>
        <span>À CONFIRMER</span>
      </div>
    </aside>
  );
}

function Hero({ onSearch, onRequestPrice, prefill, focusRequest, widgetRevision }) {
  return (
    <section className="hero" id="accueil">
      <img className="hero-photo clip-reveal" src="/images/hero-wing.jpg" alt="" loading="eager" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-layout page-wrap">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="hero-kicker-rule" /> BUSINESS &amp; FIRST · JUSQU’À −70 %</p>
          <h1>La cabine<br />avant le prix.<br /><em>Ou presque.</em></h1>
          <p className="hero-lede">
            Des tarifs négociés selon votre itinéraire et vos dates, sans compromis sur la cabine.
          </p>
          <ActionButton className="button button-paper" onClick={() => onRequestPrice("flights")}>
            Obtenir mon prix <span aria-hidden="true">→</span>
          </ActionButton>
          <p className="hero-note">Une demande, un tarif clair. Sans obligation de réserver.</p>
        </div>
        <BoardingPass />
        <SearchWidget key={widgetRevision} onSearch={onSearch} prefill={prefill} focusRequest={focusRequest} />
        <div className="hero-index" aria-hidden="true">
          <span>01 / VOYAGES LONG-COURRIERS</span>
          <span>PARIS · 48°51′ N / 2°21′ E</span>
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  return (
    <section className="destinations-section" aria-labelledby="destinations-title">
      <div className="destinations-heading">
        <p className="section-index">02 / DESTINATIONS</p>
        <h2 id="destinations-title">Quelques pistes<br /><em>pour partir loin.</em></h2>
      </div>
      <div className="destination-grid">
        {destinations.map((destination) => (
          <figure className="destination-card" key={destination.code}>
            <img className="destination-photo clip-reveal" src={`/images/${destination.image}`} alt="" loading="lazy" />
            <figcaption>
              <span>{destination.code}</span>
              <span>{destination.city}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function DestinationMarquee() {
  const places = "PARIS · DUBAÏ · NEW YORK · TOKYO · SINGAPOUR · BALI ·";

  return (
    <div className="destination-marquee" role="img" aria-label="Paris, Dubaï, New York, Tokyo, Singapour et Bali">
      <div className="marquee-track" aria-hidden="true">
        <span>{places}</span>
        <span>{places}</span>
      </div>
    </div>
  );
}

function OfferStrip() {
  return (
    <section className="offer-strip" id="offres" aria-label="Nos offres">
      <p className="offer-section-index">03 / OFFRES</p>
      <div className="offer-item">
        <span className="offer-label">01 / EN CABINE</span>
        <p>Vols <strong>Business &amp; First</strong><br />jusqu’à <strong className="offer-discount">−70 %</strong></p>
      </div>
      <div className="offer-item">
        <span className="offer-label">02 / À DESTINATION</span>
        <p>Hôtels sélectionnés<br />jusqu’à <strong className="offer-discount">−50 %</strong></p>
      </div>
      <p className="offer-aside">De belles adresses,<br />au juste prix.</p>
    </section>
  );
}

function FareTable({ onFareSelect }) {
  return (
    <section className="fares-section" aria-labelledby="fares-title">
      <div className="fares-inner page-wrap">
        <div className="section-heading">
          <div>
            <p className="section-index">04 / TARIFS &amp; DISPONIBILITÉS</p>
            <h2 id="fares-title">Quelques routes,<br /><em>à titre d’exemple.</em></h2>
          </div>
          <p className="section-intro">Une idée des tarifs que nous pouvons rechercher. Chaque proposition est recalculée selon vos dates et les places disponibles.</p>
        </div>
        <div className="fare-board clip-reveal" aria-label="Tableau des tarifs">
          <p className="fare-caption">EXEMPLES DE TARIFS · ALLER-RETOUR · PRIX PAR PERSONNE</p>
          <div className="fare-table-wrap">
            <table className="fare-table">
              <thead>
                <tr>
                  <th scope="col">ROUTE / DESTINATION</th>
                  <th scope="col">CABINE</th>
                  <th scope="col">PRIX PUBLIC*</th>
                  <th scope="col">PRIX AGENCE*</th>
                  <th scope="col">ÉCART</th>
                  <th scope="col"><span className="visually-hidden">Demander un tarif</span></th>
                </tr>
              </thead>
              <tbody>
                {fares.map((fare) => (
                  <tr className="fare-row" key={fare.route}>
                    <td className="route-cell" data-label="ROUTE / DESTINATION">
                      <span className="route-cell-inner">
                        <span className="route-thumb" aria-hidden="true">
                          <img src={`/images/${fare.image}`} alt="" loading="lazy" />
                        </span>
                        <span className="route-meta">
                          <span className="table-route"><FlipText>{fare.route}</FlipText></span>
                          <span className="table-city">{fare.city}</span>
                        </span>
                      </span>
                    </td>
                    <td data-label="CABINE"><FlipText>{fare.cabin}</FlipText></td>
                    <td data-label="PRIX PUBLIC*"><del><FlipText>{fare.publicPrice}</FlipText></del></td>
                    <td data-label="PRIX AGENCE*"><strong className="table-agency-price"><FlipText>{fare.agencyPrice}</FlipText></strong></td>
                    <td data-label="ÉCART"><span className="table-saving"><FlipText>{fare.saving}</FlipText></span></td>
                    <td className="table-action">
                      <ActionButton className="text-link" onClick={() => onFareSelect(fare)}>
                        Obtenir mon prix <span aria-hidden="true">→</span>
                      </ActionButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fare-board-footer"><span>VOL · CLASSE · TARIF</span><span>MISE À JOUR SUR DEMANDE</span></p>
        </div>
        <p className="fine-print">* Exemples de tarifs, variables selon les dates et disponibilités. Prix indicatifs, à confirmer au moment de votre demande. Les prix publics comparés peuvent varier selon les conditions tarifaires.</p>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="method-section" id="methode">
      <div className="page-wrap">
        <div className="section-heading method-heading">
          <div>
            <p className="eyebrow">05 / COMMENT ÇA MARCHE</p>
            <h2>Trois étapes.<br /><em>Pas de détour.</em></h2>
          </div>
          <p className="section-intro">Le bon tarif dépend de votre voyage. On commence par votre itinéraire, pas par un formulaire interminable.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hotels({ onRequestPrice }) {
  return (
    <section className="hotel-section">
      <img className="hotel-photo clip-reveal" src="/images/singapore.jpg" alt="" loading="lazy" />
      <div className="hotel-shade" aria-hidden="true" />
      <div className="hotel-layout page-wrap">
        <div className="hotel-marker">06 /<br />SÉJOURS<br />&amp; ESCALES</div>
        <div className="hotel-copy">
          <p className="eyebrow">HÔTELS · JUSQU’À −50 %</p>
          <h2>Une belle chambre.<br /><em>Un prix plus doux.</em></h2>
          <p>Nous pouvons aussi chercher votre hôtel, avec des réductions pouvant aller jusqu’à −50 %. Indiquez-nous votre destination et vos dates : nous regarderons les offres disponibles.</p>
          <ActionButton className="button button-paper" onClick={() => onRequestPrice("hotels")}>
            Obtenir mon prix <span aria-hidden="true">→</span>
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="trust-section">
      <div className="page-wrap trust-layout">
        <div className="reviews">
          <p className="eyebrow">07 / CARNET DE VOYAGEURS</p>
          <h2>Leurs mots,<br /><em>après le retour.</em></h2>
          <p className="edit-note">Exemples de mise en page — à remplacer par des avis authentiques de vos clients.</p>
          <div className="review-list">
            {testimonials.map((review, index) => (
              <figure className="review" key={`${review.name}-${index}`}>
                <blockquote>« {review.quote} »</blockquote>
                <figcaption><span>{review.name}</span><span>{review.detail}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <aside className="pricing-note">
          <p className="eyebrow">DERRIÈRE LE TARIF</p>
          <h2>Pourquoi<br /><em>ces prix ?</em></h2>
          <p>[À COMPLÉTER PAR L’AGENCE : expliquez ici, en quelques phrases, l’origine de vos tarifs, vos partenariats éventuels et ce qui est inclus dans une réservation.]</p>
          <span className="note-reference">À RENSEIGNER AVANT PUBLICATION</span>
        </aside>
      </div>
    </section>
  );
}

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(0);

  return (
    <section className="faq-section page-wrap" id="faq">
      <div className="faq-heading">
        <p className="eyebrow">08 / FAQ · AVANT DE PARTIR</p>
        <h2>Les questions<br /><em>qui reviennent.</em></h2>
      </div>
      <div className="faq-list">
        {questions.map((item, index) => (
          <article className={`faq-item${openQuestion === index ? " is-open" : ""}`} key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={openQuestion === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
              >
                <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true">{openQuestion === index ? "−" : "+"}</span>
              </button>
            </h3>
            {openQuestion === index && (
              <p className="faq-answer" id={`faq-answer-${index}`} hidden={openQuestion !== index}>{item.answer}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCallout({ onRequestPrice }) {
  return (
    <section className="final-callout">
      <div className="page-wrap final-callout-inner">
        <div>
          <p className="eyebrow">09 / VOTRE PROCHAINE ÉTAPE</p>
          <h2>Envoyez-nous<br /><em>votre route.</em></h2>
        </div>
        <div className="final-action">
          <p>Une destination en tête ? Dates fixes ou flexibles ? Dites-nous tout.</p>
          <ActionButton className="button button-paper" onClick={() => onRequestPrice("flights")}>
            Obtenir mon prix <span aria-hidden="true">→</span>
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="wordmark footer-wordmark" href="#accueil">{AGENCY_NAME}<span className="wordmark-period">.</span></a>
        <p>Des billets bien choisis.<br />Des voyages qui commencent bien.</p>
        <div className="footer-contact-details">
          <a href="mailto:contact@exemple.fr">contact@exemple.fr</a>
          <a href="tel:+33123456789">+33 1 23 45 67 89</a>
          <span>Coordonnées factices — à remplacer</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {AGENCY_NAME}</span>
        <span>Mentions légales — à compléter</span>
        <span>FAIT POUR PRENDRE LE LARGE</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [bookingStep, setBookingStep] = useState("search");
  const [search, setSearch] = useState(null);
  const [requestData, setRequestData] = useState(null);
  const [farePrefill, setFarePrefill] = useState(null);
  const [widgetRequest, setWidgetRequest] = useState(null);
  const [widgetRevision, setWidgetRevision] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll(".hero, .destination-card, .fares-section, .hotel-section, .route-drawing");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealContent = (target) => {
      target.classList.add("is-visible");
      target.querySelectorAll(".clip-reveal").forEach((element) => element.classList.add("is-visible"));
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(revealContent);
      return undefined;
    }

    root.classList.add("has-scroll-effects");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealContent(entry.target);
            const motion = entry.target.querySelector("animateMotion");
            if (motion && typeof motion.beginElement === "function") {
              motion.beginElement();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      root.classList.remove("has-scroll-effects");
    };
  }, []);

  function openQuote(searchRequest) {
    setSearch(searchRequest);
    setBookingStep("form");
  }

  function requestPrice(tab = "flights", prefill = null) {
    setFarePrefill(prefill);
    setWidgetRequest((current) => ({ tab, id: (current?.id || 0) + 1 }));
    setBookingStep("search");
  }

  function requestFare(fare) {
    const [originCode, destinationCode] = fare.route.split(" → ");
    const origin = airports.find((airport) => airport.code === originCode);
    const destination = airports.find((airport) => airport.code === destinationCode);
    if (!origin || !destination) {
      throw new Error(`Aéroport absent de la liste locale pour le tarif ${fare.route}.`);
    }
    requestPrice("flights", {
      origin: airportLabel(origin),
      destination: airportLabel(destination),
      cabin: fare.cabin,
    });
  }

  function completeQuote(data) {
    setRequestData(data);
    setBookingStep("confirmation");
  }

  function startNewSearch() {
    setSearch(null);
    setRequestData(null);
    setFarePrefill(null);
    setWidgetRevision((revision) => revision + 1);
    setWidgetRequest((current) => ({ tab: "flights", id: (current?.id || 0) + 1 }));
    setBookingStep("search");
  }

  function returnToSearch() {
    setBookingStep("search");
  }

  return (
    <>
      <Header onRequestPrice={requestPrice} />
      <main>
        <Hero
          onSearch={openQuote}
          onRequestPrice={requestPrice}
          prefill={farePrefill}
          focusRequest={widgetRequest}
        widgetRevision={widgetRevision}
        />
        <Destinations />
        <DestinationMarquee />
        <OfferStrip />
        <FareTable onFareSelect={requestFare} />
        <Method />
        <Hotels onRequestPrice={requestPrice} />
        <Trust />
        <FAQ />
        <FinalCallout onRequestPrice={requestPrice} />
      </main>
      <Footer />
      {bookingStep === "form" && search && <QuoteForm search={search} onBack={returnToSearch} onComplete={completeQuote} />}
      {bookingStep === "confirmation" && requestData && <Confirmation requestData={requestData} onNewSearch={startNewSearch} />}
    </>
  );
}
