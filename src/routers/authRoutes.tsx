// Layout Types
import { WebLayout } from '../layouts';
import SaveNshop from '../layouts/SaveNshop';
import Partnersoffer from "../layouts/PartnersOffer";
import Partners from '../layouts/Partners';
import About from '../layouts/About';
import Resources from '../layouts/Resources';
import ContactUs from '../layouts/ContactUs';
import SignIn from '../layouts/SignIn';
import OTP from '../layouts/OTP';
import LoginUser from '../components/AuthUser/Login/LoginUser';
import OTPVerification from '../components/VerifyOtp/VerifyOtp';
import Career from '../components/FooterComponents/Career';
import SaversCommunity from '../components/FooterComponents/SaversCommunity';
import TermsOfUse from '../components/FooterComponents/TermsOfUse';
import PrivacyPolicy from '../components/FooterComponents/PrivacyPolicy';
import Newsletter from '../layouts/common-components/Newsletter';
import NewsRoom from '../components/FooterComponents/NewsRoom';
import { AddPlanModal } from '../layouts/UserLayout/Common/AddPlanModal';
import MerchantForgotPassword from '../components/AuthUser/User Reset Password/MerchantForgotPassword';
import SuccessPayment from '../components/EdfaPay Payment/SuccessPayment';
import MerchantResetPassword from '../components/AuthUser/User Reset Password/MerchantResetPassword';


// Route Views
const AuthRoutes = [
  // {
  //   path: "/",
  //   exact: true,
  //   layout: WebLayout,
  //   component: Homepage,
  // },
  {
    path: "/our-partners",
    exact: true,
    layout: WebLayout,
    component: SaveNshop,
  },
  // {
  //   path: "/partners-offer",
  //   exact: true,
  //   layout: WebLayout,
  //   component: Partnersoffer,
  // },
  {
    path: "/partners-offer/:name",
    exact: true,
    layout: WebLayout,
    component: Partnersoffer,
  },
  {
    path: "/partners-offer/:name/:modalType", // This handles modal navigation
    exact: true,
    layout: WebLayout,
    component: Partnersoffer,
  },
  {
    path: "/platform",
    exact: true,
    layout: WebLayout,
    component: Partners,
  },
  {
    path: "/about-us",
    exact: true,
    layout: WebLayout,
    component: About,
  },
  {
    path: "/resources",
    exact: true,
    layout: WebLayout,
    component: Resources,
  },
  {
    path: "/contact-us",
    exact: true,
    layout: WebLayout,
    component: ContactUs,
  },
  {
    path: "/signin",
    exact: true,
    layout: WebLayout,
    component: SignIn,
  },
  {
    path: "/otp",
    exact: true,
    layout: WebLayout,
    component: OTP,
  },
  {
    path: "/verify-otp",
    exact: true,
    layout: WebLayout,
    // component: VerifyOtp,
    component: OTPVerification,
  },
  {
    path: "/otp",
    exact: true,
    layout: WebLayout,
    component: OTP,
  },
  {
    path: "/login",
    exact: true,
    layout: WebLayout,
    component: LoginUser,
  },
  {
    path: "/careers",
    exact: true,
    layout: WebLayout,
    component: Career,
  },
  {
    path: "/savers-community",
    exact: true,
    layout: WebLayout,
    component: SaversCommunity,
  },
  {
    path: "/terms-of-use",
    exact: true,
    layout: WebLayout,
    component: TermsOfUse,
  },
  {
    path: "/privacy-policy",
    exact: true,
    layout: WebLayout,
    component: PrivacyPolicy,
  },
  {
    path: "/news-letter",
    exact: true,
    layout: WebLayout,
    component: Newsletter,
  },
  {
    path: "/news-room",
    exact: true,
    layout: WebLayout,
    component: NewsRoom,
  },
  {
    path: "/add-plan",
    exact: true,
    layout: WebLayout,
    component: AddPlanModal,
  },
  {
    path: "/forgot-password",
    exact: true,
    layout: WebLayout,
    component: MerchantForgotPassword,
  },
  {
    path: "/reset-password",
    exact: true,
    layout: WebLayout,
    component: MerchantResetPassword,
  },
  {
    path: "/payment-success",
    exact: true,
    layout: WebLayout,
    component: SuccessPayment,
  },
];

export default AuthRoutes;