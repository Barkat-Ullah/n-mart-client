"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CHECKOUT_CITIES,
  CHECKOUT_REGIONS,
  type CheckoutAddress,
  type CheckoutAddressErrors,
} from "@/lib/product-utils";

export interface AddressFormFieldsProps {
  section: "shipping" | "billing";
  idPrefix: string;
  value: CheckoutAddress;
  onChange: (next: CheckoutAddress) => void;
  errors?: CheckoutAddressErrors;
  onClearError?: (field: keyof CheckoutAddress) => void;
  className?: string;
}

const BASE_INPUT_CLASSES =
  "ncom-field min-h-11 w-full rounded-full border border-[#EBEBEB] bg-white px-4 py-2.5 text-base text-[#141414] placeholder:text-sm placeholder:text-[#9A9A9A] transition-colors focus:border-[#7349E8] focus:outline-none sm:text-sm";

const AddressFormFields = ({
  section,
  idPrefix,
  value,
  onChange,
  errors = {},
  onClearError,
  className,
}: AddressFormFieldsProps) => {
  const updateField = (field: keyof CheckoutAddress, nextVal: string) => {
    onChange({
      ...value,
      [field]: nextVal,
    });
    if (errors[field]) {
      onClearError?.(field);
    }
  };

  const fieldId = (name: keyof CheckoutAddress) => `${idPrefix}-${name}`;
  const errorId = (name: keyof CheckoutAddress) => `${idPrefix}-${name}-error`;

  return (
    <div className={cn("space-y-4", className)}>
      {/* Row 1: First Name & Last Name */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("firstName")}
            className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
          >
            First Name<span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("firstName")}
            name={`${section}-first-name`}
            type="text"
            required
            autoComplete={`${section} given-name`}
            enterKeyHint="next"
            placeholder="Enter your first name"
            value={value.firstName}
            aria-invalid={errors.firstName ? true : false}
            aria-describedby={
              errors.firstName ? errorId("firstName") : undefined
            }
            onChange={(e) => updateField("firstName", e.target.value)}
            className={cn(
              BASE_INPUT_CLASSES,
              errors.firstName && "user-invalid-fallback"
            )}
          />
          {errors.firstName && (
            <p
              id={errorId("firstName")}
              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
            >
              Error: {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={fieldId("lastName")}
            className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
          >
            Last Name<span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("lastName")}
            name={`${section}-last-name`}
            type="text"
            required
            autoComplete={`${section} family-name`}
            enterKeyHint="next"
            placeholder="Enter your last name"
            value={value.lastName}
            aria-invalid={errors.lastName ? true : false}
            aria-describedby={errors.lastName ? errorId("lastName") : undefined}
            onChange={(e) => updateField("lastName", e.target.value)}
            className={cn(
              BASE_INPUT_CLASSES,
              errors.lastName && "user-invalid-fallback"
            )}
          />
          {errors.lastName && (
            <p
              id={errorId("lastName")}
              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
            >
              Error: {errors.lastName}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Phone Number */}
      <div>
        <label
          htmlFor={fieldId("phone")}
          className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
        >
          Phone Number<span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("phone")}
          name={`${section}-phone`}
          type="tel"
          required
          autoComplete={`${section} tel`}
          inputMode="tel"
          enterKeyHint="next"
          placeholder="Enter your phone number"
          value={value.phone}
          aria-invalid={errors.phone ? true : false}
          aria-describedby={errors.phone ? errorId("phone") : undefined}
          onChange={(e) => updateField("phone", e.target.value)}
          className={cn(
            BASE_INPUT_CLASSES,
            errors.phone && "user-invalid-fallback"
          )}
        />
        {errors.phone && (
          <p
            id={errorId("phone")}
            className="mt-1.5 text-xs font-medium text-[#C93B3A]"
          >
            Error: {errors.phone}
          </p>
        )}
      </div>

      {/* Row 3: Email Address */}
      <div>
        <label
          htmlFor={fieldId("email")}
          className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
        >
          Email Address<span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("email")}
          name={`${section}-email`}
          type="email"
          required
          autoComplete={`${section} email`}
          enterKeyHint="next"
          placeholder="Enter your email address"
          value={value.email}
          aria-invalid={errors.email ? true : false}
          aria-describedby={errors.email ? errorId("email") : undefined}
          onChange={(e) => updateField("email", e.target.value)}
          className={cn(
            BASE_INPUT_CLASSES,
            errors.email && "user-invalid-fallback"
          )}
        />
        {errors.email && (
          <p
            id={errorId("email")}
            className="mt-1.5 text-xs font-medium text-[#C93B3A]"
          >
            Error: {errors.email}
          </p>
        )}
      </div>

      {/* Row 4: Street name and house number */}
      <div>
        <label
          htmlFor={fieldId("street")}
          className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
        >
          Street name and house number<span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("street")}
          name={`${section}-address-line1`}
          type="text"
          required
          autoComplete={`${section} address-line1`}
          enterKeyHint="next"
          placeholder="Enter your street name and house number"
          value={value.street}
          aria-invalid={errors.street ? true : false}
          aria-describedby={errors.street ? errorId("street") : undefined}
          onChange={(e) => updateField("street", e.target.value)}
          className={cn(
            BASE_INPUT_CLASSES,
            errors.street && "user-invalid-fallback"
          )}
        />
        {errors.street && (
          <p
            id={errorId("street")}
            className="mt-1.5 text-xs font-medium text-[#C93B3A]"
          >
            Error: {errors.street}
          </p>
        )}
      </div>

      {/* Row 5: City & Region */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId("city")}
            className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
          >
            City<span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id={fieldId("city")}
              name={`${section}-city`}
              required
              autoComplete={`${section} address-level2`}
              value={value.city}
              aria-invalid={errors.city ? true : false}
              aria-describedby={errors.city ? errorId("city") : undefined}
              onChange={(e) => updateField("city", e.target.value)}
              className={cn(
                BASE_INPUT_CLASSES,
                "cursor-pointer appearance-none pr-10",
                !value.city && "text-[#9A9A9A]",
                errors.city && "user-invalid-fallback"
              )}
            >
              <option value="">Select City</option>
              {CHECKOUT_CITIES.map((city) => (
                <option key={city} value={city} className="text-[#141414]">
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#525252]"
            />
          </div>
          {errors.city && (
            <p
              id={errorId("city")}
              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
            >
              Error: {errors.city}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={fieldId("region")}
            className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
          >
            Region<span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id={fieldId("region")}
              name={`${section}-region`}
              required
              autoComplete={`${section} address-level1`}
              value={value.region}
              aria-invalid={errors.region ? true : false}
              aria-describedby={errors.region ? errorId("region") : undefined}
              onChange={(e) => updateField("region", e.target.value)}
              className={cn(
                BASE_INPUT_CLASSES,
                "cursor-pointer appearance-none pr-10",
                !value.region && "text-[#9A9A9A]",
                errors.region && "user-invalid-fallback"
              )}
            >
              <option value="">Select region</option>
              {CHECKOUT_REGIONS.map((region) => (
                <option key={region} value={region} className="text-[#141414]">
                  {region}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#525252]"
            />
          </div>
          {errors.region && (
            <p
              id={errorId("region")}
              className="mt-1.5 text-xs font-medium text-[#C93B3A]"
            >
              Error: {errors.region}
            </p>
          )}
        </div>
      </div>

      {/* Row 6: Postal Code */}
      <div>
        <label
          htmlFor={fieldId("postalCode")}
          className="mb-1.5 block text-xs font-semibold text-[#141414] sm:text-[0.8125rem]"
        >
          Postal Code<span aria-hidden="true">*</span>
        </label>
        <input
          id={fieldId("postalCode")}
          name={`${section}-postal-code`}
          type="text"
          required
          autoComplete={`${section} postal-code`}
          enterKeyHint="done"
          placeholder="Enter your postal code"
          value={value.postalCode}
          aria-invalid={errors.postalCode ? true : false}
          aria-describedby={
            errors.postalCode ? errorId("postalCode") : undefined
          }
          onChange={(e) => updateField("postalCode", e.target.value)}
          className={cn(
            BASE_INPUT_CLASSES,
            errors.postalCode && "user-invalid-fallback"
          )}
        />
        {errors.postalCode && (
          <p
            id={errorId("postalCode")}
            className="mt-1.5 text-xs font-medium text-[#C93B3A]"
          >
            Error: {errors.postalCode}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddressFormFields;
