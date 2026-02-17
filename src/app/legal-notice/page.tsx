import { Metadata } from 'next'
import Footer from '../components/footer/Footer'
import LegalNotice from '../components/legal-notice/Index'

export const metadata: Metadata = {
  title: 'Legal Notice - Anderson Family Office',
  description:
    'Legal notice and disclaimer for Anderson Family Office website.',
}

const page = () => {
  return (
    <>
      <LegalNotice />
      <Footer />
    </>
  )
}

export default page
