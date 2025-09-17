import { AdminTestView } from "@/modules/admin/ui/views/admin-test-view";

const AdminTestPage = ({ params }: { params: { testId: string } }) => {
  return <AdminTestView testId={params.testId} />;
};

export default AdminTestPage;
