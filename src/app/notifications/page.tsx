import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { NotificationList } from "@/components/notifications/NotificationList";

export const metadata: Metadata = { title: "الإشعارات" };

export default function NotificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="تنبيهاتك"
        title="الإشعارات"
        description="تذكيرات بمواعيد فتح وإغلاق التقديم للمنح التي حفظتها."
      />
      <NotificationList />
    </>
  );
}