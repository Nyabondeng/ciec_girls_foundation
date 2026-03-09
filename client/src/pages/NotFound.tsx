import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-yellow-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🐝</div>
        <h1 className="text-5xl font-bold text-primary mb-4">404</h1>
        <p className="text-2xl font-semibold text-primary mb-2">Page Not Found</p>
        <p className="text-muted-foreground mb-8">
          It looks like this page flew away with the bees! Let us help you find your way back.
        </p>
        <Link href="/">
          <Button size="lg" className="bg-primary hover:bg-purple-700 text-white font-bold cursor-pointer">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
