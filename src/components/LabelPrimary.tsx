import clsx from "clsx";

interface Props extends React.HtmlHTMLAttributes<HTMLLabelElement> {
  label: string;
  className?: string;
  isRequired?: boolean;
}

export const LabelPrimary = ({
  label,
  className,
  isRequired = false,
  ...rest
}: Props) => {
  return (
    <label
      className={clsx(
        "font-medium text-base text-(--color-primary)",
        className
      )}
      {...rest}
    >
      {label}
      {isRequired && <span className="text-[#FF2244]">*</span>}
    </label>
  );
};
