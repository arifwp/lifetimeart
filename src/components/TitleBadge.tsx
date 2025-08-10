import clsx from "clsx";

export const TitleBadge = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  return (
    <div
      className={clsx(
        "w-fit py-3 px-2 gap-1 rounded-3xl text-base tracking-wider bg-[#28282C] text-white font-semibold",
        className
      )}
    >
      {title}
    </div>
  );
};
