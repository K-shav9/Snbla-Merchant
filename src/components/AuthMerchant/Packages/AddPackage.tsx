import React, { useEffect, useState } from "react";
import { Form, Input, Button, message, Switch } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { addPackage, updatePackage } from "../../../actions/merchant";
import { useTranslation } from "react-i18next";
import backButton from "../../../assets/img/backbutton.svg"
import ReactDOMServer from "react-dom/server";
import {
  Bag2,
  Radar,
  Airplane,
  Car,
  Home,
  Briefcase,
  Monitor,
  ShoppingBag,
  Diamonds,
  Game,
  Heart,
} from "iconsax-react";

const iconOptions = [
  { value: "hotel", icon: Briefcase, name: "Briefcase" },
  { value: "luggage", icon: Bag2, name: "Bag2" },
  { value: "radar", icon: Radar, name: "Radar" },
  { value: "aeroPlane", icon: Airplane, name: "Airplane" },
  { value: "auto", icon: Car, name: "Car" },
  { value: "education", icon: Briefcase, name: "Briefcase" },
  { value: "electronics", icon: Monitor, name: "Monitor" },
  { value: "fashion", icon: ShoppingBag, name: "ShoppingBag" },
  { value: "home", icon: Home, name: "Home" },
  { value: "jewelery", icon: Diamonds, name: "Diamonds" },
  { value: "other", icon: Briefcase, name: "Briefcase" },
  { value: "toys", icon: Game, name: "Game" },
  { value: "wellness", icon: Heart, name: "Heart" },
];

