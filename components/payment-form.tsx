"use client"

import { useState } from "react"
import { CreditCard, Lock } from "lucide-react"
import { PaymentMethods } from "@/components/payment-methods"

interface PaymentFormProps {
  amount: number
  bookingId: string
  onPaymentSuccess: () => void
  isProcessing?: boolean
}

type PaymentMethod = "card" | "jazzcash" | "easypaisa"

export function PaymentForm({ amount, bookingId, onPaymentSuccess, isProcessing = false }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Only validate card fields if credit/debit card is selected
    if (paymentMethod === "card") {
      if (!formData.cardName.trim()) {
        newErrors.cardName = "Cardholder name is required"
      }

      const cardNum = formData.cardNumber.replace(/\s/g, "")
      if (!cardNum || cardNum.length !== 16) {
        newErrors.cardNumber = "Card number must be 16 digits"
      }

      if (!formData.expiryDate.match(/^\d{2}\/\d{2}$/)) {
        newErrors.expiryDate = "Format must be MM/YY"
      }

      if (!formData.cvv.match(/^\d{3}$/)) {
        newErrors.cvv = "CVV must be 3 digits"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s/g, "")
    if (value.length > 16) value = value.slice(0, 16)
    const formatted = value.replace(/(\d{4})/g, "$1 ").trim()
    setFormData({ ...formData, cardNumber: formatted })
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4)
    }
    setFormData({ ...formData, expiryDate: value })
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 3)
    setFormData({ ...formData, cvv: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsSubmitting(false)
      // In real app, this would be sent to your payment gateway
      onPaymentSuccess()
    }, 2000)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
      {/* Payment Header */}
      <div className="bg-gradient-to-r from-[#0097a9] to-[#007a8a] p-8 text-white">
        <h2 className="text-2xl font-bold mb-1">Complete Payment</h2>
        <p className="text-blue-100">Secure online payment for your appointment</p>
      </div>

      {/* Payment Form */}
      <div className="p-8">
        {/* Amount Section */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Amount to Pay</p>
          <div className="text-3xl font-bold text-gray-900">Rs. {amount.toFixed(2)}</div>
          <p className="text-xs text-gray-600 mt-2">Booking ID: {bookingId}</p>
        </div>

        {/* Payment Method Selection Component */}
        <div className="mb-8">
          <PaymentMethods selectedMethod={paymentMethod} onMethodChange={setPaymentMethod} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Show card fields only if card payment selected */}
          {paymentMethod === "card" && (
            <>
              {/* Cardholder Name */}
              <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Cardholder Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={formData.cardName}
              onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.cardName ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[#0097a9]"
              }`}
              disabled={isSubmitting || isProcessing}
            />
            {errors.cardName && <p className="text-red-500 text-sm mt-1">{errors.cardName}</p>}
          </div>

          {/* Card Number */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Card Number</label>
            <div className="relative">
              <CreditCard className="absolute left-4 top-3.5 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={formData.cardNumber}
                onChange={handleCardNumberChange}
                maxLength={19}
                className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  errors.cardNumber ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[#0097a9]"
                }`}
                disabled={isSubmitting || isProcessing}
              />
            </div>
            {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Expiry Date</label>
              <input
                type="text"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleExpiryChange}
                maxLength={5}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  errors.expiryDate ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[#0097a9]"
                }`}
                disabled={isSubmitting || isProcessing}
              />
              {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">CVV</label>
              <input
                type="password"
                placeholder="***"
                value={formData.cvv}
                onChange={handleCvvChange}
                maxLength={3}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  errors.cvv ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-[#0097a9]"
                }`}
                disabled={isSubmitting || isProcessing}
              />
              {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
            </div>
              </div>
            </>
          )}

          {/* Mobile Payment Methods Info */}
          {(paymentMethod === "jazzcash" || paymentMethod === "easypaisa") && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-800">
                <strong>{paymentMethod === "jazzcash" ? "JazzCash" : "Easypaisa"}</strong> payment instructions will be
                sent to your registered mobile number. Follow the on-screen prompts to complete the payment.
              </p>
            </div>
          )}

          {/* Security Notice */}
          <div className="p-4 bg-green-50 border border-green-100 rounded-lg flex items-start gap-3">
            <Lock className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-green-800">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption to protect your
              data.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || isProcessing}
            className="w-full py-4 bg-gradient-to-r from-[#0097a9] to-[#007a8a] text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting || isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                Processing Payment...
              </span>
            ) : paymentMethod === "card" ? (
              `Pay Rs. ${amount.toFixed(2)} with Card`
            ) : paymentMethod === "jazzcash" ? (
              `Pay Rs. ${amount.toFixed(2)} with JazzCash`
            ) : (
              `Pay Rs. ${amount.toFixed(2)} with Easypaisa`
            )}
          </button>
        </form>

        {/* Terms */}
        <p className="text-xs text-gray-600 text-center mt-6">
          By clicking Pay, you agree to our{" "}
          <a href="#" className="text-[#0097a9] hover:underline font-semibold">
            Payment Terms
          </a>{" "}
          and{" "}
          <a href="#" className="text-[#0097a9] hover:underline font-semibold">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}
