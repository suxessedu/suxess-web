import React from "react";

/**
 * Custom In-House Duotone Rounded SVG Icon Set for Suxess Web Admin
 * Matches mobile's SuxessIcon visual system (24px grid, rounded caps/joins, brand offset accent).
 */
export default function SuxessIcon({
  name = "sparkles",
  size = 20,
  color = "currentColor",
  accentColor = "#FFC300",
  className = "",
}) {
  const renderPaths = () => {
    switch (name) {
      case "dashboard":
      case "home":
        return (
          <>
            <rect x="3" y="3" width="8" height="8" rx="3" fill={accentColor} opacity="0.45" />
            <rect x="13" y="3" width="8" height="5" rx="2.5" fill={color} />
            <rect x="13" y="10" width="8" height="11" rx="3" fill={accentColor} opacity="0.35" />
            <rect x="3" y="13" width="8" height="8" rx="3" fill={color} />
          </>
        );

      case "requests":
      case "calendar":
        return (
          <>
            <rect x="3.5" y="5" width="17" height="15.5" rx="4" fill={accentColor} opacity="0.32" />
            <path
              d="M7.5 3.5V6.5M16.5 3.5V6.5M3.5 9.5H20.5"
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect x="3.5" y="5" width="17" height="15.5" rx="4" stroke={color} strokeWidth="2" fill="none" />
            <circle cx="9" cy="14" r="1.5" fill={color} />
            <circle cx="15" cy="14" r="1.5" fill={accentColor} />
          </>
        );

      case "tutor":
        return (
          <>
            <path
              d="M12 4L21 8.5L12 13L3 8.5L12 4Z"
              fill={accentColor}
              opacity="0.45"
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 11V16C6.5 18 9 19.5 12 19.5C15 19.5 17.5 18 17.5 16V11"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M20.5 9V15" stroke={color} strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case "parent":
      case "users":
        return (
          <>
            <circle cx="9" cy="8.5" r="3.5" fill={accentColor} opacity="0.45" stroke={color} strokeWidth="2" />
            <path
              d="M3.5 19.5C3.5 16.2 5.9 14 9 14C12.1 14 14.5 16.2 14.5 19.5"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="16.5" cy="9.5" r="2.6" stroke={color} strokeWidth="1.9" fill="none" />
            <path
              d="M15.5 14.5C18.2 14.7 20.3 16.5 20.5 19.5"
              stroke={color}
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
          </>
        );

      case "analytics":
        return (
          <>
            <rect x="4" y="12" width="4" height="8" rx="2" fill={accentColor} opacity="0.5" />
            <rect x="10" y="8" width="4" height="12" rx="2" fill={color} />
            <rect x="16" y="4" width="4" height="16" rx="2" fill={accentColor} />
          </>
        );

      case "logs":
      case "clock":
        return (
          <>
            <circle cx="12" cy="12" r="8.5" fill={accentColor} opacity="0.28" stroke={color} strokeWidth="2" />
            <path
              d="M12 7.5V12L15 14"
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      case "shield":
      case "verified":
        return (
          <>
            <path
              d="M12 3.2L19 6.2V11.6C19 16.1 16 19.5 12 20.8C8 19.5 5 16.1 5 11.6V6.2L12 3.2Z"
              fill={accentColor}
              opacity="0.35"
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M9 12.2L11.1 14.3L15.2 10"
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      case "article":
      case "news":
        return (
          <>
            <rect
              x="4"
              y="3.5"
              width="16"
              height="17"
              rx="4"
              fill={accentColor}
              opacity="0.28"
              stroke={color}
              strokeWidth="2"
            />
            <rect x="7.5" y="7" width="9" height="3.2" rx="1.6" fill={accentColor} />
            <path
              d="M7.5 13.2H16.5M7.5 16.5H13"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        );

      case "lesson":
        return (
          <>
            <path
              d="M4 5.5C4 4.4 4.9 3.5 6 3.5H11.5V19.5H6C4.9 19.5 4 18.6 4 17.5V5.5Z"
              fill={accentColor}
              opacity="0.38"
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M20 5.5C20 4.4 19.1 3.5 18 3.5H12.5V19.5H18C19.1 19.5 20 18.6 20 17.5V5.5Z"
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        );

      case "search":
        return (
          <>
            <circle cx="11" cy="11" r="6.5" fill={accentColor} opacity="0.28" stroke={color} strokeWidth="2.1" />
            <path d="M16 16L20.2 20.2" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          </>
        );

      case "check":
        return (
          <>
            <circle cx="12" cy="12" r="9" fill={accentColor} opacity="0.3" />
            <path
              d="M8 12.4L10.8 15.2L16.4 9.4"
              stroke={color}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );

      case "close":
        return (
          <path
            d="M7 7L17 17M17 7L7 17"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        );

      case "plus":
        return (
          <path
            d="M12 5V19M5 12H19"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );

      case "trash":
        return (
          <>
            <path
              d="M5 7H19M9.5 7V5C9.5 4.2 10.2 3.5 11 3.5H13C13.8 3.5 14.5 4.2 14.5 5V7"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M7 7L7.8 18.5C7.9 19.6 8.8 20.5 9.9 20.5H14.1C15.2 20.5 16.1 19.6 16.2 18.5L17 7"
              fill={accentColor}
              opacity="0.25"
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </>
        );

      case "eye":
        return (
          <>
            <path
              d="M2.8 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.2 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.8 12Z"
              fill={accentColor}
              opacity="0.22"
              stroke={color}
              strokeWidth="2"
            />
            <circle cx="12" cy="12" r="2.8" fill={color} />
          </>
        );

      case "eye-off":
        return (
          <>
            <path
              d="M3.5 12C5.2 8.2 8.3 6 12 6C15.7 6 18.8 8.2 20.5 12"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M4.5 4.5L19.5 19.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          </>
        );

      case "arrow-up-right":
        return (
          <path
            d="M7 17L17 7M9 7H17V15"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );

      case "star":
        return (
          <path
            d="M12 3.4L14.6 8.7L20.4 9.5L16.2 13.6L17.2 19.4L12 16.6L6.8 19.4L7.8 13.6L3.6 9.5L9.4 8.7L12 3.4Z"
            fill={accentColor}
            stroke={color}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );

      case "location":
        return (
          <>
            <path
              d="M12 20.5C12 20.5 18.5 14.7 18.5 9.8C18.5 6.2 15.6 3.3 12 3.3C8.4 3.3 5.5 6.2 5.5 9.8C5.5 14.7 12 20.5 12 20.5Z"
              fill={accentColor}
              opacity="0.35"
              stroke={color}
              strokeWidth="2"
            />
            <circle cx="12" cy="9.8" r="2.3" fill={color} />
          </>
        );

      case "online":
        return (
          <>
            <rect
              x="3.5"
              y="6"
              width="12.5"
              height="12"
              rx="3.2"
              fill={accentColor}
              opacity="0.35"
              stroke={color}
              strokeWidth="2"
            />
            <path
              d="M16 10.5L20.5 7.8V16.2L16 13.5V10.5Z"
              fill={color}
              stroke={color}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </>
        );

      case "wallet":
        return (
          <>
            <rect
              x="3.5"
              y="6"
              width="17"
              height="13"
              rx="3.5"
              fill={accentColor}
              opacity="0.32"
              stroke={color}
              strokeWidth="2"
            />
            <circle cx="16.2" cy="12.5" r="1.5" fill={color} />
          </>
        );

      case "logout":
        return (
          <>
            <path
              d="M10 4.5H6.8C5.5 4.5 4.5 5.5 4.5 6.8V17.2C4.5 18.5 5.5 19.5 6.8 19.5H10"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M14.5 8.5L19 12L14.5 15.5M9.5 12H18.5"
              stroke={color}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </>
        );

      case "alert":
        return (
          <>
            <circle cx="12" cy="12" r="9" fill={accentColor} opacity="0.28" stroke={color} strokeWidth="2" />
            <path d="M12 8V12.8" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="12" cy="16.2" r="1.3" fill={color} />
          </>
        );

      case "menu":
        return (
          <path
            d="M4 7H20M4 12H16M4 17H20"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        );

      case "send":
        return (
          <path
            d="M20.5 3.8L3.8 10.6L10.4 13.6L13.4 20.2L20.5 3.8Z"
            fill={accentColor}
            opacity="0.45"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        );

      default:
        return (
          <>
            <circle cx="12" cy="12" r="8.5" fill={accentColor} opacity="0.35" stroke={color} strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill={color} />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      {renderPaths()}
    </svg>
  );
}
