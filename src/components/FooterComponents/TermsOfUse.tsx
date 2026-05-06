import React, { useEffect } from 'react';
import homepageImage from "../../assets/img/Homepage.png";
import { useTranslation } from 'react-i18next';

const TermsOfUse = () => {

  useEffect(() => {
      document.title = "Terms Of Use | Snbla";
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
            <div className="max-w-4xl sm:px-4 px-0 mx-auto flex-1">
              <h1 className="tab:mb-3 mb-2 tab:mt-4 mt-3 tracking-[1px] xl:text-[40px] lg:text-[35px] md:text-4xl text-2xl lg:font-extrabold font-bold xl:leading-[72px] lg:leading-[52px] text-black">
                {t("TERMS_OF_USE.TITLE")}
              </h1>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                1. {t("TERMS_OF_USE.HEADING_ONE.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_ONE.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                2. {t("TERMS_OF_USE.HEADING_TWO.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_TWO.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                3. {t("TERMS_OF_USE.HEADING_THREE.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_THREE.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                4. {t("TERMS_OF_USE.HEADING_FOUR.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_FOUR.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                5. {t("TERMS_OF_USE.HEADING_FIVE.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_FIVE.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                6. {t("TERMS_OF_USE.HEADING_SIX.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_SIX.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                7. {t("TERMS_OF_USE.HEADING_SEVEN.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_SEVEN.DESCRIPTION")}
              </p>
              <h3 className="text-xl  font-semibold text-black  my-3">
                8. {t("TERMS_OF_USE.HEADING_EIGHT.TITLE")}
              </h3>
              <p className="text-base font-normal">
                {t("TERMS_OF_USE.HEADING_EIGHT.DESCRIPTION")}
              </p>
            </div>
          </div>
        </section>
      </>
    );
};

export default TermsOfUse;
