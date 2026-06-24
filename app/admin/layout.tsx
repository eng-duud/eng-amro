import AdminSidebar from '@/components/admin/Sidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#0D0D0D]">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-[#0D0D0D]">
        {children}
      </main>
    </div>
  );
}
