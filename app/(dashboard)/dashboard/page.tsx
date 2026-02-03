"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
// import { api } from "@/convex/_generated/api";

export default function DashboardPage() {
  const { user } = useUser();
  // Uncomment after running `npx convex dev`:
  // const projects = useQuery(api.functions.projects.list);

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back{user?.firstName ? `, ${user.firstName}` : ""}!
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here's an overview of your projects and recent activity.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Projects", value: "0" },
          { label: "Active Tasks", value: "0" },
          { label: "Completed", value: "0" },
          { label: "Team Members", value: "1" },
        ].map((stat, index) => (
          <div
            key={index}
            className="rounded-lg border bg-card p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent projects */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="border-b p-6">
          <h2 className="text-lg font-semibold">Recent Projects</h2>
        </div>
        <div className="p-6">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-4">
              <svg
                className="h-8 w-8 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium">No projects yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Create your first project to get started.
            </p>
            <button className="mt-4 inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              Create Project
            </button>
          </div>
        </div>
      </div>

      {/* Getting started guide */}
      <div className="rounded-lg border bg-card shadow-sm">
        <div className="border-b p-6">
          <h2 className="text-lg font-semibold">Getting Started</h2>
        </div>
        <div className="divide-y">
          {[
            {
              title: "Set up your profile",
              description: "Add your name and profile picture",
              done: !!user?.firstName,
            },
            {
              title: "Create your first project",
              description: "Start organizing your work",
              done: false,
            },
            {
              title: "Invite team members",
              description: "Collaborate with your team",
              done: false,
            },
            {
              title: "Connect integrations",
              description: "Link your favorite tools",
              done: false,
            },
          ].map((step, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-6"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  step.done
                    ? "bg-green-100 text-green-600"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step.done ? (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">{step.title}</p>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
