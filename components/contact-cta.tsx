import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Every CTA of the site is a real link to the form (#contato): works without JS,
// with keyboard and middle-click. Smooth scroll and header offset come from globals.css.
export function ContactCTA({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Button
      asChild
      size="lg"
      className={cn(
        "bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-semibold h-14 px-8 text-base sm:text-lg",
        className,
      )}
    >
      <a href="#contato">
        {children}
        <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
      </a>
    </Button>
  )
}
