
import React from 'react'
import Index from '../components/contact/Index'
import Footer from '../components/footer/Footer'
import { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: "Contact - Anderson Family Office",
  description: "Contact page of Anderson Family Office",
};
function page() {
    return (
       <>
       <Index />
       <Footer />
       </>
      )
}

export default page