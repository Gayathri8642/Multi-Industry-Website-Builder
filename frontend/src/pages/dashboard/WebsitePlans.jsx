
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Eye, Check, Minus } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/layout/PageHeader";
import IndustryWebsiteTemplate from "../../components/website/IndustryWebsiteTemplate";

import {
  WEBSITE_PLANS,
  FEATURE_ROWS,
  INDUSTRY_THEMES,
  normalizeIndustry,
  hasFeature,
} from "../../data/websitePlans";

import { businessAPI } from "../../services/api";
import "./websitePlans.css";

export default function WebsitePlans() {
  const navigate = useNavigate();
  const [business, setBusiness] = useState({});
  const [industry, setIndustry] = useState("healthcare");
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    businessAPI
      .getDetails()
      .then((r) => {
        const d =
          r?.data?.data ||
          r?.data?.business ||
          r?.data ||
          {};

        setBusiness(d);
        setIndustry(normalizeIndustry(d.industry));
      })
      .catch(() => {});
  }, []);

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="MEMBER 2 · THEMES & TEMPLATES"
        title="Choose your website template"
        description="Exactly four fixed tiers. All four adapt to the selected industry theme."
      />

      <div className="wplans-theme">
        <div>
          <b>Selected industry theme</b>
          <p>
            Change the industry to see all four tiers update together.
          </p>
        </div>

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
          {Object.entries(INDUSTRY_THEMES).map(([k, t]) => (
            <option key={k} value={k}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {!business.companyName && (
        <p className="wplans-hint">
          Save your business details first to preview your own content.
          Sample content is shown until then.
        </p>
      )}

      <div className="wplans-grid">
        {WEBSITE_PLANS.map((plan) => (
          <article
            className={`wplans-card ${
              plan.id === "premium" ? "premium" : ""
            }`}
            key={plan.id}
          >
            <h2>{plan.name}</h2>

            <strong className="wplans-price">
              ₹{plan.price.toLocaleString("en-IN")}
            </strong>

            <p className="wplans-once">
              One-time template tier
            </p>

            <button onClick={() => setPreview(plan.id)}>
              <Eye size={16} />
              Preview {plan.name}
            </button>

            <button
              onClick={() =>
                navigate("/dashboard/payment", { state: { plan } })
              }
            >
              Choose {plan.name}
            </button>

            <ul>
              {FEATURE_ROWS.map(([label, key]) => (
                <li key={key}>
                  {hasFeature(plan, key) ? (
                    <Check />
                  ) : (
                    <Minus className="no" />
                  )}

                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {preview && (
        <div
          className="wplans-overlay"
          role="dialog"
          aria-modal="true"
        >
          <button
            className="wplans-close"
            onClick={() => setPreview(null)}
            aria-label="Close preview"
          >
            <X />
          </button>

          <div className="wplans-preview-body">
            <IndustryWebsiteTemplate
              business={business}
              industry={industry}
              planId={preview}
              preview
            />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
