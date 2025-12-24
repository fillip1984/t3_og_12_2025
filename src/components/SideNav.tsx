import ThemeToggle from "./ui/theme-toggle";

export default function SideNav() {
  return (
    <nav className="flex min-w-50 flex-col items-center bg-zinc-500 p-3">
      <h3>Branding</h3>
      <div className="flex grow flex-col items-center">
        {/* main nav section */}
      </div>
      <div className="flex flex-col items-center">
        {/* trailing nav section */}
        <ThemeToggle />
      </div>
    </nav>
  );
}
