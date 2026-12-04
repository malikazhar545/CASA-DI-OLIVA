import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  hours,
  hoursNotice,
  imageUrl,
  nav,
  paths,
  photos,
  shortHours,
  site,
  type Dish,
  type GalleryItem,
  type PhotoKey,
} from "./content";

const iconPaths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  left: "M20 12H5m6 6-6-6 6-6",
  chevron: "m6 9 6 6 6-6",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  pin: "M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  group:
    "M16 20v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v2m16 0v-2a3 3 0 0 0-2-2.8M13 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3-3a3 3 0 0 1 0 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M8 4H5c-1 0-2 1-2 2a15 15 0 0 0 15 15c1 0 2-1 2-2v-3l-5-2-2 2a12 12 0 0 1-5-5l2-2-2-5Z",
  check: "m5 12 4 4L19 6",
  document: "M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6",
} as const;
export type IconName = keyof typeof iconPaths;
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
export function Button({
  to,
  children,
  variant = "primary",
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  arrow?: boolean;
}) {
  return (
    <Link className={`button button--${variant}`} to={to}>
      {children}
    </Link>
  );
}
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children}
    </Link>
  );
}
export function Photo({
  photo,
  className = "",
  eager = false,
  decorative = false,
}: {
  photo: PhotoKey;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  return (
    <img
      className={`photo ${className}`}
      src={imageUrl(photo)}
      alt={decorative ? "" : photos[photo]}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "auto" : "async"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
export function SectionHeading({
  eyebrow,
  children,
  center = false,
}: {
  eyebrow: string;
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`section-heading ${center ? "section-heading--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 tabIndex={-1}>{children}</h2>
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  lead,
  photo,
  children,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  photo?: PhotoKey;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`page-intro ${photo ? "page-intro--image" : ""} ${className}`}>
      <div className="shell page-intro-inner">
        <div className="page-intro-copy">
          <p className="eyebrow ruled">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        {photo && <Photo photo={photo} eager />}
      </div>
    </section>
  );
}
export function CTA({
  title,
  text,
  to = paths.booking,
  label = "Book a Table",
}: {
  title: string;
  text: string;
  to?: string;
  label?: string;
}) {
  return (
    <section className="cta-band">
      <div className="shell">
        <div>
          <span className="eyebrow">You're invited</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Button to={to} arrow>
          {label}
        </Button>
      </div>
    </section>
  );
}
export function Brand() {
  return (
    <Link className="brand" to={paths.home} aria-label={`${site.name} home`}>
      <svg
        viewBox="0 0 39 43"
        width="36"
        height="39"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 38C15 32 22 23 31 6M14 31C5 29 5 23 4 17c7 2 11 6 10 14ZM21 23C13 22 11 15 11 9c7 3 10 8 10 14ZM26 15c-4-5-3-10 2-14 2 5 1 9-2 14ZM16 29c5-6 10-7 17-5-5 5-11 7-17 5ZM24 20c4-6 8-9 14-9-3 6-8 10-14 9Z" />
        <ellipse cx="26" cy="32" rx="4" ry="2.5" transform="rotate(-31 26 32)" />
      </svg>
      <span>
        <span className="brand-name">{site.name}</span>
        <span className="brand-description">{site.descriptor}</span>
      </span>
    </Link>
  );
}

export function Modal({
  label,
  children,
  onClose,
  className = "",
  onKeyDown,
}: {
  label: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
  onKeyDown?: (key: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    element.showModal();
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      element.close();
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`modal ${className}`}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (["ArrowLeft", "ArrowRight"].includes(event.key) && onKeyDown) {
          event.preventDefault();
          onKeyDown(event.key);
        }
        if (event.key === "Tab") {
          const controls = [
            ...event.currentTarget.querySelectorAll<HTMLElement>(
              'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex="0"]',
            ),
          ].filter((control) => control.getClientRects().length);
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
          }
        }
      }}
    >
      <div className="modal-inner">
        <button
          ref={closeButton}
          className="icon-button modal-close"
          type="button"
          onClick={onClose}
          aria-label={`Close ${label.toLowerCase()}`}
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState("");
  const [drawer, setDrawer] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    setDrawer(false);
    setOpen("");
  }, [pathname]);
  useEffect(() => {
    const resize = window.matchMedia("(min-width: 1001px)");
    const sync = () => {
      if (resize.matches) setDrawer(false);
      else setOpen("");
    };
    resize.addEventListener("change", sync);
    return () => resize.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen("");
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const close = () => {
    setDrawer(false);
    setOpen("");
  };
  const escape = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !open) return;
    header.current?.querySelector<HTMLButtonElement>(`#nav-trigger-${open}`)?.focus();
    setOpen("");
  };
  return (
    <header className="header" ref={header} onKeyDown={escape}>
      <div className="shell header-inner">
        <Brand />
        <nav
          className="desktop-nav"
          aria-label="Main navigation"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen("");
          }}
        >
          {nav.map((item) =>
            "children" in item && item.children ? (
              <div className="nav-group" key={item.label}>
                <button
                  id={`nav-trigger-${item.label}`}
                  type="button"
                  className={
                    item.children.some((child) => child.to === pathname) ? "nav-current" : ""
                  }
                  onClick={() => setOpen(open === item.label ? "" : item.label)}
                  aria-expanded={open === item.label}
                  aria-controls={`nav-${item.label}`}
                >
                  {item.label}
                  <Icon name="chevron" size={13} />
                </button>
                <div id={`nav-${item.label}`} className="nav-popover" hidden={open !== item.label}>
                  {item.children.map((child) => (
                    <NavLink key={child.to} to={child.to} onClick={close}>
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={item.label} to={item.to!} end onClick={close}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="header-actions">
          <NavLink
            to={paths.booking}
            className="button button--primary desktop-book"
            onClick={close}
          >
            Book a Table
          </NavLink>
          <NavLink
            to={paths.booking}
            className="button button--primary mobile-book"
            onClick={close}
            aria-label="Book a Table"
          >
            Book
          </NavLink>
          <button
            className="mobile-toggle icon-button"
            type="button"
            aria-label="Open menu"
            aria-expanded={drawer}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setDrawer(true);
            }}
          >
            <Icon name="menu" size={23} />
          </button>
        </div>
      </div>
      {drawer && (
        <Modal label="Navigation menu" className="drawer" onClose={close}>
          <Brand />
          <nav aria-label="Mobile navigation">
            {nav.map((item) =>
              "children" in item && item.children ? (
                <details
                  key={item.label}
                  open={item.children.some((child) => child.to === pathname) || undefined}
                >
                  <summary>
                    {item.label}
                    <Icon name="chevron" size={16} />
                  </summary>
                  <div>
                    {item.children.map((child) => (
                      <NavLink to={child.to} key={child.to} onClick={close}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </details>
              ) : (
                <NavLink key={item.label} to={item.to!} end onClick={close}>
                  {item.label}
                </NavLink>
              ),
            )}
            <NavLink
              to={paths.booking}
              className="button button--primary drawer-book"
              onClick={close}
            >
              Book a Table
            </NavLink>
          </nav>
        </Modal>
      )}
    </header>
  );
}

function Footer() {
  const [privacy, setPrivacy] = useState(false);
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Good food, good company, and a place at the table.</p>
            {site.socials.map((social) => (
              <a href={social.url} key={social.url}>
                {social.label}
              </a>
            ))}
          </div>
          <div>
            <h2>Explore</h2>
            <Link to={paths.home}>Home</Link>
            <Link to={paths.about}>About Us</Link>
            <Link to={paths.menu}>Menu</Link>
            <Link to={paths.gallery}>Gallery</Link>
          </div>
          <div>
            <h2>Gather & visit</h2>
            <Link to={paths.banquet}>Banquet Facility</Link>
            <Link to={paths.catering}>Catering</Link>
            <Link to={paths.hours}>Visiting Hours</Link>
            <Link to={paths.kit}>Menu Kit</Link>
            <Link to={paths.booking}>Online Booking</Link>
          </div>
          <div>
            <h2>Find us</h2>
            <p>{site.contact.address || "Address to be confirmed"}</p>
            <p>
              {site.contact.phone ? (
                <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
              ) : (
                "Phone to be confirmed"
              )}
            </p>
            <p>
              {site.contact.email ? (
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              ) : (
                "Email to be confirmed"
              )}
            </p>
            <Link to={paths.contact}>Contact Us</Link>
            <p className="footer-hours">
              {shortHours}
              <br />
              {hoursNotice}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{site.notice}</span>
          <a
            href="#privacy-information"
            onClick={(event: MouseEvent<HTMLAnchorElement>) => {
              event.preventDefault();
              setPrivacy(true);
            }}
          >
            Privacy policy
          </a>
        </div>
      </div>
      {privacy && (
        <Modal label="Privacy information" onClose={() => setPrivacy(false)}>
          <div className="privacy-copy" id="privacy-information">
            <p className="eyebrow">Design concept</p>
            <h2>Privacy information</h2>
            <p>
              The restaurant’s privacy policy will be added before launch. Entries made here are not
              sent or stored.
            </p>
          </div>
        </Modal>
      )}
    </footer>
  );
}

export function SiteLayout() {
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef<{ path: string; hash: string } | null>(null);
  useLayoutEffect(() => {
    const wasHere = previous.current;
    if (wasHere?.path === location.pathname && wasHere.hash === location.hash) return;
    previous.current = { path: location.pathname, hash: location.hash };
    if (wasHere?.path !== location.pathname) {
      const title = main.current?.querySelector("h1");
      document.title =
        location.pathname === paths.home
          ? `${site.name} — ${site.descriptor}`
          : `${title?.innerText.replace(/\s+/g, " ").trim() || "Page not found"} | ${site.name}`;
    }
    if (location.hash) {
      const section = document.getElementById(location.hash.slice(1));
      section?.scrollIntoView();
      if (wasHere)
        (section?.querySelector<HTMLElement>("h2") || section)?.focus({ preventScroll: true });
    } else if (wasHere?.path !== location.pathname) {
      window.scrollTo(0, 0);
      if (wasHere) main.current?.focus({ preventScroll: true });
    }
  }, [location.pathname, location.hash]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside className="preview-bar" aria-label="Design preview notice">
        <div className="shell">
          <span>Initial design preview</span>
          <a href="#preview-details">Made to evolve with your preferences</a>
        </div>
      </aside>
      <Header />
      <main ref={main} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <aside className="preview-note" id="preview-details" tabIndex={-1} aria-labelledby="preview-title">
        <div className="shell preview-note-inner">
          <div>
            <span className="eyebrow">Your feedback shapes the final design</span>
            <h2 id="preview-title">{site.previewTitle}</h2>
          </div>
          <p>{site.previewMessage}</p>
        </div>
      </aside>
      <Footer />
    </>
  );
}

export function MenuRow({ dish }: { dish: Dish }) {
  return (
    <article className={`menu-row ${dish.unavailable ? "menu-row--unavailable" : ""}`}>
      <div>
        <h3>
          {dish.name}
          {(dish.vegetarian || dish.plantBased) && (
            <span className={`dietary${dish.plantBased ? " dietary--plant" : ""}`}>
              <span aria-hidden="true">{dish.plantBased ? "PB" : "V"}</span>
              <span className="sr-only">{dish.plantBased ? "Plant-based" : "Vegetarian"}</span>
            </span>
          )}
        </h3>
        <p>{dish.description}</p>
        {dish.unavailable && <span className="status-note">Unavailable · sample</span>}
      </div>
      <strong>
        {site.currency.symbol}
        {dish.price}
      </strong>
    </article>
  );
}
export function HoursTable() {
  return (
    <table className="hours-table">
      <caption>{hoursNotice}</caption>
      <thead>
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Lunch</th>
          <th scope="col">Dinner</th>
        </tr>
      </thead>
      <tbody>
        {hours.map(({ day, lunch, dinner }) => (
          <tr key={day}>
            <th scope="row">{day}</th>
            {!lunch && !dinner ? (
              <td colSpan={2}>
                <span className="status-note">Closed</span>
              </td>
            ) : (
              <>
                <td>{lunch || <span aria-label="No lunch service">—</span>}</td>
                <td>{dinner || <span aria-label="No dinner service">—</span>}</td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function MapPlaceholder() {
  return site.contact.mapUrl ? (
    <a className="map-placeholder" href={site.contact.mapUrl}>
      <Icon name="pin" size={27} />
      Get directions
      <Icon name="arrow" size={16} />
    </a>
  ) : (
    <div className="map-placeholder">
      <div className="map-message">
        <Icon name="pin" size={26} />
        <span>Directions available once address is confirmed</span>
      </div>
    </div>
  );
}
export function GalleryLightbox({
  items,
  initial,
  close,
}: {
  items: GalleryItem[];
  initial: number;
  close: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const select = (delta: number) =>
    setIndex((current) => (current + delta + items.length) % items.length);
  const item = items[index];
  return (
    <Modal
      label="Gallery image"
      onClose={close}
      className="lightbox"
      onKeyDown={(key) => select(key === "ArrowLeft" ? -1 : 1)}
    >
      <Photo photo={item.photo} eager />
      <div className="lightbox-controls">
        <button className="icon-button" onClick={() => select(-1)} aria-label="Previous image">
          <Icon name="left" />
        </button>
        <div aria-live="polite">
          <strong>{item.caption}</strong>
          <span>
            {index + 1} / {items.length}
          </span>
        </div>
        <button className="icon-button" onClick={() => select(1)} aria-label="Next image">
          <Icon name="arrow" />
        </button>
      </div>
    </Modal>
  );
}
export function GalleryGrid({
  items,
  preview = false,
}: {
  items: GalleryItem[];
  preview?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className={preview ? "gallery-preview" : "gallery-grid"}>
        {items.map((item, index) => (
          <button
            className="gallery-tile"
            type="button"
            key={item.photo}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setActive(index);
            }}
            aria-label={`View ${item.caption}`}
          >
            <Photo photo={item.photo} />
            <span className="gallery-caption">
              {item.caption}
              <Icon name="plus" size={17} />
            </span>
          </button>
        ))}
      </div>
      {active !== null && (
        <GalleryLightbox items={items} initial={active} close={() => setActive(null)} />
      )}
    </>
  );
}
