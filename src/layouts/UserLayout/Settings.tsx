import React, { useEffect, useState } from "react";
import { Button, Form, Input, message, Select, Spin, Tooltip } from "antd";
import edit from "../../assets/img/edit.png";
import CustomPhoneNumber from "../../components/Comman/CustomPhoneNumber/CustomPhoneNumber";
import { useDispatch, useSelector } from "react-redux";
import {
  checkuser,
  updateAdminAndMerchantProfileDetails,
} from "../../actions/user";
import { useNavigate } from "react-router-dom";
import { updateMerchantKey } from "../../actions/merchant";
import { Upload } from "antd";
import userLogo from "../../assets/img/Avataaar.png";
import { categories, gulfCountries, validateCRNumber, validateNoSpaces, validateSaudiIBAN, validateSaudiVAT, validateUnifiedNumber } from "../../utils/constants";
import AddressAutocomplete from "../../utils/snippets/Addressdetail";
import { useTranslation } from "react-i18next";
import MerchantChangePassword from "../../components/AuthUser/User Reset Password/MerchantChangePassword";
import { UploadOutlined } from "@ant-design/icons";
import { updateMerchantDetails } from "../../actions/admin";

const Settings = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const user = useSelector((state: any) => state?.Auth);
  const [isKeyLoading, setIsKeyLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // Add state to manage loading button
  const [isKeySubmit, setIsKeySubmit] = useState(false); // Add state to manage loading button
  const [crCertificate, setCrCertificate] = useState(null);
  const [bankCertificate, setBankCertificate] = useState(null);
  const [vatCertificate, setVatCertificate] = useState(null);
  const [delegationLetter, setDelegationLetter] = useState(null);

  const handleUpload = (file: any) => {
    handleImageChange(file);
    return false; // Prevent automatic upload
  };
  const { t } = useTranslation();
  const { Option } = Select;

  const merchant = user?.user?.data?.merchant;
  const userId = user?.user?.data?.id

  const industry = categories(t)

  let profileImage;
  if (user?.user?.data?.roleId === "2") {
    profileImage = user?.user?.data?.merchant?.brandLogo;
  } else {
    profileImage = user?.user?.data?.profilePhoto;
  }

  const [uploadedImage, setUploadedImage] = useState<string>(profileImage); // State for the displayed image
  const [imageFile, setImageFile] = useState<File | null>(null); // State for the uploaded file
  // const { isLoading } = useSelector((state: any) => state.General);
  const dispatch: any = useDispatch();
  // const navigate = useNavigate();
  const handleFileChange = (info, setFile) => {
    if (info.file) {
      setFile(info.file);
    }
  };

  useEffect(() => {
    document.title = "Profile | Snbla";
  }, []);

  // const countries = gulfCountries(t)

  const initialValues = {
    firstName: user?.user?.data?.firstName || "",
    lastName: user?.user?.data?.lastName || "",
    email: user?.user?.data?.email || "",
    phoneNumber: user?.user?.data?.mobileNumber || "",
    city: user?.user?.data?.city || "",
    state: user?.user?.data?.state || "",
    country: user?.user?.data?.country || "",
    zipCode: user?.user?.data?.zipCode || "",
    address: user?.user?.data?.address || "",
    businessName: merchant?.businessName || "",
    // businessEmail: "",
    // mobileNumber: "",
    description: merchant?.description || "",
    category: merchant?.category || "",
    website: merchant?.website || "",
    commercialRegistrationNumber: merchant?.commercialRegistrationNumber || "",
    ibanNumber: merchant?.ibanNumber || "",
    unifiedNumber: merchant?.unifiedNumber || "",
    vatNumber: merchant?.vatNumber || "",
    businessAddress: "",
    bankCertificate: merchant?.bankCertificate || "",
    crCertificate: merchant?.crCertificate || "",
    delegationLetter: merchant?.delegationLetter || "",
    vatCertificate: merchant?.vatCertificate || "",
    // deactivation: false,
  };

  const handleImageChange = (file: File) => {
    const isValid = file.type.startsWith("image/");
    if (!isValid) {
      message.error("Please upload a valid image file!");
      return;
    }

    // Set the uploaded image
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (values: any) => {
    setIsSubmitting(true);

    const formData = new FormData();

    // Append non-empty form fields to FormData
    formData.append("firstName", values?.firstName || "");
    formData.append("lastName", values?.lastName || "");
    formData.append("mobileNumber", values?.phoneNumber || "");
    // formData.append("state", values?.state || "");
    // formData.append("city", values?.city || "");
    // formData.append("country", values?.country || "");
    // formData.append("zipCode", values?.zipCode || "");
    // formData.append("address", values?.address || "");
    // values?.email && formData.append("email", values?.email || "");
    formData.append("businessAddress", values?.address || "");
    // values?.email && formData.append("email", values?.email || "");
    formData.append("businessName", values?.businessName || "");
    formData.append("description", values?.description || "");
    formData.append("webUrl", values?.website || "");
    formData.append(
      "commercialRegistrationNumber",
      values?.commercialRegistrationNumber || ""
    );
    formData.append("isActive", "true");
    formData.append("ibanNumber", values?.ibanNumber || "");
    formData.append("unifiedNumber", values?.unifiedNumber || "");
    formData.append("vatNumber", values?.vatNumber || "");
    formData.append("category", values?.category || "");
    formData.append("bankCertificate", bankCertificate);
    formData.append("crCertificate", crCertificate);
    formData.append("delegationLetter", delegationLetter);
    formData.append("vatCertificate", vatCertificate);


    // Append the image file to FormData if it exists
    if (imageFile) {
      formData.append("profilePhoto", imageFile);
    } else {
      console.error("No image file selected.");
    }

    // for (const [key, value] of formData.entries()) {
    //   console.log(`${key}:`, value);
    // }

    // Dispatch your action to update the admin/merchant details
    // dispatch(
    //   updateAdminAndMerchantProfileDetails(formData, (resp: any) => {
    //     setIsSubmitting(false);
    //     if (resp?.status === 200) {
    //       dispatch(
    //         checkuser((res: { status: number }) => {
    //           if (res?.status === 401) {
    //             localStorage.removeItem("token");
    //           } else {
    //             if (user?.user?.data?.roleId === 2) {
    //               navigate("/merchant/settings");
    //             } else {
    //               navigate("/dashboard/settings");
    //             }
    //           }
    //         })
    //       );
    //     }
    //   })
    // );

    dispatch(
      updateMerchantDetails(formData, userId, (response: any) => {
        setIsSubmitting(false); // Set submitting state back to false after API response
        if (response?.status === 200 || response?.status === 201) {
          dispatch(
            checkuser((res: { status: number }) => {
              if (res?.status === 401) {
                localStorage.removeItem("token");
              } else {
                if (user?.user?.data?.roleId === 2) {
                  navigate("/merchant/settings");
                } else {
                  navigate("/dashboard/settings");
                }
              }
            }))
        }
      })
    );
  };

  const generateSecretKey = () => {
    setIsKeyLoading(true);
    const payload = {};
    dispatch(
      updateMerchantKey(payload, (resp: any) => {
        dispatch(
          checkuser((res: any) => {
            if (res?.status === 401) {
              localStorage.removeItem("token");
            }
            setIsKeyLoading(false);
          })
        );
      })
    );
  };

  useEffect(() => {
    dispatch(
      checkuser((res: any) => {
        if (res?.status === 401) {
          localStorage.removeItem("token");
        }
      })
    );
  }, []);

  const secretKey = user?.user?.data?.merchant?.secretKey;

  // Address selection function
  const handleAddressSelect = (selectedAddress: string) => {
    form.setFieldsValue({ address: selectedAddress }); // Auto-fill the form field
  };

  return (
    <div className="flex flex-col tab:gap-8 gap-4">
      <div className="flex items-center justify-between">
        <h1 className="tab:text-[28px] text-xl font-semibold text-black">
          {t("SETTINGS.HEADING")}
        </h1>
      </div>

      {/* Profile Details */}
      <div className="bg-white p-6 rounded-2xl border border-[#E9EBF0] w-full">
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-lg font-medium text-black mb-3">
              {t("SETTINGS.PROFILE_DETAILS")}
            </h3>
            {/* <div className="py-3 border-t pt-4 border-borderlight bg-white  tab:gap-8 gap-3 flex flex-wrap"> */}
            <div className="py-3 border-t pt-4 border-borderlight bg-white  tab:gap-8 gap-3">
              <div className="lg:w-[256px] tab:w-[180px] w-full flex  justify-center">
                <div className="relative tab:py-10 py-4">
                  <Upload
                    showUploadList={false}
                    beforeUpload={handleUpload}
                    accept="image/*"
                  >
                    <div className="relative cursor-pointer">
                      {/* Avatar Image */}
                      <img
                        src={uploadedImage || profileImage || userLogo}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                        style={{
                          borderRadius: "28px",
                          width: "160px",
                          height: "160px",
                          padding: "4px",
                          boxShadow:
                            "0px 1.75px 4px -1px rgba(15, 17, 20, 0.10)",
                        }}
                      />
                      {/* Edit Icon */}
                      <img
                        src={edit}
                        alt="Edit"
                        className="absolute left-0 right-0 bottom-[-12px] mx-auto cursor-pointer"
                        style={{
                          cursor: "pointer",
                          width: "24px",
                          height: "24px",
                        }}
                      />
                    </div>
                  </Upload>
                </div>
              </div>
              <Form
                form={form}
                name="settingsForm"
                layout="vertical"
                initialValues={initialValues}
                onFinish={handleSubmit}
                requiredMark={false} // 👈 This will hide the required asterisk (*)
                // className="grid sm:grid-cols-2 grid-cols-1 tab:gap-6 gap-3 tab:pt-8 pt-0 lg:w-[calc(100%-290px)] tab:w-[calc(100%-220px)] w-full"
                className="tab:gap-6 gap-3 tab:pt-8 pt-0 lg:w-[calc(100%-290px)] tab:w-[calc(100%-220px)] w-full"
              >
                <div className="grid sm:grid-cols-2 grid-cols-1 tab:gap-6 gap-3 w-full">
                  <Form.Item
                    label={t("SETTINGS.FIRST_NAME")}
                    name="firstName"
                    rules={[
                      {
                        required: true,
                        message: t("SETTINGS.FIRST_NAME_VAL"),
                      },
                    ]}
                  >
                    <Input
                      placeholder={t("SETTINGS.FIRST_NAME_PLACEHOLDER")}
                      className="h-[44px] text-black placeholder-[#686E7D]"
                    />
                  </Form.Item>
                  <Form.Item
                    label={t("SETTINGS.LAST_NAME")}
                    name="lastName"
                    rules={[
                      {
                        required: true,
                        message: t("SETTINGS.LAST_NAME_VAL"),
                      },
                    ]}
                  >
                    <Input
                      placeholder={t("SETTINGS.LAST_NAME_PLACEHOLDER")}
                      className="h-[44px] text-black placeholder-[#686E7D]"
                    />
                  </Form.Item>
                  <Form.Item
                    label={t("BASIC_DETAILS.EMAIL")}
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: t("SETTINGS.BUSINESS_EMAIL_VAL"),
                      },

                      {
                        type: "email",
                        message: t("SETTINGS.EMAIL_NOT_VALID"),
                      },
                    ]}
                  >
                    <Input
                      placeholder={t("SETTINGS.EMAIL_PLACEHOLDER")}
                      className="h-[44px] text-black placeholder-[#686E7D]"
                      disabled={user?.user?.data?.roleId !== 3}
                    />
                  </Form.Item>
                  <Form.Item name="phoneNumber">
                    <CustomPhoneNumber
                      isRequired={true}
                      isDisabled={user?.user?.data?.roleId === 3}
                      label={t("INDEX_PLUGINS.MOBILE_NUMBER")}
                      name="phoneNumber"
                    />
                  </Form.Item>
                </div>
                {/* <Form.Item
                  label={t("SETTINGS.CITY")}
                  name="city"
                  rules={[
                    {
                      required: true,
                      message: t("SETTINGS.CITY_VAL"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("SETTINGS.CITY_PLACEHOLDER")}
                    className="h-[44px] text-black placeholder-[#686E7D]"
                  />
                </Form.Item>
                <Form.Item
                  label={t("SETTINGS.STATE.TITLE")}
                  name="state"
                  rules={[
                    {
                      required: true,
                      message: t("SETTINGS.STATE_VAL"),
                    },
                  ]}
                >
                  <Input
                    placeholder={t("SETTINGS.STATE_PLACEHOLDER")}
                    className="h-[44px] text-black placeholder-[#686E7D]"
                  />
                </Form.Item>
                <Form.Item
                  // className="formControlDesign"
                  
                  label={t("SETTINGS.COUNTRY")}
                  name="country"
                  rules={[
                    {
                      required: true,
                      message: t("SETTINGS.COUNTRY_VAL"),
                    },
                  ]}
                >
                  <Select
                    placeholder={t("SETTINGS.COUNTRY_PLACEHOLDER")}
                    style={{ height: "44px" }}
                  >
                    <Option value="">
                      {t("SETTINGS.COUNTRY_PLACEHOLDER")}
                    </Option>
                    {countries?.map((country, index) => (
                      <Option key={index} value={country?.value}>
                        {country?.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item> */}

                <h2 className="text-lg font-medium mb-4 mt-4">{t("SETTINGS.BUSINESS_DETAILS")}</h2>

                <div className="grid sm:grid-cols-2 grid-cols-1 tab:gap-6 gap-3 w-full">


                  <Form.Item
                    label={t("SETTINGS.BUSINESS_NAME")}
                    name="businessName"
                    rules={[
                      { required: true, message: t("SETTINGS.INPUT_BUSINESS_NAME") },
                      { validator: validateNoSpaces },
                    ]}
                  >
                    <Input placeholder={t("SETTINGS.BUSINESS_NAME_PLACEHOLDER")} className="h-[44px] text-black placeholder-[#686E7D]"
                    />
                  </Form.Item>

                  {/* <div className="col-lg-6 col-sm-12">
                    <Form.Item
                      className="formControlDesign"
                      label="Business Address"
                      name="businessAddress"
                      rules={[
                        {
                          required: true,
                          message: "Please input the Business Address!",
                        },
                        { validator: validateNoSpaces },
                      ]}
                    >
                      <BusinessAddressAutocomplete
                        value={form.getFieldValue("businessAddress")} // ✅ Pass form's address value
                        onBusinessAddressSelect={(value) =>
                          form.setFieldsValue({ businessAddress: value })
                        } // ✅ Update form on selection
                      />
                    </Form.Item>
                  </div> */}



                  <Form.Item
                    label={t("SETTINGS.INDUSTRY")}
                    name="category"
                    rules={[
                      {
                        required: true,
                        message: "Please select the industry",
                      },
                    ]}
                  >
                    <Select placeholder={t("SETTINGS.SELECT_INDUSTRY_PLACEHOLDER")} >
                      <Option value="" >{t("SETTINGS.SELECT_INDUSTRY_PLACEHOLDER")}</Option>
                      {industry.map((category, index) => (
                        <Option key={index} value={category?.value}>
                          {category?.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>

                  <Form.Item
                    label={t("SETTINGS.BUSINESS_WEBSITE")}
                    name="website"
                    rules={[
                      {
                        required: true, message: t("SETTINGS.INPUT_WEBSITE")
                      },
                      { validator: validateNoSpaces },
                    ]}
                  >
                    <Input placeholder={t("SETTINGS.WEBSITE_PLACEHOLDER")} className="h-[44px] text-black placeholder-[#686E7D]" />
                  </Form.Item>


                  <Form.Item
                    label={t("SETTINGS.BUSINESS_WEBSITE")}
                    name="description"
                  >
                    <Input placeholder={t("SETTINGS.ENTER_DESCRIPTION")} className="h-[44px] text-black placeholder-[#686E7D]" />
                  </Form.Item>
                  <Form.Item
                    label={t("SETTINGS.ADDRESS")}
                    name="address"
                    rules={[
                      {
                        required: true,
                        message: t("SETTINGS.ADDRESS_VAL"),
                      },
                    ]}
                  >
                    {/* <Input
                    placeholder={t("SETTINGS.ADDRESS_PLACEHOLDER")}
                    className="h-[44px] text-black placeholder-[#686E7D]"
                  /> */}
                    <AddressAutocomplete
                      value={form.getFieldValue("address")}
                      onAddressSelect={(value) =>
                        form.setFieldsValue({ address: value })
                      }
                    />
                  </Form.Item>
                </div>

                <h2 className="text-lg font-medium mb-4 mt-4">{t("SETTINGS.KYB_DETAILS")}</h2>

                <div className="grid sm:grid-cols-2 grid-cols-1 tab:gap-6 gap-3 w-full">
                  <Form.Item
                    label={t("SETTINGS.COMMERCIAL_REGISTRATION_NUMBER")}
                    name="commercialRegistrationNumber"
                    rules={[{ required: true, validator: validateCRNumber(t) }]}
                  >
                    <Input
                      maxLength={10}
                      placeholder={t("SETTINGS.COMMERCIAL_NUMBER_PLACEHOLDER")}
                      className="h-[44px] text-black placeholder-[#686E7D]"
                    />
                  </Form.Item>

                  <Form.Item
                    label={t("SETTINGS.IBAN_NUMBER")}
                    name="ibanNumber"
                    rules={[{ required: true, validator: validateSaudiIBAN }]}

                  >
                    <Input maxLength={24} placeholder={t("SETTINGS.IBAN_PLACEHOLDER")} className="h-[44px] text-black placeholder-[#686E7D]" />
                  </Form.Item>

                  <Form.Item
                    label={t("SETTINGS.UNIFIED_NUMBER")}
                    name="unifiedNumber"
                  // rules={[{ required: true, validator: validateUnifiedNumber }]}
                  >
                    <Input maxLength={15} placeholder={t("SETTINGS.UNIFIED_PLACEHOLDER")} className="h-[44px] text-black placeholder-[#686E7D]" />
                  </Form.Item>
                  <Form.Item
                    label={t("SETTINGS.VAT_NUMBER")}
                    name="vatNumber"
                  // rules={[{ required: true, validator: validateSaudiVAT }]}
                  >
                    <Input maxLength={15} placeholder={t("SETTINGS.VAT_NUMBER_PLACEHOLDER")} className="h-[44px] text-black placeholder-[#686E7D]" />
                  </Form.Item>
                </div>

                <h2 className="text-lg font-medium mb-4 mt-4">{t("SETTINGS.DOCUMENTS")}</h2>
                <div className="grid sm:grid-cols-2 grid-cols-1 tab:gap-6 gap-3 w-full">
                  <Form.Item
                    className="formControlDesign"
                    label={t("SETTINGS.CR_CERTIFICATE")}
                    name="crCertificate"
                  // rules={[{ required: true, message: "Please upload the CR certificate!" }]}
                  >
                    <Upload
                      maxCount={1}
                      beforeUpload={() => false}
                      accept=".jpeg, .jpg, .png, .pdf"
                      onChange={(info) => handleFileChange(info, setCrCertificate)}
                      onRemove={() => setCrCertificate(null)}
                    >
                      <Button icon={<UploadOutlined />}>
                        {" "}
                        {t("SETTINGS.UPLOAD_CR")}
                      </Button>
                    </Upload>
                  </Form.Item>
                  <Form.Item
                    className="formControlDesign"
                    label={t("SETTINGS.BANK_CERTIFICATE")}
                    name="bankCertificate"
                  // rules={[{ required: true, message: "Please upload the bank certificate!" }]}
                  >
                    <Upload
                      maxCount={1}
                      beforeUpload={() => false}
                      accept=".jpeg, .jpg, .png, .pdf"
                      onChange={(info) => handleFileChange(info, setBankCertificate)}
                      onRemove={() => setBankCertificate(null)}
                    >
                      <Button icon={<UploadOutlined />}>
                        {" "}
                        {t("SETTINGS.UPLOAD_BANK")}
                      </Button>
                    </Upload>
                  </Form.Item>
                  <Form.Item
                    className="formControlDesign"
                    label={t("SETTINGS.VAT_CERTIFICATE")}
                    name="vatCertificate"
                  //  rules={[{ required: true, message: "Please upload the VAT certificate!" }]}
                  >
                    <Upload
                      maxCount={1}
                      beforeUpload={() => false}
                      accept=".jpeg, .jpg, .png, .pdf"
                      onChange={(info) => handleFileChange(info, setVatCertificate)}
                      onRemove={() => setVatCertificate(null)}
                    >
                      <Button icon={<UploadOutlined />}>
                        {t("SETTINGS.UPLOAD_VAT")}
                      </Button>
                    </Upload>
                  </Form.Item>
                  <Form.Item
                    className="formControlDesign"
                    label={t("SETTINGS.DELEGATION_LETTER")}
                    name="delegationLetter"
                  // rules={[{ required: true, message: "Please upload the delegation letter!" }]}
                  >
                    <Upload
                      maxCount={1}
                      beforeUpload={() => false}
                      accept=".jpeg, .jpg, .png, .pdf"
                      onChange={(info) => handleFileChange(info, setDelegationLetter)}
                      onRemove={() => setDelegationLetter(null)}
                    >
                      <Button icon={<UploadOutlined />}>
                        {t("SETTINGS.UPLOAD_DELEGATION_LETTER")}
                      </Button>
                    </Upload>
                  </Form.Item>
                </div>

                <div className="sm:col-span-2 flex justify-end gap-4 border-t mt-12 pt-4 border-borderlight">
                  <Button
                    htmlType="button"
                    onClick={() => form.resetFields()}
                    disabled={isSubmitting}
                  >
                    {t("SETTINGS.DISCARD")}
                  </Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={isSubmitting}
                  >
                    {t("SETTINGS.SAVE_CHANGES")}
                  </Button>
                </div>
              </Form>
            </div >
          </div >

          <div>
            <h2 className="text-lg font-semibold text-black mb-3">
              {t("DASHBOARD.SECRET_KEY_MANAGEMENT")}
            </h2>
            <div className="py-4 bg-white border-y border-borderlight flex flex-wrap items-center gap-4">
              {!secretKey ? (
                <Button
                  type="primary"
                  htmlType="submit"
                  onClick={generateSecretKey}
                  loading={isKeyLoading}
                >
                  {t("SETTINGS.GENERATE_SECRET_KEY")}
                </Button>
              ) : (
                <div className="bg-gray-100 p-4 rounded-lg text-black w-full">
                  <span className="text-sm font-medium">
                    {t("DASHBOARD.SECRET_KEY")} :
                  </span>
                  <span className="text-base ml-5 font-semibold text-black">
                    {secretKey}
                  </span>
                </div>
              )}
            </div>
          </div>
          <MerchantChangePassword />
        </div >
      </div >
    </div >

  );
};

export default Settings;
