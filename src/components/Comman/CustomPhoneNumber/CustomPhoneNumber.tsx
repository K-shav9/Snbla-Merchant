import React, { useState } from "react";
import { Form } from "antd";
import PhoneInput, { CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useLanguagePicker } from "../../../hooks/useLanguagePicker";
import { useTranslation } from "react-i18next";

interface PhoneNumberType {
  isRequired?: boolean;
  name?: string;
  label?: string;
  isDisabled?: boolean;
}

const CustomPhoneNumber = ({
  isDisabled = false,
  isRequired = false,
  name = "phone",
  label = "Phone Number",
}: PhoneNumberType) => {
  const [phone, setPhone] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string>("sa"); // Default to Saudi Arabia
  const { t } = useTranslation();
  const lang = useLanguagePicker();

  // Validation rules for different countries
  const countryValidationRules: { [key: string]: { pattern: RegExp; errorMessage: string } } = {
    sa: { pattern: /^5\d{8}$/, errorMessage: t("CUSTOM_PHONE.SAUDI_ARABIA_PHONE_ERROR") },
    ae: { pattern: /^5\d{8}$/, errorMessage: t("CUSTOM_PHONE.UAE_PHONE_ERROR") },
    qa: { pattern: /^[23567]\d{7}$/, errorMessage: t("CUSTOM_PHONE.QATAR_PHONE_ERROR") },
    om: { pattern: /^[79]\d{7}$/, errorMessage: t("CUSTOM_PHONE.OMAN_PHONE_ERROR") },
    kw: { pattern: /^[569]\d{7}$/, errorMessage: t("CUSTOM_PHONE.KUWAIT_PHONE_ERROR") },
    bh: { pattern: /^[36]\d{7}$/, errorMessage: t("CUSTOM_PHONE.BAHRAIN_PHONE_ERROR") },
    in: { pattern: /^[6-9]\d{9}$/, errorMessage: t("CUSTOM_PHONE.INDIA_PHONE_ERROR") },
  };

  // Validate phone number based on the selected country
  const validatePhoneNumber = (_: any, value: string) => {
    if (isDisabled) return Promise.resolve(); // Skip validation if disabled

    if (isRequired) {
      if (!value) return Promise.reject(new Error(t("CUSTOM_PHONE.PHONE_NUMBER_REQUIRED")));

      // Remove country code correctly for all countries
      const digitsOnly = value.replace(/\D/g, "").slice(value.startsWith("91") ? 2 : 3);

      const validationRule = countryValidationRules[selectedCountry];
      if (!validationRule) return Promise.reject(new Error("Invalid country selected!"));

      if (!validationRule.pattern.test(digitsOnly)) {
        return Promise.reject(new Error(validationRule.errorMessage));
      }
    }

    return Promise.resolve();
  };

  return (
    <Form.Item
      className="phontnofirld"
      style={{ maxWidth: "100%" }}
      name={name}
      label={
        <>
          {label}
          {isRequired && <span style={{ color: "#ff4d4f" }}>*</span>}
        </>
      }
      rules={[{ validator: validatePhoneNumber }]}
    >
      <PhoneInput
        country="sa"
        value={phone}
        onChange={(phone: string, country: CountryData) => {
          setPhone(phone);
          setSelectedCountry(country.countryCode.toLowerCase());
        }}
        disabled={isDisabled}
        inputStyle={{
          width: "100%",
          padding: lang === "ar" ? "8px 50px 8px 8px" : "8px 8px 8px 50px",
          height: "44px",
          color: "#1F242E",
          border: "1px solid #D1D5DE",
          borderRadius: "8px",
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
          fontSize: "14px",
          textAlign: lang === "ar" ? "right" : "left",
        }}
        buttonStyle={{
          borderRadius: "4px",
          border: "1px solid #d9d9d9",
        }}
        enableSearch={true}
        onlyCountries={["sa", "ae", "qa", "om", "kw", "bh", "in"]}
        masks={{
          sa: ".. ... ....", // Saudi format
          ae: ".. ... ....",
          qa: ".. ... ....",
          om: ".. ... ....",
          kw: ".. ... ....",
          bh: ".. ... ....",
          in: ".. ... .....",
        }}
      />
    </Form.Item>
  );
};

export default CustomPhoneNumber;