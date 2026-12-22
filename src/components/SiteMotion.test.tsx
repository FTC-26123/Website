import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import SiteMotion from "./SiteMotion";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const renderPage = () => render(
  <MemoryRouter>
    <SiteMotion />
    <main><div className="member-card">Team member</div></main>
  </MemoryRouter>
);

it("reveals a card when it enters the viewport and disconnects on unmount", () => {
  let notify: IntersectionObserverCallback;
  const unobserve = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { notify = callback; }
    observe = vi.fn();
    unobserve = unobserve;
    disconnect = disconnect;
  });
  const view = renderPage();
  const card = screen.getByText("Team member");
  expect(card).toHaveAttribute("data-reveal", "pending");
  const bounds = card.getBoundingClientRect();
  notify([{
    target: card, isIntersecting: true, intersectionRatio: 1,
    boundingClientRect: bounds, intersectionRect: bounds, rootBounds: null, time: 0,
  }], {} as IntersectionObserver);
  expect(card).toHaveAttribute("data-reveal", "visible");
  expect(unobserve).toHaveBeenCalledWith(card);
  view.unmount();
  expect(disconnect).toHaveBeenCalled();
});

it("never hides content when the visitor requests reduced motion", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const observer = vi.fn();
  vi.stubGlobal("IntersectionObserver", observer);
  renderPage();
  expect(screen.getByText("Team member")).not.toHaveAttribute("data-reveal");
  expect(observer).not.toHaveBeenCalled();
});