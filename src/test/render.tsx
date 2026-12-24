import type { ReactElement } from "react"

import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider
} from "@tanstack/react-router"
import type { AnyRoute, RouterHistory } from "@tanstack/react-router"
import { render } from "@testing-library/react"
import type { RenderOptions } from "@testing-library/react"

type TestRoute = { path: string } & Pick<AnyRoute["options"], "validateSearch" | "search">

type ProvidersOptions = RenderOptions & {
  /** Renders the component in this route, for components that read it. Content appears async. */
  route?: TestRoute
  /** The path the component starts on. Needed when `route.path` has a param, such as `{-$lang}`. */
  initialPath?: string
  /** The URL the component starts on, such as `"?page=2"`. */
  searchParams?: string
}

function makeRouter(ui: ReactElement, route: TestRoute, history: RouterHistory) {
  // The router scrolls after each navigation and jsdom does not implement that.
  window.scrollTo = () => {}

  const rootRoute = createRootRoute()
  const testRoute = createRoute({ getParentRoute: () => rootRoute, ...route, component: () => ui })

  return createRouter({ routeTree: rootRoute.addChildren([testRoute]), history })
}

/** Renders a component, inside a router of its own when it reads the route. */
export function renderWithProviders(
  ui: ReactElement,
  { route, initialPath, searchParams = "", ...options }: ProvidersOptions = {}
) {
  if (!route) return render(ui, options)

  const history = createMemoryHistory({
    initialEntries: [`${initialPath ?? route.path}${searchParams}`]
  })
  return render(<RouterProvider router={makeRouter(ui, route, history)} />, options)
}
