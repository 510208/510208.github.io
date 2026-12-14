import { Button, type ButtonProps } from "./button";

export type IconButtonProps = Omit<ButtonProps, "size" | "aria-label"> & {
  "aria-label": string;
  size?: "default" | "sm" | "lg";
};

export function IconButton({ size = "default", ...props }: IconButtonProps) {
  if (!props["aria-label"].trim()) throw new Error("圖示按鈕必須提供可存取名稱");
  return <Button {...props} size={size === "default" ? "icon" : `icon-${size}`} />;
}
