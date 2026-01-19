// In-memory storage for transactions (replace with database in production)
let transactions = [];
let transactionIdCounter = 1;

/**
 * Process payment
 */
const processPayment = async (req, res, next) => {
  try {
    const { ussdCode, phoneNumber, timestamp } = req.body;

    // Create transaction record
    const transaction = {
      id: transactionIdCounter++,
      ussdCode,
      phoneNumber: phoneNumber || 'N/A',
      timestamp: timestamp || new Date().toISOString(),
      status: 'processed',
      createdAt: new Date().toISOString(),
    };

    // Store transaction
    transactions.push(transaction);

    // Log transaction
    console.log('Payment processed:', transaction);

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Payment processed successfully',
      data: {
        transactionId: transaction.id,
        ussdCode: transaction.ussdCode,
        status: transaction.status,
        timestamp: transaction.timestamp,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment history
 */
const getPaymentHistory = async (req, res, next) => {
  try {
    // Get query parameters for pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    // Paginate results
    const paginatedTransactions = transactions.slice(startIndex, endIndex);

    res.status(200).json({
      success: true,
      message: 'Payment history retrieved successfully',
      data: {
        transactions: paginatedTransactions,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(transactions.length / limit),
          totalTransactions: transactions.length,
          limit,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment status by ID
 */
const getPaymentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const transactionId = parseInt(id);

    // Find transaction
    const transaction = transactions.find(t => t.id === transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction status retrieved successfully',
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  processPayment,
  getPaymentHistory,
  getPaymentStatus,
};
