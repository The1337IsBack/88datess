import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { CaseStudies } from "./components/CaseStudies";
import { CaseStudyDetail } from "./components/CaseStudyDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "work", Component: CaseStudies },
      { path: "work/:id", Component: CaseStudyDetail },
    ],
  },
]);
