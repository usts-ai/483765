import { render, screen } from "@testing-library/react";

jest.mock("framer-motion", () => {
  const React = require("react");
  const motionKeys = new Set([
    "initial",
    "animate",
    "exit",
    "transition",
    "whileHover",
    "whileTap",
    "whileInView",
    "variants",
    "layout",
    "layoutId",
    "style",
  ]);
  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) => {
        return React.forwardRef(
          (
            { children, ...props }: { children?: React.ReactNode },
            ref: React.Ref<HTMLElement>
          ) => {
            const domProps = Object.fromEntries(
              Object.entries(props).filter(([key]) => !motionKeys.has(key))
            );
            return React.createElement(prop, { ...domProps, ref }, children);
          }
        );
      },
    }
  );
  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});

import App from "./App";

test("affiche le titre CommercePro", () => {
  render(<App />);
  const elements = screen.getAllByText(/CommercePro/i);
  expect(elements.length).toBeGreaterThan(0);
});
