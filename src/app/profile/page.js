import DashboardLayout from '@/components/DashboardLayout';

export default function Profile() {
  return (
    <DashboardLayout>
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <p className="text-gray-600">This is the profile page. Content will be added here.</p>
      </div>
    </DashboardLayout>
  );
}
