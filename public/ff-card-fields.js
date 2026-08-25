(() => {
  function waitForRoot(done) {
    const root = document.querySelector("[data-ff-plan-id]");
    if (root) {
      done(root);
      return;
    }
    window.setTimeout(() => waitForRoot(done), 50);
  }

  function waitForPaypal(done, tries = 0) {
    if (window.paypal) {
      done();
      return;
    }
    if (tries > 100) return;
    window.setTimeout(() => waitForPaypal(done, tries + 1), 200);
  }

  waitForRoot((root) => {
    if (window.__ffCardFieldsBooted) return;
    window.__ffCardFieldsBooted = true;

    const planId = root.getAttribute("data-ff-plan-id");
    const amount = root.getAttribute("data-ff-amount") || "0.00";
    const currency = root.getAttribute("data-ff-currency") || "USD";
    const label = root.getAttribute("data-ff-label") || "Fashion Forge";
    const sandbox = root.getAttribute("data-ff-sandbox") === "true";
    const status = () => document.getElementById("ff-card-status");
    const errorBox = () => document.getElementById("ff-card-error");
    const payButton = () => document.getElementById("ff-pay-card");

    function setError(message) {
      const box = errorBox();
      if (!box) return;
      box.hidden = !message;
      box.textContent = message || "";
    }

    function setStatus(message) {
      const el = status();
      if (!el) return;
      if (!message) {
        el.remove();
        return;
      }
      el.textContent = message;
    }

    function goSuccess(orderID) {
      const params = new URLSearchParams({
        order: orderID,
        plan: planId,
      });
      window.location.href = `/checkout/success?${params.toString()}`;
    }

    async function createOrder() {
      const response = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });
      const data = await response.json();
      if (!response.ok || !data.id) {
        throw new Error(data.error || "Could not start checkout");
      }
      return data.id;
    }

    async function captureOrder(orderID) {
      const response = await fetch("/api/paypal/capture-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderID, planId }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Payment could not be completed");
      }
      return data;
    }

    function showSlot(slot) {
      if (!slot) return;
      slot.hidden = false;
    }

    function hideSlot(slot) {
      if (!slot) return;
      slot.hidden = true;
    }

    function canUseApplePaySession() {
      try {
        return Boolean(window.ApplePaySession && ApplePaySession.canMakePayments());
      } catch {
        return false;
      }
    }

    async function renderFundingButton(slot, fundingKey, failMessage) {
      const funding = window.paypal?.FUNDING?.[fundingKey];
      if (!slot || !funding || !window.paypal.Buttons) return false;
      try {
        const buttons = window.paypal.Buttons({
          fundingSource: funding,
          style: { height: 44, layout: "horizontal", shape: "rect", color: "black", label: "pay", tagline: false },
          createOrder,
          onApprove: async (data) => {
            const captured = await captureOrder(data.orderID);
            goSuccess(captured.orderId || data.orderID);
          },
          onError: () => setError(failMessage),
          onCancel: () => setError(""),
        });
        if (!buttons.isEligible()) return false;
        slot.innerHTML = "";
        showSlot(slot);
        await buttons.render(slot);
        return true;
      } catch {
        hideSlot(slot);
        return false;
      }
    }

    async function bootApplePayFallback(slot) {
      const button = document.getElementById("ff-applepay-button");
      if (!slot || !button || !window.paypal?.Applepay || !canUseApplePaySession()) return false;

      let applepayConfig;
      try {
        applepayConfig = await window.paypal.Applepay().config();
      } catch {
        return false;
      }
      if (!applepayConfig?.isEligible) return false;

      showSlot(slot);
      button.addEventListener("click", async () => {
        setError("");
        try {
          const applepay = window.paypal.Applepay();
          const paymentRequest = {
            countryCode: applepayConfig.countryCode,
            merchantCapabilities: applepayConfig.merchantCapabilities,
            supportedNetworks: applepayConfig.supportedNetworks,
            currencyCode: currency,
            requiredBillingContactFields: ["name", "phone", "email", "postalAddress"],
            total: { label, amount, type: "final" },
          };
          const session = new ApplePaySession(4, paymentRequest);

          session.onvalidatemerchant = (event) => {
            applepay
              .validateMerchant({
                validationUrl: event.validationURL,
                displayName: label,
              })
              .then((result) => {
                session.completeMerchantValidation(result.merchantSession);
              })
              .catch(() => session.abort());
          };

          session.onpaymentauthorized = (event) => {
            createOrder()
              .then((orderId) =>
                applepay
                  .confirmOrder({
                    orderId,
                    token: event.payment.token,
                    billingContact: event.payment.billingContact,
                  })
                  .then(async () => {
                    session.completePayment(ApplePaySession.STATUS_SUCCESS);
                    const captured = await captureOrder(orderId);
                    goSuccess(captured.orderId || orderId);
                  }),
              )
              .catch(() => {
                session.completePayment(ApplePaySession.STATUS_FAILURE);
                setError("Apple Pay could not complete the payment.");
              });
          };

          session.begin();
        } catch {
          setError("Apple Pay is not available on this device.");
        }
      });
      return true;
    }

    function waitForGoogle(done, tries = 0) {
      if (window.google?.payments?.api?.PaymentsClient && window.paypal?.Googlepay) {
        done();
        return;
      }
      if (tries > 40) return;
      window.setTimeout(() => waitForGoogle(done, tries + 1), 250);
    }

    async function bootGooglePay() {
      const slot = document.getElementById("ff-googlepay-slot");
      if (!slot) return;

      const viaButtons = await renderFundingButton(
        slot,
        "GOOGLEPAY",
        "Google Pay could not complete the payment.",
      );
      if (viaButtons) return;

      waitForGoogle(async () => {
        try {
          const googlePayConfig = await window.paypal.Googlepay().config();
          if (!googlePayConfig?.allowedPaymentMethods?.length) return;

          const paymentsClient = new window.google.payments.api.PaymentsClient({
            environment: sandbox ? "TEST" : "PRODUCTION",
            paymentDataCallbacks: {
              onPaymentAuthorized: async (paymentData) => {
                try {
                  const orderId = await createOrder();
                  const confirm = await window.paypal.Googlepay().confirmOrder({
                    orderId,
                    paymentMethodData: paymentData.paymentMethodData,
                  });
                  if (confirm.status === "PAYER_ACTION_REQUIRED") {
                    await window.paypal.Googlepay().initiatePayerAction({ orderId });
                  }
                  if (confirm.status === "APPROVED" || confirm.status === "PAYER_ACTION_REQUIRED") {
                    const captured = await captureOrder(orderId);
                    goSuccess(captured.orderId || orderId);
                    return { transactionState: "SUCCESS" };
                  }
                  return {
                    transactionState: "ERROR",
                    error: { intent: "PAYMENT_AUTHORIZATION", message: "TRANSACTION FAILED" },
                  };
                } catch (error) {
                  setError("Google Pay could not complete the payment.");
                  return {
                    transactionState: "ERROR",
                    error: {
                      intent: "PAYMENT_AUTHORIZATION",
                      message: error instanceof Error ? error.message : "TRANSACTION FAILED",
                    },
                  };
                }
              },
            },
          });

          const ready = await paymentsClient.isReadyToPay({
            apiVersion: 2,
            apiVersionMinor: 0,
            allowedPaymentMethods: googlePayConfig.allowedPaymentMethods,
          });
          if (!ready?.result) return;

          slot.innerHTML = "";
          const button = paymentsClient.createButton({
            buttonType: "pay",
            buttonSizeMode: "fill",
            allowedPaymentMethods: googlePayConfig.allowedPaymentMethods,
            onClick: async () => {
              setError("");
              const paymentDataRequest = {
                apiVersion: 2,
                apiVersionMinor: 0,
                allowedPaymentMethods: googlePayConfig.allowedPaymentMethods,
                merchantInfo: googlePayConfig.merchantInfo,
                transactionInfo: {
                  currencyCode: currency,
                  totalPriceStatus: "FINAL",
                  totalPrice: amount,
                },
                callbackIntents: ["PAYMENT_AUTHORIZATION"],
              };
              try {
                await paymentsClient.loadPaymentData(paymentDataRequest);
              } catch (error) {
                if (error?.statusCode !== "CANCELED") {
                  setError("Google Pay could not complete the payment.");
                }
              }
            },
          });
          slot.appendChild(button);
          showSlot(slot);
        } catch {
          hideSlot(slot);
        }
      });
    }

    async function bootApplePay() {
      const slot = document.getElementById("ff-applepay-slot");
      if (!slot) return;
      const viaButtons = await renderFundingButton(
        slot,
        "APPLEPAY",
        "Apple Pay could not complete the payment.",
      );
      if (viaButtons) return;
      const viaNative = await bootApplePayFallback(slot);
      if (!viaNative) hideSlot(slot);
    }

    async function bootCardFields() {
      if (!window.paypal || !window.paypal.CardFields) {
        window.setTimeout(bootCardFields, 200);
        return;
      }
      if (!document.getElementById("ff-card-number")) {
        window.setTimeout(bootCardFields, 200);
        return;
      }
      if (document.querySelector("#ff-card-number iframe")) {
        const button = payButton();
        if (button) button.disabled = false;
        setStatus("");
        return;
      }

      try {
        const fields = window.paypal.CardFields({
          style: {
            input: {
              "font-size": "16px",
              "font-family": "Montserrat, system-ui, sans-serif",
              "font-weight": "400",
              color: "#1a1a1a",
            },
            ".invalid": { color: "#c41e3a" },
            ":focus": { color: "#0a2540" },
          },
          createOrder,
          onApprove: async (data) => {
            const captured = await captureOrder(data.orderID);
            goSuccess(captured.orderId || data.orderID);
          },
          onError: () => {
            const button = payButton();
            if (button) button.disabled = false;
            setError("The card could not be processed. Check the number and try again.");
          },
        });

        if (!fields.isEligible()) {
          setStatus("");
          setError(
            "Enable Advanced Credit and Debit Card Payments on this PayPal Sandbox app to type the card here.",
          );
          return;
        }

        await Promise.all([
          fields.NameField().render("#ff-card-name"),
          fields.NumberField().render("#ff-card-number"),
          fields.ExpiryField().render("#ff-card-expiry"),
          fields.CVVField().render("#ff-card-cvv"),
        ]);

        window.__ffCardFields = fields;
        const button = payButton();
        if (button) button.disabled = false;
        setStatus("");
      } catch (error) {
        setStatus("");
        setError(error instanceof Error ? error.message : "PayPal card form could not load.");
      }
    }

    document.addEventListener("click", async (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("#ff-pay-card");
      if (!button || !window.__ffCardFields) return;
      event.preventDefault();
      setError("");
      button.setAttribute("disabled", "true");
      try {
        await window.__ffCardFields.submit();
      } catch (error) {
        button.removeAttribute("disabled");
        setError(error instanceof Error ? error.message : "Check the card details and try again.");
      }
    });

    waitForPaypal(() => {
      bootCardFields();
      bootApplePay();
      bootGooglePay();
    });
  });
})();
