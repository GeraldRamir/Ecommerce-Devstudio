import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "apple-pay-button": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        buttonstyle?: "black" | "white" | "white-outline";
        type?: string;
        locale?: string;
      };
    }
  }
}
