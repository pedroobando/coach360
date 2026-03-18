import Link from 'next/link';

import { LoginForm } from './ui/login-form';
import { Suspense } from 'react';

export default async function LoginPage() {
  return (
    <section className="min-h-screen flex items-center justify-center p-4 bg-muted">
      <div className="w-full max-w-4xl bg-card rounded-2xl shadow-xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Left section with branding */}
          <div className="lg:w-1/2 relative h-64 lg:h-96 xl:h-auto bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <div className="text-center text-white p-8">
              <h1 className="text-4xl font-bold mb-4">Coach360</h1>
              <p className="text-lg opacity-90">Entrenamiento y nutrición deportiva</p>
            </div>
          </div>

          {/* Right section with login form */}
          <div className="lg:w-1/2 flex items-center justify-center p-8">
            <div className="w-full max-w-md">
              <Suspense>
                <LoginForm />
              </Suspense>

              {/* Support links */}
              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground">
                  ¿Necesitas ayuda?{' '}
                  <Link href="/contacto" className="text-primary hover:underline">
                    Contacta con soporte
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
