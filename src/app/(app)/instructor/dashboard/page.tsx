import DashboardClient from "./dashboard-client";

export default function InstructorDashboard() {

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here are your classes.</p>
      </header>
      <DashboardClient />
    </div>
  );
}
