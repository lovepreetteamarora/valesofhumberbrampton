"use client";

import { trackPhoneClick } from "@/components/AnalyticsPageViews";
import { CONTACT } from "@/lib/project";

export function TrackedPhoneLink({
  placement,
  className,
  children,
}: {
  placement: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={`tel:${CONTACT.phone}`}
      onClick={() => trackPhoneClick(placement)}
      className={className}
    >
      {children ?? CONTACT.phoneDisplay}
    </a>
  );
}
