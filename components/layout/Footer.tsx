import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="w-full border-t border-border mt-20 bg-background/50 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Info */}
        <div className="flex flex-col gap-1 items-center md:items-start text-sm text-muted-foreground text-center md:text-left">
          <span className="font-semibold text-foreground">
            Ahmed Mohamed Alshrqawy
          </span>
          <span>Frontend Developer | React & Next.js Specialist</span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/Ahmed-mohamed123789"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 hover:scale-110"
          >
            <FaGithub className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </Link>

          <Link
            href="https://www.linkedin.com/in/ahmed-mohamed-393574351"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 hover:scale-110"
          >
            <FaLinkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>

          <Link
            href="mailto:ahamdalshrqawy244@gmail.com"
            className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 hover:scale-110"
          >
            <FaEnvelope className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-sm text-muted-foreground text-center md:text-right">
          &copy; {new Date().getFullYear()} Ahmed Mohamed Al-Sharqawy.
        </div>

      </div>
    </footer>
  );
}