import {
  NumberDecrementStepper,
  NumberIncrementStepper,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
} from "@chakra-ui/react";
import { CSSProperties } from "react";

interface InputNumberProps {
  value?: number | string;
  onChange?(_: number | string): void;
  onKeyDown?(e: any): void;
  currency?: boolean;
  disabled?: boolean;
  placeholder?: string;
  max?: number;
  min?: number;
  w?: string | number;
  h?: string | number;
  flex?: number;
  style?: CSSProperties;
  formatter?: Intl.NumberFormat;
  error?: string;
}

export const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
});

export const numberFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
});

export function InputNumber(props: InputNumberProps) {
  return (
    <NumberInput
      w={props.w}
      h={props.h}
      flex={props.flex}
      value={props.value ?? ""}
      max={props.max}
      min={props.min}
      fontSize={".9em"}
      format={
        props.formatter?.format ??
        (props.currency
          ? (currencyFormatter.format as any)
          : numberFormatter.format)
      }
      onChange={(value) => props.onChange && props.onChange(value)}
      style={props.style}
    >
      <NumberInputField
        py={"25px"}
        onKeyDown={props.onKeyDown}
        disabled={props.disabled}
        border={`solid 1.8px ${props.error ? "red !important" : "#C7C9D9"}`}
        placeholder={props.placeholder}
      />
      {!props.disabled && (
        <NumberInputStepper>
          <NumberIncrementStepper />
          <NumberDecrementStepper />
        </NumberInputStepper>
      )}
    </NumberInput>
  );
}

export function formatRupiah(amount: number) {
  const numberString = new Intl.NumberFormat("id-ID")
    .format(amount)
    .toLocaleString();
  return "Rp. " + numberString;
}
