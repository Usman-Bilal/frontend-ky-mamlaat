'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import Image from 'next/image'

type PaymentMethod = 'card' | 'jazzcash' | 'easypaisa'

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod
  onMethodChange: (method: PaymentMethod) => void
}

export function PaymentMethods({ selectedMethod, onMethodChange }: PaymentMethodsProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Check size={24} className="text-green-500" strokeWidth={3} />
        <h3 className="text-xl font-bold text-gray-900">Payment Method</h3>
      </div>

      {/* Payment Options Container */}
      <div className="space-y-3">
        {/* Credit/Debit Card Option */}
        <button
          onClick={() => onMethodChange('card')}
          className={`w-full p-5 border-2 rounded-2xl transition-all text-left ${
            selectedMethod === 'card'
              ? 'border-[#0097a9] bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'
          }`}
        >
          <div className="flex items-start gap-4">
            {/* Radio Button */}
            <div className="mt-1 flex-shrink-0">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedMethod === 'card'
                    ? 'border-[#0097a9] bg-[#0097a9]'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {selectedMethod === 'card' && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <p className="font-semibold text-gray-900 mb-3">Credit/Debit Card</p>

              {/* Card Logos - Horizontal Row */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center justify-center w-14 h-10 bg-white border border-gray-200 rounded-lg p-1">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/visa-BNpENHEjUVi1ZiCfD42M95aCX0DuMj.png"
                    alt="Visa"
                    width={40}
                    height={24}
                    className="object-contain"
                  />
                </div>

                <div className="flex items-center justify-center w-14 h-10 bg-white border border-gray-200 rounded-lg p-1">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mastercard-f21KMJTF9BkMnh9FGqsUjPmouQXzX1.jpg"
                    alt="Mastercard"
                    width={40}
                    height={24}
                    className="object-contain"
                  />
                </div>

                <div className="flex items-center justify-center w-14 h-10 bg-white border border-gray-200 rounded-lg p-1">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unionpay-ugLBQ2ALR0WIPp7mUEl8BxrUYN0V25.png"
                    alt="UnionPay"
                    width={40}
                    height={24}
                    className="object-contain"
                  />
                </div>

                <div className="flex items-center justify-center w-14 h-10 bg-white border border-gray-200 rounded-lg p-1">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/paypal-IlgsSsU7wcjbn3nJAa0bTetFIRTKZT.png"
                    alt="PayPal"
                    width={40}
                    height={24}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* JazzCash Option */}
        <button
          onClick={() => onMethodChange('jazzcash')}
          className={`w-full p-5 border-2 rounded-2xl transition-all text-left ${
            selectedMethod === 'jazzcash'
              ? 'border-[#0097a9] bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-4">
            {/* Radio Button */}
            <div className="flex-shrink-0">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedMethod === 'jazzcash'
                    ? 'border-[#0097a9] bg-[#0097a9]'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {selectedMethod === 'jazzcash' && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                )}
              </div>
            </div>

            {/* Content with Logo */}
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center justify-center w-16 h-12 bg-white border border-gray-200 rounded-lg p-2 flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images-bUcA57O3lw6WklIDlZsdYIEGj3P9pC.jpg"
                  alt="JazzCash"
                  width={48}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900">JazzCash</p>
                <p className="text-sm text-gray-600">Mobile payment service</p>
              </div>
            </div>
          </div>
        </button>

        {/* Easypaisa Option */}
        <button
          onClick={() => onMethodChange('easypaisa')}
          className={`w-full p-5 border-2 rounded-2xl transition-all text-left ${
            selectedMethod === 'easypaisa'
              ? 'border-[#0097a9] bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-4">
            {/* Radio Button */}
            <div className="flex-shrink-0">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedMethod === 'easypaisa'
                    ? 'border-[#0097a9] bg-[#0097a9]'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {selectedMethod === 'easypaisa' && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                )}
              </div>
            </div>

            {/* Content with Logo */}
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center justify-center w-16 h-12 bg-white border border-gray-200 rounded-lg p-2 flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/easypaisa-5ZrQJZFcwFZBQgIzUvGSCk2bHAzZrZ.webp"
                  alt="Easypaisa"
                  width={48}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Easypaisa</p>
                <p className="text-sm text-gray-600">Mobile payment service</p>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}
