import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAddressCard } from "@fortawesome/free-regular-svg-icons";
import { faMortarBoard } from "@fortawesome/free-solid-svg-icons";
import { faUniversity } from "@fortawesome/free-solid-svg-icons";
import { faFolder } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";

import "./NavBarUserPages.css";

const Tip = ({ text, children }) => (
  <span className="tooltip" data-tooltip={text} role="tooltip">
    {children}
  </span>
);

const COLORS = {
  done: "#b6d7a8", // grün
  current: "#8AB8CF", // blau
  todo: "#C8C8C8", // grau
};

const STATUS_ORDER = ["Started", "In edit", "Missing Documents", "Submitted"];

const steps = [
  { to: "/user/edit-profile", icon: faAddressCard, tipKey: "PROFILE_TOOLTIP" },
  {
    to: "/user/course/App_page1",
    icon: faMortarBoard,
    tipKey: "SKILLS_TOOLTIP",
  },
  {
    to: "/user/course/App_page2",
    icon: faUniversity,
    tipKey: "FURTHER_INFORMATION_TOOLTIP",
  },
  { to: "/user/course/App_page3", icon: faFolder, tipKey: "DOCUMENTS_TOOLTIP" },
];

const NavBarUserPages = ({ applicationStatus, page }) => {
  const { t } = useTranslation();

  // Fallback auf "Started", falls etwas Unerwartetes reinkommt
  const rawIndex = STATUS_ORDER.indexOf(applicationStatus);
  const statusIndex = rawIndex === -1 ? 0 : rawIndex;

  // Anzahl fertiger Schritte: bei "Started" = 1, "In edit" = 2, "Missing Documents" = 3, "Submitted" = 4
  const doneCount = Math.min(statusIndex + 1, steps.length);

  // Aktueller Schritt ist immer der nächste nach den fertigen – außer bei "Submitted"
  const currentIndex =
    applicationStatus === "Submitted"
      ? null
      : Math.min(doneCount, steps.length - 1);

  const getBgForStep = (i) => {
    if (applicationStatus === "Submitted") return COLORS.done; // alles grün
    if (i < doneCount) return COLORS.done; // fertig (grün)
    if (i === currentIndex) return COLORS.current; // aktuell (blau)
    return COLORS.todo; // noch nicht angefangen (grau)
  };

  const getDataStatus = (i) => {
    if (applicationStatus === "Submitted") return "done";
    if (i < doneCount) return "done";
    if (i === currentIndex) return "current";
    return "todo";
  };

  // ----- Seitenmarkierung (nur Kurs-Seiten 1–3 → Indizes 1–3)
  const selectedIndex =
    parseInt(page) >= 1 && parseInt(page) <= 3 ? parseInt(page) : null;

  return (
    <div className="iconBar">
      {steps.map((step, i) => {
        const dataStatus = getDataStatus(i);
        const isCurrentRoute = selectedIndex !== null && i === selectedIndex;
        return (
          <div
            key={step.to}
            className={`NavBarUserPages-element ${
              isCurrentRoute ? "is-current-page" : ""
            }`}
            style={{ backgroundColor: getBgForStep(i) }}
            data-status={dataStatus}
          >
            <Tip text={t(step.tipKey)}>
              <Link
                to={dataStatus === "todo" ? "" : step.to}
                aria-current={
                  isCurrentRoute
                    ? "page"
                    : dataStatus === "current"
                    ? "step"
                    : undefined
                }
                aria-disabled={dataStatus === "todo" ? "true" : undefined}
                className={dataStatus === "todo" ? "is-disabled" : undefined}
              >
                <FontAwesomeIcon
                  className="icon-size"
                  icon={step.icon}
                  color="white"
                />
              </Link>
            </Tip>
          </div>
        );
      })}
    </div>
  );
};

export default NavBarUserPages;
