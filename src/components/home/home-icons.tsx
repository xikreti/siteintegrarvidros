import type { SVGProps } from "react";

type HomeIconName =
  | "arrow-right-up"
  | "arrow-right"
  | "arrow-up"
  | "arrow-down"
  | "alt-arrow-left"
  | "alt-arrow-right"
  | "hamburger"
  | "close-circle"
  | "pause"
  | "play"
  | "layers"
  | "shield-check"
  | "check-circle"
  | "add-circle"
  | "phone";

interface HomeIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: HomeIconName;
  size?: number;
}

export function HomeIcon({ name, size = 18, className, ...props }: HomeIconProps) {
  const shared: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className,
    ...props,
  };

  switch (name) {
    case "arrow-right-up":
      return (
        <svg {...shared}>
          <path d="M6 18L18 6M18 6H9M18 6V15" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...shared}>
          <path d="M4 12H20M20 12L14 6M20 12L14 18" />
        </svg>
      );
    case "arrow-up":
      return (
        <svg {...shared}>
          <path d="M12 19V5M12 5L6 11M12 5L18 11" />
        </svg>
      );
    case "arrow-down":
      return (
        <svg {...shared}>
          <path d="M12 5V19M12 19L6 13M12 19L18 13" />
        </svg>
      );
    case "alt-arrow-left":
      return (
        <svg {...shared}>
          <path d="M15 5L9 12L15 19" />
        </svg>
      );
    case "alt-arrow-right":
      return (
        <svg {...shared}>
          <path d="M9 5L15 12L9 19" />
        </svg>
      );
    case "hamburger":
      return (
        <svg {...shared}>
          <path d="M4 7H20M4 12H20M4 17H20" />
        </svg>
      );
    case "close-circle":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M14.5 9.5L9.5 14.5M9.5 9.5L14.5 14.5" />
        </svg>
      );
    case "pause":
      return (
        <svg {...shared}>
          <rect x="6" y="5" width="4" height="14" rx="1.2" />
          <rect x="14" y="5" width="4" height="14" rx="1.2" />
        </svg>
      );
    case "play":
      return (
        <svg {...shared}>
          <path d="M7 5.5L19 12L7 18.5V5.5Z" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="M12 3L3 8L12 13L21 8L12 3Z" />
          <path d="M3 12.5L12 17.5L21 12.5" />
          <path d="M3 16.5L12 21.5L21 16.5" />
        </svg>
      );
    case "shield-check":
      return (
        <svg {...shared}>
          <path d="M12 3L4.5 6V11.5C4.5 16.3 7.7 20.5 12 21.8C16.3 20.5 19.5 16.3 19.5 11.5V6L12 3Z" />
          <path d="M9 12.2L11 14.2L15.2 9.8" />
        </svg>
      );
    case "check-circle":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 12.3L10.8 14.6L15.5 9.6" />
        </svg>
      );
    case "add-circle":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 8V16M8 12H16" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <path d="M5.5 4.5H9L10.8 9L8.6 10.6C9.7 12.8 11.2 14.3 13.4 15.4L15 13.2L19.5 15V18.5C19.5 19.3 18.8 20 18 20C10.5 19.6 4.4 13.5 4 6C4 5.2 4.7 4.5 5.5 4.5Z" />
        </svg>
      );
  }
}
