import React from 'react'
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const UseFooter = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="py-4 px-8 flex tab:flex-row flex-col justify-between border-t border-bordercolor items-center gap-3 mt-auto bg-white ">
        <p className="text-xs tab:text-left text-center">
          Copyrights © {new Date().getFullYear()} Snbla, All rights reserved.
        </p>
        <ul className="flex gap-3">
          <li>
            <Link
              to="https://betabase.snbla.com/terms-of-use"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black text-sm font-medium"

            >
              {t("MERCHANT_LOGIN.TERMS_OF_SERVICE")}
            </Link>
          </li>
          <li>
            <Link
              to="https://betabase.snbla.com/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black text-sm font-medium"
            >
              {" "}
              {t("PRIVACY_POLICY.TITLE")}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default UseFooter
