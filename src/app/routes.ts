import { createBrowserRouter } from "react-router";
import { paths } from "./content";
import {
  About,
  Banquet,
  Booking,
  Catering,
  Contact,
  Gallery,
  Home,
  Hours,
  Menu,
  MenuKit,
  NotFound,
} from "./pages";
import { SiteLayout } from "./ui";

const basePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname.replace(/\/$/, "") || "/";
export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: Home },
      { path: paths.about, Component: About },
      { path: paths.menu, Component: Menu },
      { path: paths.banquet, Component: Banquet },
      { path: paths.gallery, Component: Gallery },
      { path: paths.catering, Component: Catering },
      { path: paths.contact, Component: Contact },
      { path: paths.hours, Component: Hours },
      { path: paths.booking, Component: Booking },
      { path: paths.kit, Component: MenuKit },
      { path: "*", Component: NotFound },
    ],
  },
], { basename: basePath });
