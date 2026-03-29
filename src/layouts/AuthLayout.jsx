import { Outlet, useLocation } from "react-router-dom";
import { Code } from "lucide-react";

export default function AuthLayout() {
  const location = useLocation();
  const isRegister = location.pathname === "/register";
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between bg-primary text-primary-foreground p-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary-foreground/10 p-2 rounded-xl backdrop-blur-sm">
            <Code className="w-5 h-5" />
          </div>
          <span className="text-xl font-semibold">DevConnect</span>
        </div>
        <div>
          {isRegister ? (
            <>
              <h1 className="text-4xl font-bold mb-6 leading-tight">
                Join 50,000+ developers building together.
              </h1>

              <ul className="space-y-4 text-primary-foreground/90">
                <li>✓ Showcase your projects and skills</li>
                <li>✓ Connect with peers and mentors</li>
                <li>✓ Discover open source opportunities</li>
                <li>✓ Get hired by top tech companies</li>
              </ul>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold mb-4 leading-tight">
                Connect with developers who share your passion.
              </h1>

              <p className="text-muted-foreground">
                Build your professional network, share projects, and grow your
                career.
              </p>

              <div className="flex gap-6 mt-6">
                <div>
                  <h2 className="text-2xl font-bold">50K+</h2>
                  <p className="text-muted-foreground">Developers</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">120K+</h2>
                  <p className="text-muted-foreground">Posts</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">8K+</h2>
                  <p className="text-muted-foreground">Companies</p>
                </div>
              </div>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 DevConnect. All rights reserved.
        </p>
      </div>
      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
