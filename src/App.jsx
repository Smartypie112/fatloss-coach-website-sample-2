import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Analyser from "./components/Analyser";
import OneCompPageLayout from "./pages/OneCompPageLayout";
import ResultsPage from "./pages/ResultsPage";
import OneToOneSession from './components/OneToOneSession';
import Blogs from './components/Blogs';
import TwelveWeekTransformation from './components/TwelveWeekTransformationComp';
import GroupClasses from './components/GroupClasses';
import About from "./pages/About";
import Booked from "./components/Booked";
import Services from "./components/Services";
import Booking from "./components/Booking";
import Payment from "./components/Payment";
import Legal from "./components/Legal";
import PaymentSuccess from './components/Payment-Success';
import BlogPage from './components/BlogPage'; 
import Form from "./components/Form";
import FAQS from "./components/FAQS";
import UpiPayment from './components/UpiPayment';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/upi-payment" element={<UpiPayment />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
      <Route path="/blog/:id" element={<OneCompPageLayout Component={BlogPage} />} />    
     <Route path="/apply" element={<OneCompPageLayout Component={Services} />} />      
      <Route path="/faqs" element={<OneCompPageLayout Component={FAQS} />} />
      <Route path="/blog" element={<OneCompPageLayout Component={Blogs} />} />
      <Route path="/booking/:serviceType" element={<Booking />} />
      <Route path="/payment/:serviceType" element={<Payment />} />
      <Route path="/services/one-on-one" element={<OneCompPageLayout Component={OneToOneSession} />} />
      <Route path="/services/weight-loss-program" element={<OneCompPageLayout Component={TwelveWeekTransformation} />} />
      <Route path="/services/group-classes" element={<OneCompPageLayout Component={GroupClasses} />} />
      <Route path="/legal" element={<OneCompPageLayout Component={Legal} />} />
      <Route path="/analyser" element={<Analyser />} />
      <Route path="/about" element={<About />} />
      <Route path="/booked" element={<OneCompPageLayout Component={Booked} />} />
      <Route path="/form" element={<OneCompPageLayout Component={Form} />} />
    </Routes>
  );
}

export default App;