import Link from "next/link";
import { PawPrint, Home, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
        <PawPrint className="h-10 w-10" />
      </div>

      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-600">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
        This page wandered off
      </h1>
      <p className="mt-4 max-w-md text-lg text-slate-500">
        Looks like this page chased a squirrel and got lost. Let&apos;s get you
        back to familiar ground.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" />
          Back home
        </Link>
        <Link href="/products" className="btn-secondary">
          <ShoppingBag className="h-4 w-4" />
          Browse products
        </Link>
      </div>
    </div>
  );
}
