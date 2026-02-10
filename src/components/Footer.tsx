import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <span className="text-xl font-bold gradient-text">DealScope</span>
            </Link>
            <p className="text-muted max-w-sm">
              The ultimate Amazon product research and price tracking tool. Find deals, track prices, and outsmart the competition.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <div className="flex flex-col gap-2">
              <Link href="/search" className="text-muted hover:text-foreground transition-colors">
                Product Search
              </Link>
              <Link href="/tracker" className="text-muted hover:text-foreground transition-colors">
                Price Tracker
              </Link>
              <Link href="/compare" className="text-muted hover:text-foreground transition-colors">
                Competitor Analysis
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="flex flex-col gap-2">
              <Link href="#" className="text-muted hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="#" className="text-muted hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-muted hover:text-foreground transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted">
          <p>&copy; {new Date().getFullYear()} DealScope. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
