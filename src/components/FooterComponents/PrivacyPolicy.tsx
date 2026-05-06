import React, { useEffect } from 'react';
import homepageImage from "../../assets/img/Homepage.png";
import { useLanguagePicker } from '../../hooks/useLanguagePicker';
import { useTranslation } from 'react-i18next';

const PrivacyPolicy = () => {
  const lang = useLanguagePicker();
  useEffect(() => {
        document.title = "Privacy Policy | Snbla";
  }, []);

  const { t } = useTranslation()
  
  return (
    <>
      <section
        className="relative bg-no-repeat md:py-secpadding pt-[80px] pb-[40px]"
        style={{
          backgroundImage: `url(${homepageImage})`,
          backgroundSize: "100% 100%",
        }}
      >
        <div className="container mx-auto 2xl:max-w-screen-xl flex flex-col lg:items-center lg:flex-col lg:gap-16 gap-8 sm:px-5 px-2">
          <div
            className={`${
              lang === "ar" ? "text-right" : "text-left"
            } max-w-4xl sm:px-4 px-0 mx-auto flex-1`}
          >
            <h1 className="tab:mb-3 mb-2 tab:mt-4 mt-3 tracking-[1px] xl:text-[40px] lg:text-[35px] md:text-4xl text-2xl lg:font-extrabold font-bold xl:leading-[72px] lg:leading-[52px] text-black">
              {t("PRIVACY_POLICY.TITLE")}
            </h1>

            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              1. {t("PRIVACY_POLICY.HEADING_ONE.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_ONE.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              2. {t("PRIVACY_POLICY.HEADING_TWO.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_TWO.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              3. {t("PRIVACY_POLICY.HEADING_THREE.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_THREE.DESCRIPTION")}
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>{t("PRIVACY_POLICY.HEADING_THREE.LIST_ONE")}</li>
              <li>{t("PRIVACY_POLICY.HEADING_THREE.LIST_TWO")}</li>
              <li>{t("PRIVACY_POLICY.HEADING_THREE.LIST_THREE")}</li>
              <li>{t("PRIVACY_POLICY.HEADING_THREE.LIST_FOUR")}</li>
            </ul>
            <h3 className="text-xl font-semibold text-black  my-3">
              4. {t("PRIVACY_POLICY.HEADING_FOUR.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_FOUR.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              5. {t("PRIVACY_POLICY.HEADING_FIVE.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_FIVE.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              6. {t("PRIVACY_POLICY.HEADING_SIX.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_SIX.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              7. {t("PRIVACY_POLICY.HEADING_SEVEN.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_SEVEN.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              8. {t("PRIVACY_POLICY.HEADING_EIGHT.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_EIGHT.DESCRIPTION")}
            </p>
            <h3 className="text-xl font-semibold text-black  my-3">
              9. {t("PRIVACY_POLICY.HEADING_NINE.TITLE")}
            </h3>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_NINE.DESCRIPTION")}
            </p>
            <p className="text-base font-normal">
              {t("PRIVACY_POLICY.HEADING_NINE.EMAIL.EMAIL_HEAD")}:
              {t("PRIVACY_POLICY.HEADING_NINE.EMAIL.EMAIL_BODY")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;

