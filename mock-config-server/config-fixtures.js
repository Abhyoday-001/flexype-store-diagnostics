function getFixtures(shop) {
  // A plausible set of configurations for the detected products
  return {
    _notice: "MOCK DATA FOR ILLUSTRATIVE PURPOSES",
    shop: shop,
    flexypeCheckout: {
      enabled: true,
      gateways: ['Razorpay', 'Cashfree'],
      otpEnabled: true,
      branding: {
        primaryColor: '#0056b3',
        buttonText: 'Buy Now'
      }
    },
    flexyPass: {
      enabled: true,
      tiers: ['Gold', 'Platinum'],
      discountPercentage: 10,
      eligibilityRule: 'orders_count > 5'
    },
    flexyCart: {
      enabled: true,
      drawerStyle: 'slide_right',
      upsellProducts: ['product-123', 'product-456'],
      freeShippingThreshold: 500
    }
  };
}

module.exports = { getFixtures };
