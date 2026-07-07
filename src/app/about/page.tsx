import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About'
};

export default function AboutPage() {
  return (
    <div className='min-h-screen px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl'>
        {/* Header */}
        <div className='mb-12 text-center'>
          <h1 className='font-bold text-3xl text-foreground tracking-tight sm:text-4xl'>
            About
          </h1>
          <p className='mt-4 text-lg text-muted-foreground'>
            Learn more about this project
          </p>
        </div>

        {/* Content Sections */}
        <div className='space-y-8'>
          {/* Open Source Section */}
          <section className='rounded-2xl border bg-card p-8 shadow-sm'>
            <h2 className='mb-4 font-semibold text-foreground text-xl'>
              Open-Source Project
            </h2>
            <p className='text-lg text-muted-foreground leading-relaxed'>
              This is an open-source Next.js admin dashboard starter built with
              modern web technologies. It provides a solid foundation for
              building powerful admin interfaces and dashboards. The source code
              is freely available for developers to use, modify, and distribute.
            </p>
          </section>

          {/* Demo Purpose Section */}
          <section className='rounded-2xl border bg-card p-8 shadow-sm'>
            <h2 className='mb-4 font-semibold text-foreground text-xl'>
              Demo Purpose
            </h2>
            <p className='text-lg text-muted-foreground leading-relaxed'>
              This application serves as a demo for demonstration purposes. It
              showcases the features, components, and capabilities of the admin
              dashboard starter. Feel free to explore the interface, test the
              functionality, and evaluate if it meets your project requirements.
            </p>
          </section>

          {/* Auth Section */}
          <section className='rounded-2xl border bg-card p-8 shadow-sm'>
            <h2 className='mb-4 font-semibold text-foreground text-xl'>
              Authentication by Clerk
            </h2>
            <p className='text-lg text-muted-foreground leading-relaxed'>
              Authentication for this application is securely handled by{' '}
              <a
                href='https://clerk.com'
                target='_blank'
                rel='noopener noreferrer'
                className='font-medium text-primary hover:underline'
              >
                Clerk
              </a>
              , a modern authentication and user management platform. Clerk
              provides secure sign-in, session management, and user data
              protection out of the box.
            </p>
          </section>

          {/* Data Privacy Section */}
          <section className='rounded-2xl border bg-card p-8 shadow-sm'>
            <h2 className='mb-4 font-semibold text-foreground text-xl'>
              Data Privacy
            </h2>
            <p className='text-lg text-muted-foreground leading-relaxed'>
              We take your privacy seriously. No personal data is misused,
              shared, or sold to third parties. Any information collected during
              your use of this demo application is used solely for the purpose
              of providing the demonstration experience and is handled in
              accordance with best practices for data protection.
            </p>
          </section>
        </div>

        {/* Footer Note */}
        <div className='mt-12 text-center'>
          <p className='text-muted-foreground text-sm'>
            Built with Next.js, Tailwind CSS, and shadcn/ui
          </p>
        </div>
      </div>
    </div>
  );
}
