export type NotificationKind = "OPENS_TODAY" | "CLOSES_IN_7" | "CLOSES_TOMORROW" | "CLOSES_TODAY";

export const NOTIFICATION_TEXT: Record<NotificationKind, (title: string) => string> = {
  OPENS_TODAY: (t) => `فُتح باب التقديم لمنحة «${t}» اليوم.`,
  CLOSES_IN_7: (t) => `تبقّى 7 أيام على إغلاق التقديم لمنحة «${t}».`,
  CLOSES_TOMORROW: (t) => `يُغلق التقديم لمنحة «${t}» غداً.`,
  CLOSES_TODAY: (t) => `اليوم آخر يوم للتقديم لمنحة «${t}»!`,
};