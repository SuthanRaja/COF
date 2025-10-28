import { HeaderButton } from "@/components/HeaderButton";
import { SearchBar } from "@/components/SearchBar";
import { StatCard } from "@/components/StatCard";
import { BarChart3, CalendarDays, FileText, Users, Shield, LogOut } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";

export function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-brand">
          Cognizant Content Orchestration Framework
        </h1>
        <div className="flex items-center gap-3">
          <HeaderButton icon={Shield} label="Brand Management" size="sm" />
          <HeaderButton icon={LogOut} label="Logout" size="sm" />
        </div>
      </header>

      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Projects" value="5" Icon={BarChart3} />
        <StatCard title="Completed" value="0" accentColor="#10B981" Icon={CalendarDays} />
        <StatCard title="In Progress" value="5" accentColor="#F97316" Icon={FileText} />
        <StatCard title="Average Progress" value="0%" accentColor="#A855F7" Icon={Users} />
      </section>

      <section className="mt-6">
        <SearchBar 
          placeholder="Search projects..."
          filterButtons={[
            { label: "All", variant: "blueButton", isActive: true },
            { label: "Active", variant: "outline" },
            { label: "Completed", variant: "outline" },
            { label: "+ New Project", variant: "blueButton" }
          ]}
        />
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ProjectCard
            key={i}
            title={i % 2 === 0 ? "Demo-1-1" : "Demo-1----"}
            description={
              i === 2
                ? "Product: Spiriva Respimat Indications: COPD & Asthma Therapeutic Area: Respiratory/Pulmonology Audience: HCPs (pulmonol...)"
                : "I want to review my content only"
            }
            channels={["Email", "Landing Page", "Blog", "CLM"]}
            brand={i === 2 ? "Spiriva" : i % 2 === 0 ? "BAT_NEW_ONE" : "BAT_FRANCE_NEW"}
            audience={
              i === 2
                ? "Specialists, Primary Care Physicians, Patients, Caregivers"
                : i % 2 === 0
                ? "Specialists"
                : "Specialists, Patients"
            }
            progressPercent={i === 2 ? 75 : 0}
            createdAt={i === 2 ? "10/7/2025" : "10/8/2025"}
            modifiedAt={i === 2 ? "10/9/2025" : "10/8/2025"}
            onView={() => console.log(`View project ${i + 1}`)}
            onDelete={() => console.log(`Delete project ${i + 1}`)}
          />
        ))}
      </section>
    </div>
  );
}


