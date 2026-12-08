import { getDogByUserId } from '@/app/actions/dogActions'
import React, { ReactNode } from 'react'
import DogSideBar from '../DogSideBar';
import { notFound } from 'next/navigation';
import { Card } from '@nextui-org/react';

export default async function Layout({ children, params }: 
    {children: ReactNode, params: {userId: string}}) {
      
  const dog = await getDogByUserId(params.userId);
  if (!dog) return notFound();

  const basePath = `/dogs/${dog.userId}`;

  const navLinks = [
    {name: 'Profile', href: `${basePath}`},
    {name: 'Photos', href: `${basePath}/photos`},
    {name: 'Chat', href: `${basePath}/chat`}
  ];

  return (
    <div className="mt-4 grid items-start gap-4 sm:mt-8 lg:grid-cols-[minmax(14rem,1fr)_minmax(0,3fr)] lg:gap-5">
      <DogSideBar dog={dog} navLinks={navLinks} />
      <Card className="min-w-0">{children}</Card>
    </div>
  )
}
