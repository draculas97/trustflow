'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type PageHeaderProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
  backButtonHref?: string;
};

export function PageHeader({ title, description, children, backButtonHref }: PageHeaderProps) {

  return (
    <div 
      className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
    >
      <div className="flex-1">
        {backButtonHref && (
          <Button variant="ghost" asChild className="mb-2 -ml-4 text-muted-foreground hover:text-foreground">
            <Link href={backButtonHref}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
        )}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-muted-foreground mt-2 text-base">
          {description}
        </p>
      </div>
      {children && <div className="flex-shrink-0">{children}</div>}
    </div>
  );
}
