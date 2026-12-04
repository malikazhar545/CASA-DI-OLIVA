import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  banquet,
  cateringFaq,
  categories,
  dishes,
  documents,
  gallery,
  galleryCategories,
  hoursNotice,
  paths,
  priceNote,
  shortHours,
  signatureDishes,
  site,
  type Category,
} from "./content";
import { BookingAside, BookingForm, InquiryForm } from "./forms";
import {
  Button,
  CTA,
  GalleryGrid,
  HoursTable,
  Icon,
  MapPlaceholder,
  MenuRow,
  PageIntro,
  Photo,
  SectionHeading,
  TextLink,
  type IconName,
} from "./ui";

function SignatureDishes() {
  return (
    <div className="signature-grid">
      {signatureDishes.map((dish) => (
        <article key={dish.name} className="signature-card">
          <Photo photo={dish.photo!} />
          <div className="signature-info">
            <div className="signature-top">
              <span className="eyebrow">{dish.category}</span>
              <span className="signature-price">
                {site.currency.symbol}
                {dish.price}
              </span>
            </div>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="home-hero">
        <Photo photo="hero" eager decorative />
        <div className="hero-veil" />
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow ruled">
              Italian kitchen <span aria-hidden="true">·</span> Shared moments
            </p>
            <h1>
              A little Italy.
              <br />
              <em>A table for you.</em>
            </h1>
            <p className="lead">
              Handmade pasta, plates to pass around, and a good reason to linger a little longer.
            </p>
            <div className="actions">
              <Button to={paths.booking} arrow>
                Book a Table
              </Button>
              <Button to={paths.menu} variant="light">
                Explore the Menu
              </Button>
            </div>
          </div>
          <Link className="hero-discovery" to={paths.menu}>
            <Photo photo="burrata" />
            <span><small>A taste of the season</small><strong>Something to share.</strong><span>Discover our menu</span></span>
          </Link>
        </div>
      </section>
      <div className="practical-strip">
        <div className="shell practical-grid">
          <QuickLink icon="clock" label="Visiting hours" text={shortHours} to={paths.hours} />
          <QuickLink
            icon="pin"
            label="Find us"
            text={site.contact.address || "Location to be confirmed"}
            to={paths.contact}
          />
          <QuickLink
            icon="group"
            label="Private dining"
            text="Gather around our table"
            to={paths.banquet}
          />
        </div>
      </div>
      <section className="shell section story-layout">
        <div className="story-photos">
          <Photo photo="hands" className="story-main" />
          <div className="story-detail">
            <Photo photo="tagliatelle" />
          </div>
        </div>
        <div className="story-copy">
          <SectionHeading eyebrow="The spirit of the table">
            Made to be <em>shared.</em>
          </SectionHeading>
          <p>
            At {site.name}, the best meals begin with something in the middle of the table. Pass the
            burrata, pour another glass, and make an evening of it.
          </p>
          <p>
            Our idea of a trattoria is simple: cook with care, welcome people warmly, and leave room
            for one more.
          </p>
          <TextLink to={paths.about}>Get to know us</TextLink>
          <div className="story-signature" aria-hidden="true">Buon appetito.</div>
        </div>
      </section>
      <section className="section featured-menu">
        <div className="shell">
          <div className="section-top">
            <SectionHeading eyebrow="From the kitchen">
              A taste of <em>the table.</em>
            </SectionHeading>
            <p>Start with something to share, then see where the evening takes you.</p>
          </div>
          <SignatureDishes />
          <div className="section-bottom">
            <p className="fine-print">{priceNote}</p>
            <Button to={paths.menu} variant="outline" arrow>
              View Full Menu
            </Button>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="feature-split olive">
          <Photo photo="long-table" />
          <div className="feature-copy">
            <SectionHeading eyebrow="Private dining">
              For the moments <em>worth gathering.</em>
            </SectionHeading>
            <p>
              Birthdays, reunions, and evenings when the whole table should be yours. Tell us what
              you have in mind.
            </p>
            <Button to={paths.banquet} variant="light" arrow>
              Explore Private Dining
            </Button>
          </div>
        </div>
      </section>
      <section className="catering-feature parchment">
        <div className="shell catering-layout">
          <div>
            <SectionHeading eyebrow="Catering">
              Bring the table together, <em>anywhere.</em>
            </SectionHeading>
            <p>
              Sharing platters and an Italian-inspired spread for gatherings away from the
              restaurant. Start by telling us about your event.
            </p>
            <TextLink to={`${paths.catering}#catering-inquiry`}>Enquire About Catering</TextLink>
          </div>
          <Photo photo="platters" />
        </div>
      </section>
      <section className="shell section">
        <div className="section-top">
          <SectionHeading eyebrow="The gallery">
            Around <em>our table.</em>
          </SectionHeading>
          <TextLink to={paths.gallery}>Visit the Gallery</TextLink>
        </div>
        <GalleryGrid items={[gallery[3], gallery[5], gallery[10], gallery[11]]} preview />
      </section>
      <section className="visit-section parchment">
        <div className="shell section visit-layout">
          <div>
            <SectionHeading eyebrow="Come on in">
              Plan <em>your visit.</em>
            </SectionHeading>
            <p>{site.contact.address || "Restaurant address to be confirmed."}</p>
            <p>
              <strong>{shortHours}</strong>
              <br />
              <span className="fine-print">{hoursNotice}</span>
            </p>
            <div className="actions">
              <Button to={paths.booking} arrow>
                Book a Table
              </Button>
              <TextLink to={paths.hours}>Visiting Hours</TextLink>
            </div>
          </div>
          <MapPlaceholder />
        </div>
      </section>
    </>
  );
}
function QuickLink({
  icon,
  label,
  text,
  to,
}: {
  icon: IconName;
  label: string;
  text: string;
  to: string;
}) {
  return (
    <Link className="quick-link" to={to}>
      <span className="quick-icon">
        <Icon name={icon} size={23} />
      </span>
      <span>
        <strong>{label}</strong>
        <small>{text}</small>
      </span>
      <Icon name="arrow" size={17} />
    </Link>
  );
}

export function About() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title={
          <>
            Come hungry.
            <br />
            <em>Stay awhile.</em>
          </>
        }
        lead="The kind of Italian table where plates are passed around and no one is in a hurry to leave."
        photo="window-table"
      >
        <Button to={paths.menu} variant="outline" arrow>
          Explore the Menu
        </Button>
      </PageIntro>
      <section className="shell section about-story">
        <div>
          <SectionHeading eyebrow="Our approach">
            A meal worth <em>lingering over.</em>
          </SectionHeading>
          <p>
            Start with a few small plates and see what everyone reaches for first. Leave room for
            another forkful of pasta or a spoonful of tiramisù. We like a meal with room for
            conversation, and for changing your mind about dessert.
          </p>
          <p>
            That’s the idea behind {site.name}: familiar Italian dishes, a table that welcomes
            sharing, and time to enjoy both.
          </p>
        </div>
        <Photo photo="hands" />
      </section>
      <section className="parchment">
        <div className="shell section editorial-split">
          <Photo photo="ingredients" />
          <div>
            <SectionHeading eyebrow="Ingredients & craft">
              A few good <em>ingredients.</em>
            </SectionHeading>
            <p>
              Ripe tomatoes, fragrant basil, and olive oil with a little bite. Our menu takes its
              cues from simple combinations that let each ingredient come through.
            </p>
            <p>
              In the kitchen, it’s the small things that matter: the thickness of a ribbon of pasta,
              the char on a pizza crust, and the last spoonful of sauce worth saving bread for.
            </p>
            <TextLink to={paths.menu}>Read the menu</TextLink>
          </div>
        </div>
      </section>
      <section className="shell section atmosphere">
        <Photo photo="bar" />
        <div>
          <SectionHeading eyebrow="In the dining room">
            Room for <em>one more.</em>
          </SectionHeading>
          <p>
            Come for a quiet table for two or bring the people you’ve been meaning to see. Either
            way, we’ll leave room for another plate.
          </p>
          <TextLink to={paths.gallery}>Look around</TextLink>
        </div>
      </section>
      <CTA title="Join us at the table." text="Choose a date and send a reservation request." />
    </>
  );
}

const categoryId = (category: Category) => category.toLowerCase();
export function Menu() {
  const [diet, setDiet] = useState<"" | "vegetarian" | "plantBased">("");
  const [available, setAvailable] = useState(false);
  const active = useLocation().hash.slice(1);
  const filtered = dishes.filter((dish) => (!diet || dish[diet]) && (!available || !dish.unavailable));
  function resetFilters() {
    setDiet("");
    setAvailable(false);
  }
  return (
    <>
      <PageIntro
        eyebrow="At the table"
        title={
          <>
            The <em>Menu.</em>
          </>
        }
        lead="Start with antipasti, make room for handmade pasta, and stay for something sweet."
        className="page-intro--menu"
      >
        <Button to={paths.kit} variant="outline" arrow>
          Download Menu
        </Button>
      </PageIntro>
      <nav className="category-nav" aria-label="Menu categories">
        <div className="shell category-scroll">
          {categories.map((category) => (
            <Link
              className={active === categoryId(category) ? "is-selected" : ""}
              key={category}
              to={`#${categoryId(category)}`}
              aria-current={active === categoryId(category) ? "location" : undefined}
            >
              {category}
            </Link>
          ))}
        </div>
      </nav>
      <div className="shell menu-content">
        <div className="menu-tools">
          <div>
            <p className="fine-print">{priceNote}</p>
            <p className="fine-print">
              <span className="dietary" aria-hidden="true">
                V
              </span>{" "}
              Vegetarian <span className="dietary dietary--plant" aria-hidden="true">PB</span>{" "}
              Plant-based
            </p>
            <p className="fine-print">Please discuss allergies with our team.</p>
          </div>
          <div className="filter-block">
            <div className="filter-buttons" aria-label="Menu filters" role="group">
              <button
                type="button"
                className="chip"
                aria-pressed={diet === "vegetarian"}
                onClick={() => setDiet(diet === "vegetarian" ? "" : "vegetarian")}
              >
                Vegetarian
              </button>
              <button
                type="button"
                className="chip"
                aria-pressed={diet === "plantBased"}
                onClick={() => setDiet(diet === "plantBased" ? "" : "plantBased")}
              >
                Plant-based
              </button>
              <button
                type="button"
                className="chip"
                aria-pressed={available}
                onClick={() => setAvailable(!available)}
              >
                Available only
              </button>
              {(diet || available) && (
                <button className="reset-button" type="button" onClick={resetFilters}>
                  Reset filters
                </button>
              )}
            </div>
            <p className="fine-print" role="status">
              {filtered.length} {filtered.length === 1 ? "item" : "items"}
            </p>
          </div>
        </div>
        {!diet && !available && (
          <div className="menu-photos">
            {signatureDishes.map((dish) => (
              <figure key={dish.name}>
                <Photo photo={dish.photo!} />
                <figcaption>{dish.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {categories.map((category) => {
          const items = filtered.filter((dish) => dish.category === category);
          return (
            <section
              className="menu-category"
              id={categoryId(category)}
              key={category}
              tabIndex={-1}
            >
              <h2 tabIndex={-1}>{category}</h2>
              {items.length ? (
                <div className="menu-rows">
                  {items.map((dish) => (
                    <MenuRow key={dish.name} dish={dish} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No {category.toLowerCase()} match your filters.</p>
                  <button
                    type="button"
                    className="reset-button"
                    onClick={resetFilters}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
      <CTA
        title="See you at the table?"
        text="Send a reservation request to plan your next visit."
      />
    </>
  );
}

function SeatingDiagram() {
  return (
    <figure className="seating-diagram">
      <div className="diagram-inner">
        <svg viewBox="0 0 420 232" role="img" aria-labelledby="diagram-title" fill="none">
          <title id="diagram-title">
            Illustration of a single long table with chairs arranged on either side
          </title>
          <rect
            x="20"
            y="23"
            width="380"
            height="186"
            rx="8"
            stroke="currentColor"
            strokeOpacity=".6"
            strokeDasharray="5 7"
          />
          <rect
            x="91"
            y="91"
            width="238"
            height="50"
            rx="13"
            fill="currentColor"
            fillOpacity=".14"
            stroke="currentColor"
          />
          {[101, 151, 201, 251, 301].map((x) => (
            <g key={x}>
              <rect x={x} y="62" width="19" height="15" rx="4" stroke="currentColor" />
              <rect x={x} y="155" width="19" height="15" rx="4" stroke="currentColor" />
            </g>
          ))}
          <path d="M198 116h24m-12-12v24" stroke="currentColor" strokeOpacity=".55" />
        </svg>
      </div>
      <figcaption>Illustrative layout · Not to scale or indicative of capacity</figcaption>
    </figure>
  );
}
export function Banquet() {
  return (
    <>
      <PageIntro
        eyebrow="Banquet facility"
        title={
          <>
            For the moments <em>worth gathering.</em>
          </>
        }
        lead="Set the table for a birthday, a reunion, or an evening with everyone in one room."
        photo="long-table"
        className="page-intro--venue"
      >
        <Button to="#event-inquiry" arrow>
          Enquire About Your Event
        </Button>
      </PageIntro>
      <section className="section shell editorial-split banquet-details">
        <div>
          <SectionHeading eyebrow="Private dining">
            Make it <em>your evening.</em>
          </SectionHeading>
          <p>
            Start with the occasion and the people you’d like to bring together. We can discuss how
            the room, table and menu might suit your gathering.
          </p>
          <dl className="info-list">
            <div>
              <dt>Seating</dt>
              <dd>Long-table layout shown as an example</dd>
            </div>
            <div>
              <dt>Capacity</dt>
              <dd>{banquet.capacity || "Seated and standing capacity to be confirmed"}</dd>
            </div>
            <div>
              <dt>Amenities</dt>
              <dd>{banquet.amenities || "Equipment and room amenities to be confirmed"}</dd>
            </div>
            <div>
              <dt>Occasions</dt>
              <dd>Birthdays, anniversaries, family celebrations and work gatherings</dd>
            </div>
          </dl>
          <TextLink to={paths.kit}>Find the Banquet Brochure</TextLink>
        </div>
        <SeatingDiagram />
      </section>
      <section className="section parchment">
        <div className="shell">
          <SectionHeading eyebrow="Gathering inspiration">
            A place <em>for everyone.</em>
          </SectionHeading>
          <GalleryGrid
            items={gallery
              .filter((item) => ["Celebrations", "Interiors"].includes(item.category))
              .slice(0, 3)}
          />
        </div>
      </section>
      <section className="shell section faq-layout">
        <SectionHeading eyebrow="Good to know">
          Event <em>questions.</em>
        </SectionHeading>
        <div className="accordion">
          {banquet.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Icon name="plus" size={18} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section parchment" id="event-inquiry">
        <div className="shell form-layout">
          <div>
            <SectionHeading eyebrow="Event inquiry">
              Tell us what you’re <em>planning.</em>
            </SectionHeading>
            <p>
              Share a few details about your occasion. An inquiry does not confirm a venue
              reservation.
            </p>
          </div>
          <InquiryForm kind="banquet" submitLabel="Send Event Inquiry" />
        </div>
      </section>
    </>
  );
}

export function Gallery() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");
  const items = gallery.filter((item) => category === "All" || item.category === category);
  return (
    <>
      <PageIntro
        eyebrow="The gallery"
        title={
          <>
            Around <em>our table.</em>
          </>
        }
        lead="A look at the kitchen, the dining room, and the moments in between."
        className="page-intro--center"
      />
      <section className="shell gallery-section" aria-label="Restaurant photography">
        <div className="gallery-tools">
          <div className="filter-buttons" role="group" aria-label="Gallery categories">
            {galleryCategories.map((item) => (
              <button
                key={item}
                type="button"
                className="chip"
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="fine-print" role="status">
            {items.length} photographs
          </p>
        </div>
        <GalleryGrid key={category} items={items} />
      </section>
      <CTA title="Come see us." text="Make a little time for dinner and good company." />
    </>
  );
}

export function Catering() {
  return (
    <>
      <PageIntro
        eyebrow="Catering"
        title={
          <>
            Bring the table <em>together.</em>
          </>
        }
        lead="Bring the warmth of an Italian table to your next gathering, wherever you’re getting together."
        photo="platters"
        className="page-intro--catering"
      >
        <Button to="#catering-inquiry" arrow>
          Request a Catering Proposal
        </Button>
      </PageIntro>
      <section className="shell section">
        <div className="section-top">
          <SectionHeading eyebrow="Something to share">
            What could <em>we serve?</em>
          </SectionHeading>
          <p>
            These are sample service styles. Menus and logistics are confirmed as part of an
            inquiry.
          </p>
        </div>
        <div className="service-grid">
          <article>
            <Photo photo="burrata" />
            <div>
              <span className="eyebrow">At the table</span>
              <h3>Shared platters</h3>
              <p>
                Antipasti, pasta and sides to pass around. An idea for sit-down birthdays, family
                lunches, or a gathering with friends.
              </p>
            </div>
          </article>
          <article>
            <Photo photo="candle-table" />
            <div>
              <span className="eyebrow">Help yourself</span>
              <h3>Buffet-style service</h3>
              <p>
                A spread guests can visit at their own pace. An option to discuss for work
                gatherings and casual celebrations.
              </p>
            </div>
          </article>
        </div>
        <TextLink to={paths.kit}>Find the Catering Menu</TextLink>
      </section>
      <section className="olive section process-section">
        <div className="shell">
          <SectionHeading eyebrow="How it works">
            From first hello <em>to a proposal.</em>
          </SectionHeading>
          <ol className="process-grid">
            <li>
              <span>01</span>
              <h3>Tell us about the event</h3>
              <p>Share your date, location and estimated number of guests.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Discuss the menu</h3>
              <p>Talk through service styles and any dietary needs.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Receive a proposal</h3>
              <p>Review what’s possible before confirming anything.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="shell section faq-layout">
        <SectionHeading eyebrow="Before we set the table">Catering <em>questions.</em></SectionHeading>
        <div className="accordion">
          {cateringFaq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Icon name="plus" size={18} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="section parchment" id="catering-inquiry">
        <div className="shell form-layout">
        <div>
          <SectionHeading eyebrow="Catering inquiry">
            Tell us about <em>your event.</em>
          </SectionHeading>
          <p>
            We’ll start with the details that make the gathering yours. There’s no payment to make
            with an inquiry.
          </p>
        </div>
        <InquiryForm kind="catering" submitLabel="Request a Catering Proposal" />
        </div>
      </section>
    </>
  );
}

export function Contact() {
  const items = [
    { name: "Address", icon: "pin", value: site.contact.address, href: site.contact.mapUrl },
    {
      name: "Phone",
      icon: "phone",
      value: site.contact.phone,
      href: site.contact.phone ? `tel:${site.contact.phone}` : "",
    },
    {
      name: "Email",
      icon: "mail",
      value: site.contact.email,
      href: site.contact.email ? `mailto:${site.contact.email}` : "",
    },
  ] as const;
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title={
          <>
            Say <em>hello.</em>
          </>
        }
        lead="Questions about a visit, a menu, or a gathering? Here’s where to start."
      />
      <section className="shell section contact-layout">
        <div>
          <SectionHeading eyebrow="Find us">
            Get in <em>touch.</em>
          </SectionHeading>
          <dl className="contact-list">
            {items.map((item) => (
              <div key={item.name}>
                <dt>
                  <Icon name={item.icon} />
                  {item.name}
                </dt>
                <dd>
                  {item.value ? (
                    item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      item.value
                    )
                  ) : (
                    `${item.name} to be confirmed`
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <TextLink to={paths.hours}>Visiting Hours</TextLink>
            <TextLink to={paths.booking}>Book a Table</TextLink>
          </div>
        </div>
        <MapPlaceholder />
      </section>
      <section className="section parchment">
        <div className="shell form-layout">
          <div>
            <SectionHeading eyebrow="General enquiries">
              Leave us <em>a note.</em>
            </SectionHeading>
            <p>
              For a private gathering or catering, use the dedicated forms so you can include the
              event details.
            </p>
            <TextLink to={`${paths.banquet}#event-inquiry`}>Private dining inquiry</TextLink>
            <br />
            <TextLink to={`${paths.catering}#catering-inquiry`}>Catering inquiry</TextLink>
          </div>
          <InquiryForm kind="contact" submitLabel="Send Inquiry" />
        </div>
      </section>
    </>
  );
}

export function Hours() {
  return (
    <>
      <PageIntro
        eyebrow="Visiting hours"
        title={
          <>
            Make time <em>to linger.</em>
          </>
        }
        lead="Plan your next lunch or dinner with our sample weekly schedule."
      />
      <section className="shell section hours-layout">
        <div>
          <SectionHeading eyebrow="Weekly hours">
            Lunch &amp; <em>dinner.</em>
          </SectionHeading>
          <HoursTable />
        </div>
        <aside>
          <Photo photo="bar" />
          <div className="parchment hours-notice">
            <span className="eyebrow">Schedule note</span>
            <h2>Holiday hours</h2>
            <p>
              Holiday hours and special closures will be posted here once the schedule is confirmed.
            </p>
          </div>
        </aside>
      </section>
      <section className="section parchment">
        <div className="shell">
          <SectionHeading eyebrow="Before you come">
            Getting <em>here.</em>
          </SectionHeading>
          <div className="getting-grid">
            <article>
              <Icon name="pin" />
              <h3>Directions</h3>
              <p>
                {site.directions || "Directions will be available once the address is confirmed."}
              </p>
              <TextLink to={paths.contact}>Contact Us</TextLink>
            </article>
            <article>
              <h3>Parking</h3>
              <p>{site.parking || "Parking and drop-off information to be confirmed."}</p>
            </article>
            <article>
              <h3>Accessibility</h3>
              <p>
                {site.accessibility ||
                  "Entrance and dining-room accessibility details to be confirmed."}
              </p>
            </article>
          </div>
        </div>
      </section>
      <CTA
        title="Let’s find you a table."
        text="Choose a preferred date and time to preview a reservation request."
      />
    </>
  );
}

export function Booking() {
  return (
    <>
      <PageIntro
        eyebrow="Online booking"
        title={
          <>
            A table <em>for you.</em>
          </>
        }
        lead="Choose your preferred date and time, then tell us who’s coming. Reservations are subject to restaurant confirmation."
        className="page-intro--booking"
      />
      <section className="shell booking-layout" aria-label="Reservation request">
        <BookingForm />
        <BookingAside />
      </section>
    </>
  );
}

function DocumentCard({ document }: { document: (typeof documents)[number] }) {
  return (
    <article className="document-card">
      <Photo photo={document.photo} />
      <div className="document-copy">
        <span className="eyebrow">{document.type}</span>
        <h2>{document.title}</h2>
        <p>{document.description}</p>
        {document.file ? (
          <div className="document-actions">
            {document.metadata && <p className="fine-print">{document.metadata}</p>}
            <a className="button button--primary" href={document.file} download>
              Download {document.title}
            </a>
            <a
              className="text-link"
              href={document.preview || document.file}
              target="_blank"
              rel="noreferrer"
            >
              Preview (opens in new tab)
              <Icon name="arrow" size={17} />
            </a>
          </div>
        ) : (
          <div className="document-status">
            <Icon name="document" size={17} />
            Document coming soon
          </div>
        )}
        <TextLink to={document.to}>{document.link}</TextLink>
      </div>
    </article>
  );
}
export function MenuKit() {
  return (
    <>
      <PageIntro
        eyebrow="Menu kit"
        title={
          <>
            Menus to <em>take with you.</em>
          </>
        }
        lead="A library for the printable menus and event brochures, all in one place."
      />
      <section className="shell section document-grid" aria-label="Document library">
        {documents.map((document) => (
          <DocumentCard key={document.title} document={document} />
        ))}
      </section>
      <CTA
        title="Planning a gathering?"
        text="Tell us what you have in mind for your event."
        to={paths.banquet}
        label="Explore Private Dining"
      />
    </>
  );
}
export function NotFound() {
  return (
    <PageIntro
      eyebrow="Page not found"
      title={
        <>
          Not quite <em>at the table.</em>
        </>
      }
      lead="We couldn’t find that page. Let’s get you back to the restaurant."
    >
      <Button to={paths.home} arrow>
        Back to Home
      </Button>
    </PageIntro>
  );
}
