const axios = require('axios');

const IREMBO_URL = "https://api.sandbox.irembopay.com/payments/invoices";
const SECRET_KEY = process.env.IREMBO_SECRET_KEY || 'sk_live_6bbf4b14f03844a8a8c094469221e805';

/**
 * Registers a test invoice with IremboPay sandbox.
 * @param {Object} param0 - Invoice details
 * @returns {Promise<Object>} - IremboPay response
 */
async function registerBill({
  transactionId,
  paymentAccountIdentifier,
  customer,
  paymentItems,
  description,
  expiryAt,
  language = "EN"
}) {
  try {
    const response = await axios.post(
      IREMBO_URL,
      {
        transactionId,
        paymentAccountIdentifier,
        customer,
        paymentItems,
        description,
        expiryAt,
        language
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "irembopay-secretKey": SECRET_KEY
        }
      }
    );
    return response.data;
  } catch (err) {
    if (err.response) {
      console.error("IremboPay error:", {
        status: err.response.status,
        headers: err.response.headers,
        data: err.response.data
      });
    } else {
      console.error("IremboPay error:", err.message);
    }
    throw err.response ? err.response.data : err;
  }
}

module.exports = { registerBill }; 