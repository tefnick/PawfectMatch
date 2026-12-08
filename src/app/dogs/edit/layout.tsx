import { getDogByUserId } from '@/app/actions/dogActions'
import React, { ReactNode } from 'react'
import DogSideBar from '../DogSideBar';
import { notFound } from 'next/navigation';
import { Card } from '@nextui-org/react';
import { getAuthUserId } from '@/app/actions/authActions';

export default async function Layout({ children }: {children: ReactNode }) {
  const userId = await getAuthUserId();
  if (!userId) {
    return notFound();
  }

  const dog = await getDogByUserId(userId);
  if (!dog) { 
    return notFound();
  }

  const basePath = `/dogs/edit`;

  const navLinks = [
    {name: 'Edit Profile', href: `${basePath}`},
    {name: 'Update Photos', href: `${basePath}/photos`},
  ];

  return (
    <div className="mt-4 grid items-start gap-4 sm:mt-8 lg:grid-cols-[minmax(14rem,1fr)_minmax(0,3fr)] lg:gap-5">
      <DogSideBar dog={dog} navLinks={navLinks} />
      <Card className="min-w-0">{children}</Card>
    </div>
  )
}
