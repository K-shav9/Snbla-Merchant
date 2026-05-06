import React, { useEffect, useState } from "react";
import { Form, Input, Button, Upload, message, Select } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { createPlan, updatePlan } from "../../../actions/merchant";
import { useTranslation } from "react-i18next";
import backButton from "../../../assets/img/backbutton.svg"

export const AddOffer = () => {
  const dispatch: any = useDispatch();
  const navigate = useNavigate();
  const location: any = useLocation();
  const planData = location.state?.planData || {}; // Access planId from state
  const user = useSelector((state: any) => state?.Auth);
  const [form] = Form.useForm();
  const [promoPicture, setPromoPicture] = useState(null);
  const [demoVideo, setDemoVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Add state to manage loading button

  const planId = planData?.id;

  useEffect(() => {
    document.title = planData ? "Edit Offer | Snbla" : "Add Offer | Snbla";
  }, []);

  const handleFileChange = (info, setFile) => {
    if (info.file) {
      setFile(info.file);
    }
  };

  const { t } = useTranslation();

  const merchantId = user?.user?.data?.merchant?.id;

  const handleSubmit = (values: any) => {
    const formData = new FormData();
    formData.append("pageTitle", values.pageTitle);
    formData.append("offerEarning", values.offerEarning);
    if (typeof promoPicture !== "string")
      formData.append("promoPicture", promoPicture);
    if (typeof thumbnail !== "string") formData.append("thumbNail", thumbnail);
    if (typeof demoVideo !== "string") formData.append("demoVideo", demoVideo);
    // formData.append("category", values.category || "");
    formData.append("groupBy", values.groupBy || "");

    if (merchantId) {
      formData.append("merchantId", merchantId);
    } else {
      message.error("Merchant ID is missing");
      return;
    }

    setIsSubmitting(true);

    if (planId) {
      // If it's an edit, update the plan
      dispatch(
        updatePlan(formData, planId, (response: any) => {
          setIsSubmitting(false);
          if (response.status === 200 || response.status === 201) {
            // navigate("/merchant/offers");
            navigate("/merchant/offer-pack");

          } else {
            message.error("Failed to update plan.");
          }
        })
      );
    } else {
      // If it's a new offer, create the plan
      dispatch(
        createPlan(formData, (response: any) => {
          setIsSubmitting(false);
          if (response.status === 200 || response.status === 201) {
            // navigate("/merchant/offers");
            navigate("/merchant/offer-pack");

          } else {
            message.error("Failed to create plan.");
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
          {planId ? "Edit Offer" : "Add Offer"}
        </h2>
      </div>

      <Form
        form={form}
        layout="vertical"
        className="form-wrapper bg-white"
        requiredMark={false} // 👈 This will hide the required asterisk (*)
        onFinish={handleSubmit}
        initialValues={{
          pageTitle: planData?.pageTitle,
          offerEarning: planData?.offerEarning,
          // offOnRecurring: planData?.offOnRecurring,
          category: planData?.category,
          groupBy: planData?.groupBy,
          promoPicture: planData?.promoPicture,
          thumbNailImage: planData?.thumbNailImage,
          demoVideo: planData?.demoVideo,
        }}
      >
        <div className="row">
          {/* <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label="Category"
              name="category"
              rules={[
                {
                  required: true,
                  message: t("OFFERS.CATEGORY_VAL"),
                },
              ]}
            >
              <Select placeholder={t("OFFERS.SELECT_CATEGORY")}>
                <Select.Option value="education">{t("CATEGORIES.EDUCATION")}</Select.Option>
                <Select.Option value="home_furniture">
                  {t("CATEGORIES.HOME_FURNITURE")}
                </Select.Option>
                <Select.Option value="travel">{t("CATEGORIES.TRAVEL")}</Select.Option>
                <Select.Option value="health_wellness">
                  {t("CATEGORIES.HEALTH_WELLNESS")}
                </Select.Option>
                <Select.Option value="jewelry">{t("CATEGORIES.JEWELLERY")}</Select.Option>
                <Select.Option value="auto">{t("CATEGORIES.AUTOMOTIVE")}</Select.Option>
                <Select.Option value="toys_electronics">
                  {t("CATEGORIES.TOYS_ELECTRONICS")}
                </Select.Option>
                <Select.Option value="fashion_apparel">
                  {t("CATEGORIES.FASHION_APPAREL")}
                </Select.Option>
                <Select.Option value="fitness">{t("CATEGORIES.FITNESS")}</Select.Option>
                <Select.Option value="other">{t("CATEGORIES.OTHER")}</Select.Option>
              </Select>
            </Form.Item>
          </div> */}
          <div className="col-lg-6 col-sm-12 ">
            <Form.Item
              className="formControlDesign"
              label={t("OFFERS.OFFER_NAME")}
              name="pageTitle"
              rules={[{ required: true, message: t("OFFERS.TITLE_VAL") }]}
            >
              <Input placeholder={t("OFFERS.ENTER_OFFER_NAME")} />
            </Form.Item>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label={t("OFFERS.TYPE")}
              name="groupBy"
              rules={[
                {
                  required: true,
                  message: t("OFFERS.GROUP_BY_VAL"),
                },
              ]}
            >
              <Select placeholder={t("OFFERS.SELECT_GROUP_BY")}>
                <Select.Option value="discount" disabled>
                  {t("WALLETS.FILTERS.DISCOUNT")}
                </Select.Option>
                <Select.Option value="cashback">
                  {t("WALLETS.FILTERS.CASHBACK")}
                </Select.Option>
                <Select.Option value="reward" disabled>
                  {t("WALLETS.FILTERS.REWARD")}
                </Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="col-lg-6 col-sm-12">
            <Form.Item
              className="formControlDesign"
              label={t("OFFERS.CASHBACK")}
              name="offerEarning"
              rules={[
                { required: true, message: t("OFFERS.CASHBACK_OFFER_VAL") },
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
                placeholder={t("OFFERS.ENTER_CASHBACK_OFFER")}
                className="h-[55px]"
                type="number"
              />
            </Form.Item>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 col-sm-12" style={{ maxWidth: "580px" }}>
            <Form.Item
              label={t("OFFERS.PROMO_PICTURE")}
              className="formControlDesign bg-white"
              name="promoPicture" // Add a name property for proper form binding
              rules={[
                {
                  required: !promoPicture && !planData?.promoPicture, // Only required if no promoPicture is selected or present in planData
                  message: t("OFFERS.PROMO_PICTURE_REQUIRED"),
                },
              ]}
            >
              <Upload
                maxCount={1}
                beforeUpload={() => false}
                accept=".jpeg, .jpg, .png"
                onChange={(info) => handleFileChange(info, setPromoPicture)}
              >
                <Button icon={<UploadOutlined />}>
                  {t("OFFERS.UPLOAD_PROMO_PICTURE")}
                </Button>
              </Upload>
            </Form.Item>
            {typeof promoPicture === "string" ||
              // planData &&
              (planData?.promoPicture && (
                <a
                  href={planData?.promoPicture}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#1890ff",
                    marginTop: "-6px",
                    marginBottom: "1rem",
                  }}
                >
                  {" "}
                  {t("OFFERS.PREVIOUS_PROMO_PICTURE")}
                </a>
              ))}
          </div>

          <div className="col-lg-6 col-sm-12" style={{ maxWidth: "500px" }}>
            <Form.Item
              label={t("OFFERS.THUMBNAIL")}
              className="formControlDesign bg-white"
              name="thumbNail" // Add a name property for proper form binding
              rules={[
                {
                  required: !thumbnail && !planData?.thumbNailImage, // Only required if no thumbNailImage is selected or present in planData
                  message: t("OFFERS.THUMBNAIL_REQUIRED"),
                },
              ]}
            >
              <Upload
                maxCount={1}
                beforeUpload={() => false}
                accept=".jpeg, .jpg, .png"
                onChange={(info) => handleFileChange(info, setThumbnail)}
              >
                <Button icon={<UploadOutlined />}>
                  {t("OFFERS.UPLOAD_THUMBNAIL")}
                </Button>
              </Upload>
            </Form.Item>
            {typeof thumbnail === "string" ||
              // planData &&
              (planData?.thumbNailImage && (
                <a
                  href={planData?.thumbNailImage}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#1890ff",
                    marginTop: "-6px",
                    marginBottom: "1rem",
                  }}
                >
                  {" "}
                  {t("OFFERS.PREVIOUS_THUMBNAIL")}
                </a>
              ))}
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 col-sm-12" style={{ maxWidth: "500px" }}>
            <Form.Item
              label={t("OFFERS.DEMO_VIDEO")}
              className="formControlDesign bg-white"
              name="demoVideo"
              rules={[
                {
                  required: !demoVideo && !planData?.plan?.demoVideoImage, // Only required if no demoVideo is selected or present in planData
                  message: t("OFFERS.VIDEO_REQUIRED"),
                },
              ]}
            >
              <Upload
                maxCount={1}
                beforeUpload={() => false}
                accept=".mp4"
                onChange={(info) => handleFileChange(info, setDemoVideo)}
              >
                <Button icon={<UploadOutlined />}>
                  {t("OFFERS.UPLOAD_DEMO_VIDEO")}
                </Button>
              </Upload>
            </Form.Item>
            {typeof demoVideo === "string" ||
              // planData &&
              (planData?.demoVideo && (
                <a
                  href={planData?.demoVideo}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#1890ff",
                    marginTop: "-6px",
                    marginBottom: "1rem",
                  }}
                >
                  {" "}
                  {t("OFFERS.PREVIOUS_VIDEO")}
                </a>
              ))}
          </div>
        </div>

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
            {planId ? t("OFFERS.UPDATE") : t("PACKAGES.CREATE")}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddOffer;
