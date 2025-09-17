import { AdminTestView } from "@/modules/admin/ui/views/admin-test-view";

const AdminTestPage = async ({
  params,
}: {
  params: Promise<{ testId: string }>;
}) => {
  const { testId } = await params;
  return <AdminTestView testId={testId} />;
};

export default AdminTestPage;
