// Landing-page-only icons. Kept out of components/common/Icons.jsx so the
// Authentication pages (which share Icons.jsx) do not download them.
// Using LazyImage for lazy loading SVG assets (cached by Service Worker).
// Note: Colors are baked into SVG files; no prop control over internal strokes/fills.

import LazyImage from "../LazyImage";

function createIconComponent(src, defaultSize = 24, alt = "") {
  return ({ className = "", priority = false, ...props }) => {
    // Extract width/height from className (e.g., "w-14 h-14" -> 56px assuming 4px per unit)
    const wMatch = className.match(/w-(\d+)/);
    const hMatch = className.match(/h-(\d+)/);
    const w = wMatch ? parseInt(wMatch[1]) * 4 : defaultSize;
    const h = hMatch ? parseInt(hMatch[1]) * 4 : defaultSize;

    return (
      <LazyImage
        src={src}
        alt={alt}
        w={w}
        h={h}
        priority={priority}
        placeholder="color"
        className={className}
        fit="contain"
        {...props}
      />
    );
  };
}

export const StudentIcon = createIconComponent("/assets/landing/student.svg", 56, "Student");
export const UniversityIcon = createIconComponent("/assets/landing/university.svg", 56, "University");
export const CompanyIcon = createIconComponent("/assets/landing/company.svg", 56, "Company");
export const MatchingIcon = createIconComponent("/assets/landing/matching.svg", 48, "Matching");
export const WhatsAppIcon = createIconComponent("/assets/landing/whatsapp.svg", 36, "WhatsApp");
export const TrackingIcon = createIconComponent("/assets/landing/tracking.svg", 24, "Tracking");
export const VerificationIcon = createIconComponent("/assets/landing/verification.svg", 24, "Verification");
export const AnalyticsIcon = createIconComponent("/assets/landing/analytics.svg", 24, "Analytics");
export const NotificationsIcon = createIconComponent("/assets/landing/notifications.svg", 24, "Notifications");
export const CertificationIcon = createIconComponent("/assets/landing/certification.svg", 24, "Certification");
export const SecurityIcon = createIconComponent("/assets/landing/security.svg", 24, "Security");
export const AiRecommendationsIcon = createIconComponent("/assets/landing/ai-recommendations.svg", 24, "AI Recommendations");
export const ChatIcon = createIconComponent("/assets/landing/chat.svg", 24, "Chat");
export const InternshipBadgeIcon = createIconComponent("/assets/landing/internship-badge.svg", 16, "Internship");
export const TaskBadgeIcon = createIconComponent("/assets/landing/task-badge.svg", 16, "Task");
export const NotificationBadgeIcon = createIconComponent("/assets/landing/notification-badge.svg", 16, "Notification");
export const MessageBadgeIcon = createIconComponent("/assets/landing/message-badge.svg", 16, "Message");

// New icons for features, badges, footer, etc.
export const ChevronDownIcon = createIconComponent("/assets/landing/chevron-down.svg", 20, "Expand");
export const ClockIcon = createIconComponent("/assets/landing/clock.svg", 24, "Clock");
export const ShieldCheckIcon = createIconComponent("/assets/landing/shield-check.svg", 24, "Shield Check");
export const ShieldCheckBlueIcon = createIconComponent("/assets/landing/shield-check-blue.svg", 24, "Shield Check Blue");
export const ChartBarIcon = createIconComponent("/assets/landing/chart-bar.svg", 24, "Chart Bar");
export const BellIcon = createIconComponent("/assets/landing/bell.svg", 24, "Bell");
export const BellBlueIcon = createIconComponent("/assets/landing/bell-blue.svg", 16, "Bell Blue");
export const LockIcon = createIconComponent("/assets/landing/lock.svg", 24, "Lock");
export const LightbulbIcon = createIconComponent("/assets/landing/lightbulb.svg", 24, "Lightbulb");
export const BuildingIcon = createIconComponent("/assets/landing/building.svg", 16, "Building");
export const ClipboardIcon = createIconComponent("/assets/landing/clipboard.svg", 16, "Clipboard");
export const EnvelopeIcon = createIconComponent("/assets/landing/envelope.svg", 16, "Envelope");
export const LinkedInIcon = createIconComponent("/assets/landing/linkedin.svg", 16, "LinkedIn");
export const WhatsAppSmallIcon = createIconComponent("/assets/landing/whatsapp-small.svg", 16, "WhatsApp");
export const ChatBlueIcon = createIconComponent("/assets/landing/chat-blue.svg", 16, "Chat Blue");
export const TadreebyLogoIcon = createIconComponent("/assets/landing/tadreeby-logo.svg", 47, "Tadreeby Logo");