export const AddPackage = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: any) => state?.Auth);
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [icon, setIcon] = useState(null);
  const [isRecurring, setIsRecurring] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [activeIcon, setActiveIcon] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Add state to manage loading button
  const location = useLocation();
  const { packageData } = location.state || {}; // Ensure packageData is fetched from location.state

  // Determine if this is an edit page or add page based on the presence of packageData.id
  const isEditMode = packageData && packageData.id;

  const packageMerchantId = packageData?.merchant?.id;

  useEffect(() => {
    document.title = isEditMode
      ? "Edit Package | Snbla"
      : "Add Package | Snbla";

    if (isEditMode) {
      // Pre-populate the form with package data if editing
      form.setFieldsValue({
        title: packageData?.title || "",
        totalAmount: packageData?.totalAmount || "",
        offerPercentage: packageData?.offerPercentage || "",
        category: packageData?.category || "",
        recurringOff: packageData.recurringOff,
        merchantId: packageData?.merchant?.id,
      });
      setSelectedIcon(packageData?.icon || "");
      setIsRecurring(packageData?.isRecurring || false);
    }
  }, [isEditMode, packageData, form]);

  const handleFileChange = (info, setFile) => {
    if (info.file) {
      setFile(info.file);
    }
  };

 const handleIconSelect = async (value) => {
   setActiveIcon(value);

   // Find the selected icon from the iconOptions array
   const selectedIcon = iconOptions.find((icon) => icon.value === value);

   if (!selectedIcon) {
     console.error("No icon found for:", value);
     return;
   }

   // ✅ Convert the React component to an SVG string
   const svgElement = React.createElement(selectedIcon.icon, {
     size: 50,
     color: "black",
   });

   const svgString = ReactDOMServer.renderToString(svgElement);

   // ✅ Create a Blob from the SVG string
   const blob = new Blob([svgString], { type: "image/svg+xml" });

   // ✅ Convert Blob to File (this makes it behave like an uploaded file)
   const fileName = `${selectedIcon.name}.svg`;
   const svgFile = new File([blob], fileName, { type: "image/svg+xml" });

   // ✅ Store in form (so it gets submitted with FormData)
   form.setFieldsValue({ icon: svgFile });
 };

  const merchantId = user?.user?.data?.merchant?.id;

  const handleSubmit = async (values: any) => {
    const formData = new FormData();
    formData.append("title", values.title || "");
    formData.append("totalAmount", values.totalAmount || "");
    formData.append("offerPercentage", values.offerPercentage || "");

    // Check if in edit mode and use packageData's merchantId if available
    const currentMerchantId = isEditMode
      ? packageData?.merchant?.id
      : merchantId;
    if (currentMerchantId) {
      formData.append("merchantId", currentMerchantId);
    } else {
      message.error("Merchant ID is missing");
      return;
    }

       const iconFile = values.icon;

       if (iconFile && iconFile instanceof File) {
         console.log("Appending SVG file:", iconFile);
         formData.append("icon", iconFile, iconFile.name); // ✅ Append as binary
       } else {
         console.warn("No valid icon file found!");
       }

    // If recurring, add recurringPaymentDate and isRecurring to formData
    if (isRecurring) {
      formData.append("isRecurring", "true"); // Add isRecurring field
      if (values.recurringOff) {
        formData.append("recurringOff", values.recurringOff); // Add recurringPaymentDate field
      }
    }

    // Set submitting state to true when API is called
    setIsSubmitting(true);

    const packageId = packageData && packageData.id;

    // Dispatch the API call: either add or update depending on mode
    if (isEditMode) {
      formData.append("id", packageData.id); // Pass package ID to update
      // formData.append("merchantId", packageMerchantId); // Pass package ID to update
      dispatch(
        updatePackage(formData, packageId, (response: any) => {
          setIsSubmitting(false); // Set submitting state back to false after API response
          if (response.status === 200 || response.status === 201) {
            // navigate("/merchant/packages");
            navigate("/merchant/offer-pack");
          } else {
            message.error("Failed to update package.");
          }
        })
      );
    } else {
      dispatch(
        addPackage(formData, (response: any) => {
          setIsSubmitting(false); // Set submitting state back to false after API response
          if (response.status === 200 || response.status === 201) {
            // navigate("/merchant/packages");
            navigate("/merchant/offer-pack");
          } else {
            message.error("Failed to create package.");
          }
        })
      );
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center mb-6 mt-3">
        <button
          onClick={() => {
            navigate(-1);
          }}
          className="btn textAuthHeading"
        >
          <img src={backButton} alt="back" className="headset" />
        </button>
        <h2 className="text-3xl font-bold text-left ms-2 text-black">
          {isEditMode ? "Edit Package" : "Add Package"}
        </h2>
      </div>

      <Form
        form={form}
        layout="vertical"
        className="form-wrapper bg-white"
        requiredMark={false} // 👈 This will hide the required asterisk (*)
        onFinish={handleSubmit}
        initialValues={{
          title: "",
          totalAmount: "",
          offerPercentage: "",
          saveOnEveryDepo: "",
          category: "",
          icon: "",
        }}
      >
        <div className="row">
          <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label={t("PACKAGES.TITLE")}
              name="title"
              rules={[{ required: true, message: t("PACKAGES.TITLE_VAL") }]}
            >
              <Input placeholder={t("PACKAGES.ENTER_PACKAGE_TITLE")} />
            </Form.Item>
          </div>

          <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label={t("PACKAGES.GOAL_AMOUNT")}
              name="totalAmount"
              rules={[
                { required: true, message: t("PACKAGES.GOAL_VAL") },
                {
                  validator: (_, value) => {
                    if (value && (value < 0 || value.toString().length > 6)) {
                      return Promise.reject(
                        new Error(
                          "Amount cannot exceed 6 digits and must be positive"
                        )
                      );
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input
                placeholder={t("PACKAGES.ENTER_GOAL_AMOUNT")}
                type="number"
                onInput={(e: any) => {
                  const val = e.target.value;
                  // Prevent negative values and limit to 6 digits
                  if (val < 0) e.target.value = "";
                  if (val.length > 6) e.target.value = val.slice(0, 6);
                }}
                min="0" // Ensures no negative values
              />
            </Form.Item>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label={t("PACKAGES.REWARD_PERCENTAGE")}
              name="offerPercentage"
              rules={[
                {
                  required: true,
                  message: t("PACKAGES.REWARD_PERCENT_VAL"),
                },
                {
                  validator: (_, value) => {
                    if ((value && value > 100) || value < 0) {
                      return Promise.reject(
                        new Error("Percentage must be between 0 and 100%")
                      );
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input
                placeholder={t("PACKAGES.ENTER_REWARD_PERCENT")}
                type="number"
                max={100}
              />
            </Form.Item>
          </div>
          <div className="col-lg-6 col-sm-12">
            <Form.Item
              label={t("PACKAGES.ICON_PACKAGE")}
              className="formControlDesign"
              name="icon"
              rules={[
                { required: true, message: t("PACKAGES.PACKAGE_ICON_VAL") },
              ]}
            >
              <div className="flex flex-wrap gap-4 items-center justify-start">
                {iconOptions?.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.value}
                      className={`relative cursor-pointer flex items-center justify-center w-14 h-14 rounded-full border-2 transition-all duration-200 
            ${activeIcon === item.value ? "border-black" : "border-transparent"}
          `}
                      onClick={() => handleIconSelect(item?.value)}
                    >
                      <IconComponent size="32" color="#555" />
                    </div>
                  );
                })}
              </div>
            </Form.Item>
          </div>
        </div>

        <div className="row"></div>

        <div className="text-end mt-4">
          <Button
            className="btn btn-outline-primary me-2"
            onClick={() => navigate(-1)}
            disabled={isSubmitting}
          >
            {t("CUSTOM_GOAL.CANCEL")}
          </Button>
          <Button
            className="btn btn-primary"
            htmlType="submit"
            loading={isSubmitting}
          >
            {isEditMode ? t("OFFERS.UPDATE") : t("PACKAGES.CREATE")}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddPackage;
