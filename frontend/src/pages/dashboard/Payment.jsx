import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Download, LockKeyhole, ShieldCheck } from "lucide-react";

import { razorpayAPI } from "../../services/api";

const RAZORPAY_CHECKOUT_URL = "https://checkout.razorpay.com/v1/checkout.js";

function loadRazorpayCheckout() {
  if (window.Razorpay) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(
      `script[src="${RAZORPAY_CHECKOUT_URL}"]`
    );

    if (existingScript) {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Unable to load Razorpay Checkout.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_CHECKOUT_URL;
    script.onload = resolve;
    script.onerror = () =>
      reject(new Error("Unable to load Razorpay Checkout."));
    document.body.appendChild(script);
  });
}

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const plan = state?.plan;
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  const startCheckout = async () => {
    if (!plan?.name) {
      toast.error("Choose a website plan before continuing.");
      return;
    }

    setIsProcessing(true);

    try {
      await loadRazorpayCheckout();
      const { data: checkout } = await razorpayAPI.createOrder({
        tier_name: plan.name,
      });

      const razorpay = new window.Razorpay({
        key: checkout.key_id,
        amount: checkout.order.amount,
        currency: checkout.order.currency,
        name: "Multi-Industry Website Builder",
        description: `${checkout.template.tier_name} website plan`,
        order_id: checkout.order.id,
        theme: { color: "#0f766e" },
        handler: async (response) => {
          try {
            const { data } = await razorpayAPI.verifyPayment(response);
            setPaymentResult(data);
            toast.success("Payment successful. Your website is published.");
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed."
            );
          } finally {
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: () => setIsProcessing(false),
        },
      });

      razorpay.on("payment.failed", (event) => {
        setIsProcessing(false);
        toast.error(
          event.error?.description || "Payment did not complete."
        );
      });
      razorpay.open();
    } catch (error) {
      setIsProcessing(false);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to start checkout."
      );
    }
  };

  const downloadReceipt = async () => {
    try {
      const response = await razorpayAPI.downloadReceipt(
        paymentResult.checkout_id
      );
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = `website-payment-receipt-${paymentResult.checkout_id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Unable to download your receipt.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-6 text-slate-900 sm:px-5 sm:py-12">
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-9">
        <button
          type="button"
          onClick={() => navigate("/dashboard/website-plans")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to plans
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            {paymentResult ? <ShieldCheck size={24} /> : <LockKeyhole size={23} />}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Secure checkout
            </p>
            <h1 className="text-2xl font-bold">
              {paymentResult ? "Payment complete" : "Review your plan"}
            </h1>
          </div>
        </div>

        {paymentResult ? (
          <div>
            <p className="mb-6 text-sm leading-6 text-slate-600">
              Your payment was verified and your website is published.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={downloadReceipt}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
              >
                <Download size={17} />
                Download receipt
              </button>
              {paymentResult.slug && (
                <button
                  type="button"
                  onClick={() => navigate(`/site/${paymentResult.slug}`)}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-50"
                >
                  View published website
                </button>
              )}
            </div>
          </div>
        ) : plan ? (
          <>
            <div className="mb-7 rounded-xl bg-slate-50 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold">{plan.name} website plan</p>
                  <p className="mt-1 text-sm text-slate-500">
                    One-time payment · Securely processed by Razorpay
                  </p>
                </div>
                <strong className="whitespace-nowrap text-xl text-teal-800">
                  ₹{Number(plan.price).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
            <p className="mb-6 text-sm leading-6 text-slate-600">
              Razorpay Checkout will securely collect your payment details.
              Card and UPI information is never entered or stored on this site.
            </p>
            <button
              type="button"
              disabled={isProcessing}
              onClick={startCheckout}
              className="w-full rounded-xl bg-teal-700 px-5 py-3.5 font-bold text-white transition hover:bg-teal-800 disabled:cursor-wait disabled:opacity-60"
            >
              {isProcessing ? "Connecting to Razorpay..." : "Pay securely"}
            </button>
          </>
        ) : (
          <div>
            <p className="mb-5 text-sm text-slate-600">
              No plan was selected. Return to the plans page to choose one.
            </p>
            <button
              type="button"
              onClick={() => navigate("/dashboard/website-plans")}
              className="rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
            >
              Choose a plan
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
