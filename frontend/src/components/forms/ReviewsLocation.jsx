import {
  MessageSquareQuote,
  Plus,
  Trash2,
  MapPin,
  Star,
} from "lucide-react";

import SectionHeader from "../common/SectionHeader";
import Button from "../common/Button";
import GoogleMapPreview from "./GoogleMapPreview";

function ReviewsLocation({ formData, onChange, errors = {} }) {
  const reviews = formData.reviews || [];

  const updateField = (name, value) => {
    onChange({
      target: {
        name,
        value,
      },
    });
  };

  const addReview = () => {
    updateField("reviews", [
      ...reviews,
      {
        id: crypto.randomUUID(),
        customerName: "",
        review: "",
      },
    ]);
  };

  const updateReview = (id, field, value) => {
    updateField(
      "reviews",
      reviews.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const removeReview = (id) => {
    updateField(
      "reviews",
      reviews.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="SECTION 05"
        title="Reviews & Google Maps"
        description="Build customer trust with testimonials and help visitors find your business location."
        icon={MessageSquareQuote}
      />

      {/* Customer Reviews */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#14243A]">
              Customer Testimonials
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Add genuine feedback from your customers.
            </p>
          </div>

          <Button type="button" onClick={addReview}>
            <Plus size={16} />
            <span className="ml-2">Add Review</span>
          </Button>
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
            <MessageSquareQuote
              size={26}
              className="mx-auto mb-2 text-slate-400"
            />

            <p className="text-sm font-medium text-slate-600">
              No customer reviews added yet.
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Add testimonials to highlight customer experiences.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((item, index) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star
                      size={17}
                      className="fill-amber-400 text-amber-400"
                    />

                    <h4 className="text-sm font-bold text-[#14243A]">
                      Customer Review {index + 1}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeReview(item.id)}
                    aria-label={`Remove review ${index + 1}`}
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor={`customer-${item.id}`}
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Customer Name
                    </label>

                    <input
                      id={`customer-${item.id}`}
                      type="text"
                      value={item.customerName}
                      onChange={(event) =>
                        updateReview(
                          item.id,
                          "customerName",
                          event.target.value
                        )
                      }
                      placeholder="Enter customer name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`review-${item.id}`}
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Customer Feedback
                    </label>

                    <textarea
                      id={`review-${item.id}`}
                      rows={3}
                      value={item.review}
                      onChange={(event) =>
                        updateReview(
                          item.id,
                          "review",
                          event.target.value
                        )
                      }
                      placeholder="Write the customer's feedback..."
                      className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {errors.reviews && (
          <p className="mt-2 text-xs text-red-500">
            {errors.reviews}
          </p>
        )}
      </section>

      <div className="border-t border-slate-200" />

      {/* Google Maps */}
      <section>
        <div className="mb-4">
          <h3 className="flex items-center gap-2 text-base font-bold text-[#14243A]">
            <MapPin size={19} className="text-teal-600" />
            Business Location
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Enter your business address or a supported Google Maps URL.
          </p>
        </div>

        <div>
          <label
            htmlFor="googleMapsUrl"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Google Maps Link / Business Address
            <span className="ml-1 text-red-500">*</span>
          </label>

          <input
            id="googleMapsUrl"
            name="googleMapsUrl"
            type="text"
            value={formData.googleMapsUrl || ""}
            onChange={(event) =>
              updateField("googleMapsUrl", event.target.value)
            }
            placeholder="Paste Google Maps URL or enter your complete business address"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 ${
              errors.googleMapsUrl
                ? "border-red-400"
                : "border-slate-200"
            }`}
          />

          {errors.googleMapsUrl ? (
            <p className="mt-1.5 text-xs text-red-500">
              {errors.googleMapsUrl}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-slate-400">
              Example: 123 Main Road, Visakhapatnam, Andhra Pradesh.
            </p>
          )}
        </div>

        <div className="mt-5">
          <GoogleMapPreview value={formData.googleMapsUrl || ""} />
        </div>
      </section>
    </div>
  );
}

export default ReviewsLocation;
