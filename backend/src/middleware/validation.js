/**
 * Validation middleware for payment requests
 */
const validatePayment = (req, res, next) => {
  const { ussdCode } = req.body;

  // Check if USSD code is provided
  if (!ussdCode) {
    return res.status(400).json({
      success: false,
      message: 'USSD code is required',
      errors: ['ussdCode field is missing'],
    });
  }

  // Validate USSD code format (should start with * and end with #)
  if (typeof ussdCode !== 'string' || !ussdCode.startsWith('*') || !ussdCode.endsWith('#')) {
    return res.status(400).json({
      success: false,
      message: 'Invalid USSD code format',
      errors: ['USSD code should start with * and end with #'],
    });
  }

  // Validate USSD code length
  if (ussdCode.length < 3 || ussdCode.length > 20) {
    return res.status(400).json({
      success: false,
      message: 'Invalid USSD code length',
      errors: ['USSD code should be between 3 and 20 characters'],
    });
  }

  next();
};

module.exports = {
  validatePayment,
};
