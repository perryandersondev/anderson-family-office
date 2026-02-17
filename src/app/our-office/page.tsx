
import { Metadata } from 'next';
import Footer from '../components/footer/Footer';
import Company from '../components/Company';

export const metadata: Metadata = {
  title: "Company - Anderson Family Office",
  description: "Company page of Anderson Family Office",
};
const page = () => {
  return (
    <>
<Company />
<Footer />
    </>
  
  )
}

export default page