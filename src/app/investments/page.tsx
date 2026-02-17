import React from 'react'
import Index from '../components/wealth/Index'
import { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: "Investments - Anderson Family Office",
  description: "Investments page of Anderson Family Office",
};
function page() {
  return (
    <Index />
  )
}

export default page