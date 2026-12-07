import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import CompliancePortal from "../pages/compliance-portal/page";
import Pricing from "../pages/pricing/page";
import Contact from "../pages/contact/page";
import SafetyCheck from "../pages/safety-check/page";
import Blog from "../pages/blog/page";
import BlogPost from "../pages/blog/post";
import About from "../pages/about/page";
import Team from "../pages/team/page";
import Careers from "../pages/careers/page";
import Press from "../pages/press/page";
import FMCSAGuide from "../pages/resources/fmcsa-guide/page";
import HOSRules from "../pages/resources/hos-rules/page";
import CSAScore from "../pages/resources/csa-score/page";
import ELDMandate from "../pages/resources/eld-mandate/page";
import RoadsideInspection from "../pages/resources/roadside-inspection/page";
import Privacy from "../pages/privacy/page";
import Terms from "../pages/terms/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/compliance-portal",
    element: <CompliancePortal />,
  },
  {
    path: "/pricing",
    element: <Pricing />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/safety-check",
    element: <SafetyCheck />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/team",
    element: <Team />,
  },
  {
    path: "/careers",
    element: <Careers />,
  },
  {
    path: "/press",
    element: <Press />,
  },
  {
    path: "/resources/fmcsa-guide",
    element: <FMCSAGuide />,
  },
  {
    path: "/resources/hos-rules",
    element: <HOSRules />,
  },
  {
    path: "/resources/csa-score-basics",
    element: <CSAScore />,
  },
  {
    path: "/resources/eld-mandate-faq",
    element: <ELDMandate />,
  },
  {
    path: "/resources/roadside-inspection",
    element: <RoadsideInspection />,
  },
  {
    path: "/privacy",
    element: <Privacy />,
  },
  {
    path: "/terms",
    element: <Terms />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
